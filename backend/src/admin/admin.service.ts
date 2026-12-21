import { HttpStatus, Injectable } from '@nestjs/common';
import { prisma } from '../common/db';
import { AppError, NotFoundError } from '../common/errors';
import { isAdminEmail } from '../common/admin';

const DAY_MS = 24 * 60 * 60 * 1000;
export const STATS_DAYS = 30;
export const MAX_MEMBERS_LISTED = 5000;

const dayKey = (date: Date) => date.toISOString().slice(0, 10); // UTC day, e.g. 2026-12-21

/**
 * The site admin's view of the community: totals, sign-ups over time,
 * every member, and removing an account with all of its data.
 */
@Injectable()
export class AdminService {
  async stats(now = new Date()) {
    // The last STATS_DAYS UTC days, today included.
    const todayStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const since = new Date(todayStart - (STATS_DAYS - 1) * DAY_MS);

    const [members, ideas, chatMessages, recentMembers, recentIdeas] = await Promise.all([
      prisma.users.count(),
      prisma.ideas.count(),
      prisma.chat_messages.count(),
      prisma.users.findMany({ where: { created_at: { gte: since } }, select: { created_at: true } }),
      prisma.ideas.findMany({ where: { created_at: { gte: since } }, select: { created_at: true } }),
    ]);

    const daily = Array.from({ length: STATS_DAYS }, (_, i) => ({
      date: dayKey(new Date(since.getTime() + i * DAY_MS)),
      members: 0,
      ideas: 0,
    }));
    const byDate = new Map(daily.map((day) => [day.date, day]));
    for (const m of recentMembers) {
      const day = byDate.get(dayKey(m.created_at));
      if (day) day.members += 1;
    }
    for (const idea of recentIdeas) {
      const day = byDate.get(dayKey(idea.created_at));
      if (day) day.ideas += 1;
    }

    const lastWeek = daily.slice(-7);
    return {
      totals: { members, ideas, chatMessages },
      last7Days: {
        members: lastWeek.reduce((sum, day) => sum + day.members, 0),
        ideas: lastWeek.reduce((sum, day) => sum + day.ideas, 0),
      },
      daily,
    };
  }

  /** Every member, newest first, with how many ideas each has shared. */
  async listMembers() {
    const [users, ideaCounts] = await Promise.all([
      prisma.users.findMany({
        orderBy: { created_at: 'desc' },
        take: MAX_MEMBERS_LISTED,
        select: { id: true, name: true, email: true, created_at: true },
      }),
      prisma.ideas.groupBy({ by: ['user_id'], _count: { _all: true } }),
    ]);
    const ideasByUser = new Map(ideaCounts.map((row: any) => [row.user_id, row._count._all as number]));

    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      created_at: user.created_at,
      ideas: ideasByUser.get(user.id) ?? 0,
      isAdmin: isAdminEmail(user.email),
    }));
  }

  /** Deletes a member's account and everything stored under it. */
  async removeMember(id: string) {
    const user = await prisma.users.findUnique({ where: { id }, select: { id: true, email: true } });
    if (!user) {
      throw new NotFoundError('Member not found');
    }
    if (isAdminEmail(user.email)) {
      throw new AppError(
        HttpStatus.BAD_REQUEST,
        "Admin accounts can't be removed here. Take the email out of ADMIN_EMAILS on Render first.",
        'ADMIN_ACCOUNT',
      );
    }

    const mine = { where: { user_id: id } };
    const [ideas, chatMessages, agentInstalls, capabilityGrants, approvals, auditLogs] = await prisma.$transaction([
      prisma.ideas.deleteMany(mine),
      prisma.chat_messages.deleteMany(mine),
      prisma.agent_installs.deleteMany(mine),
      prisma.capability_grants.deleteMany(mine),
      prisma.approvals.deleteMany(mine),
      prisma.audit_logs.deleteMany(mine),
      prisma.users.delete({ where: { id } }),
    ] as any);

    return {
      message: 'Member removed',
      removed: {
        ideas: ideas.count,
        chatMessages: chatMessages.count,
        agentInstalls: agentInstalls.count,
        capabilityGrants: capabilityGrants.count,
        approvals: approvals.count,
        auditLogs: auditLogs.count,
      },
    };
  }
}
