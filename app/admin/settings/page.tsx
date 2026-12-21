'use client';

import { useEffect, useState } from 'react';
import { metaosClient, type AdminHealth, type AnnouncementTone, type SiteSettings } from '@/lib/metaos-client';
import { Button, Loading, Notice, PageHeader, Panel, Pill, Toggle, formatDateTime, inputClass, useAdminData } from '@/components/admin/ui';
import { AnnouncementBar } from '@/components/AnnouncementBanner';

const TONES: { value: AnnouncementTone; label: string }[] = [
  { value: 'info', label: 'News (violet)' },
  { value: 'success', label: 'Good news (green)' },
  { value: 'warning', label: 'Heads-up (amber)' },
];

function uptime(seconds: number) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return d ? `${d} d ${h} h` : h ? `${h} h ${m} min` : `${m} min`;
}

/** Site-wide settings: the announcement banner, the sign-up switch, and system health. */
export default function AdminSettingsPage() {
  const { data: settings, setData: setSettings, error } = useAdminData(() => metaosClient.getAdminSettings());
  const [text, setText] = useState('');
  const [tone, setTone] = useState<AnnouncementTone>('info');
  const [active, setActive] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    if (settings) {
      setText(settings.announcement.text);
      setTone(settings.announcement.tone);
      setActive(settings.announcement.active);
    }
  }, [settings]);

  if (error) return <Notice tone="error">{error}</Notice>;
  if (!settings) return <Loading />;

  const save = async (key: string, patch: Parameters<typeof metaosClient.saveAdminSettings>[0], success: string) => {
    setBusy(key);
    setFeedback(null);
    try {
      setSettings(await metaosClient.saveAdminSettings(patch));
      setFeedback({ tone: 'success', text: success });
    } catch (err: any) {
      setFeedback({ tone: 'error', text: err?.message || 'Could not save. Please try again.' });
    } finally {
      setBusy(null);
    }
  };

  const changed = text.trim() !== settings.announcement.text || tone !== settings.announcement.tone || active !== settings.announcement.active;

  return (
    <>
      <PageHeader title="Settings" subtitle="Changes here apply to the whole website right away." />
      {feedback && <Notice tone={feedback.tone} onClose={() => setFeedback(null)}>{feedback.text}</Notice>}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Panel title="Announcement banner" action={settings.announcement.active && settings.announcement.text ? <Pill tone="green">Showing on the site</Pill> : <Pill>Off</Pill>}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                save('announcement', { announcement: { text: text.trim(), tone, active: active && !!text.trim() } }, active && text.trim() ? 'The banner is live on every page.' : 'Banner saved. It is not showing on the site.');
              }}
              className="space-y-4"
            >
              <label className="block">
                <span className="mb-1 flex justify-between text-sm text-white/70">
                  <span>Message</span>
                  <span className="tabular-nums text-white/40">{text.length}/280</span>
                </span>
                <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={280} rows={3} className={inputClass} placeholder="e.g. We're opening the first Meta-OS beta to members in 2027. Share your ideas on your account page!" aria-label="Announcement message" />
              </label>
              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 text-sm text-white/70">
                  Style
                  <select value={tone} onChange={(e) => setTone(e.target.value as AnnouncementTone)} className="rounded-lg border border-white/10 bg-black/30 px-2 py-1.5 text-sm text-white">
                    {TONES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </label>
                <span className="flex items-center gap-2 text-sm text-white/70">
                  <Toggle checked={active} onChange={setActive} label="Show the banner on the site" />
                  Show on the site
                </span>
              </div>
              {text.trim() && (
                <div>
                  <p className="mb-1.5 text-xs text-white/45">Preview</p>
                  <div className="overflow-hidden rounded-lg border border-white/[0.07]">
                    <AnnouncementBar text={text.trim()} tone={tone} />
                  </div>
                </div>
              )}
              <Button type="submit" variant="primary" disabled={!changed || busy !== null}>{busy === 'announcement' ? 'Saving…' : 'Save banner'}</Button>
            </form>
          </Panel>

          <Panel title="Sign-ups">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white">{settings.signupsOpen ? 'Anyone can create an account.' : 'Sign-ups are paused.'}</p>
                <p className="mt-1 text-xs text-white/50">
                  When paused, the sign-up page says so and new accounts are refused. Members who already joined can still sign in.
                </p>
              </div>
              <Toggle
                checked={settings.signupsOpen}
                disabled={busy !== null}
                label="Allow new sign-ups"
                onChange={(open) => {
                  if (!open && !window.confirm('Pause sign-ups? Nobody new can join until you turn them back on.')) return;
                  save('signups', { signupsOpen: open }, open ? 'Sign-ups are open again.' : 'Sign-ups are paused.');
                }}
              />
            </div>
          </Panel>
        </div>

        <HealthPanel />
      </div>
    </>
  );
}

function HealthPanel() {
  const { data, error, reload } = useAdminData<AdminHealth>(() => metaosClient.getAdminHealth());
  const row = (label: string, ok: boolean | null, value: React.ReactNode) => (
    <li className="flex items-center justify-between gap-3 py-2.5">
      <span className="text-sm text-white/70">{label}</span>
      <span className="flex items-center gap-2 text-sm text-white">
        {value}
        {ok !== null && <Pill tone={ok ? 'green' : 'red'}>{ok ? '✓ OK' : '✕ Problem'}</Pill>}
      </span>
    </li>
  );
  return (
    <Panel title="System health" action={<Button variant="ghost" onClick={reload}>Check again</Button>}>
      {error ? (
        <div className="space-y-2" data-health>
          <Pill tone="red">✕ Backend unreachable</Pill>
          <p className="text-sm text-white/60">{error}</p>
        </div>
      ) : !data ? (
        <Loading label="Checking…" />
      ) : (
        <>
          <ul className="divide-y divide-white/[0.06]" data-health>
            {row('Backend (Render)', true, `up ${uptime(data.uptimeSeconds)}`)}
            {row('Database', data.database === 'connected', `${data.databaseResponseMs} ms`)}
            {row('AI chat (DeepSeek)', data.aiConfigured, data.aiConfigured ? 'Key set' : 'No key')}
            {row('Owners in ADMIN_EMAILS', data.owners > 0, data.owners)}
            {row('Environment', null, data.environment)}
          </ul>
          <p className="mt-3 text-xs text-white/40">Checked {formatDateTime(data.checkedAt)}</p>
        </>
      )}
    </Panel>
  );
}
