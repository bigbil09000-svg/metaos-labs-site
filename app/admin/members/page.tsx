'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { metaosClient } from '@/lib/metaos-client';
import { Avatar, Button, Empty, Loading, MemberPills, Notice, PageHeader, Panel, downloadCsv, formatDate, inputClass, useAdminData } from '@/components/admin/ui';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'admins', label: 'Admins' },
] as const;
type Filter = (typeof FILTERS)[number]['value'];

export default function AdminMembersPage() {
  const router = useRouter();
  const { data: members, error } = useAdminData(() => metaosClient.getAdminMembers());
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    const list = members ?? [];
    return {
      all: list.length,
      active: list.filter((m) => !m.suspended).length,
      suspended: list.filter((m) => m.suspended).length,
      admins: list.filter((m) => m.isAdmin).length,
    };
  }, [members]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (members ?? []).filter((m) => {
      if (filter === 'active' && m.suspended) return false;
      if (filter === 'suspended' && !m.suspended) return false;
      if (filter === 'admins' && !m.isAdmin) return false;
      return !q || m.email.toLowerCase().includes(q) || (m.name ?? '').toLowerCase().includes(q);
    });
  }, [members, query, filter]);

  if (error) return <Notice tone="error">{error}</Notice>;
  if (!members) return <Loading />;

  const exportCsv = () =>
    downloadCsv('members', [
      ['Joined', 'Name', 'Email', 'Role', 'Suspended', 'Ideas shared'],
      ...shown.map((m) => [new Date(m.created_at).toISOString(), m.name, m.email, m.isOwner ? 'owner' : m.role, m.suspended, m.ideas]),
    ]);

  return (
    <>
      <PageHeader
        title="Members"
        subtitle={`${members.length.toLocaleString()} people have joined the vision.`}
        action={<Button onClick={exportCsv} disabled={shown.length === 0}>Download CSV</Button>}
      />

      <Panel>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter members">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${filter === f.value ? 'bg-white/[0.1] text-white' : 'text-white/60 hover:text-white'}`}
              >
                {f.label} <span className="tabular-nums text-white/45">{counts[f.value]}</span>
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email"
            aria-label="Search members"
            className={`${inputClass} sm:w-64`}
          />
        </div>

        {shown.length === 0 ? (
          <Empty>{members.length === 0 ? 'No members yet.' : 'No members match.'}</Empty>
        ) : (
          <div className="relative -mx-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm" data-members-table>
              <thead>
                <tr className="border-b border-white/[0.07] text-left text-xs text-white/45">
                  <th className="px-5 pb-2 font-normal">Member</th>
                  <th className="px-3 pb-2 font-normal">Joined</th>
                  <th className="px-3 pb-2 text-right font-normal">Ideas</th>
                  <th className="px-3 pb-2 font-normal">Access</th>
                  <th className="px-5 pb-2"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {shown.map((m) => (
                  <tr
                    key={m.id}
                    className="cursor-pointer transition-colors hover:bg-white/[0.03]"
                    onClick={() => router.push(`/admin/members/${m.id}`)}
                  >
                    <td className="px-5 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar name={m.name} email={m.email} />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">{m.name || '—'}</p>
                          <p className="truncate text-xs text-white/50">{m.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-white/65">{formatDate(m.created_at)}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-white/80">{m.ideas}</td>
                    <td className="px-3 py-3"><MemberPills m={m} /></td>
                    <td className="px-5 py-3 text-right">
                      <Link href={`/admin/members/${m.id}`} onClick={(e) => e.stopPropagation()} className="text-violet-300 hover:text-violet-200">
                        Manage<span className="sr-only"> {m.name || m.email}</span> →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
