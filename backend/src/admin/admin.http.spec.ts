import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AuthModule } from '../auth/auth.module';
import { AdminModule } from './admin.module';
import { STATS_DAYS } from './admin.service';
import { configureApp } from '../app.setup';
import { prisma } from '../common/db';

type Row = Record<string, any>;
const DAY = 24 * 60 * 60 * 1000;
const pick = (row: Row, select?: Record<string, boolean>) =>
  select ? Object.fromEntries(Object.keys(select).filter((k) => select[k]).map((k) => [k, row[k]])) : row;

/**
 * The admin dashboard API over HTTP with the real guards and global setup.
 * Prisma is replaced by an in-memory store.
 */
describe('Admin HTTP API', () => {
  let app: NestFastifyApplication;
  let db: Record<string, Row[]>;
  const saved = process.env.ADMIN_EMAILS;

  const inject = (method: 'GET' | 'POST' | 'DELETE', url: string, token?: string, body?: unknown) =>
    app.inject({ method, url, payload: body as any, headers: token ? { authorization: `Bearer ${token}` } : {} });

  const join = async (email: string, name?: string) => {
    const res = await inject('POST', '/v1/auth/signup', undefined, { email, password: 'long-enough-password', name });
    expect(res.statusCode).toBe(201);
    return res.json() as { token: string; user: { id: string } };
  };

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.ADMIN_EMAILS = 'founder@example.com';
    const moduleRef = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }), AuthModule, AdminModule],
    }).compile();
    app = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
    configureApp(app);
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  afterAll(async () => {
    process.env.ADMIN_EMAILS = saved;
    await app.close();
  });

  beforeEach(() => {
    db = { users: [], ideas: [], chat_messages: [], agent_installs: [], capability_grants: [], approvals: [], audit_logs: [] };

    const matches = (row: Row, where: Row = {}) =>
      Object.entries(where).every(([key, cond]) => {
        if (cond && typeof cond === 'object' && !(cond instanceof Date)) {
          if ('gte' in cond) return row[key] >= cond.gte;
          if ('in' in cond) return cond.in.includes(row[key]);
          if ('equals' in cond) return String(row[key]).toLowerCase() === String(cond.equals).toLowerCase();
        }
        return row[key] === cond;
      });

    const u = prisma.users as any;
    const findUser = async (a: any) => pick(db.users.find((r) => matches(r, a.where)) ?? null as any, a?.select) ?? null;
    jest.spyOn(u, 'findUnique').mockImplementation(async (a: any) => {
      const row = db.users.find((r) => matches(r, a.where));
      return row ? pick(row, a.select) : null;
    });
    jest.spyOn(u, 'findFirst').mockImplementation(findUser);
    jest.spyOn(u, 'count').mockImplementation(async () => db.users.length);
    jest.spyOn(u, 'findMany').mockImplementation(async (a: any = {}) => {
      let rows = db.users.filter((r) => matches(r, a.where));
      if (a.orderBy?.created_at === 'desc') rows = [...rows].sort((x, y) => y.created_at - x.created_at);
      return rows.slice(0, a.take ?? rows.length).map((r) => pick(r, a.select));
    });
    jest.spyOn(u, 'create').mockImplementation(async (a: any) => {
      const row = { id: `user-${db.users.length + 1}`, name: null, created_at: new Date(), updated_at: new Date(), ...a.data };
      db.users.push(row);
      return row;
    });
    jest.spyOn(u, 'delete').mockImplementation(async (a: any) => {
      const row = db.users.find((r) => matches(r, a.where));
      db.users = db.users.filter((r) => r !== row);
      return row;
    });

    for (const table of ['ideas', 'chat_messages', 'agent_installs', 'capability_grants', 'approvals', 'audit_logs']) {
      const delegate = (prisma as any)[table];
      jest.spyOn(delegate, 'deleteMany').mockImplementation(async (a: any) => {
        const before = db[table].length;
        db[table] = db[table].filter((r) => !matches(r, a.where));
        return { count: before - db[table].length };
      });
      jest.spyOn(delegate, 'count').mockImplementation(async () => db[table].length);
    }
    jest.spyOn(prisma.ideas as any, 'findMany').mockImplementation(async (a: any = {}) =>
      db.ideas.filter((r) => matches(r, a.where)).map((r) => pick(r, a.select)));
    jest.spyOn(prisma.ideas as any, 'groupBy').mockImplementation(async () => {
      const counts = new Map<string, number>();
      for (const idea of db.ideas) counts.set(idea.user_id, (counts.get(idea.user_id) ?? 0) + 1);
      return [...counts].map(([user_id, n]) => ({ user_id, _count: { _all: n } }));
    });
    jest.spyOn(prisma as any, '$transaction').mockImplementation(async (ops: any) => Promise.all(ops));
  });

  afterEach(() => jest.restoreAllMocks());

  it('is closed to visitors and to members who are not the admin', async () => {
    const ada = await join('ada@example.com');
    for (const [method, url] of [['GET', '/v1/admin/stats'], ['GET', '/v1/admin/members'], ['DELETE', '/v1/admin/members/user-1']] as const) {
      expect((await inject(method, url)).statusCode).toBe(401);
      const res = await inject(method, url, ada.token);
      expect(res.statusCode).toBe(403);
      expect(res.json().message).toBe('Only the site admin can see this');
    }
    expect(db.users).toHaveLength(1);
  });

  it('counts members, ideas and chats, day by day for the last 30 days', async () => {
    const founder = await join('founder@example.com', 'Founder');
    await join('ada@example.com', 'Ada');
    const now = Date.now();
    db.users.push({ id: 'old', email: 'old@example.com', created_at: new Date(now - 3 * DAY) });
    db.users.push({ id: 'ancient', email: 'ancient@example.com', created_at: new Date(now - 90 * DAY) });
    db.ideas.push({ id: 'i1', user_id: 'old', created_at: new Date(now) });
    db.ideas.push({ id: 'i2', user_id: 'old', created_at: new Date(now - 10 * DAY) });
    db.chat_messages.push({ id: 'c1', user_id: 'old' });

    const res = await inject('GET', '/v1/admin/stats', founder.token);

    expect(res.statusCode).toBe(200);
    const stats = res.json();
    expect(stats.totals).toEqual({ members: 4, ideas: 2, chatMessages: 1 });
    expect(stats.last7Days).toEqual({ members: 3, ideas: 1 });
    expect(stats.daily).toHaveLength(STATS_DAYS);
    expect(stats.daily.reduce((s: number, d: any) => s + d.members, 0)).toBe(3); // the 90-day-old member is outside
    expect(stats.daily.at(-1)).toMatchObject({ date: new Date().toISOString().slice(0, 10), members: 2, ideas: 1 });
  });

  it('lists every member newest first, with idea counts and without passwords', async () => {
    const founder = await join('founder@example.com', 'Founder');
    db.users.push({ id: 'old', email: 'old@example.com', name: 'Old Timer', password_hash: 'x', created_at: new Date(Date.now() - DAY) });
    db.ideas.push({ id: 'i1', user_id: 'old' }, { id: 'i2', user_id: 'old' });

    const res = await inject('GET', '/v1/admin/members', founder.token);

    expect(res.statusCode).toBe(200);
    const members = res.json();
    expect(members.map((m: any) => m.email)).toEqual(['founder@example.com', 'old@example.com']);
    expect(members[0]).toMatchObject({ name: 'Founder', ideas: 0, isAdmin: true });
    expect(members[1]).toMatchObject({ name: 'Old Timer', ideas: 2, isAdmin: false });
    expect(JSON.stringify(members)).not.toContain('password');
  });

  it("removes a member and all of their data, and nobody else's", async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    for (const table of ['ideas', 'chat_messages', 'agent_installs', 'capability_grants', 'approvals', 'audit_logs']) {
      db[table].push({ id: `${table}-ada`, user_id: ada.user.id }, { id: `${table}-bob`, user_id: bob.user.id });
    }

    const res = await inject('DELETE', `/v1/admin/members/${ada.user.id}`, founder.token);

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      message: 'Member removed',
      removed: { ideas: 1, chatMessages: 1, agentInstalls: 1, capabilityGrants: 1, approvals: 1, auditLogs: 1 },
    });
    expect(db.users.map((r) => r.email)).toEqual(['founder@example.com', 'bob@example.com']);
    for (const table of ['ideas', 'chat_messages', 'agent_installs', 'capability_grants', 'approvals', 'audit_logs']) {
      expect(db[table].map((r) => r.user_id)).toEqual([bob.user.id]);
    }
    // The removed member's sign-in no longer works.
    expect((await inject('GET', '/v1/auth/me', ada.token)).statusCode).toBe(401);
  });

  it('protects admin accounts and explains unknown members', async () => {
    const founder = await join('founder@example.com');

    const self = await inject('DELETE', `/v1/admin/members/${founder.user.id}`, founder.token);
    expect(self.statusCode).toBe(400);
    expect(self.json().message).toMatch(/Admin accounts can't be removed here/);

    const missing = await inject('DELETE', '/v1/admin/members/nobody', founder.token);
    expect(missing.statusCode).toBe(404);
    expect(missing.json().message).toBe('Member not found');
    expect(db.users).toHaveLength(1);
  });
});
