'use client';

import { useState } from 'react';
import { metaosClient } from '@/lib/metaos-client';

export interface Agent {
  id: string;
  manifest: {
    id: string;
    name: string;
    version: string;
    description?: string;
    capabilities: string[];
  };
  version: string;
  createdAt: string;
}

export function useAgents() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listAgents = async () => {
    setLoading(true);
    setError(null);
    try {
      const agents = await metaosClient.listAgents();
      return agents;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getAgent = async (agentId: string) => {
    setLoading(true);
    setError(null);
    try {
      const agent = await metaosClient.getAgent(agentId);
      return agent;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const installAgent = async (agentId: string) => {
    setLoading(true);
    setError(null);
    try {
      await metaosClient.installAgent(agentId);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const publishAgent = async (manifest: any) => {
    setLoading(true);
    setError(null);
    try {
      const agent = await metaosClient.publishAgent(manifest);
      return agent;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const grantCapability = async (agentId: string, capability: string) => {
    setLoading(true);
    setError(null);
    try {
      await metaosClient.grantCapability(agentId, capability);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const revokeCapability = async (agentId: string, capability: string) => {
    setLoading(true);
    setError(null);
    try {
      await metaosClient.revokeCapability(agentId, capability);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getInstalledAgents = async () => {
    setLoading(true);
    setError(null);
    try {
      const installed = await metaosClient.getInstalledAgents();
      return installed;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    listAgents,
    getAgent,
    installAgent,
    publishAgent,
    grantCapability,
    revokeCapability,
    getInstalledAgents,
  };
}
