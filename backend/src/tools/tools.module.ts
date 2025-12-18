import { Module } from '@nestjs/common';
import { ToolsController } from './tools.controller';
import { ToolsService } from './tools.service';
import { ToolRegistry } from './tool-registry';
import { AgentsModule } from '../agents/agents.module';
import { PolicyModule } from '../policy/policy.module';
import { ApprovalsModule } from '../approvals/approvals.module';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [AgentsModule, PolicyModule, ApprovalsModule, AuditModule],
  controllers: [ToolsController],
  providers: [ToolsService, ToolRegistry],
  exports: [ToolsService],
})
export class ToolsModule {}
