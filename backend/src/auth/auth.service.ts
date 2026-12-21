import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { prisma } from '../common/db';
import { UnauthorizedError, ConflictError, ForbiddenError } from '../common/errors';
import { isAdminUser, isOwnerEmail } from '../common/admin';
import { signupsOpen } from '../common/settings';

export const SUSPENDED_MESSAGE =
  'Your account has been suspended. Please contact investors@metaoslabs.com if you think this is a mistake.';
export const SIGNUPS_PAUSED_MESSAGE = 'Sign-ups are paused right now. Please check back soon.';
import type { User } from '../common/types';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async signup(email: string, password: string, name?: string): Promise<{ user: User; token: string }> {
    if (!(await signupsOpen())) {
      throw new ForbiddenError(SIGNUPS_PAUSED_MESSAGE);
    }

    // Check if user exists
    const existing = await this.findUserByEmail(email);

    if (existing) {
      throw new ConflictError('An account with this email already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.users.create({
      data: {
        email,
        password_hash: passwordHash,
        name,
      },
    });

    // Generate token
    const token = this.generateToken(user.id, user.email);

    return {
      user: this.toUser(user),
      token,
    };
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    // Find user
    const user = await this.findUserByEmail(email);

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Verify password
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (user.suspended_at) {
      throw new ForbiddenError(SUSPENDED_MESSAGE);
    }

    // Generate token
    const token = this.generateToken(user.id, user.email);

    return {
      user: this.toUser(user),
      token,
    };
  }

  async validateUser(userId: string): Promise<User | null> {
    const user = await prisma.users.findUnique({
      where: { id: userId },
    });

    // A suspended member's existing sessions stop working too.
    if (!user || user.suspended_at) {
      return null;
    }

    return this.toUser(user);
  }

  private toUser(user: { id: string; email: string; name: string | null; created_at: Date; role?: string | null }): User {
    return {
      id: user.id,
      email: user.email,
      name: user.name || undefined,
      createdAt: user.created_at,
      role: user.role ?? 'member',
      isAdmin: isAdminUser(user),
      isOwner: isOwnerEmail(user.email),
    };
  }

  // Case-insensitive, so accounts created before emails were normalized can still sign in.
  private findUserByEmail(email: string) {
    return prisma.users.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
    });
  }

  private generateToken(userId: string, email: string): string {
    return this.jwtService.sign({
      sub: userId,
      email,
    });
  }
}
