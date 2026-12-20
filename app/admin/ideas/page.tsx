'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRequireAuth } from '@/lib/auth-context';
import { metaosClient, ApiError, type AdminIdea } from '@/lib/metaos-client';

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

// Members typed these values, so a leading = + - @ must not become a spreadsheet formula.
const csvCell = (value: string | null | undefined) => {
  let text = value ?? '';
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

function downloadCsv(ideas: AdminIdea[]) {
  const rows = [
    ['Shared on', 'Name', 'Email', 'Idea', 'Details'],
    ...ideas.map((idea) => [
      new Date(idea.created_at).toISOString(),
      idea.author.name,
      idea.author.email,
      idea.title,
      idea.details,
    ]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `metaos-ideas-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

/** Every idea members have shared, for the site admin (ADMIN_EMAILS on the backend). */
export default function AdminIdeasPage() {
  const { isAuthenticated } = useRequireAuth();
  const [ideas, setIdeas] = useState<AdminIdea[] | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;
    metaosClient
      .getAllIdeas()
      .then(setIdeas)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 403) setForbidden(true);
        else setError(err.message || 'We could not load the ideas. Please refresh in a moment.');
      });
  }, [isAuthenticated]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!ideas || !q) return ideas ?? [];
    return ideas.filter((idea) =>
      [idea.title, idea.details, idea.author.name, idea.author.email].some((field) =>
        field?.toLowerCase().includes(q),
      ),
    );
  }, [ideas, query]);

  const loading = !isAuthenticated || (!ideas && !forbidden && !error);

  return (
    <main className="min-h-screen">
      <header className="glass border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-semibold text-lg">METAOS LABS</Link>
            <span className="text-white/40">|</span>
            <span className="text-white/70">Members&apos; Ideas</span>
          </div>
          <Link href="/dashboard" className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition">
            ← My Account
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-12">
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-white/70">Loading ideas...</p>
          </div>
        ) : forbidden ? (
          <div className="glass rounded-3xl p-8 text-center">
            <h1 className="text-2xl font-bold mb-2">This page is for the METAOS LABS team</h1>
            <p className="text-white/70 mb-6">Your own ideas are on your account page.</p>
            <Link href="/dashboard#ideas" className="text-purple-300 hover:text-purple-200 underline">
              Go to my ideas
            </Link>
          </div>
        ) : error ? (
          <div role="alert" className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-4xl font-bold mb-2">Members&apos; Ideas</h1>
                <p className="text-white/70">
                  {ideas!.length === 0
                    ? 'No ideas yet. They will appear here as members share them.'
                    : `${ideas!.length} idea${ideas!.length === 1 ? '' : 's'} for the first full AI mobile OS, newest first.`}
                </p>
              </div>
              {ideas!.length > 0 && (
                <button
                  type="button"
                  onClick={() => downloadCsv(ideas!)}
                  className="px-5 py-2.5 rounded-xl glass text-sm font-medium hover:bg-white/10 transition"
                >
                  ⬇ Download as spreadsheet (CSV)
                </button>
              )}
            </div>

            {ideas!.length > 0 && (
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ideas, names or emails"
                aria-label="Search ideas"
                className="w-full mb-6 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition"
              />
            )}

            <ul className="space-y-4">
              {shown.map((idea) => (
                <li key={idea.id} className="glass rounded-2xl p-6">
                  <p className="text-lg font-semibold break-words">{idea.title}</p>
                  {idea.details && (
                    <p className="text-white/75 mt-2 whitespace-pre-line break-words">{idea.details}</p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/50">
                    <span>{idea.author.name || 'Member'}</span>
                    {idea.author.email && (
                      <a href={`mailto:${idea.author.email}`} className="text-purple-300 hover:text-purple-200 break-all">
                        {idea.author.email}
                      </a>
                    )}
                    <span>{formatDateTime(idea.created_at)}</span>
                  </div>
                </li>
              ))}
            </ul>
            {ideas!.length > 0 && shown.length === 0 && (
              <p className="text-white/50 text-center py-8">No ideas match “{query}”.</p>
            )}
          </>
        )}
      </div>
    </main>
  );
}
