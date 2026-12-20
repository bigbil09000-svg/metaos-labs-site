import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';
import { IdeaSchema } from '../common/schemas';
import { IdeasService } from './ideas.service';

// req.user is what JwtStrategy.validate returns: { id, email, name, createdAt, isAdmin }.
@Controller('ideas')
@UseGuards(JwtAuthGuard)
export class IdeasController {
  constructor(private readonly ideasService: IdeasService) {}

  /** POST /v1/ideas — share an idea. Invalid input becomes a 400 via the global filter. */
  @Post()
  async create(@Req() req: any, @Body() body: unknown) {
    return this.ideasService.create(req.user.id, IdeaSchema.parse(body));
  }

  /** GET /v1/ideas/mine — the signed-in member's own ideas */
  @Get('mine')
  async listMine(@Req() req: any) {
    return this.ideasService.listMine(req.user.id);
  }

  /** DELETE /v1/ideas/:id — delete one of your own ideas */
  @Delete(':id')
  async remove(@Req() req: any, @Param('id') id: string) {
    return this.ideasService.removeMine(req.user.id, id);
  }

  /** GET /v1/ideas — every member's ideas (admin only) */
  @Get()
  @UseGuards(AdminGuard)
  async listAll() {
    return this.ideasService.listAll();
  }
}
