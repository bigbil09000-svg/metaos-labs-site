'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useChat } from '@/lib/use-chat';
import Link from 'next/link';

export default function ChatPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { messages, loading, error, sendMessage, clearHistory } = useChat('main-session');
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || sending) return;

    const userMessage = input.trim();
    setInput('');
    setSending(true);

    try {
      await sendMessage(userMessage);
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setSending(false);
    }
  };

  const handleClear = async () => {
    if (confirm('Clear all chat history?')) {
      await clearHistory();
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
      <header className="glass border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-semibold text-lg">METAOS LABS</Link>
            <span className="text-white/40">|</span>
            <span className="text-white/70">AI Chat</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-white/70 hover:text-white transition">
              Dashboard
            </Link>
            <button
              onClick={handleClear}
              className="text-sm text-white/70 hover:text-white transition"
            >
              Clear History
            </button>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 mx-auto w-full max-w-4xl px-5 py-8 flex flex-col">
        {/* Welcome Message */}
        {messages.length === 0 && !loading && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center glass rounded-3xl p-12 max-w-2xl">
              <div className="text-5xl mb-4">🤖</div>
              <h1 className="text-3xl font-semibold mb-3">Meta-OS AI Assistant</h1>
              <p className="text-white/70 mb-6">
                Ask me anything! I can help you control your device, manage tasks, check system status, and more.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <button
                  onClick={() => setInput("What's my battery level?")}
                  className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition"
                >
                  What's my battery level?
                </button>
                <button
                  onClick={() => setInput("Open WhatsApp")}
                  className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition"
                >
                  Open WhatsApp
                </button>
                <button
                  onClick={() => setInput("Show system status")}
                  className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition"
                >
                  Show system status
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.length > 0 && (
          <div className="flex-1 overflow-y-auto mb-6 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-3">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-purple-600 rounded-2xl px-4 py-3 max-w-[80%]">
                    <p className="text-white">{msg.message}</p>
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex justify-start">
                  <div className="glass rounded-2xl px-4 py-3 max-w-[80%]">
                    <div className="flex items-start gap-2">
                      <span className="text-xl">🤖</span>
                      <p className="text-white/90 flex-1">{msg.response}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {sending && (
              <div className="flex justify-start">
                <div className="glass rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🤖</span>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSend} className="glass rounded-3xl p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              disabled={sending}
              className="flex-1 bg-white/5 rounded-2xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-medium hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {sending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Sending
                </div>
              ) : (
                'Send'
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
