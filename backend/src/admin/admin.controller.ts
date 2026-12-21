import { Controller, Delete, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';
import { AdminService } from './admin.service';

/** Admin dashboard API. Only members whose email is in ADMIN_EMAILS get through. */
@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  /** GET /v1/admin/stats — totals and the last 30 days, day by day */
  @Get('stats')
  async stats() {
    return this.adminService.stats();
  }

  /** GET /v1/admin/members — everyone who has signed up */
  @Get('members')
  async members() {
    return this.adminService.listMembers();
  }

  /** DELETE /v1/admin/members/:id — remove a member and all of their data */
  @Delete('members/:id')
  async remove(@Param('id') id: string) {
    return this.adminService.removeMember(id);
  }
}
