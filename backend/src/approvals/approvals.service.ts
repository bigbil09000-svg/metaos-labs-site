import { Injectable } from '@nestjs/common';
import { prisma } from '../common/db';
import { NotFoundError, ForbiddenError } from '../common/errors';
import { ApprovalStatus, type Approval } from '../common/types';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class ApprovalsService {
  constructor(private auditService: AuditService) {}

  async createApproval(
    userId: string,
    agentId: string,
    action: string,
    details: Record<string, any>,
  ): Promise<Approval> {
    const approval = await prisma.approvals.create({
      data: {
        user_id: userId,
        agent_id: agentId,
        action,
        details,
        status: ApprovalStatus.PENDING,
      },
    });

    await this.auditService.log({
      userId,
      agentId,
      action: 'approval_created',
      outcome: 'success',
      metadata: { approval_id: approval.id },
    });

    return {
      id: approval.id,
      userId: approval.user_id,
      agentId: approval.agent_id,
      action: approval.action,
      details: approval.details,
      status: approval.status as ApprovalStatus,
      createdAt: approval.created_at,
      resolvedAt: approval.resolved_at || undefined,
    };
  }

  async getApproval(approvalId: string, userId: string): Promise<Approval> {
    const approval = await prisma.approvals.findUnique({
      where: { id: approvalId },
    });

    if (!approval) {
      throw new NotFoundError('Approval not found');
    }

    // Only the user who owns the approval can view it
    if (approval.user_id !== userId) {
      throw new ForbiddenError('Not authorized to view this approval');
    }

    return {
      id: approval.id,
      userId: approval.user_id,
      agentId: approval.agent_id,
      action: approval.action,
      details: approval.details,
      status: approval.status as ApprovalStatus,
      createdAt: approval.created_at,
      resolvedAt: approval.resolved_at || undefined,
    };
  }

  async getPendingApprovals(userId: string): Promise<Approval[]> {
    const approvals = await prisma.approvals.findMany({
      where: {
        user_id: userId,
        status: ApprovalStatus.PENDING,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    return approvals.map((approval: any) => ({
      id: approval.id,
      userId: approval.user_id,
      agentId: approval.agent_id,
      action: approval.action,
      details: approval.details,
      status: approval.status as ApprovalStatus,
      createdAt: approval.created_at,
      resolvedAt: approval.resolved_at || undefined,
    }));
  }

  async approveAction(approvalId: string, userId: string): Promise<void> {
    const approval = await this.getApproval(approvalId, userId);

    if (approval.status !== ApprovalStatus.PENDING) {
      throw new ForbiddenError('Approval already resolved');
    }

    await prisma.approvals.update({
      where: { id: approvalId },
      data: {
        status: ApprovalStatus.APPROVED,
        resolved_at: new Date(),
      },
    });

    await this.auditService.log({
      userId,
      agentId: approval.agentId,
      action: 'approval_approved',
      outcome: 'success',
      metadata: { approval_id: approvalId },
    });
  }

  async denyAction(approvalId: string, userId: string): Promise<void> {
    const approval = await this.getApproval(approvalId, userId);

    if (approval.status !== ApprovalStatus.PENDING) {
      throw new ForbiddenError('Approval already resolved');
    }

    await prisma.approvals.update({
      where: { id: approvalId },
      data: {
        status: ApprovalStatus.DENIED,
        resolved_at: new Date(),
      },
    });

    await this.auditService.log({
      userId,
      agentId: approval.agentId,
      action: 'approval_denied',
      outcome: 'success',
      metadata: { approval_id: approvalId },
    });
  }

  async waitForApproval(
    approvalId: string,
    userId: string,
    timeoutMs = 300000, // 5 minutes
  ): Promise<boolean> {
    const startTime = Date.now();

    while (Date.now() - startTime < timeoutMs) {
      const approval = await this.getApproval(approvalId, userId);

      if (approval.status === ApprovalStatus.APPROVED) {
        return true;
      }

      if (approval.status === ApprovalStatus.DENIED) {
        return false;
      }

      // Wait 1 second before checking again
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    // Timeout
    return false;
  }
}
