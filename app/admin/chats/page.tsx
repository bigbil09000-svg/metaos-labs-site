'use client';

import Link from 'next/link';
import { metaosClient, type AdminChatActivity } from '@/lib/metaos-client';
import { DailyBars, Empty, Loading, Notice, PageHeader, Panel, Pill, StatCard, useAdminData } from '@/components/admin/ui';

function creditText(d: AdminChatActivity['deepseek']) {
  if (!d.configured) return { value: 'Not set', note: 'Add DEEPSEEK_API_KEY on Render', tone: 'amber' as const };
  if (d.error || d.balances.length === 0) return { value: 'Unknown', note: d.error || 'No balance returned', tone: 'amber' as const };
  const value = d.balances.map((b) => `${Number(b.total).toLocaleString(undefined, { maximumFractionDigits: 2 })} ${b.currency}`).join(' · ');
  return d.available
    ? { value, note: 'Enough credit to answer chats', tone: 'green' as const }
    : { value, note: 'Out of credit: top up on DeepSeek', tone: 'red' as const };
}

/** AI chat usage: counts only. What members write stays private. */
export default function AdminChatsPage() {
  const { data, error } = useAdminData(() => metaosClient.getChatActivity());

  if (error) return <Notice tone="error">{error}</Notice>;
  if (!data) return <Loading />;
  const credit = creditText(data.deepseek);

  return (
    <>
      <PageHeader title="AI chats" subtitle="How much members use the MetaOS AI. Only counts are shown here: what people write stays private." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Messages, all time" value={data.totals.messages.toLocaleString()} />
        <StatCard label="Messages, last 30 days" value={data.totals.last30Days.toLocaleString()} />
        <StatCard label="Active members, 7 days" value={data.totals.activeMembers7d.toLocaleString()} note="Sent at least one message" />
        <StatCard label="DeepSeek credit" value={<span className="break-words text-2xl">{credit.value}</span>} note={<Pill tone={credit.tone} wrap>{credit.note}</Pill>} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <DailyBars title="Messages per day" unit="messages" days={data.daily.map((d) => ({ date: d.date, value: d.messages }))} />
        <DailyBars title="Members chatting per day" unit="members chatting" days={data.daily.map((d) => ({ date: d.date, value: d.members }))} />
      </div>

      <div className="mt-6">
        <Panel title="Most active members, last 30 days">
          {data.topMembers.length === 0 ? (
            <Empty>Nobody has chatted with the AI in the last 30 days.</Empty>
          ) : (
            <table className="w-full text-sm" data-top-chatters>
              <thead>
                <tr className="text-left text-xs text-white/45">
                  <th className="pb-2 font-normal">Member</th>
                  <th className="pb-2 text-right font-normal">Messages</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {data.topMembers.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2.5 pr-3">
                      {m.email ? (
                        <Link href={`/admin/members/${m.id}`} className="hover:text-violet-200">
                          <span className="font-medium">{m.name || m.email}</span>
                          {m.name && <span className="ml-2 text-xs text-white/45">{m.email}</span>}
                        </Link>
                      ) : (
                        <span className="text-white/50">Removed member</span>
                      )}
                    </td>
                    <td className="py-2.5 text-right tabular-nums">{m.messages.toLocaleString()}</td>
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
