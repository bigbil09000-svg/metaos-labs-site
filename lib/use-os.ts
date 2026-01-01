import { useState, useCallback } from 'react';
import { metaosClient } from './metaos-client';

export interface OSResponse {
  success: boolean;
  output: string;
  actions?: Array<{
    type: string;
    target: string;
    result: any;
  }>;
  metadata?: Record<string, any>;
}

export function useOS() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (input: string, context?: Record<string, any>): Promise<OSResponse | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await metaosClient.executeOS(input, context);
      return response;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to execute command';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    execute,
    isLoading,
    error,
  };
}
