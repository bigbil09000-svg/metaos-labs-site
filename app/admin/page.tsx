'use client';

import Link from 'next/link';
import { metaosClient } from '@/lib/metaos-client';
import { Avatar, DailyBars, Empty, Loading, MemberPills, Notice, PageHeader, Panel, StatCard, StatusPill, formatDate, timeAgo, useAdminData } from '@/components/admin/ui';

/** Admin overview: the headline numbers, sign-ups over time, and what's new. */
export default function AdminOverviewPage() {
  const { data, error } = useAdminData(() =>
    Promise.all([metaosClient.getAdminStats(), metaosClient.getAdminMembers(), metaosClient.getAdminIdeas()]),
  );

  if (error) return <Notice tone="error">{error}</Notice>;
  if (!data) return <Loading />;
  const [stats, members, ideas] = data;

  return (
    <>
      <PageHeader title="Overview" subtitle="How the METAOS LABS community is growing." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Members" value={stats.totals.members.toLocaleString()} note={`+${stats.last7Days.members} this week`} href="/admin/members" />
        <StatCard label="Ideas" value={stats.totals.ideas.toLocaleString()} note={`${stats.totals.newIdeas} waiting for review`} href="/admin/ideas" />
        <StatCard label="AI chat messages" value={stats.totals.chatMessages.toLocaleString()} note="All time" href="/admin/chats" />
        <StatCard label="Today" value={stats.today.members.toLocaleString()} note={`new members · ${stats.today.ideas} new ideas`} />
      </div>

      <div className="mt-6">
        <DailyBars title="New members per day" unit="new members" days={stats.daily.map((d) => ({ date: d.date, value: d.members }))} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Latest ideas" action={<Link href="/admin/ideas" className="text-sm text-violet-300 hover:text-violet-200">View all →</Link>}>
          {ideas.length === 0 ? (
            <Empty>No ideas yet.</Empty>
          ) : (
            <ul className="divide-y divide-white/[0.06]" data-latest-ideas>
              {ideas.slice(0, 5).map((idea) => (
                <li key={idea.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">{idea.starred && <span className="text-amber-300" aria-label="Starred">★ </span>}{idea.title}</p>
                    <p className="mt-0.5 truncate text-xs text-white/50">
                      {idea.author.name || idea.author.email || 'Removed member'} · {timeAgo(idea.created_at)}
                    </p>
                  </div>
                  <StatusPill status={idea.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Newest members" action={<Link href="/admin/members" className="text-sm text-violet-300 hover:text-violet-200">View all →</Link>}>
          {members.length === 0 ? (
            <Empty>No members yet.</Empty>
          ) : (
            <table className="w-full text-sm" data-newest-members>
              <thead>
                <tr className="text-left text-xs text-white/45">
                  <th className="pb-2 font-normal">Member</th>
                  <th className="hidden pb-2 font-normal sm:table-cell">Joined</th>
                  <th className="pb-2 text-right font-normal">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {members.slice(0, 5).map((m) => (
                  <tr key={m.id}>
                    <td className="py-2.5 pr-3">
                      <Link href={`/admin/members/${m.id}`} className="flex min-w-0 items-center gap-2.5 hover:text-violet-200">
                        <Avatar name={m.name} email={m.email} size={28} />
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{m.name || '—'}</span>
                          <span className="block truncate text-xs text-white/50">{m.email}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="hidden whitespace-nowrap py-2.5 pr-3 text-white/60 sm:table-cell">{formatDate(m.created_at)}</td>
                    <td className="py-2.5 text-right"><MemberPills m={m} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Panel>
      </div>
    </>
  );
}
