import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AuthModule } from '../auth/auth.module';
import { IdeasModule } from '../ideas/ideas.module';
import { AdminModule } from './admin.module';
import { STATS_DAYS } from './admin.service';
import { configureApp } from '../app.setup';
import { prisma } from '../common/db';

type Row = Record<string, any>;
const DAY = 24 * 60 * 60 * 1000;
const TABLES = ['users', 'ideas', 'chat_messages', 'agent_installs', 'capability_grants', 'approvals', 'audit_logs', 'site_settings'];
const DEFAULTS: Record<string, () => Row> = {
  users: () => ({ name: null, role: 'member', suspended_at: null, created_at: new Date(), updated_at: new Date() }),
  ideas: () => ({ details: null, status: 'new', starred: false, admin_reply: null, replied_at: null, created_at: new Date() }),
  site_settings: () => ({ updated_at: new Date() }),
};

const pick = (row: Row | undefined, select?: Record<string, boolean>) =>
  !row ? null : select ? Object.fromEntries(Object.keys(select).filter((k) => select[k]).map((k) => [k, row[k]])) : { ...row };

function matches(row: Row, where: Row = {}): boolean {
  return Object.entries(where).every(([key, cond]) => {
    if (key === 'NOT') return !matches(row, cond);
    if (cond && typeof cond === 'object' && !(cond instanceof Date)) {
      if ('gte' in cond) return row[key] >= cond.gte;
      if ('in' in cond) return cond.in.includes(row[key]);
      if ('equals' in cond) return String(row[key]).toLowerCase() === String(cond.equals).toLowerCase();
      if ('not' in cond) return cond.not === null ? row[key] != null : row[key] !== cond.not;
    }
    return (row[key] ?? null) === cond;
  });
}

/** An in-memory stand-in for the Prisma calls the auth, ideas and admin code make. */
function fakeDatabase(db: Record<string, Row[]>) {
  let seq = 0;
  for (const table of TABLES) {
    const d = (prisma as any)[table];
    const rows = (where?: Row) => db[table].filter((r) => matches(r, where));
    const ordered = (a: any = {}) => {
      let list = rows(a.where);
      const [[field, dir] = []] = Object.entries(a.orderBy ?? {}) as any;
      if (field) list = [...list].sort((x, y) => (dir === 'desc' ? y[field] - x[field] : x[field] - y[field]));
      return list.slice(0, a.take ?? list.length);
    };
    const mock = (name: string, fn: (...args: any[]) => any) => jest.spyOn(d, name).mockImplementation(async (...args: any[]) => fn(...args));
    const create = (data: Row) => {
      const row = { id: `${table}-${++seq}`, ...(DEFAULTS[table]?.() ?? {}), ...data };
      db[table].push(row);
      return row;
    };
    const update = (a: any) => {
      const row = rows(a.where)[0];
      if (!row) throw new Error(`No ${table} row to update`);
      Object.assign(row, a.data);
      return pick(row, a.select);
    };
    mock('findUnique', (a: any) => pick(rows(a.where)[0], a.select));
    mock('findFirst', (a: any = {}) => pick(ordered(a)[0], a.select));
    mock('findMany', (a: any = {}) => ordered(a).map((r) => pick(r, a.select)));
    mock('count', (a: any = {}) => rows(a.where).length);
    mock('create', (a: any) => pick(create(a.data), a.select));
    mock('update', update);
    mock('upsert', (a: any) => (rows(a.where)[0] ? update({ where: a.where, data: a.update }) : create(a.create)));
    mock('delete', (a: any) => {
      const row = rows(a.where)[0];
      db[table] = db[table].filter((r) => r !== row);
      return row;
    });
    mock('deleteMany', (a: any = {}) => {
      const before = db[table].length;
      db[table] = db[table].filter((r) => !matches(r, a.where));
      return { count: before - db[table].length };
    });
    mock('groupBy', (a: any) => {
      const counts = new Map<string, number>();
      for (const r of rows(a.where)) counts.set(r[a.by[0]], (counts.get(r[a.by[0]]) ?? 0) + 1);
      return [...counts].map(([k, n]) => ({ [a.by[0]]: k, _count: { _all: n } }));
    });
  }
  jest.spyOn(prisma as any, '$transaction').mockImplementation(async (ops: any) => Promise.all(ops));
  jest.spyOn(prisma as any, '$queryRaw').mockImplementation(async () => [{ '?column?': 1 }]);
}

/** The admin panel API over HTTP with the real guards and global setup. */
describe('Admin HTTP API', () => {
  let app: NestFastifyApplication;
  let db: Record<string, Row[]>;
  const saved = { admins: process.env.ADMIN_EMAILS, deepseek: process.env.DEEPSEEK_API_KEY };

  const inject = (method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE', url: string, token?: string, body?: unknown) =>
    app.inject({ method, url, payload: body as any, headers: token ? { authorization: `Bearer ${token}` } : {} });

  const join = async (email: string, name?: string) => {
    const res = await inject('POST', '/v1/auth/signup', undefined, { email, password: 'long-enough-password', name });
    expect(res.statusCode).toBe(201);
    return res.json() as { token: string; user: { id: string } };
  };

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.ADMIN_EMAILS = 'founder@example.com';
    delete process.env.DEEPSEEK_API_KEY;
    const moduleRef = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }), AuthModule, IdeasModule, AdminModule],
    }).compile();
    app = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
    configureApp(app);
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  afterAll(async () => {
    process.env.ADMIN_EMAILS = saved.admins;
    if (saved.deepseek !== undefined) process.env.DEEPSEEK_API_KEY = saved.deepseek;
    await app.close();
  });

  beforeEach(() => {
    db = Object.fromEntries(TABLES.map((t) => [t, []]));
    fakeDatabase(db);
  });

  afterEach(() => jest.restoreAllMocks());

  it('is closed to visitors and to members who are not admins', async () => {
    const ada = await join('ada@example.com');
    const routes = [
      ['GET', '/v1/admin/stats'], ['GET', '/v1/admin/members'], ['GET', `/v1/admin/members/${ada.user.id}`],
      ['PATCH', `/v1/admin/members/${ada.user.id}`], ['POST', `/v1/admin/members/${ada.user.id}/reset-password`],
      ['DELETE', `/v1/admin/members/${ada.user.id}`], ['GET', '/v1/admin/ideas'], ['PATCH', '/v1/admin/ideas/x'],
      ['DELETE', '/v1/admin/ideas/x'], ['GET', '/v1/admin/chats'], ['GET', '/v1/admin/settings'],
      ['PUT', '/v1/admin/settings'], ['GET', '/v1/admin/health'],
    ] as const;
    for (const [method, url] of routes) {
      expect((await inject(method, url, undefined, {})).statusCode).toBe(401);
      const res = await inject(method, url, ada.token, { role: 'admin' });
      expect(res.statusCode).toBe(403);
      expect(res.json().message).toBe('Only the site admin can see this');
    }
    expect(db.users[0].role).toBe('member');
  });

  it('counts members, ideas and chats, day by day for the last 30 days', async () => {
    const founder = await join('founder@example.com', 'Founder');
    await join('ada@example.com', 'Ada');
    const now = Date.now();
    db.users.push({ id: 'old', email: 'old@example.com', created_at: new Date(now - 3 * DAY), suspended_at: new Date() });
    db.users.push({ id: 'ancient', email: 'ancient@example.com', created_at: new Date(now - 90 * DAY) });
    db.ideas.push({ id: 'i1', user_id: 'old', status: 'new', created_at: new Date(now) });
    db.ideas.push({ id: 'i2', user_id: 'old', status: 'done', created_at: new Date(now - 10 * DAY) });
    db.chat_messages.push({ id: 'c1', user_id: 'old', timestamp: new Date() });

    const res = await inject('GET', '/v1/admin/stats', founder.token);

    expect(res.statusCode).toBe(200);
    const stats = res.json();
    expect(stats.totals).toEqual({ members: 4, ideas: 2, chatMessages: 1, suspended: 1, newIdeas: 1 });
    expect(stats.today).toEqual({ members: 2, ideas: 1 });
    expect(stats.last7Days).toEqual({ members: 3, ideas: 1 });
    expect(stats.daily).toHaveLength(STATS_DAYS);
    expect(stats.daily.reduce((s: number, d: any) => s + d.members, 0)).toBe(3); // the 90-day-old member is outside
  });

  it('lists members newest first, and shows one member with their ideas but never their password', async () => {
    const founder = await join('founder@example.com', 'Founder');
    db.users.push({ id: 'old', email: 'old@example.com', name: 'Old Timer', role: 'member', password_hash: 'x', created_at: new Date(Date.now() - DAY) });
    db.ideas.push({ id: 'i1', user_id: 'old', title: 'Voice first', status: 'planned', created_at: new Date() }, { id: 'i2', user_id: 'old', title: 'Offline', created_at: new Date() });
    db.chat_messages.push({ id: 'c1', user_id: 'old', message: 'PRIVATE TEXT', response: 'PRIVATE ANSWER', timestamp: new Date() });

    const list = (await inject('GET', '/v1/admin/members', founder.token)).json();
    expect(list.map((m: any) => m.email)).toEqual(['founder@example.com', 'old@example.com']);
    expect(list[0]).toMatchObject({ name: 'Founder', ideas: 0, isAdmin: true, isOwner: true, suspended: false });
    expect(list[1]).toMatchObject({ name: 'Old Timer', ideas: 2, isAdmin: false, isOwner: false });

    const res = await inject('GET', '/v1/admin/members/old', founder.token);
    expect(res.statusCode).toBe(200);
    const profile = res.json();
    expect(profile).toMatchObject({ email: 'old@example.com', ideas: 2, chat: { messages: 1 } });
    expect(profile.ideaList.map((i: any) => i.title).sort()).toEqual(['Offline', 'Voice first']);
    const text = JSON.stringify([list, profile]);
    expect(text).not.toContain('password');
    expect(text).not.toContain('PRIVATE');
    expect((await inject('GET', '/v1/admin/members/nobody', founder.token)).statusCode).toBe(404);
  });

  it('edits a name and email, and refuses an email someone else uses', async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com', 'Ada');
    await join('bob@example.com');

    const ok = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { name: '  Ada Lovelace ', email: 'ADA.L@Example.com' });
    expect(ok.statusCode).toBe(200);
    expect(ok.json()).toMatchObject({ name: 'Ada Lovelace', email: 'ada.l@example.com' });
    // She can sign in with the new email.
    const login = await inject('POST', '/v1/auth/login', undefined, { email: 'ada.l@example.com', password: 'long-enough-password' });
    expect(login.statusCode).toBe(201);

    const taken = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { email: 'bob@example.com' });
    expect(taken.statusCode).toBe(409);
    const bad = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { email: 'not-an-email' });
    expect(bad.statusCode).toBe(400);
    process.env.ADMIN_EMAILS = 'founder@example.com, future-owner@example.com';
    const ownerEmail = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { email: 'future-owner@example.com' });
    process.env.ADMIN_EMAILS = 'founder@example.com';
    expect(ownerEmail.json().code).toBe('OWNER_EMAIL');
    const unknownField = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { password_hash: 'x' });
    expect(unknownField.statusCode).toBe(400);
  });

  it('suspends a member: they are signed out and cannot sign in until unsuspended', async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com');

    const res = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { suspended: true });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ suspended: true });

    expect((await inject('GET', '/v1/auth/me', ada.token)).statusCode).toBe(401);
    const login = await inject('POST', '/v1/auth/login', undefined, { email: 'ada@example.com', password: 'long-enough-password' });
    expect(login.statusCode).toBe(403);
    expect(login.json().message).toMatch(/suspended/);
    // A wrong password still says only "invalid", so suspension isn't revealed to strangers.
    const wrong = await inject('POST', '/v1/auth/login', undefined, { email: 'ada@example.com', password: 'wrong-password-123' });
    expect(wrong.statusCode).toBe(401);

    await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { suspended: false });
    expect((await inject('GET', '/v1/auth/me', ada.token)).statusCode).toBe(200);
  });

  it('makes a member an admin, who then gets into the panel; owners and yourself are protected', async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com');

    const promote = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { role: 'admin' });
    expect(promote.json()).toMatchObject({ role: 'admin', isAdmin: true, isOwner: false });
    expect((await inject('GET', '/v1/admin/stats', ada.token)).statusCode).toBe(200);
    expect((await inject('GET', '/v1/auth/me', ada.token)).json()).toMatchObject({ isAdmin: true, isOwner: false });

    // A promoted admin can't demote, suspend or remove the owner, or demote themselves.
    for (const body of [{ role: 'member' }, { suspended: true }]) {
      const res = await inject('PATCH', `/v1/admin/members/${founder.user.id}`, ada.token, body);
      expect(res.statusCode).toBe(400);
      expect(res.json().code).toBe('OWNER_ACCOUNT');
    }
    expect((await inject('DELETE', `/v1/admin/members/${founder.user.id}`, ada.token)).statusCode).toBe(400);
    const selfDemote = await inject('PATCH', `/v1/admin/members/${ada.user.id}`, ada.token, { role: 'member' });
    expect(selfDemote.json().code).toBe('SELF_ACTION');
    // Admins must be made members before they can be removed.
    expect((await inject('DELETE', `/v1/admin/members/${ada.user.id}`, founder.token)).json().code).toBe('ADMIN_ACCOUNT');

    await inject('PATCH', `/v1/admin/members/${ada.user.id}`, founder.token, { role: 'member' });
    expect((await inject('GET', '/v1/admin/stats', ada.token)).statusCode).toBe(403);
  });

  it('resets a password to a one-time temporary password', async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com');

    const res = await inject('POST', `/v1/admin/members/${ada.user.id}/reset-password`, founder.token);
    expect(res.statusCode).toBe(201);
    const { temporaryPassword } = res.json();
    expect(temporaryPassword).toMatch(/^[A-Za-z0-9_-]{12}$/);
    expect(db.users.find((u) => u.id === ada.user.id)!.password_hash).not.toContain(temporaryPassword);

    const oldLogin = await inject('POST', '/v1/auth/login', undefined, { email: 'ada@example.com', password: 'long-enough-password' });
    expect(oldLogin.statusCode).toBe(401);
    const newLogin = await inject('POST', '/v1/auth/login', undefined, { email: 'ada@example.com', password: temporaryPassword });
    expect(newLogin.statusCode).toBe(201);

    expect((await inject('POST', `/v1/admin/members/${founder.user.id}/reset-password`, founder.token)).statusCode).toBe(400);
  });

  it("removes a member and all of their data, and nobody else's", async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    const owned = ['ideas', 'chat_messages', 'agent_installs', 'capability_grants', 'approvals', 'audit_logs'];
    for (const table of owned) {
      db[table].push({ id: `${table}-ada`, user_id: ada.user.id }, { id: `${table}-bob`, user_id: bob.user.id });
    }

    const res = await inject('DELETE', `/v1/admin/members/${ada.user.id}`, founder.token);

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      message: 'Member removed',
      removed: { ideas: 1, chatMessages: 1, agentInstalls: 1, capabilityGrants: 1, approvals: 1, auditLogs: 1 },
    });
    expect(db.users.map((r) => r.email)).toEqual(['founder@example.com', 'bob@example.com']);
    for (const table of owned) expect(db[table].map((r) => r.user_id)).toEqual([bob.user.id]);
    expect((await inject('GET', '/v1/auth/me', ada.token)).statusCode).toBe(401);
    expect((await inject('DELETE', '/v1/admin/members/nobody', founder.token)).statusCode).toBe(404);
  });

  it('reviews ideas: status, star, reply the member can read, and delete', async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com', 'Ada');
    const shared = await inject('POST', '/v1/ideas', ada.token, { title: 'Let the OS book my rides' });
    expect(shared.statusCode).toBe(201);
    const ideaId = shared.json().id;

    const list = (await inject('GET', '/v1/admin/ideas', founder.token)).json();
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ status: 'new', starred: false, author: { name: 'Ada', email: 'ada@example.com' } });

    const update = await inject('PATCH', `/v1/admin/ideas/${ideaId}`, founder.token, { status: 'planned', starred: true, reply: '  Love it, on the roadmap. ' });
    expect(update.statusCode).toBe(200);
    expect(update.json()).toMatchObject({ status: 'planned', starred: true, admin_reply: 'Love it, on the roadmap.' });
    expect(update.json().replied_at).toBeTruthy();

    // The member sees the status and the reply in their own list, but not the star.
    const mine = (await inject('GET', '/v1/ideas/mine', ada.token)).json();
    const own = (mine.ideas ?? mine)[0];
    expect(own).toMatchObject({ status: 'planned', admin_reply: 'Love it, on the roadmap.' });
    expect(own).not.toHaveProperty('starred');

    const clear = await inject('PATCH', `/v1/admin/ideas/${ideaId}`, founder.token, { reply: '' });
    expect(clear.json()).toMatchObject({ admin_reply: null, replied_at: null });
    expect((await inject('PATCH', `/v1/admin/ideas/${ideaId}`, founder.token, { status: 'maybe' })).statusCode).toBe(400);

    expect((await inject('DELETE', `/v1/admin/ideas/${ideaId}`, founder.token)).statusCode).toBe(200);
    expect(db.ideas).toHaveLength(0);
    expect((await inject('DELETE', `/v1/admin/ideas/${ideaId}`, founder.token)).statusCode).toBe(404);
  });

  it('shows chat activity as counts only, never what anyone wrote', async () => {
    const founder = await join('founder@example.com');
    const ada = await join('ada@example.com', 'Ada');
    const now = Date.now();
    for (let i = 0; i < 3; i++) db.chat_messages.push({ id: `a${i}`, user_id: ada.user.id, message: 'SECRET QUESTION', response: 'SECRET ANSWER', timestamp: new Date(now - i * 1000) });
    db.chat_messages.push({ id: 'old', user_id: founder.user.id, message: 'SECRET', response: 'SECRET', timestamp: new Date(now - 10 * DAY) });
    db.chat_messages.push({ id: 'ancient', user_id: founder.user.id, message: 'SECRET', response: 'SECRET', timestamp: new Date(now - 60 * DAY) });

    const res = await inject('GET', '/v1/admin/chats', founder.token);

    expect(res.statusCode).toBe(200);
    const chats = res.json();
    expect(chats.totals).toEqual({ messages: 5, last30Days: 4, activeMembers7d: 1 });
    expect(chats.daily).toHaveLength(STATS_DAYS);
    expect(chats.daily.at(-1)).toMatchObject({ messages: 3, members: 1 });
    expect(chats.topMembers[0]).toMatchObject({ id: ada.user.id, name: 'Ada', messages: 3 });
    expect(chats.deepseek).toEqual({ configured: false, available: null, balances: [] });
    expect(JSON.stringify(chats)).not.toContain('SECRET');
  });

  it('saves settings: the public announcement and the sign-up switch', async () => {
    const founder = await join('founder@example.com');

    expect((await inject('GET', '/v1/site')).json()).toEqual({ announcement: null, signupsOpen: true });

    const saved = await inject('PUT', '/v1/admin/settings', founder.token, {
      announcement: { text: ' Beta sign-ups open in January ', active: true, tone: 'success' },
      signupsOpen: false,
    });
    expect(saved.statusCode).toBe(200);
    expect(saved.json()).toEqual({ announcement: { text: 'Beta sign-ups open in January', active: true, tone: 'success' }, signupsOpen: false });

    expect((await inject('GET', '/v1/site')).json()).toEqual({
      announcement: { text: 'Beta sign-ups open in January', active: true, tone: 'success' },
      signupsOpen: false,
    });

    const blocked = await inject('POST', '/v1/auth/signup', undefined, { email: 'new@example.com', password: 'long-enough-password' });
    expect(blocked.statusCode).toBe(403);
    expect(blocked.json().message).toMatch(/Sign-ups are paused/);
    // Existing members can still sign in.
    expect((await inject('POST', '/v1/auth/login', undefined, { email: 'founder@example.com', password: 'long-enough-password' })).statusCode).toBe(201);

    // Turning the banner off hides it, but keeps the text for next time.
    await inject('PUT', '/v1/admin/settings', founder.token, { announcement: { active: false }, signupsOpen: true });
    expect((await inject('GET', '/v1/site')).json()).toEqual({ announcement: null, signupsOpen: true });
    expect((await inject('GET', '/v1/admin/settings', founder.token)).json().announcement.text).toBe('Beta sign-ups open in January');
    await join('new@example.com');

    expect((await inject('PUT', '/v1/admin/settings', founder.token, { announcement: { text: 'x'.repeat(281) } })).statusCode).toBe(400);
  });

  it('reports system health', async () => {
    const founder = await join('founder@example.com');
    const res = await inject('GET', '/v1/admin/health', founder.token);
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ database: 'connected', aiConfigured: false, owners: 1 });
  });
});
