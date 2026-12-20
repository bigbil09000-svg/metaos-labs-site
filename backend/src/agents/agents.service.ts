import { Injectable } from '@nestjs/common';
import { prisma } from '../common/db';
import { NotFoundError, ConflictError, ValidationError } from '../common/errors';
import { AgentManifestSchema, type AgentManifest } from '../common/schemas';
import type { Agent } from '../common/types';

@Injectable()
export class AgentsService {
  async publishAgent(manifest: unknown): Promise<Agent> {
    // Validate manifest
    const validated = AgentManifestSchema.parse(manifest);

    // Check if agent ID already exists with this version
    const existing = await prisma.agents.findFirst({
      where: {
        id: validated.id,
        version: validated.version,
      },
    });

    if (existing) {
      throw new ConflictError(
        `Agent ${validated.id} version ${validated.version} already exists`,
      );
    }

    // Create agent
    const agent = await prisma.agents.create({
      data: {
        id: validated.id,
        manifest: validated as any,
        version: validated.version,
      },
    });

    return {
      id: agent.id,
      manifest: agent.manifest,
      version: agent.version,
      createdAt: agent.created_at,
    };
  }

  async listAgents(): Promise<Agent[]> {
    const agents = await prisma.agents.findMany({
      orderBy: {
        created_at: 'desc',
      },
    });

    return agents.map((agent: any) => ({
      id: agent.id,
      manifest: agent.manifest,
      version: agent.version,
      createdAt: agent.created_at,
    }));
  }

  async getAgent(agentId: string): Promise<Agent> {
    const agent = await prisma.agents.findFirst({
      where: { id: agentId },
      orderBy: { created_at: 'desc' },
    });

    if (!agent) {
      throw new NotFoundError(`Agent ${agentId} not found`);
    }

    return {
      id: agent.id,
      manifest: agent.manifest,
      version: agent.version,
      createdAt: agent.created_at,
    };
  }

  async installAgent(userId: string, agentId: string): Promise<void> {
    // Check if agent exists
    const agent = await this.getAgent(agentId);

    // Check if already installed
    const existing = await prisma.agent_installs.findFirst({
      where: {
        user_id: userId,
        agent_id: agentId,
      },
    });

    if (existing) {
      throw new ConflictError(`Agent ${agentId} already installed`);
    }

    // Install agent
    await prisma.agent_installs.create({
      data: {
        user_id: userId,
        agent_id: agentId,
      },
    });

    // Grant default capabilities (all as "not granted" - require explicit approval)
    const manifest = agent.manifest as AgentManifest;
    for (const capability of manifest.capabilities) {
      await prisma.capability_grants.create({
        data: {
          user_id: userId,
          agent_id: agentId,
          capability,
          granted: false,
        },
      });
    }
  }

  async getInstalledAgents(userId: string): Promise<
    Array<{
      agentId: string;
      installedAt: Date;
      capabilities: Array<{ capability: string; granted: boolean }>;
    }>
  > {
    const [installs, grants] = await Promise.all([
      prisma.agent_installs.findMany({
        where: { user_id: userId },
        orderBy: { installed_at: 'desc' },
      }),
      prisma.capability_grants.findMany({
        where: { user_id: userId },
      }),
    ]);

    return installs.map((install) => ({
      agentId: install.agent_id,
      installedAt: install.installed_at,
      capabilities: grants
        .filter((grant) => grant.agent_id === install.agent_id)
        .map((grant) => ({ capability: grant.capability, granted: grant.granted })),
    }));
  }

  async isAgentInstalled(userId: string, agentId: string): Promise<boolean> {
    const install = await prisma.agent_installs.findFirst({
      where: {
        user_id: userId,
        agent_id: agentId,
      },
    });

    return !!install;
  }

  async hasCapability(
    userId: string,
    agentId: string,
    capability: string,
  ): Promise<boolean> {
    const grant = await prisma.capability_grants.findFirst({
      where: {
        user_id: userId,
        agent_id: agentId,
        capability,
        granted: true,
      },
    });

    return !!grant;
  }

  async grantCapability(
    userId: string,
    agentId: string,
    capability: string,
  ): Promise<void> {
    await prisma.capability_grants.updateMany({
      where: {
        user_id: userId,
        agent_id: agentId,
        capability,
      },
      data: {
        granted: true,
      },
    });
  }

  async revokeCapability(
    userId: string,
    agentId: string,
    capability: string,
  ): Promise<void> {
    await prisma.capability_grants.updateMany({
      where: {
        user_id: userId,
        agent_id: agentId,
        capability,
      },
      data: {
        granted: false,
      },
    });
  }
}
