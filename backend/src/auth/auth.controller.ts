import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { LoginSchema, SignupSchema } from '../common/schemas';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  async signup(@Body() body: unknown) {
    try {
      const data = SignupSchema.parse(body);
      return this.authService.signup(data.email, data.password, data.name);
    } catch (error) {
      console.error('Signup error details:', error);
      // Return detailed error for debugging
      if (error instanceof Error) {
        throw new Error(`Signup failed: ${error.message}`);
      }
      throw error;
    }
  }

  @Post('login')
  async login(@Body() body: unknown) {
    try {
      const data = LoginSchema.parse(body);
      return this.authService.login(data.email, data.password);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Req() req: any) {
    return req.user;
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout() {
    // JWT is stateless - logout handled client-side by removing token
    return { message: 'Logged out successfully' };
  }
}
