import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { SiteController } from './site.controller';

@Module({
  controllers: [AdminController, SiteController],
  providers: [AdminService],
})
export class AdminModule {}
