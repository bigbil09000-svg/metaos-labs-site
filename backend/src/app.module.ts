import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { AgentsModule } from './agents/agents.module';
import { ToolsModule } from './tools/tools.module';
import { ApprovalsModule } from './approvals/approvals.module';
import { PolicyModule } from './policy/policy.module';
import { AuditModule } from './audit/audit.module';
import { ChatModule } from './chat/chat.module';
import { SystemModule } from './system/system.module';
import { CoreModule } from './core/core.module';
import { IdeasModule } from './ideas/ideas.module';
import { AdminModule } from './admin/admin.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    // Global configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Core modules
    AuthModule,
    AgentsModule,
    ToolsModule,
    ApprovalsModule,
    PolicyModule,
    AuditModule,
    
    // AI & System modules
    ChatModule,
    SystemModule,
    CoreModule,

    // Community
    IdeasModule,

    // Site admin
    AdminModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
