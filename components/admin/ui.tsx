'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { IdeaStatus } from '@/lib/metaos-client';

// Panels use one dark surface; the chart violet was validated against it (dataviz checks).
export const SURFACE = '#14161f';
export const BAR_COLOR = '#8b5cf6';

export const shortDate = (isoDay: string) =>
  new Date(`${isoDay}T00:00:00Z`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

export function timeAgo(iso: string, now = Date.now()) {
  const seconds = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return 'just now';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} d ago`;
  return formatDate(iso);
}

// Members typed these values, so a leading = + - @ must not become a spreadsheet formula.
const csvCell = (value: string | number | boolean | null | undefined) => {
  let text = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

export function downloadCsv(name: string, rows: (string | number | boolean | null | undefined)[][]) {
  const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `metaos-${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function Panel({ title, action, children, className = '', id }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`rounded-xl border border-white/[0.07] p-5 ${className}`} style={{ background: SURFACE }}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="text-[15px] font-semibold text-white">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({ label, value, note, href }: { label: string; value: ReactNode; note?: ReactNode; href?: string }) {
  const body = (
    <>
      <p className="text-[13px] font-medium text-white/55">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-white">{value}</p>
      {note && <p className="mt-1 text-[13px] text-white/55">{note}</p>}
    </>
  );
  const cls = 'block rounded-xl border border-white/[0.07] p-5';
  return href ? (
    <a href={href} className={`${cls} transition-colors hover:border-white/20`} style={{ background: SURFACE }} data-stat={label}>
      {body}
    </a>
  ) : (
    <div className={cls} style={{ background: SURFACE }} data-stat={label}>
      {body}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-white/55">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const PILL: Record<string, string> = {
  gray: 'bg-white/[0.06] text-white/70 ring-white/10',
  violet: 'bg-violet-500/15 text-violet-200 ring-violet-400/25',
  sky: 'bg-sky-500/15 text-sky-200 ring-sky-400/25',
  amber: 'bg-amber-500/15 text-amber-200 ring-amber-400/25',
  green: 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/25',
  red: 'bg-rose-500/15 text-rose-200 ring-rose-400/25',
};

export function Pill({ tone = 'gray', wrap = false, children }: { tone?: keyof typeof PILL; wrap?: boolean; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${wrap ? 'whitespace-normal' : 'whitespace-nowrap'} ${PILL[tone]}`}>{children}</span>;
}

export const IDEA_STATUSES: { value: IdeaStatus; label: string; tone: keyof typeof PILL }[] = [
  { value: 'new', label: 'New', tone: 'sky' },
  { value: 'reviewing', label: 'Reviewing', tone: 'amber' },
  { value: 'planned', label: 'Planned', tone: 'violet' },
  { value: 'done', label: 'Done', tone: 'green' },
];

export function StatusPill({ status = 'new' }: { status?: IdeaStatus }) {
  const s = IDEA_STATUSES.find((x) => x.value === status) ?? IDEA_STATUSES[0];
  return <Pill tone={s.tone}>{s.label}</Pill>;
}

export function MemberPills({ m }: { m: { isOwner?: boolean; isAdmin?: boolean; suspended?: boolean } }) {
  return (
    <span className="inline-flex flex-wrap gap-1">
      {m.isOwner ? <Pill tone="violet">Owner</Pill> : m.isAdmin ? <Pill tone="violet">Admin</Pill> : <Pill>Member</Pill>}
      {m.suspended && <Pill tone="red">Suspended</Pill>}
    </span>
  );
}

export function Avatar({ name, email, size = 32 }: { name?: string | null; email?: string | null; size?: number }) {
  const letter = (name || email || '?').trim().charAt(0).toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-violet-500/20 font-semibold text-violet-100"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {letter}
    </span>
  );
}

export function Button({ variant = 'secondary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'ghost' }) {
  const styles = {
    primary: 'bg-violet-600 text-white hover:bg-violet-500',
    secondary: 'bg-white/[0.06] text-white ring-1 ring-inset ring-white/10 hover:bg-white/[0.1]',
    danger: 'bg-rose-600/90 text-white hover:bg-rose-500',
    ghost: 'text-white/70 hover:bg-white/[0.06] hover:text-white',
  }[variant];
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
    />
  );
}

export const inputClass =
  'w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30';

export function Notice({ tone, children, onClose }: { tone: 'error' | 'success' | 'info'; children: ReactNode; onClose?: () => void }) {
  const style = {
    error: 'border-rose-400/30 bg-rose-500/10 text-rose-100',
    success: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100',
    info: 'border-sky-400/30 bg-sky-500/10 text-sky-100',
  }[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`mb-5 flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${style}`}>
      <div className="min-w-0 break-words">{children}</div>
      {onClose && (
        <button onClick={onClose} className="shrink-0 text-white/60 hover:text-white" aria-label="Dismiss">
          ✕
        </button>
      )}
    </div>
  );
}

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-10 text-sm text-white/60" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-violet-400" />
      {label}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-white/10 px-4 py-8 text-center text-sm text-white/50">{children}</p>;
}

/** A switch for on/off settings. */
export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${checked ? 'bg-violet-600' : 'bg-white/15'}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
    </button>
  );
}

/** One series per chart, one axis, bars anchored to the baseline, a tooltip per bar and a table view. */
export function DailyBars({ title, unit, days }: { title: string; unit: string; days: { date: string; value: number }[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...days.map((d) => d.value));
  const total = days.reduce((sum, d) => sum + d.value, 0);
  const shown = active === null ? null : days[active];

  return (
    <Panel
      title={title}
      action={<p className="text-sm text-white/55 tabular-nums">{total.toLocaleString()} in 30 days</p>}
    >
      <p className="-mt-2 h-5 text-sm text-white/80" aria-live="polite" data-chart-readout>
        {shown ? `${shortDate(shown.date)}: ${shown.value} ${unit}` : ''}
      </p>
      <div className="mt-2 flex gap-3">
        <div className="flex h-40 flex-col justify-between text-right text-[11px] text-white/40 tabular-nums" aria-hidden="true">
          <span>{max}</span>
          <span>0</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="relative h-40 border-b border-white/20" onMouseLeave={() => setActive(null)} aria-hidden="true">
            <div className="absolute inset-x-0 top-0 border-t border-dashed border-white/10" />
            <div className="absolute inset-0 flex items-end gap-[2px]">
              {days.map((d, i) => (
                <div
                  key={d.date}
                  data-bar
                  className="flex h-full flex-1 cursor-default items-end"
                  onMouseEnter={() => setActive(i)}
                  onTouchStart={() => setActive(i)}
                >
                  <div
                    className="w-full rounded-t-[4px] transition-opacity"
                    style={{ height: `${(d.value / max) * 100}%`, background: BAR_COLOR, opacity: active === null || active === i ? 1 : 0.45 }}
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
    </Panel>
  );
}

/** Loads admin data once (and again on reload()), with a friendly error message. */
export function useAdminData<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let live = true;
    load()
      .then((d) => live && (setData(d), setError('')))
      .catch((err: any) => live && setError(err?.message || 'Something went wrong. Please try again.'));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);
  return { data, setData, error, reload: () => setVersion((v) => v + 1) };
}
