'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRequireAuth } from '@/lib/auth-context';
import { metaosClient, ApiError, type AdminMember, type AdminStats } from '@/lib/metaos-client';

// Bars use one validated violet (passes the dataviz checks on the dark surface).
const BAR_COLOR = '#8b5cf6';

const shortDate = (isoDay: string) =>
  new Date(`${isoDay}T00:00:00Z`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

// Members typed these values, so a leading = + - @ must not become a spreadsheet formula.
const csvCell = (value: string | number | null | undefined) => {
  let text = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

function downloadMembersCsv(members: AdminMember[]) {
  const rows = [
    ['Joined', 'Name', 'Email', 'Ideas shared'],
    ...members.map((m) => [new Date(m.created_at).toISOString(), m.name, m.email, m.ideas]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `metaos-members-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function StatTile({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div className="glass rounded-2xl p-5">
      <p className="text-sm text-white/60">{label}</p>
      <p className="mt-1 text-4xl font-semibold tabular-nums">{value.toLocaleString()}</p>
      {note && <p className="mt-1 text-sm text-white/55">{note}</p>}
    </div>
  );
}

/** One series per chart, one axis, bars anchored to the baseline, a tooltip per bar and a table view. */
function DailyBars({ title, unit, days }: { title: string; unit: string; days: { date: string; value: number }[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...days.map((d) => d.value));
  const total = days.reduce((sum, d) => sum + d.value, 0);
  const shown = active === null ? null : days[active];

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-white/55 tabular-nums">{total.toLocaleString()} in 30 days</p>
      </div>
      <p className="mt-1 h-5 text-sm text-white/80" aria-live="polite">
        {shown ? `${shortDate(shown.date)}: ${shown.value} ${unit}` : ''}
      </p>

      <div className="mt-2 flex gap-3">
        <div className="flex h-36 flex-col justify-between text-right text-[11px] text-white/40 tabular-nums" aria-hidden="true">
          <span>{max}</span>
          <span>0</span>
        </div>
        <div className="flex-1">
          <div className="relative h-36 border-b border-white/20" onMouseLeave={() => setActive(null)} aria-hidden="true">
            <div className="absolute inset-x-0 top-0 border-t border-dashed border-white/10" />
            <div className="absolute inset-0 flex items-end gap-[2px]">
              {days.map((d, i) => (
                <div
                  key={d.date}
                  className="flex h-full flex-1 cursor-default items-end"
                  onMouseEnter={() => setActive(i)}
                  onTouchStart={() => setActive(i)}
                >
                  <div
                    className="w-full rounded-t-[4px] transition-opacity"
                    style={{
                      height: `${(d.value / max) * 100}%`,
                      background: BAR_COLOR,
                      opacity: active === null || active === i ? 1 : 0.45,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-white/40" aria-hidden="true">
            <span>{shortDate(days[0].date)}</span>
            <span>{shortDate(days[days.length - 1].date)}</span>
          </div>
        </div>
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-white/55 hover:text-white/80">Show as a table</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead className="text-white/50">
            <tr>
              <th className="py-1 font-normal">Day</th>
              <th className="py-1 text-right font-normal">{unit[0].toUpperCase() + unit.slice(1)}</th>
            </tr>
          </thead>
          <tbody>
            {[...days].reverse().map((d) => (
              <tr key={d.date} className="border-t border-white/5">
                <td className="py-1 text-white/75">{shortDate(d.date)}</td>
                <td className="py-1 text-right">{d.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

/** The site admin's dashboard (emails listed in ADMIN_EMAILS on the backend). */
export default function AdminDashboardPage() {
  const { isAuthenticated } = useRequireAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [members, setMembers] = useState<AdminMember[] | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const [removing, setRemoving] = useState<string | null>(null);

  const load = () =>
    Promise.all([metaosClient.getAdminStats(), metaosClient.getAdminMembers()])
      .then(([s, m]) => {
        setStats(s);
        setMembers(m);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 403) setForbidden(true);
        else setError(err.message || 'We could not load the dashboard. Please refresh in a moment.');
      });

  useEffect(() => {
    if (isAuthenticated) load();
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!members || !q) return members ?? [];
    return members.filter((m) => [m.name, m.email].some((field) => field?.toLowerCase().includes(q)));
  }, [members, query]);

  const remove = async (member: AdminMember) => {
    const who = member.name ? `${member.name} (${member.email})` : member.email;
    if (!window.confirm(`Remove ${who}?\n\nThis deletes their account, ideas and chat history. It can't be undone.`)) return;
    setRemoving(member.id);
    setNotice('');
    setError('');
    try {
      await metaosClient.removeMember(member.id);
      setNotice(`${who} was removed.`);
      await load();
    } catch (err: any) {
      setError(err?.message || 'We could not remove this member. Please try again.');
    } finally {
      setRemoving(null);
    }
  };

  const loading = !isAuthenticated || (!stats && !forbidden && !error);

  return (
    <main className="min-h-screen">
      <header className="glass border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="font-semibold text-lg shrink-0">METAOS LABS</Link>
            <span className="text-white/40">|</span>
            <span className="text-white/70 truncate">Admin</span>
          </div>
          <Link href="/dashboard" className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition shrink-0">
            ← My Account
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12">
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-white/70">Loading the dashboard...</p>
          </div>
        ) : forbidden ? (
          <div className="glass rounded-3xl p-8 text-center">
            <h1 className="text-2xl font-bold mb-2">This page is for the METAOS LABS team</h1>
            <p className="text-white/70 mb-6">Your account and ideas are on your account page.</p>
            <Link href="/dashboard" className="text-purple-300 hover:text-purple-200 underline">Go to my account</Link>
          </div>
        ) : !stats || !members ? (
          <div role="alert" className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-white/70">Everyone who has joined the vision, and what they are sharing.</p>
              </div>
              <Link href="/admin/ideas" className="px-5 py-2.5 rounded-xl glass text-sm font-medium hover:bg-white/10 transition text-center">
                📬 Read members&apos; ideas →
              </Link>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <StatTile label="Members" value={stats.totals.members} note={`+${stats.last7Days.members} in the last 7 days`} />
              <StatTile label="Ideas shared" value={stats.totals.ideas} note={`+${stats.last7Days.ideas} in the last 7 days`} />
              <StatTile label="AI chat messages" value={stats.totals.chatMessages} />
            </div>

            <div className="mt-4 grid lg:grid-cols-2 gap-4">
              <DailyBars title="New members per day" unit="new members" days={stats.daily.map((d) => ({ date: d.date, value: d.members }))} />
              <DailyBars title="Ideas shared per day" unit="ideas" days={stats.daily.map((d) => ({ date: d.date, value: d.ideas }))} />
            </div>

            <section className="mt-10" aria-labelledby="members-heading">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
                <h2 id="members-heading" className="text-2xl font-semibold">
                  Members <span className="text-white/45 font-normal">({members.length})</span>
                </h2>
                {members.length > 0 && (
                  <button
                    type="button"
                    onClick={() => downloadMembersCsv(members)}
                    className="px-5 py-2.5 rounded-xl glass text-sm font-medium hover:bg-white/10 transition"
                  >
                    ⬇ Download as spreadsheet (CSV)
                  </button>
                )}
              </div>

              {notice && (
                <p role="status" className="mb-4 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">{notice}</p>
              )}
              {error && (
                <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</p>
              )}

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search names or emails"
                aria-label="Search members"
                className="w-full mb-4 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition"
              />

              <div className="glass rounded-2xl overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="text-white/50">
                    <tr>
                      <th className="px-5 py-3 font-normal">Name</th>
                      <th className="px-5 py-3 font-normal">Email</th>
                      <th className="px-5 py-3 font-normal">Joined</th>
                      <th className="px-5 py-3 font-normal text-right">Ideas</th>
                      <th className="px-5 py-3 font-normal"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((m) => (
                      <tr key={m.id} className="border-t border-white/5">
                        <td className="px-5 py-3">{m.name || <span className="text-white/40">No name</span>}</td>
                        <td className="px-5 py-3 break-all">
                          <a href={`mailto:${m.email}`} className="text-purple-300 hover:text-purple-200">{m.email}</a>
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap text-white/70">{formatDate(m.created_at)}</td>
                        <td className="px-5 py-3 text-right tabular-nums">{m.ideas}</td>
                        <td className="px-5 py-3 text-right">
                          {m.isAdmin ? (
                            <span className="rounded-full border border-purple-400/40 px-2.5 py-1 text-xs text-purple-200">Admin</span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => remove(m)}
                              disabled={removing === m.id}
                              aria-label={`Remove ${m.email}`}
                              className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-300 hover:bg-red-500/10 transition disabled:opacity-50"
                            >
                              {removing === m.id ? 'Removing…' : 'Remove'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {members.length > 0 && shown.length === 0 && (
                  <p className="text-white/50 text-center py-8">No members match “{query}”.</p>
                )}
                {members.length === 0 && <p className="text-white/50 text-center py-8">No members yet.</p>}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
