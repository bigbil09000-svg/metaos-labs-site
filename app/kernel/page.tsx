'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useOS } from '@/lib/use-os';
import Link from 'next/link';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  actions?: Array<{
    type: string;
    result: any;
  }>;
}

export default function OSKernelPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { execute, isLoading, error } = useOS();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');

    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    try {
      // Execute via OS kernel
      const response = await execute(userMessage);

      if (response) {
        // Add AI response
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.output,
          actions: response.actions?.map(a => ({
            type: a.type,
            result: a.result,
          })),
        }]);
      } else if (error) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `Error: ${error}`,
        }]);
      }
    } catch (err: any) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Error: ${err.message}`,
      }]);
    }
  };

  const handleClear = () => {
    if (confirm('Clear all messages?')) {
      setMessages([]);
    }
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white/70">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass border-b border-white/10 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/" className="font-semibold text-base sm:text-lg">METAOS LABS</Link>
            <span className="text-white/40 hidden sm:inline">|</span>
            <span className="text-white/70 text-sm sm:text-base hidden sm:inline">Meta-OS AI</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/dashboard" className="text-xs sm:text-sm text-white/70 hover:text-white transition min-h-[44px] flex items-center px-2 sm:px-0">
              Dashboard
            </Link>
            <Link href="/chat" className="text-xs sm:text-sm text-white/70 hover:text-white transition min-h-[44px] flex items-center px-2 sm:px-0 hidden sm:flex">
              Old Chat
            </Link>
            <button
              onClick={handleClear}
              className="text-xs sm:text-sm text-white/70 hover:text-white transition min-h-[44px] flex items-center px-2 sm:px-0"
            >
              Clear
            </button>
          </div>
        </div>
      </header>

      {/* OS Interface */}
      <div className="flex-1 mx-auto w-full max-w-4xl px-3 sm:px-5 py-4 sm:py-8 flex flex-col pb-28 sm:pb-24">
        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center px-2">
            <div className="text-center glass rounded-3xl p-8 sm:p-12 max-w-2xl">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🌟</div>
              <h1 className="text-2xl sm:text-3xl font-semibold mb-2 sm:mb-3">Meta-OS AI </h1>
              <p className="text-white/70 mb-5 sm:mb-6 text-sm sm:text-base">
                Your AI-native operating system. Control everything through natural language.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <button
                  onClick={() => setInput("What's my battery level?")}
                  className="px-4 py-3 sm:py-2 rounded-xl glass text-sm hover:bg-white/10 active:bg-white/15 transition min-h-[44px] flex items-center"
                >
                  Device Control
                </button>
                <button
                  onClick={() => setInput("Turn on WiFi")}
                  className="px-4 py-3 sm:py-2 rounded-xl glass text-sm hover:bg-white/10 active:bg-white/15 transition min-h-[44px] flex items-center"
                >
                  System Information
                </button>
                <button
                  onClick={() => setInput("Show all system info")}
                  className="px-4 py-3 sm:py-2 rounded-xl glass text-sm hover:bg-white/10 active:bg-white/15 transition min-h-[44px] flex items-center"
                >
                  App & Agent Management
                </button>
                <button
                  onClick={() => setInput("Launch WhatsApp")}
                  className="px-4 py-3 sm:py-2 rounded-xl glass text-sm hover:bg-white/10 active:bg-white/15 transition min-h-[44px] flex items-center"
                >
                  Data Access
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 space-y-3 sm:space-y-4 mb-4 overflow-y-auto">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3.5 sm:p-4 ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30'
                  : 'glass'
              }`}>
                <div className="whitespace-pre-wrap text-sm sm:text-base">{msg.content}</div>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-white/10">
                    <div className="text-xs text-white/50 mb-1.5 sm:mb-2">Actions executed:</div>
                    {msg.actions.map((action, j) => (
                      <div key={j} className="text-xs text-white/70 mb-1">
                        • {action.type.replace(/_/g, ' ')}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="glass rounded-2xl p-3.5 sm:p-4">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500"></div>
                  <span className="text-white/70 text-sm sm:text-base">Thinking...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="glass rounded-2xl p-3 sm:p-4 flex gap-2 sm:gap-3 fixed bottom-4 left-4 right-4 sm:left-auto sm:right-auto sm:relative sm:bottom-auto max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Meta-OS anything..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/40 text-base min-h-[40px]"
            disabled={isLoading}
            autoComplete="off"
            autoCapitalize="sentences"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-5 sm:px-6 py-2.5 sm:py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition hover:opacity-90 active:opacity-80 min-h-[44px] whitespace-nowrap text-sm sm:text-base"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}
