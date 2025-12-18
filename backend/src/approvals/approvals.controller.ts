import {
  Controller,
  Post,
  Get,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApprovalsService } from './approvals.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('approvals')
@UseGuards(JwtAuthGuard)
export class ApprovalsController {
  constructor(private approvalsService: ApprovalsService) {}

  @Get('pending')
  async getPendingApprovals(@Req() req: any) {
    return this.approvalsService.getPendingApprovals(req.user.id);
  }

  @Get(':id')
  async getApproval(@Param('id') id: string, @Req() req: any) {
    return this.approvalsService.getApproval(id, req.user.id);
  }

  @Post(':id/approve')
  async approveAction(@Param('id') id: string, @Req() req: any) {
    await this.approvalsService.approveAction(id, req.user.id);
    return { message: 'Approval granted' };
  }

  @Post(':id/deny')
  async denyAction(@Param('id') id: string, @Req() req: any) {
    await this.approvalsService.denyAction(id, req.user.id);
    return { message: 'Approval denied' };
  }
}
