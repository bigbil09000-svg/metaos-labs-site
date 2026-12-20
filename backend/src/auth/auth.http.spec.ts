import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { Prisma } from '@prisma/client';
import { AuthModule } from './auth.module';
import { configureApp, parseCorsOrigins } from '../app.setup';
import { prisma } from '../common/db';

type StoredUser = {
  id: string;
  email: string;
  password_hash: string;
  name: string | null;
  created_at: Date;
  updated_at: Date;
};

/**
 * Exercises the auth endpoints over HTTP with the same global setup as the real
 * server (exception filter, CORS, /v1 prefix). Prisma is replaced by an in-memory store.
 */
describe('Auth HTTP API', () => {
  let app: NestFastifyApplication;
  let users: StoredUser[];

  const inject = (options: {
    method: 'GET' | 'POST' | 'OPTIONS';
    url: string;
    body?: unknown;
    headers?: Record<string, string>;
  }) =>
    app.inject({
      method: options.method,
      url: options.url,
      payload: options.body as any,
      headers: options.headers,
    });

  const signup = (body: unknown) =>
    inject({ method: 'POST', url: '/v1/auth/signup', body });

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.CORS_ORIGIN = 'https://metaoslabs.com, https://www.metaoslabs.com/';

    const moduleRef = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }), AuthModule],
    }).compile();

    app = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
    configureApp(app);
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  afterAll(async () => {
    await app.close();
  });

  // Mimics Postgres: exact email match, unless Prisma's `mode: 'insensitive'` is used.
  const findByWhere = (where: any): StoredUser | null => {
    if (where.id !== undefined) return users.find((u) => u.id === where.id) ?? null;
    const filter = where.email;
    if (typeof filter === 'string') return users.find((u) => u.email === filter) ?? null;
    const wanted = String(filter.equals);
    return filter.mode === 'insensitive'
      ? users.find((u) => u.email.toLowerCase() === wanted.toLowerCase()) ?? null
      : users.find((u) => u.email === wanted) ?? null;
  };

  beforeEach(() => {
    users = [];

    jest
      .spyOn(prisma.users, 'findFirst')
      .mockImplementation((async (args: any) => findByWhere(args.where)) as any);

    jest
      .spyOn(prisma.users, 'findUnique')
      .mockImplementation((async (args: any) => findByWhere(args.where)) as any);

    jest.spyOn(prisma.users, 'create').mockImplementation((async (args: any) => {
      if (users.some((u) => u.email === args.data.email)) {
        throw new Prisma.PrismaClientKnownRequestError(
          'Unique constraint failed on the fields: (`email`)',
          { code: 'P2002', clientVersion: '5.22.0' },
        );
      }
      const user: StoredUser = {
        id: `user-${users.length + 1}`,
        email: args.data.email,
        password_hash: args.data.password_hash,
        name: args.data.name ?? null,
        created_at: new Date(),
        updated_at: new Date(),
      };
      users.push(user);
      return user;
    }) as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('creates an account and returns a token without the password hash', async () => {
    const res = await signup({ email: '  Ada@Example.COM ', password: 'correct-horse', name: ' Ada ' });

    expect(res.statusCode).toBe(201);
    const body = res.json();
    expect(body.token).toEqual(expect.any(String));
    expect(body.user).toMatchObject({ email: 'ada@example.com', name: 'Ada' });
    expect(body.user.password_hash).toBeUndefined();
    expect(users[0].password_hash).not.toBe('correct-horse');
  });

  it('rejects a second account for the same email with 409, ignoring case', async () => {
    await signup({ email: 'ada@example.com', password: 'correct-horse' });
    const res = await signup({ email: 'ADA@example.com', password: 'another-pass' });

    expect(res.statusCode).toBe(409);
    expect(res.json().message).toBe('An account with this email already exists');
  });

  it('returns 409 when two sign-ups for one email race past the existence check', async () => {
    await signup({ email: 'ada@example.com', password: 'correct-horse' });
    // The racing request's lookup ran before the first insert committed.
    jest.spyOn(prisma.users, 'findFirst').mockResolvedValueOnce(null);
    jest.spyOn(prisma.users, 'findUnique').mockResolvedValueOnce(null);

    const res = await signup({ email: 'ada@example.com', password: 'correct-horse' });

    expect(res.statusCode).toBe(409);
  });

  it('rejects an invalid email with 400 and a readable message', async () => {
    const res = await signup({ email: 'not-an-email', password: 'correct-horse' });

    expect(res.statusCode).toBe(400);
    expect(res.json().message).toBe('Please enter a valid email address');
  });

  it('rejects a short password with 400 and a readable message', async () => {
    const res = await signup({ email: 'ada@example.com', password: 'short' });

    expect(res.statusCode).toBe(400);
    expect(res.json().message).toBe('Password must be at least 8 characters');
  });

  it('logs in with the right password, in any email case', async () => {
    await signup({ email: 'ada@example.com', password: 'correct-horse' });
    const res = await inject({
      method: 'POST',
      url: '/v1/auth/login',
      body: { email: 'Ada@Example.com', password: 'correct-horse' },
    });

    expect(res.statusCode).toBeLessThan(300);
    expect(res.json().token).toEqual(expect.any(String));
  });

  it('rejects a wrong password with 401', async () => {
    await signup({ email: 'ada@example.com', password: 'correct-horse' });
    const res = await inject({
      method: 'POST',
      url: '/v1/auth/login',
      body: { email: 'ada@example.com', password: 'wrong-password' },
    });

    expect(res.statusCode).toBe(401);
    expect(res.json().message).toBe('Invalid email or password');
  });

  it('rejects an unknown email with 401', async () => {
    const res = await inject({
      method: 'POST',
      url: '/v1/auth/login',
      body: { email: 'nobody@example.com', password: 'whatever-pass' },
    });

    expect(res.statusCode).toBe(401);
  });

  it('returns the current user for a valid token, and 401 without one', async () => {
    const { token } = (await signup({ email: 'ada@example.com', password: 'correct-horse', name: 'Ada' })).json();

    const me = await inject({
      method: 'GET',
      url: '/v1/auth/me',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(me.statusCode).toBe(200);
    expect(me.json()).toMatchObject({ email: 'ada@example.com', name: 'Ada' });

    const anonymous = await inject({ method: 'GET', url: '/v1/auth/me' });
    expect(anonymous.statusCode).toBe(401);
  });

  it('returns 401 (not 500) for a token whose user no longer exists', async () => {
    const { token } = (await signup({ email: 'ada@example.com', password: 'correct-horse' })).json();
    users = [];

    const me = await inject({
      method: 'GET',
      url: '/v1/auth/me',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(me.statusCode).toBe(401);
  });

  it('allows the production site origins through CORS', async () => {
    for (const origin of ['https://metaoslabs.com', 'https://www.metaoslabs.com']) {
      const res = await inject({
        method: 'OPTIONS',
        url: '/v1/auth/signup',
        headers: {
          origin,
          'access-control-request-method': 'POST',
          'access-control-request-headers': 'content-type',
        },
      });
      expect(res.headers['access-control-allow-origin']).toBe(origin);
    }

    const blocked = await inject({
      method: 'OPTIONS',
      url: '/v1/auth/signup',
      headers: { origin: 'https://evil.example', 'access-control-request-method': 'POST' },
    });
    expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
  });
});

describe('parseCorsOrigins', () => {
  it('splits a comma-separated list and drops trailing slashes', () => {
    expect(parseCorsOrigins('https://a.com/, https://b.com')).toEqual(['https://a.com', 'https://b.com']);
  });

  it("falls back to the site's own addresses and localhost when unset", () => {
    const defaults = [
      'https://metaoslabs.com',
      'https://www.metaoslabs.com',
      'https://metaos-labs-site.vercel.app',
      'http://localhost:3000',
    ];
    expect(parseCorsOrigins(undefined)).toEqual(defaults);
    expect(parseCorsOrigins(' , ')).toEqual(defaults);
  });
});
