import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OSKernelService } from './os-kernel.service';

@Controller('os')
export class CoreController {
  constructor(private readonly osKernelService: OSKernelService) {}

  /**
   * Unified OS execution endpoint
   * Single entry point for all natural language OS commands
   */
  @Post('execute')
  @UseGuards(JwtAuthGuard)
  async execute(
    @Req() req: any,
    @Body() body: { input: string; context?: Record<string, any> },
  ) {
    const userId = req.user.userId;

    const response = await this.osKernelService.executeCommand({
      user_id: userId,
      input: body.input,
      context: body.context,
    });

    return response;
  }
}
