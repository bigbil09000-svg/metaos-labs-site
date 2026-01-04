'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Generate demo API key (in production, fetch from backend)
    setApiKey(`mk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`);
  }, [isAuthenticated, router]);

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    alert('API key copied to clipboard!');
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
    <main className="min-h-screen">
      {/* Header */}
      <header className="glass border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-semibold text-lg">METAOS LABS</Link>
            <span className="text-white/40">|</span>
            <span className="text-white/70">Developer Dashboard</span>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.email?.split('@')[0] || 'Developer'}! 👋</h1>
          <p className="text-white/70">Manage your agents, API keys, and integrations</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass rounded-2xl p-6">
            <div className="text-3xl mb-2">🤖</div>
            <div className="text-2xl font-bold">0</div>
            <div className="text-sm text-white/60">Published Agents</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold">0</div>
            <div className="text-sm text-white/60">API Calls (30 days)</div>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-bold">0</div>
            <div className="text-sm text-white/60">Agent Installs</div>
          </div>
        </div>

        {/* API Key Section */}
        <div className="glass rounded-3xl p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">API Key</h2>
              <p className="text-white/70">Use this key to authenticate API requests</p>
            </div>
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm transition"
            >
              {showApiKey ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="flex gap-3">
            <input
              type={showApiKey ? 'text' : 'password'}
              value={apiKey}
              readOnly
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 font-mono text-sm"
            />
            <button
              onClick={copyApiKey}
              className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
            >
              Copy
            </button>
          </div>

          <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
            <p className="text-yellow-200 text-sm">
              ⚠️ Keep your API key secure. Never commit it to version control or share it publicly.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/marketplace" className="glass rounded-2xl p-6 hover:bg-white/5 transition group">
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">🛒</div>
              <span className="text-white/40 group-hover:text-white/60 transition">→</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Agent Marketplace</h3>
            <p className="text-white/70 text-sm">Browse and install agents to extend your OS capabilities</p>
          </Link>

          <Link href="/resources/developers/quickstart" className="glass rounded-2xl p-6 hover:bg-white/5 transition group">
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">🚀</div>
              <span className="text-white/40 group-hover:text-white/60 transition">→</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Build Your First Agent</h3>
            <p className="text-white/70 text-sm">Follow our quickstart guide to create and deploy an agent in 10 minutes</p>
          </Link>

          <Link href="/resources/developers/api" className="glass rounded-2xl p-6 hover:bg-white/5 transition group">
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">📚</div>
              <span className="text-white/40 group-hover:text-white/60 transition">→</span>
            </div>
            <h3 className="text-xl font-bold mb-2">API Reference</h3>
            <p className="text-white/70 text-sm">Explore all available tools: messages, calendar, contacts, storage, and more</p>
          </Link>

          <Link href="/resources/developers/examples" className="glass rounded-2xl p-6 hover:bg-white/5 transition group">
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">💡</div>
              <span className="text-white/40 group-hover:text-white/60 transition">→</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Example Agents</h3>
            <p className="text-white/70 text-sm">See complete implementations of meeting schedulers, travel planners, and more</p>
          </Link>

          <div className="glass rounded-2xl p-6 opacity-50 cursor-not-allowed">
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">🏪</div>
              <span className="text-white/40">→</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Publish to Agent Store</h3>
            <p className="text-white/70 text-sm">Coming soon: Submit your agent for review and distribution</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-12 glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="text-center py-12 text-white/50">
            <div className="text-4xl mb-3">📭</div>
            <p>No activity yet</p>
            <p className="text-sm mt-1">Start building to see your agent usage and metrics here</p>
          </div>
        </div>
      </div>
    </main>
  );
}
