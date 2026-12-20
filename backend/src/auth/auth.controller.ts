import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { LoginSchema, SignupSchema } from '../common/schemas';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // Invalid input throws a ZodError, which the global exception filter turns into a 400.
  @Post('signup')
  async signup(@Body() body: unknown) {
    const data = SignupSchema.parse(body);
    return this.authService.signup(data.email, data.password, data.name);
  }

  @Post('login')
  async login(@Body() body: unknown) {
    const data = LoginSchema.parse(body);
    return this.authService.login(data.email, data.password);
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
