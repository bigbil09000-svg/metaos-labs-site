import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { ConflictError, UnauthorizedError } from '../common/errors';
import { prisma } from '../common/db';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mock-jwt-token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('signup', () => {
    it('should create a new user and return token', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const name = 'Test User';

      jest.spyOn(prisma.users, 'findFirst').mockResolvedValue(null);
      jest.spyOn(prisma.users, 'create').mockResolvedValue({
        id: 'user-1',
        email,
        password_hash: 'hashed',
        name,
        created_at: new Date(),
        updated_at: new Date(),
        role: 'member',
        suspended_at: null,
      });

      const result = await service.signup(email, password, name);

      expect(result.user.email).toBe(email);
      expect(result.token).toBe('mock-jwt-token');
      expect(prisma.users.create).toHaveBeenCalled();
    });

    it('should throw ConflictError if user already exists', async () => {
      const email = 'existing@example.com';
      const password = 'password123';

      jest.spyOn(prisma.users, 'findFirst').mockResolvedValue({
        id: 'user-1',
        email,
        password_hash: 'hashed',
        name: null,
        created_at: new Date(),
        updated_at: new Date(),
        role: 'member',
        suspended_at: null,
      });

      await expect(service.signup(email, password)).rejects.toThrow(
        ConflictError,
      );
    });
  });

  describe('login', () => {
    it('should return user and token for valid credentials', async () => {
      const email = 'test@example.com';
      const password = 'password123';

      const bcrypt = await import('bcryptjs');
      const mockUser = {
        id: 'user-1',
        email,
        password_hash: await bcrypt.hash(password, 10),
        name: 'Test User',
        updated_at: new Date(),
        role: 'member',
        suspended_at: null,
        created_at: new Date(),
      };

      jest.spyOn(prisma.users, 'findFirst').mockResolvedValue(mockUser);

      const result = await service.login(email, password);

      expect(result.user.email).toBe(email);
      expect(result.token).toBe('mock-jwt-token');
    });

    it('should throw UnauthorizedError for invalid email', async () => {
      jest.spyOn(prisma.users, 'findFirst').mockResolvedValue(null);

      await expect(service.login('wrong@example.com', 'password123')).rejects.toThrow(
        UnauthorizedError,
      );
    });
  });

  describe('validateUser', () => {
    it('should return user for valid userId', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        password_hash: 'hashed',
        name: 'Test User',
        created_at: new Date(),
        updated_at: new Date(),
        role: 'member',
        suspended_at: null,
      };

      jest.spyOn(prisma.users, 'findUnique').mockResolvedValue(mockUser);

      const result = await service.validateUser('user-1');

      expect(result?.id).toBe('user-1');
      expect(result?.email).toBe('test@example.com');
    });

    it('should return null for invalid userId', async () => {
      jest.spyOn(prisma.users, 'findUnique').mockResolvedValue(null);

      const result = await service.validateUser('invalid-id');

      expect(result).toBeNull();
    });
  });
});
