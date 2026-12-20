import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AuthModule } from '../auth/auth.module';
import { IdeasModule } from './ideas.module';
import { MAX_IDEAS_PER_DAY } from './ideas.service';
import { configureApp } from '../app.setup';
import { parseAdminEmails } from '../common/admin';
import { prisma } from '../common/db';

type StoredUser = {
  id: string;
  email: string;
  password_hash: string;
  name: string | null;
  created_at: Date;
  updated_at: Date;
};

type StoredIdea = {
  id: string;
  user_id: string;
  title: string;
  details: string | null;
  created_at: Date;
};

// Returns only the selected fields, like Prisma's `select`.
const pick = <T extends Record<string, any>>(row: T, select?: Record<string, boolean>) =>
  select ? Object.fromEntries(Object.keys(select).filter((k) => select[k]).map((k) => [k, row[k]])) : row;

/**
 * Ideas over HTTP with the real controller, service, guards and global setup.
 * Prisma is replaced by an in-memory store.
 */
describe('Ideas HTTP API', () => {
  let app: NestFastifyApplication;
  let users: StoredUser[];
  let ideas: StoredIdea[];
  let clock: number;
  const savedAdminEmails = process.env.ADMIN_EMAILS;

  const inject = (method: 'GET' | 'POST' | 'DELETE', url: string, token?: string, body?: unknown) =>
    app.inject({
      method,
      url,
      payload: body as any,
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });

  const join = async (email: string, name?: string) => {
    const res = await inject('POST', '/v1/auth/signup', undefined, {
      email,
      password: 'long-enough-password',
      name,
    });
    expect(res.statusCode).toBe(201);
    return res.json() as { token: string; user: { id: string; isAdmin: boolean } };
  };

  const share = (token: string, body: unknown) => inject('POST', '/v1/ideas', token, body);

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.ADMIN_EMAILS = '  Founder@Example.com , other-admin@example.com';

    const moduleRef = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }), AuthModule, IdeasModule],
    }).compile();

    app = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
    configureApp(app);
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  afterAll(async () => {
    process.env.ADMIN_EMAILS = savedAdminEmails;
    await app.close();
  });

  beforeEach(() => {
    users = [];
    ideas = [];
    clock = Date.now();

    const findUser = (where: any) => {
      if (where.id !== undefined) return users.find((u) => u.id === where.id) ?? null;
      const wanted = String(where.email?.equals ?? where.email).toLowerCase();
      return users.find((u) => u.email.toLowerCase() === wanted) ?? null;
    };
    jest.spyOn(prisma.users, 'findFirst').mockImplementation((async (a: any) => findUser(a.where)) as any);
    jest.spyOn(prisma.users, 'findUnique').mockImplementation((async (a: any) => findUser(a.where)) as any);
    jest.spyOn(prisma.users, 'findMany').mockImplementation((async (a: any) =>
      users.filter((u) => a.where.id.in.includes(u.id)).map((u) => pick(u, a.select))) as any);
    jest.spyOn(prisma.users, 'create').mockImplementation((async (a: any) => {
      const user: StoredUser = {
        id: `user-${users.length + 1}`,
        email: a.data.email,
        password_hash: a.data.password_hash,
        name: a.data.name ?? null,
        created_at: new Date(),
        updated_at: new Date(),
      };
      users.push(user);
      return user;
    }) as any);

    const matches = (idea: StoredIdea, where: any = {}) =>
      (where.id === undefined || idea.id === where.id) &&
      (where.user_id === undefined || idea.user_id === where.user_id) &&
      (where.created_at?.gte === undefined || idea.created_at >= where.created_at.gte);

    jest.spyOn(prisma.ideas, 'count').mockImplementation((async (a: any) =>
      ideas.filter((i) => matches(i, a.where)).length) as any);
    jest.spyOn(prisma.ideas, 'create').mockImplementation((async (a: any) => {
      clock += 1000;
      const idea: StoredIdea = { id: `idea-${ideas.length + 1}`, created_at: new Date(clock), ...a.data };
      ideas.push(idea);
      return pick(idea, a.select);
    }) as any);
    jest.spyOn(prisma.ideas, 'findMany').mockImplementation((async (a: any) =>
      ideas
        .filter((i) => matches(i, a.where))
        .sort((x, y) => y.created_at.getTime() - x.created_at.getTime())
        .slice(0, a.take ?? ideas.length)
        .map((i) => pick(i, a.select))) as any);
    jest.spyOn(prisma.ideas, 'deleteMany').mockImplementation((async (a: any) => {
      const before = ideas.length;
      ideas = ideas.filter((i) => !matches(i, a.where));
      return { count: before - ideas.length };
    }) as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('lets a member share an idea, trimmed and saved under their account', async () => {
    const ada = await join('ada@example.com', 'Ada');

    const res = await share(ada.token, {
      title: '  Voice-first home screen ',
      details: ' Replace the app grid with one conversation. ',
    });

    expect(res.statusCode).toBe(201);
    expect(res.json()).toMatchObject({
      title: 'Voice-first home screen',
      details: 'Replace the app grid with one conversation.',
    });
    expect(res.json().user_id).toBeUndefined();
    expect(ideas).toEqual([expect.objectContaining({ user_id: ada.user.id })]);
  });

  it('accepts an idea without details', async () => {
    const ada = await join('ada@example.com');

    const res = await share(ada.token, { title: 'Offline AI that works without signal', details: '   ' });

    expect(res.statusCode).toBe(201);
    expect(res.json().details).toBeNull();
  });

  it('explains what is wrong with an invalid idea', async () => {
    const ada = await join('ada@example.com');

    const missing = await share(ada.token, {});
    expect(missing.statusCode).toBe(400);
    expect(missing.json().message).toBe('Please give your idea a short title');

    const short = await share(ada.token, { title: ' Hi ' });
    expect(short.statusCode).toBe(400);
    expect(short.json().message).toBe('Please give your idea a short title (at least 3 characters)');

    const long = await share(ada.token, { title: 'A good title', details: 'x'.repeat(2001) });
    expect(long.statusCode).toBe(400);
    expect(long.json().message).toBe('The details can be at most 2000 characters');

    expect(ideas).toHaveLength(0);
  });

  it("shows members only their own ideas, newest first", async () => {
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    await share(ada.token, { title: 'Ada first idea' });
    await share(bob.token, { title: 'Bob idea' });
    await share(ada.token, { title: 'Ada second idea' });

    const res = await inject('GET', '/v1/ideas/mine', ada.token);

    expect(res.statusCode).toBe(200);
    expect(res.json().map((i: StoredIdea) => i.title)).toEqual(['Ada second idea', 'Ada first idea']);
  });

  it("lets a member delete their own idea but not someone else's", async () => {
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    const adaIdea = (await share(ada.token, { title: 'Ada idea' })).json();

    const byBob = await inject('DELETE', `/v1/ideas/${adaIdea.id}`, bob.token);
    expect(byBob.statusCode).toBe(404);
    expect(ideas).toHaveLength(1);

    const byAda = await inject('DELETE', `/v1/ideas/${adaIdea.id}`, ada.token);
    expect(byAda.statusCode).toBe(200);
    expect(ideas).toHaveLength(0);
  });

  it("lets only the admin read everyone's ideas, with who shared them", async () => {
    const founder = await join('founder@example.com', 'Founder');
    const ada = await join('ada@example.com', 'Ada');
    const bob = await join('bob@example.com');
    await share(ada.token, { title: 'Ada idea', details: 'More about it' });
    await share(bob.token, { title: 'Bob idea' });

    const asMember = await inject('GET', '/v1/ideas', ada.token);
    expect(asMember.statusCode).toBe(403);
    expect(asMember.json().message).toBe('Only the site admin can see this');

    const asAdmin = await inject('GET', '/v1/ideas', founder.token);
    expect(asAdmin.statusCode).toBe(200);
    expect(asAdmin.json()).toEqual([
      expect.objectContaining({ title: 'Bob idea', details: null, author: { name: null, email: 'bob@example.com' } }),
      expect.objectContaining({ title: 'Ada idea', details: 'More about it', author: { name: 'Ada', email: 'ada@example.com' } }),
    ]);
  });

  it('tells the site which member is the admin (email in any case)', async () => {
    const founder = await join('FOUNDER@example.com');
    const ada = await join('ada@example.com');

    expect(founder.user.isAdmin).toBe(true);
    expect(ada.user.isAdmin).toBe(false);

    const me = await inject('GET', '/v1/auth/me', founder.token);
    expect(me.json()).toMatchObject({ email: 'founder@example.com', isAdmin: true });

    const login = await inject('POST', '/v1/auth/login', undefined, {
      email: 'ada@example.com',
      password: 'long-enough-password',
    });
    expect(login.json().user.isAdmin).toBe(false);
  });

  it(`allows at most ${MAX_IDEAS_PER_DAY} ideas per member per day`, async () => {
    const ada = await join('ada@example.com');
    for (let n = 1; n <= MAX_IDEAS_PER_DAY; n++) {
      expect((await share(ada.token, { title: `Idea number ${n}` })).statusCode).toBe(201);
    }

    const res = await share(ada.token, { title: 'One too many' });

    expect(res.statusCode).toBe(429);
    expect(res.json().message).toContain('Please come back tomorrow');
    expect(ideas).toHaveLength(MAX_IDEAS_PER_DAY);
  });

  it('requires a signed-in member', async () => {
    expect((await share('not-a-real-token', { title: 'Anonymous idea' })).statusCode).toBe(401);
    expect((await inject('GET', '/v1/ideas/mine')).statusCode).toBe(401);
    expect((await inject('DELETE', '/v1/ideas/idea-1')).statusCode).toBe(401);
    expect((await inject('GET', '/v1/ideas')).statusCode).toBe(401);
  });
});

describe('parseAdminEmails', () => {
  it('reads a comma-separated list, trimmed and lowercased', () => {
    expect(parseAdminEmails(' Founder@Example.com, ,second@EXAMPLE.com ')).toEqual([
      'founder@example.com',
      'second@example.com',
    ]);
  });

  it('means "no admins" when unset', () => {
    expect(parseAdminEmails(undefined)).toEqual([]);
    expect(parseAdminEmails('')).toEqual([]);
  });
});
