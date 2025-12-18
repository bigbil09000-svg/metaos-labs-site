'use client';

import { useState } from 'react';
import { metaosClient } from '@/lib/metaos-client';

export interface ToolCallRequest {
  agent_id: string;
  capability: string;
  tool: string;
  args: Record<string, any>;
}

export interface ToolCallResponse {
  status: 'ok' | 'approval_required' | 'denied';
  result?: any;
  approval_id?: string;
  preview?: {
    action: string;
    details: string;
  };
  reason?: string;
}

export function useTools() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callTool = async (request: ToolCallRequest): Promise<ToolCallResponse> => {
    setLoading(true);
    setError(null);
    try {
      const response = await metaosClient.callTool(request);
      return response;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const executeApprovedTool = async (approvalId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await metaosClient.executeApprovedTool(approvalId);
      return response;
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
    callTool,
    executeApprovedTool,
  };
}
