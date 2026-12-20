'use client';

import { useState, useEffect } from 'react';
import { metaosClient } from '@/lib/metaos-client';

export interface ChatMessage {
  id: string;
  session_id: string;
  user_id?: string;
  message: string;
  response: string;
  message_type: string;
  timestamp: string;
}

export function useChat(sessionId: string = 'default') {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load chat history on mount (only when signed in; signed-out visitors are redirected to login)
  useEffect(() => {
    if (metaosClient.getToken()) {
      loadHistory();
    }
  }, [sessionId]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const history = await metaosClient.getChatHistory(sessionId);
      setMessages(history);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (message: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await metaosClient.sendChatMessage(message, sessionId);
      
      // Add new message to list
      setMessages(prev => [...prev, response]);
      
      return response;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    try {
      setLoading(true);
      await metaosClient.clearChatHistory(sessionId);
      setMessages([]);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    messages,
    loading,
    error,
    sendMessage,
    clearHistory,
    loadHistory,
  };
}
