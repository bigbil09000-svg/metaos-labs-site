'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRequireAuth } from '@/lib/auth-context';
import { Avatar, Loading } from './ui';

const ICONS: Record<string, ReactNode> = {
  overview: <path d="M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10" />,
  members: <path d="M16 19v-1a4 4 0 00-4-4H6a4 4 0 00-4 4v1M9 10a3 3 0 100-6 3 3 0 000 6zm13 9v-1a4 4 0 00-3-3.87M16 4.13a3 3 0 010 5.74" />,
  ideas: <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.6.45 1 1.1 1.1 1.85L9.6 16h4.8l.1-.35c.1-.75.5-1.4 1.1-1.85A6 6 0 0012 3z" />,
  chats: <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />,
  settings: <path d="M12 15a3 3 0 100-6 3 3 0 000 6zm7.4-3a7.4 7.4 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7.5 7.5 0 00-2-1.2L14.5 3h-4l-.4 2.6a7.5 7.5 0 00-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 000 2.4l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 002 1.2l.4 2.6h4l.4-2.6a7.5 7.5 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z" />,
  website: <path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3" />,
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export const ADMIN_NAV = [
  { href: '/admin', label: 'Overview', icon: 'overview' },
  { href: '/admin/members', label: 'Members', icon: 'members' },
  { href: '/admin/ideas', label: 'Ideas', icon: 'ideas' },
  { href: '/admin/chats', label: 'AI chats', icon: 'chats' },
  { href: '/admin/settings', label: 'Settings', icon: 'settings' },
];

const isActive = (pathname: string, href: string) => (href === '/admin' ? pathname === '/admin' : pathname === href || pathname.startsWith(`${href}/`));

function Sidebar({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <Link href="/admin" onClick={onNavigate} className="flex items-center gap-2.5 px-5 py-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white">M</span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold tracking-wide text-white">METAOS LABS</span>
          <span className="block text-xs text-white/50">Admin panel</span>
        </span>
      </Link>
      <nav aria-label="Admin" className="flex-1 space-y-0.5 px-3">
        {ADMIN_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active ? 'bg-violet-500/15 text-white' : 'text-white/65 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              <span className={active ? 'text-violet-300' : ''}>
                <Icon name={item.icon} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/[0.07] p-3">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white">
          <Icon name="website" />
          Back to website
        </Link>
      </div>
    </div>
  );
}

/** The back-office frame around every /admin page: sidebar, top bar and the admin-only gate. */
export default function AdminShell({ children }: { children: ReactNode }) {
  const { user, loading, isAuthenticated, logout } = useRequireAuth();
  const pathname = usePathname() || '/admin';
  const [menuOpen, setMenuOpen] = useState(false);
  const current = ADMIN_NAV.find((item) => isActive(pathname, item.href));

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  if (loading || !isAuthenticated || !user) {
    return (
      <div className="fixed inset-0 z-0 flex items-center justify-center bg-[#0b0d13]">
        <Loading label="Checking your admin access…" />
      </div>
    );
  }

  if (!user.isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0d13] px-6">
        <div className="max-w-md rounded-xl border border-white/[0.07] bg-[#14161f] p-8 text-center">
          <h1 className="text-xl font-semibold text-white">This page is for the METAOS LABS team</h1>
          <p className="mt-2 text-sm text-white/60">
            You&apos;re signed in as <span className="font-medium text-white" data-signed-in-as>{user.email}</span>, which doesn&apos;t have admin access.
          </p>
          <p className="mt-2 text-sm text-white/60">If you&apos;re on the team, sign out and sign in with your admin account.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => logout()} className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500">
              Sign out
            </button>
            <Link href="/dashboard" className="rounded-lg px-4 py-2 text-sm text-white/70 ring-1 ring-inset ring-white/10 hover:bg-white/[0.06] hover:text-white">
              Go to my account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0d13] text-white" data-admin-shell>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-white/[0.07] bg-[#0f1118] lg:block" data-admin-sidebar>
        <Sidebar pathname={pathname} />
      </aside>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button className="absolute inset-0 bg-black/60" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-white/[0.07] bg-[#0f1118]">
            <Sidebar pathname={pathname} onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-white/[0.07] bg-[#0b0d13]/90 px-4 backdrop-blur sm:px-6">
          <button
            className="-ml-1 rounded-lg p-2 text-white/70 hover:bg-white/[0.06] hover:text-white lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <p className="min-w-0 truncate text-sm text-white/55">
            <span className="hidden sm:inline">Admin / </span>
            <span className="font-medium text-white">{current?.label ?? 'Admin'}</span>
          </p>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right leading-tight sm:block">
              <p className="text-sm font-medium text-white" data-admin-name>{user.name || user.email}</p>
              <p className="text-xs text-white/50">{user.isOwner ? 'Owner' : 'Admin'}</p>
            </div>
            <Avatar name={user.name} email={user.email} size={32} />
            <button onClick={() => logout()} className="rounded-lg px-3 py-1.5 text-sm text-white/70 ring-1 ring-inset ring-white/10 hover:bg-white/[0.06] hover:text-white">
              Sign out
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
