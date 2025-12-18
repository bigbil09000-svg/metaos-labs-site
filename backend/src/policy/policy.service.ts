import { Injectable } from '@nestjs/common';
import { PolicyDecision } from '../common/types';

export interface PolicyContext {
  userId: string;
  agentId: string;
  capability: string;
  tool: string;
  args: Record<string, any>;
}

@Injectable()
export class PolicyService {
  /**
   * Zero-trust policy engine
   * Determines if an action should be allowed, denied, or require approval
   */
  async evaluatePolicy(context: PolicyContext): Promise<PolicyDecision> {
    // Sensitive capabilities always require approval
    const sensitiveCapabilities = [
      'messages.send',
      'files.write',
      'calendar.write',
      'contacts.write',
      'payments.execute',
      'system.execute',
    ];

    if (this.isSensitiveCapability(context.capability, sensitiveCapabilities)) {
      return PolicyDecision.REQUIRE_APPROVAL;
    }

    // Read-only operations can be auto-allowed
    const readOnlyCapabilities = [
      'messages.read',
      'files.read',
      'calendar.read',
      'contacts.read',
    ];

    if (this.isReadOnlyCapability(context.capability, readOnlyCapabilities)) {
      return PolicyDecision.ALLOW;
    }

    // Check for dangerous patterns in args
    if (this.containsDangerousPatterns(context.args)) {
      return PolicyDecision.REQUIRE_APPROVAL;
    }

    // Default: allow but could be configured per-user
    return PolicyDecision.ALLOW;
  }

  private isSensitiveCapability(
    capability: string,
    sensitiveList: string[],
  ): boolean {
    return sensitiveList.some((sensitive) =>
      capability.startsWith(sensitive),
    );
  }

  private isReadOnlyCapability(
    capability: string,
    readOnlyList: string[],
  ): boolean {
    return readOnlyList.some((readOnly) =>
      capability.startsWith(readOnly),
    );
  }

  private containsDangerousPatterns(args: Record<string, any>): boolean {
    const argsString = JSON.stringify(args).toLowerCase();

    // Check for common dangerous patterns
    const dangerousPatterns = [
      'rm -rf',
      'delete',
      'drop table',
      'exec',
      'system(',
      'eval(',
    ];

    return dangerousPatterns.some((pattern) =>
      argsString.includes(pattern.toLowerCase()),
    );
  }

  /**
   * Check if user has granted a specific capability to an agent
   * This is called AFTER checking agent installation
   */
  isCapabilityGranted(granted: boolean): boolean {
    return granted;
  }
}
