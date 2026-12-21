'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { metaosClient, type AdminIdea, type IdeaStatus } from '@/lib/metaos-client';
import { Button, Empty, IDEA_STATUSES, Loading, Notice, PageHeader, Panel, StatusPill, downloadCsv, formatDate, formatDateTime, inputClass, useAdminData } from '@/components/admin/ui';

type Filter = 'all' | 'starred' | IdeaStatus;

/** Review members' ideas: set a status, star favourites, reply, delete spam. */
export default function AdminIdeasPage() {
  const { data: ideas, setData: setIdeas, error } = useAdminData(() => metaosClient.getAdminIdeas());
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [actionError, setActionError] = useState('');

  const counts = useMemo(() => {
    const list = ideas ?? [];
    const c: Record<string, number> = { all: list.length, starred: list.filter((i) => i.starred).length };
    for (const s of IDEA_STATUSES) c[s.value] = list.filter((i) => i.status === s.value).length;
    return c;
  }, [ideas]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (ideas ?? []).filter((idea) => {
      if (filter === 'starred' && !idea.starred) return false;
      if (filter !== 'all' && filter !== 'starred' && idea.status !== filter) return false;
      if (!q) return true;
      return [idea.title, idea.details, idea.author.name, idea.author.email].some((t) => (t ?? '').toLowerCase().includes(q));
    });
  }, [ideas, filter, query]);

  if (error) return <Notice tone="error">{error}</Notice>;
  if (!ideas) return <Loading />;

  const replace = (updated: AdminIdea) => setIdeas((ideas ?? []).map((i) => (i.id === updated.id ? updated : i)));
  const act = async (fn: () => Promise<unknown>) => {
    setActionError('');
    try {
      await fn();
    } catch (err: any) {
      setActionError(err?.message || 'Something went wrong. Please try again.');
    }
  };

  const tabs: { value: Filter; label: string }[] = [{ value: 'all', label: 'All' }, ...IDEA_STATUSES, { value: 'starred', label: '★ Starred' }];

  const exportCsv = () =>
    downloadCsv('ideas', [
      ['Shared', 'Title', 'Details', 'Status', 'Starred', 'Reply', 'Name', 'Email'],
      ...shown.map((i) => [new Date(i.created_at).toISOString(), i.title, i.details, i.status, i.starred, i.admin_reply, i.author.name, i.author.email]),
    ]);

  return (
    <>
      <PageHeader
        title="Ideas"
        subtitle="Ideas members shared for building the first full AI mobile OS. Members see the status and your reply on their account page."
        action={<Button onClick={exportCsv} disabled={shown.length === 0}>Download CSV</Button>}
      />

      {actionError && <Notice tone="error" onClose={() => setActionError('')}>{actionError}</Notice>}

      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter ideas">
          {tabs.map((t) => (
            <button
              key={t.value}
              role="tab"
              aria-selected={filter === t.value}
              onClick={() => setFilter(t.value)}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${filter === t.value ? 'bg-white/[0.1] text-white' : 'text-white/60 hover:text-white'}`}
            >
              {t.label} <span className="tabular-nums text-white/45">{counts[t.value]}</span>
            </button>
          ))}
        </div>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ideas or members" aria-label="Search ideas" className={`${inputClass} md:w-64`} />
      </div>

      {shown.length === 0 ? (
        <Panel><Empty>{ideas.length === 0 ? 'No ideas yet. They will appear here as members share them.' : 'No ideas match.'}</Empty></Panel>
      ) : (
        <ul className="space-y-4" data-ideas-list>
          {shown.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} onChange={replace} onDeleted={() => setIdeas((ideas ?? []).filter((i) => i.id !== idea.id))} act={act} />
          ))}
        </ul>
      )}
    </>
  );
}

function IdeaCard({ idea, onChange, onDeleted, act }: { idea: AdminIdea; onChange: (i: AdminIdea) => void; onDeleted: () => void; act: (fn: () => Promise<unknown>) => Promise<void> }) {
  const [replying, setReplying] = useState(false);
  const [reply, setReply] = useState(idea.admin_reply ?? '');
  const [busy, setBusy] = useState(false);

  const update = (patch: Parameters<typeof metaosClient.updateIdea>[1]) =>
    act(async () => {
      setBusy(true);
      try {
        onChange(await metaosClient.updateIdea(idea.id, patch));
      } finally {
        setBusy(false);
      }
    });

  const saveReply = async (e: React.FormEvent) => {
    e.preventDefault();
    await update({ reply: reply.trim() || null });
    setReplying(false);
  };

  const remove = () => {
    if (!window.confirm(`Delete the idea "${idea.title}"? Use this for spam. It can't be undone.`)) return;
    act(async () => {
      await metaosClient.adminDeleteIdea(idea.id);
      onDeleted();
    });
  };

  return (
    <li className="rounded-xl border border-white/[0.07] bg-[#14161f] p-5" data-idea={idea.title}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <StatusPill status={idea.status} />
            <span className="text-xs text-white/45">{formatDate(idea.created_at)}</span>
          </div>
          <h3 className="mt-2 break-words font-semibold text-white">{idea.title}</h3>
          {idea.details && <p className="mt-1 whitespace-pre-line break-words text-sm text-white/70">{idea.details}</p>}
          <p className="mt-2 text-xs text-white/50">
            From{' '}
            {idea.author.id && idea.author.email ? (
              <Link href={`/admin/members/${idea.author.id}`} className="text-violet-300 hover:text-violet-200">
                {idea.author.name || idea.author.email}
              </Link>
            ) : (
              'a removed member'
            )}
            {idea.author.name && idea.author.email && <span> · {idea.author.email}</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => update({ starred: !idea.starred })}
            disabled={busy}
            aria-pressed={idea.starred}
            aria-label={idea.starred ? 'Unstar' : 'Star'}
            title={idea.starred ? 'Unstar' : 'Star as a favourite'}
            className={`rounded-lg px-2 py-1 text-lg leading-none transition-colors hover:bg-white/[0.06] ${idea.starred ? 'text-amber-300' : 'text-white/35'}`}
          >
            {idea.starred ? '★' : '☆'}
          </button>
          <select
            value={idea.status}
            onChange={(e) => update({ status: e.target.value as IdeaStatus })}
            disabled={busy}
            aria-label="Status"
            className="rounded-lg border border-white/10 bg-black/30 px-2 py-1.5 text-sm text-white focus:border-violet-400/60 focus:outline-none"
          >
            {IDEA_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {idea.admin_reply && !replying && (
        <div className="mt-4 rounded-lg border-l-2 border-violet-400/60 bg-violet-500/[0.07] px-4 py-3">
          <p className="text-xs text-violet-200/80">Your reply{idea.replied_at ? ` · ${formatDateTime(idea.replied_at)}` : ''}</p>
          <p className="mt-1 whitespace-pre-line break-words text-sm text-white/85" data-reply>{idea.admin_reply}</p>
        </div>
      )}

      {replying ? (
        <form onSubmit={saveReply} className="mt-4 space-y-2">
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            maxLength={2000}
            rows={3}
            autoFocus
            aria-label="Reply to the member"
            placeholder="Thank them, ask a question, or say what happens next. They will see this on their account page."
            className={inputClass}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="primary" disabled={busy}>{busy ? 'Saving…' : 'Save reply'}</Button>
            <Button type="button" variant="ghost" onClick={() => { setReplying(false); setReply(idea.admin_reply ?? ''); }}>Cancel</Button>
            {idea.admin_reply && (
              <Button type="button" variant="ghost" onClick={() => { setReply(''); update({ reply: null }).then(() => setReplying(false)); }}>
                Remove reply
              </Button>
            )}
          </div>
        </form>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
          <Button variant="ghost" onClick={() => setReplying(true)}>{idea.admin_reply ? 'Edit reply' : 'Reply'}</Button>
          <Button variant="ghost" className="text-rose-300 hover:text-rose-200" onClick={remove}>Delete</Button>
        </div>
      )}
    </li>
  );
}
