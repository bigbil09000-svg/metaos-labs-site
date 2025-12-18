import { Injectable } from '@nestjs/common';
import { AgentsService } from '../agents/agents.service';
import { PolicyService } from '../policy/policy.service';
import { ApprovalsService } from '../approvals/approvals.service';
import { AuditService } from '../audit/audit.service';
import { ToolRegistry } from './tool-registry';
import { ForbiddenError } from '../common/errors';
import { PolicyDecision } from '../common/types';

export interface ToolCallRequest {
  agent_id: string;
  capability: string;
  tool: string;
  args: Record<string, any>;
}

export interface ToolCallResponse {
  status: 'ok' | 'approval_required' | 'denied';
  result?: any;
  approval_id?: string;
  preview?: {
    action: string;
    details: string;
  };
  reason?: string;
}

@Injectable()
export class ToolsService {
  constructor(
    private agentsService: AgentsService,
    private policyService: PolicyService,
    private approvalsService: ApprovalsService,
    private auditService: AuditService,
    private toolRegistry: ToolRegistry,
  ) {}

  /**
   * THE GATEWAY
   * Every OS action flows through here
   */
  async callTool(
    userId: string,
    request: ToolCallRequest,
  ): Promise<ToolCallResponse> {
    const { agent_id, capability, tool, args } = request;

    try {
      // Step 1: Verify agent is installed
      const isInstalled = await this.agentsService.isAgentInstalled(
        userId,
        agent_id,
      );

      if (!isInstalled) {
        await this.auditService.log({
          userId,
          agentId: agent_id,
          tool,
          action: 'tool_call_denied',
          outcome: 'agent_not_installed',
        });

        return {
          status: 'denied',
          reason: 'Agent not installed',
        };
      }

      // Step 2: Verify capability is granted
      const hasCapability = await this.agentsService.hasCapability(
        userId,
        agent_id,
        capability,
      );

      if (!hasCapability) {
        await this.auditService.log({
          userId,
          agentId: agent_id,
          tool,
          action: 'tool_call_denied',
          outcome: 'capability_not_granted',
        });

        return {
          status: 'denied',
          reason: 'Capability not granted',
        };
      }

      // Step 3: Evaluate policy
      const policyDecision = await this.policyService.evaluatePolicy({
        userId,
        agentId: agent_id,
        capability,
        tool,
        args,
      });

      // Step 4: Handle based on policy decision
      if (policyDecision === PolicyDecision.DENY) {
        await this.auditService.log({
          userId,
          agentId: agent_id,
          tool,
          action: 'tool_call_denied',
          outcome: 'policy_denied',
        });

        return {
          status: 'denied',
          reason: 'Policy denied',
        };
      }

      if (policyDecision === PolicyDecision.REQUIRE_APPROVAL) {
        // Create approval request
        const approval = await this.approvalsService.createApproval(
          userId,
          agent_id,
          `Execute ${tool}`,
          {
            tool,
            capability,
            args,
          },
        );

        return {
          status: 'approval_required',
          approval_id: approval.id,
          preview: {
            action: `Execute ${tool}`,
            details: this.generatePreviewDetails(tool, args),
          },
        };
      }

      // Step 5: Execute tool (policy allowed)
      const result = await this.toolRegistry.execute(tool, args);

      if (!result.success) {
        await this.auditService.log({
          userId,
          agentId: agent_id,
          tool,
          action: 'tool_call_failed',
          outcome: result.error || 'unknown_error',
        });

        return {
          status: 'denied',
          reason: result.error,
        };
      }

      // Step 6: Log success
      await this.auditService.log({
        userId,
        agentId: agent_id,
        tool,
        action: 'tool_call_success',
        outcome: 'executed',
        metadata: { args },
      });

      return {
        status: 'ok',
        result: result.data,
      };
    } catch (error: any) {
      await this.auditService.log({
        userId,
        agentId: agent_id,
        tool,
        action: 'tool_call_error',
        outcome: error.message,
      });

      throw error;
    }
  }

  /**
   * Execute tool after approval is granted
   */
  async executeApprovedTool(
    userId: string,
    approvalId: string,
  ): Promise<ToolCallResponse> {
    // Get approval
    const approval = await this.approvalsService.getApproval(
      approvalId,
      userId,
    );

    const { tool, capability, args } = approval.details;

    // Execute the tool
    const result = await this.toolRegistry.execute(tool, args);

    if (!result.success) {
      await this.auditService.log({
        userId,
        agentId: approval.agentId,
        tool,
        action: 'approved_tool_call_failed',
        outcome: result.error || 'unknown_error',
      });

      return {
        status: 'denied',
        reason: result.error,
      };
    }

    await this.auditService.log({
      userId,
      agentId: approval.agentId,
      tool,
      action: 'approved_tool_call_success',
      outcome: 'executed',
      metadata: { approval_id: approvalId },
    });

    return {
      status: 'ok',
      result: result.data,
    };
  }

  private generatePreviewDetails(
    tool: string,
    args: Record<string, any>,
  ): string {
    // Generate human-readable preview
    const preview = Object.entries(args)
      .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
      .join(', ');

    return preview;
  }
}
