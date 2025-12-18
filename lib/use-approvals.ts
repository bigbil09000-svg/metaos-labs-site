'use client';

import { useState, useEffect } from 'react';
import { metaosClient } from '@/lib/metaos-client';

export interface Approval {
  id: string;
  userId: string;
  agentId: string;
  action: string;
  details: any;
  status: 'pending' | 'approved' | 'denied';
  createdAt: string;
  resolvedAt?: string;
}

export function useApprovals() {
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPendingApprovals = async () => {
    setLoading(true);
    setError(null);
    try {
      const pending = await metaosClient.getPendingApprovals();
      setApprovals(pending);
      return pending;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const approveAction = async (approvalId: string) => {
    setLoading(true);
    setError(null);
    try {
      await metaosClient.approveAction(approvalId);
      // Refresh approvals
      await fetchPendingApprovals();
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const denyAction = async (approvalId: string) => {
    setLoading(true);
    setError(null);
    try {
      await metaosClient.denyAction(approvalId);
      // Refresh approvals
      await fetchPendingApprovals();
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch on mount
  useEffect(() => {
    if (metaosClient.getToken()) {
      fetchPendingApprovals();
    }
  }, []);

  return {
    approvals,
    loading,
    error,
    fetchPendingApprovals,
    approveAction,
    denyAction,
  };
}
