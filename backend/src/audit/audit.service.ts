import { Injectable } from '@nestjs/common';
import { prisma } from '../common/db';

export interface AuditContext {
  userId: string;
  agentId?: string;
  tool?: string;
  action: string;
  outcome: string;
  metadata?: Record<string, any>;
}

@Injectable()
export class AuditService {
  /**
   * Log every action in the system
   * This is your accountability layer
   */
  async log(context: AuditContext): Promise<void> {
    await prisma.audit_logs.create({
      data: {
        user_id: context.userId,
        agent_id: context.agentId,
        tool: context.tool,
        action: context.action,
        outcome: context.outcome,
        metadata: context.metadata || {},
      },
    });
  }

  async getLogsForUser(userId: string, limit = 100) {
    return prisma.audit_logs.findMany({
      where: { user_id: userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  async getLogsForAgent(agentId: string, limit = 100) {
    return prisma.audit_logs.findMany({
      where: { agent_id: agentId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  async getAllLogs(limit = 100) {
    return prisma.audit_logs.findMany({
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }
}
