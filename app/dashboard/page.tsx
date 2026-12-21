'use client';

import { useEffect, useState } from 'react';
import { useRequireAuth } from '@/lib/auth-context';
import Link from 'next/link';
import IdeaBox from '@/components/IdeaBox';

const nextSteps = [
  {
    href: '/vision',
    icon: '🔭',
    title: 'Explore the Vision',
    text: 'Learn where Meta-OS is headed and how it ends the app maze.',
  },
  {
    href: '/roadmap',
    icon: '🗺️',
    title: 'Follow the Roadmap',
    text: 'See what we are building next and when early access opens up.',
  },
  {
    href: '/kernel',
    icon: '🌟',
    title: 'Try MetaOS AI',
    text: 'Talk to the MetaOS kernel and get a feel for an AI-first operating system.',
  },
  {
    href: '/marketplace',
    icon: '🛒',
    title: 'Agent Marketplace',
    text: 'Browse and install agents to extend your OS capabilities.',
  },
  {
    href: '/resources/developers/quickstart',
    icon: '🚀',
    title: 'Build Your First Agent',
    text: 'Developers: follow the quickstart guide to create an agent for Meta-OS.',
  },
  {
    href: '/resources/docs',
    icon: '📚',
    title: 'Read the Docs',
    text: 'Core concepts, the security model, and the developer API reference.',
  },
];

export default function DashboardPage() {
  const { user, logout, isAuthenticated } = useRequireAuth();
  const [isNewMember, setIsNewMember] = useState(false);

  useEffect(() => {
    setIsNewMember(new URLSearchParams(window.location.search).has('welcome'));
  }, []);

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

  const displayName = user.name || user.email.split('@')[0];
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : null;

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="glass border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-semibold text-lg">METAOS LABS</Link>
            <span className="text-white/40">|</span>
            <span className="text-white/70">My Account</span>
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
          <h1 className="text-4xl font-bold mb-2">
            {isNewMember ? `Welcome to the vision, ${displayName}! 🎉` : `Welcome back, ${displayName}! 👋`}
          </h1>
          <p className="text-white/70">
            {isNewMember
              ? "Your account is ready. You're now part of the community building the first full AI mobile operating system. Start by sharing your idea below."
              : "Thanks for being part of the community building the first full AI mobile operating system."}
          </p>
        </div>

        {/* Admin: read what members have shared */}
        {user.isAdmin && (
          <Link
            href="/admin"
            className="glass rounded-2xl p-5 mb-8 flex items-center justify-between gap-4 hover:bg-white/5 transition group"
          >
            <div>
              <div className="text-xs uppercase tracking-wider text-purple-300 mb-1">Admin</div>
              <div className="font-semibold">🛠️ Open the admin dashboard: members, sign-ups and ideas</div>
            </div>
            <span className="text-white/40 group-hover:text-white/70 transition">→</span>
          </Link>
        )}

        {/* Ideas for the first full AI mobile OS */}
        <IdeaBox highlight={isNewMember} />

        {/* Account */}
        <div className="glass rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Your Membership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-white/60 mb-1">Name</div>
              <div className="font-medium break-words">{user.name || '—'}</div>
            </div>
            <div>
              <div className="text-sm text-white/60 mb-1">Email</div>
              <div className="font-medium break-all">{user.email}</div>
            </div>
            <div>
              <div className="text-sm text-white/60 mb-1">Member since</div>
              <div className="font-medium">{memberSince || '—'}</div>
            </div>
          </div>
          <p className="mt-6 text-sm text-white/60">
            As Meta-OS evolves, members get early updates, developer previews, and pilot access first.
          </p>
        </div>

        {/* Next steps */}
        <h2 className="text-2xl font-bold mb-6">What you can do next</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nextSteps.map((step) => (
            <Link key={step.href} href={step.href} className="glass rounded-2xl p-6 hover:bg-white/5 transition group">
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{step.icon}</div>
                <span className="text-white/40 group-hover:text-white/60 transition">→</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-white/70 text-sm">{step.text}</p>
            </Link>
          ))}
        </div>

        {/* Developer API keys */}
        <div className="mt-12 glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-2">Developer API Keys</h2>
          <p className="text-white/70">
            API keys for building on Meta-OS are coming soon. Until then, the developer docs cover the SDK and agent manifests.
          </p>
        </div>
      </div>
    </main>
  );
}
