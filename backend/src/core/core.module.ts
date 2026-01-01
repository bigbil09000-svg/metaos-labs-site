import { Module } from '@nestjs/common';
import { CoreController } from './core.controller';
import { OSKernelService } from './os-kernel.service';
import { IntentRouterService } from './intent-router.service';
import { DeepSeekService } from '../common/deepseek.service';
import { AgentsModule } from '../agents/agents.module';
import { SystemModule } from '../system/system.module';

@Module({
  imports: [AgentsModule, SystemModule],
  controllers: [CoreController],
  providers: [OSKernelService, IntentRouterService, DeepSeekService],
  exports: [OSKernelService],
})
export class CoreModule {}
