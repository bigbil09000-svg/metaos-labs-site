import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AuthModule } from '../auth/auth.module';
import { ChatModule } from './chat.module';
import { DeepSeekService } from '../common/deepseek.service';
import { configureApp } from '../app.setup';
import { prisma } from '../common/db';

type StoredUser = {
  id: string;
  email: string;
  password_hash: string;
  name: string | null;
  created_at: Date;
  updated_at: Date;
};

type StoredMessage = {
  id: string;
  session_id: string;
  user_id: string | null;
  message: string;
  response: string;
  message_type: string;
  timestamp: Date;
};

// Like Prisma, a filter field that is undefined is ignored, so a missing user id
// would match every member's messages. The fake keeps that behaviour on purpose.
const matches = (row: StoredMessage, where: Record<string, unknown> = {}) =>
  Object.entries(where).every(([key, value]) => value === undefined || (row as any)[key] === value);

/**
 * Chat over HTTP with the real controller, service, auth guard and global setup.
 * Prisma is an in-memory store and DeepSeek is replaced by a canned answer.
 */
describe('Chat HTTP API', () => {
  let app: NestFastifyApplication;
  let users: StoredUser[];
  let messages: StoredMessage[];
  const aiCalls: Array<{ message: string; history: unknown[] }> = [];

  const fakeDeepSeek = {
    chat: async (message: string, history: unknown[] = []) => {
      aiCalls.push({ message, history });
      return `Answer to: ${message}`;
    },
    formatConversationHistory: (msgs: Array<{ message: string; response: string }>) =>
      msgs.flatMap((m) => [
        { role: 'user', content: m.message },
        { role: 'assistant', content: m.response },
      ]),
  };

  const inject = (method: 'GET' | 'POST' | 'DELETE', url: string, token?: string, body?: unknown) =>
    app.inject({
      method,
      url,
      payload: body as any,
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });

  const join = async (email: string) => {
    const res = await inject('POST', '/v1/auth/signup', undefined, {
      email,
      password: 'long-enough-password',
    });
    expect(res.statusCode).toBe(201);
    return res.json() as { token: string; user: { id: string } };
  };

  const say = (token: string, message: string) =>
    inject('POST', '/v1/chat', token, { message, session_id: 'main-session' });

  const history = (token: string) => inject('GET', '/v1/chat/history/main-session', token);

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';

    const moduleRef = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }), AuthModule, ChatModule],
    })
      .overrideProvider(DeepSeekService)
      .useValue(fakeDeepSeek)
      .compile();

    app = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
    configureApp(app);
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    users = [];
    messages = [];
    aiCalls.length = 0;

    const findUser = (where: any) => {
      if (where.id !== undefined) return users.find((u) => u.id === where.id) ?? null;
      const wanted = String(where.email?.equals ?? where.email).toLowerCase();
      return users.find((u) => u.email.toLowerCase() === wanted) ?? null;
    };
    jest.spyOn(prisma.users, 'findFirst').mockImplementation((async (args: any) => findUser(args.where)) as any);
    jest.spyOn(prisma.users, 'findUnique').mockImplementation((async (args: any) => findUser(args.where)) as any);
    jest.spyOn(prisma.users, 'create').mockImplementation((async (args: any) => {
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

    jest.spyOn(prisma.chat_messages, 'findMany').mockImplementation((async (args: any) => {
      const rows = messages.filter((m) => matches(m, args.where));
      const newestFirst = args.orderBy?.timestamp === 'desc';
      rows.sort((a, b) => (newestFirst ? -1 : 1) * (a.timestamp.getTime() - b.timestamp.getTime()));
      return rows.slice(0, args.take ?? rows.length);
    }) as any);
    jest.spyOn(prisma.chat_messages, 'create').mockImplementation((async (args: any) => {
      const row: StoredMessage = {
        id: `msg-${messages.length + 1}`,
        message_type: 'text',
        timestamp: new Date(Date.UTC(2026, 0, 1) + messages.length * 1000),
        ...args.data,
        user_id: args.data.user_id ?? null,
      };
      messages.push(row);
      return row;
    }) as any);
    jest.spyOn(prisma.chat_messages, 'deleteMany').mockImplementation((async (args: any) => {
      const before = messages.length;
      messages = messages.filter((m) => !matches(m, args.where));
      return { count: before - messages.length };
    }) as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('stores each message under the member who sent it', async () => {
    const ada = await join('ada@example.com');

    const res = await say(ada.token, 'Hello from Ada');

    expect(res.statusCode).toBe(201);
    expect(res.json()).toMatchObject({ user_id: ada.user.id, response: 'Answer to: Hello from Ada' });
    expect(messages.map((m) => m.user_id)).toEqual([ada.user.id]);
  });

  it("does not show one member's chat to another member with the same session name", async () => {
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    await say(ada.token, 'Ada private question');

    const bobHistory = await history(bob.token);
    expect(bobHistory.statusCode).toBe(200);
    expect(bobHistory.json()).toEqual([]);

    const adaHistory = await history(ada.token);
    expect(adaHistory.json().map((m: StoredMessage) => m.message)).toEqual(['Ada private question']);
  });

  it("gives the AI only the sender's own earlier messages as context", async () => {
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    await say(ada.token, 'Ada private question');
    await say(bob.token, 'Bob first question');
    await say(bob.token, 'Bob second question');

    const context = JSON.stringify(aiCalls[aiCalls.length - 1].history);
    expect(context).toContain('Bob first question');
    expect(context).not.toContain('Ada private question');
  });

  it("clearing your history leaves other members' messages alone", async () => {
    const ada = await join('ada@example.com');
    const bob = await join('bob@example.com');
    await say(ada.token, 'Ada keeps this');
    await say(bob.token, 'Bob deletes this');

    const res = await inject('DELETE', '/v1/chat/history/main-session', bob.token);

    expect(res.statusCode).toBe(200);
    expect(messages.map((m) => m.message)).toEqual(['Ada keeps this']);
  });

  it('requires a signed-in member', async () => {
    expect((await say('not-a-real-token', 'hi')).statusCode).toBe(401);
    expect((await inject('GET', '/v1/chat/history/main-session')).statusCode).toBe(401);
    expect((await inject('DELETE', '/v1/chat/history/main-session')).statusCode).toBe(401);
  });
});
