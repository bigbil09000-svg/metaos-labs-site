import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { prisma } from '../common/db';
import { UnauthorizedError, ConflictError } from '../common/errors';
import type { User } from '../common/types';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async signup(email: string, password: string, name?: string): Promise<{ user: User; token: string }> {
    try {
      // Check if user exists
      const existing = await prisma.users.findUnique({
        where: { email },
      });

      if (existing) {
        throw new ConflictError('User already exists');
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
        user: {
          id: user.id,
          email: user.email,
          name: user.name || undefined,
          createdAt: user.created_at,
        },
        token,
      };
    } catch (error) {
      console.error('Signup service error:', error);
      throw error;
    }
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    // Find user
    const user = await prisma.users.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Verify password
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Generate token
    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name || undefined,
        createdAt: user.created_at,
      },
      token,
    };
  }

  async validateUser(userId: string): Promise<User | null> {
    const user = await prisma.users.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name || undefined,
      createdAt: user.created_at,
    };
  }

  private generateToken(userId: string, email: string): string {
    return this.jwtService.sign({
      sub: userId,
      email,
    });
  }
}
