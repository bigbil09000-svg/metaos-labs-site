import { HttpStatus, Injectable } from '@nestjs/common';
import { prisma } from '../common/db';
import { AppError, NotFoundError } from '../common/errors';
import type { IdeaDto } from '../common/schemas';

/** Plenty for a real member, but stops a script from flooding the table. */
export const MAX_IDEAS_PER_DAY = 10;

const ownIdeaFields = {
  id: true,
  title: true,
  details: true,
  status: true,
  admin_reply: true,
  replied_at: true,
  created_at: true,
} as const;

/**
 * Ideas members share for building the first full AI mobile OS.
 * They are private: a member only ever sees their own; the admin sees all.
 */
@Injectable()
export class IdeasService {
  async create(userId: string, idea: IdeaDto) {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const sharedToday = await prisma.ideas.count({
      where: { user_id: userId, created_at: { gte: since } },
    });
    if (sharedToday >= MAX_IDEAS_PER_DAY) {
      throw new AppError(
        HttpStatus.TOO_MANY_REQUESTS,
        `You can share up to ${MAX_IDEAS_PER_DAY} ideas a day. Please come back tomorrow!`,
        'TOO_MANY_IDEAS',
      );
    }

    return prisma.ideas.create({
      data: { user_id: userId, title: idea.title, details: idea.details ?? null },
      select: ownIdeaFields,
    });
  }

  listMine(userId: string) {
    return prisma.ideas.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
      select: ownIdeaFields,
    });
  }

  async removeMine(userId: string, id: string) {
    const { count } = await prisma.ideas.deleteMany({ where: { id, user_id: userId } });
    if (count === 0) {
      throw new NotFoundError('Idea not found');
    }
    return { message: 'Idea deleted' };
  }

  /** Everyone's ideas with who shared them, newest first (admin only). */
  async listAll(limit = 1000) {
    const ideas = await prisma.ideas.findMany({
      orderBy: { created_at: 'desc' },
      take: limit,
    });

    const authorIds = [...new Set(ideas.map((idea) => idea.user_id))];
    const authors = authorIds.length
      ? await prisma.users.findMany({
          where: { id: { in: authorIds } },
          select: { id: true, name: true, email: true },
        })
      : [];
    const byId = new Map(authors.map((author) => [author.id, author]));

    return ideas.map((idea) => ({
      id: idea.id,
      title: idea.title,
      details: idea.details,
      created_at: idea.created_at,
      author: {
        name: byId.get(idea.user_id)?.name ?? null,
        email: byId.get(idea.user_id)?.email ?? null,
      },
    }));
  }
}
