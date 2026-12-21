import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';
import { prisma } from '../common/db';
import { AppError, ConflictError, NotFoundError } from '../common/errors';
import { isAdminUser, isOwnerEmail, parseAdminEmails } from '../common/admin';
import { getSettings, saveSettings, type SiteSettings } from '../common/settings';
import type { AdminIdeaUpdate, AdminMemberUpdate } from '../common/schemas';

const DAY_MS = 24 * 60 * 60 * 1000;
export const STATS_DAYS = 30;
export const MAX_MEMBERS_LISTED = 5000;
export const MAX_IDEAS_LISTED = 5000;

const dayKey = (date: Date) => date.toISOString().slice(0, 10); // UTC day, e.g. 2026-12-21

/** The last STATS_DAYS UTC days, today included. */
function windowStart(now: Date) {
  const todayStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return new Date(todayStart - (STATS_DAYS - 1) * DAY_MS);
}

function emptyDays<T extends object>(since: Date, extra: () => T) {
  return Array.from({ length: STATS_DAYS }, (_, i) => ({
    date: dayKey(new Date(since.getTime() + i * DAY_MS)),
    ...extra(),
  }));
}

const memberFields = { id: true, name: true, email: true, role: true, suspended_at: true, created_at: true } as const;

type MemberRow = { id: string; name: string | null; email: string; role: string; suspended_at: Date | null; created_at: Date };

const summary = (user: MemberRow, ideas = 0) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  created_at: user.created_at,
  role: user.role,
  isAdmin: isAdminUser(user),
  isOwner: isOwnerEmail(user.email),
  suspended: !!user.suspended_at,
  suspended_at: user.suspended_at,
  ideas,
});

const badRequest = (message: string, code: string) => new AppError(HttpStatus.BAD_REQUEST, message, code);

/**
 * The admin panel: overview numbers, members, ideas, AI chat activity,
 * site settings and system health.
 */
@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);

  constructor(private readonly config: ConfigService) {}

  // ---------------- Overview ----------------

  async stats(now = new Date()) {
    const since = windowStart(now);
    const [members, ideas, chatMessages, suspended, newIdeas, recentMembers, recentIdeas] = await Promise.all([
      prisma.users.count(),
      prisma.ideas.count(),
      prisma.chat_messages.count(),
      prisma.users.count({ where: { suspended_at: { not: null } } }),
      prisma.ideas.count({ where: { status: 'new' } }),
      prisma.users.findMany({ where: { created_at: { gte: since } }, select: { created_at: true } }),
      prisma.ideas.findMany({ where: { created_at: { gte: since } }, select: { created_at: true } }),
    ]);

    const daily = emptyDays(since, () => ({ members: 0, ideas: 0 }));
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
    const today = daily[daily.length - 1];
    return {
      totals: { members, ideas, chatMessages, suspended, newIdeas },
      today: { members: today.members, ideas: today.ideas },
      last7Days: {
        members: lastWeek.reduce((sum, day) => sum + day.members, 0),
        ideas: lastWeek.reduce((sum, day) => sum + day.ideas, 0),
      },
      daily,
    };
  }

  // ---------------- Members ----------------

  /** Every member, newest first, with how many ideas each has shared. */
  async listMembers() {
    const [users, ideaCounts] = await Promise.all([
      prisma.users.findMany({ orderBy: { created_at: 'desc' }, take: MAX_MEMBERS_LISTED, select: memberFields }),
      prisma.ideas.groupBy({ by: ['user_id'], _count: { _all: true } }),
    ]);
    const ideasByUser = new Map(ideaCounts.map((row: any) => [row.user_id, row._count._all as number]));
    return users.map((user) => summary(user as MemberRow, ideasByUser.get(user.id) ?? 0));
  }

  /** One member's profile: account, their ideas and how much they use the AI chat. */
  async getMember(id: string) {
    const user = await this.findMember(id);
    const [ideas, chatMessages, lastChat] = await Promise.all([
      prisma.ideas.findMany({ where: { user_id: id }, orderBy: { created_at: 'desc' } }),
      prisma.chat_messages.count({ where: { user_id: id } }),
      prisma.chat_messages.findFirst({ where: { user_id: id }, orderBy: { timestamp: 'desc' }, select: { timestamp: true } }),
    ]);
    return {
      ...summary(user, ideas.length),
      ideaList: ideas.map((idea) => ({
        id: idea.id,
        title: idea.title,
        details: idea.details,
        status: idea.status,
        starred: idea.starred,
        admin_reply: idea.admin_reply,
        replied_at: idea.replied_at,
        created_at: idea.created_at,
      })),
      chat: { messages: chatMessages, lastAt: lastChat?.timestamp ?? null },
    };
  }

  async updateMember(actorId: string, id: string, patch: AdminMemberUpdate) {
    const user = await this.findMember(id);
    const owner = isOwnerEmail(user.email);

    if ((patch.role !== undefined || patch.suspended !== undefined) && owner) {
      throw badRequest('This is an owner account (set in ADMIN_EMAILS on Render), so it stays an active admin.', 'OWNER_ACCOUNT');
    }
    if (actorId === id && (patch.role === 'member' || patch.suspended === true)) {
      throw badRequest("You can't remove your own admin access or suspend yourself.", 'SELF_ACTION');
    }
    if (patch.email !== undefined && patch.email !== user.email.toLowerCase()) {
      if (owner) {
        throw badRequest("An owner's email is set in ADMIN_EMAILS on Render. Change it there first.", 'OWNER_ACCOUNT');
      }
      if (isOwnerEmail(patch.email)) {
        throw badRequest('That email is an owner email in ADMIN_EMAILS, so it can only be used by signing up with it.', 'OWNER_EMAIL');
      }
      const taken = await prisma.users.findFirst({
        where: { email: { equals: patch.email, mode: 'insensitive' }, NOT: { id } },
        select: { id: true },
      });
      if (taken) throw new ConflictError('Another member already uses this email');
    }

    const data: Record<string, unknown> = {};
    if (patch.name !== undefined) data.name = patch.name ? patch.name : null;
    if (patch.email !== undefined) data.email = patch.email;
    if (patch.role !== undefined) data.role = patch.role;
    if (patch.suspended !== undefined) data.suspended_at = patch.suspended ? user.suspended_at ?? new Date() : null;

    const updated = Object.keys(data).length
      ? await prisma.users.update({ where: { id }, data, select: memberFields })
      : user;
    return summary(updated as MemberRow, await prisma.ideas.count({ where: { user_id: id } }));
  }

  /** Sets a new temporary password and returns it once, for the admin to pass on. */
  async resetPassword(id: string) {
    const user = await this.findMember(id);
    if (isOwnerEmail(user.email)) {
      throw badRequest('Owners manage their own password.', 'OWNER_ACCOUNT');
    }
    const temporaryPassword = randomBytes(9).toString('base64url'); // 12 characters
    await prisma.users.update({
      where: { id },
      data: { password_hash: await bcrypt.hash(temporaryPassword, 10) },
      select: { id: true },
    });
    return { temporaryPassword };
  }

  /** Deletes a member's account and everything stored under it. */
  async removeMember(actorId: string, id: string) {
    const user = await this.findMember(id);
    if (isOwnerEmail(user.email)) {
      throw badRequest("Admin accounts can't be removed here. Take the email out of ADMIN_EMAILS on Render first.", 'ADMIN_ACCOUNT');
    }
    if (user.role === 'admin') {
      throw badRequest("Admin accounts can't be removed here. Change their role to member first.", 'ADMIN_ACCOUNT');
    }
    if (actorId === id) {
      throw badRequest("You can't remove your own account here.", 'SELF_ACTION');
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

  private async findMember(id: string): Promise<MemberRow> {
    const user = await prisma.users.findUnique({ where: { id }, select: memberFields });
    if (!user) throw new NotFoundError('Member not found');
    return user as MemberRow;
  }

  // ---------------- Ideas ----------------

  async listIdeas() {
    const ideas = await prisma.ideas.findMany({ orderBy: { created_at: 'desc' }, take: MAX_IDEAS_LISTED });
    const authorIds = [...new Set(ideas.map((idea) => idea.user_id))];
    const authors = authorIds.length
      ? await prisma.users.findMany({ where: { id: { in: authorIds } }, select: { id: true, name: true, email: true } })
      : [];
    const byId = new Map(authors.map((a) => [a.id, a]));
    return ideas.map((idea) => this.ideaView(idea, byId.get(idea.user_id)));
  }

  async updateIdea(id: string, patch: AdminIdeaUpdate) {
    const idea = await prisma.ideas.findUnique({ where: { id } });
    if (!idea) throw new NotFoundError('Idea not found');

    const data: Record<string, unknown> = {};
    if (patch.status !== undefined) data.status = patch.status;
    if (patch.starred !== undefined) data.starred = patch.starred;
    if (patch.reply !== undefined) {
      data.admin_reply = patch.reply;
      data.replied_at = patch.reply ? new Date() : null;
    }
    const updated = Object.keys(data).length ? await prisma.ideas.update({ where: { id }, data }) : idea;
    const author = await prisma.users.findUnique({ where: { id: idea.user_id }, select: { id: true, name: true, email: true } });
    return this.ideaView(updated, author ?? undefined);
  }

  async deleteIdea(id: string) {
    const { count } = await prisma.ideas.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundError('Idea not found');
    return { message: 'Idea deleted' };
  }

  private ideaView(idea: any, author?: { id: string; name: string | null; email: string }) {
    return {
      id: idea.id,
      title: idea.title,
      details: idea.details,
      status: idea.status,
      starred: idea.starred,
      admin_reply: idea.admin_reply,
      replied_at: idea.replied_at,
      created_at: idea.created_at,
      author: { id: idea.user_id, name: author?.name ?? null, email: author?.email ?? null },
    };
  }

  // ---------------- AI chat activity (counts only, never message content) ----------------

  async chatActivity(now = new Date()) {
    const since = windowStart(now);
    const weekAgo = new Date(now.getTime() - 7 * DAY_MS);
    const [total, recent, credit] = await Promise.all([
      prisma.chat_messages.count(),
      prisma.chat_messages.findMany({
        where: { timestamp: { gte: since } },
        select: { user_id: true, timestamp: true },
        take: 100000,
      }),
      this.deepseekCredit(),
    ]);

    const daily = emptyDays(since, () => ({ messages: 0, members: 0 }));
    const byDate = new Map(daily.map((day) => [day.date, { day, people: new Set<string>() }]));
    const perUser = new Map<string, number>();
    const activeThisWeek = new Set<string>();
    for (const row of recent) {
      const entry = byDate.get(dayKey(row.timestamp));
      if (entry) {
        entry.day.messages += 1;
        if (row.user_id) entry.people.add(row.user_id);
      }
      if (row.user_id) {
        perUser.set(row.user_id, (perUser.get(row.user_id) ?? 0) + 1);
        if (row.timestamp >= weekAgo) activeThisWeek.add(row.user_id);
      }
    }
    for (const { day, people } of byDate.values()) day.members = people.size;

    const topIds = [...perUser].sort((a, b) => b[1] - a[1]).slice(0, 10);
    const people = topIds.length
      ? await prisma.users.findMany({ where: { id: { in: topIds.map(([id]) => id) } }, select: { id: true, name: true, email: true } })
      : [];
    const personById = new Map(people.map((p) => [p.id, p]));

    return {
      totals: {
        messages: total,
        last30Days: recent.length,
        activeMembers7d: activeThisWeek.size,
      },
      daily,
      topMembers: topIds.map(([id, messages]) => ({
        id,
        name: personById.get(id)?.name ?? null,
        email: personById.get(id)?.email ?? null,
        messages,
      })),
      deepseek: credit,
    };
  }

  /** What's left on the DeepSeek account that powers the AI chat. */
  async deepseekCredit(): Promise<{ configured: boolean; available: boolean | null; balances: { currency: string; total: string }[]; error?: string }> {
    const key = this.config.get<string>('DEEPSEEK_API_KEY');
    if (!key) return { configured: false, available: null, balances: [] };
    try {
      const res = await fetch('https://api.deepseek.com/user/balance', {
        headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`DeepSeek answered ${res.status}`);
      const body: any = await res.json();
      return {
        configured: true,
        available: !!body.is_available,
        balances: (body.balance_infos ?? []).map((b: any) => ({ currency: String(b.currency), total: String(b.total_balance) })),
      };
    } catch (err: any) {
      this.logger.warn(`DeepSeek balance check failed: ${err?.message ?? err}`);
      return { configured: true, available: null, balances: [], error: 'Could not reach DeepSeek to check the credit' };
    }
  }

  // ---------------- Settings & health ----------------

  getSettings(): Promise<SiteSettings> {
    return getSettings();
  }

  updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
    return saveSettings(patch as Partial<SiteSettings>);
  }

  async health() {
    const started = Date.now();
    let database: 'connected' | 'error' = 'connected';
    try {
      await prisma.$queryRaw`SELECT 1`;
    } catch {
      database = 'error';
    }
    return {
      database,
      databaseResponseMs: Date.now() - started,
      uptimeSeconds: Math.round(process.uptime()),
      node: process.version,
      environment: process.env.NODE_ENV ?? 'development',
      aiConfigured: !!this.config.get<string>('DEEPSEEK_API_KEY'),
      owners: parseAdminEmails(process.env.ADMIN_EMAILS).length,
      checkedAt: new Date(),
    };
  }
}
