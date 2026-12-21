import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';
import { AdminService } from './admin.service';
import { AdminIdeaUpdateSchema, AdminMemberUpdateSchema, SiteSettingsUpdateSchema } from '../common/schemas';

/**
 * Admin panel API. Only admins get through: owners listed in ADMIN_EMAILS
 * and members an admin has given the admin role.
 * Invalid input throws a ZodError, which the global exception filter turns into a 400.
 */
@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  /** GET /v1/admin/stats — totals and the last 30 days, day by day */
  @Get('stats')
  stats() {
    return this.adminService.stats();
  }

  // ----- Members -----

  @Get('members')
  members() {
    return this.adminService.listMembers();
  }

  @Get('members/:id')
  member(@Param('id') id: string) {
    return this.adminService.getMember(id);
  }

  /** PATCH /v1/admin/members/:id — name, email, role (member/admin), suspended */
  @Patch('members/:id')
  updateMember(@Req() req: any, @Param('id') id: string, @Body() body: unknown) {
    return this.adminService.updateMember(req.user.id, id, AdminMemberUpdateSchema.parse(body ?? {}));
  }

  /** POST /v1/admin/members/:id/reset-password — returns a one-time temporary password */
  @Post('members/:id/reset-password')
  resetPassword(@Param('id') id: string) {
    return this.adminService.resetPassword(id);
  }

  @Delete('members/:id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this.adminService.removeMember(req.user.id, id);
  }

  // ----- Ideas -----

  @Get('ideas')
  ideas() {
    return this.adminService.listIdeas();
  }

  /** PATCH /v1/admin/ideas/:id — status, starred, reply */
  @Patch('ideas/:id')
  updateIdea(@Param('id') id: string, @Body() body: unknown) {
    return this.adminService.updateIdea(id, AdminIdeaUpdateSchema.parse(body ?? {}));
  }

  @Delete('ideas/:id')
  deleteIdea(@Param('id') id: string) {
    return this.adminService.deleteIdea(id);
  }

  // ----- AI chat activity (counts only) -----

  @Get('chats')
  chats() {
    return this.adminService.chatActivity();
  }

  // ----- Settings & health -----

  @Get('settings')
  settings() {
    return this.adminService.getSettings();
  }

  @Put('settings')
  updateSettings(@Body() body: unknown) {
    return this.adminService.updateSettings(SiteSettingsUpdateSchema.parse(body ?? {}) as any);
  }

  @Get('health')
  health() {
    return this.adminService.health();
  }
}
