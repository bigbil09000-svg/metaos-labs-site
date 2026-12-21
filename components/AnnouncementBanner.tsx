'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { metaosClient, type AnnouncementTone, type PublicSiteInfo } from '@/lib/metaos-client';

const STYLE: Record<AnnouncementTone, string> = {
  info: 'bg-violet-600/90 text-white',
  success: 'bg-emerald-600/90 text-white',
  warning: 'bg-amber-400 text-black',
};

const DISMISSED_KEY = 'metaos_banner_dismissed';

/** The bar itself; also used as the live preview in the admin settings. */
export function AnnouncementBar({ text, tone, onDismiss }: { text: string; tone: AnnouncementTone; onDismiss?: () => void }) {
  return (
    <div className={`relative px-10 py-2.5 text-center text-sm font-medium ${STYLE[tone] ?? STYLE.info}`} role="region" aria-label="Announcement" data-announcement>
      <p className="mx-auto max-w-4xl break-words">{text}</p>
      {onDismiss && (
        <button onClick={onDismiss} aria-label="Dismiss announcement" className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 opacity-70 hover:opacity-100">
          ✕
        </button>
      )}
    </div>
  );
}

/** Shows the announcement the admin posted, on every page except the admin panel. */
export default function AnnouncementBanner() {
  const pathname = usePathname() || '/';
  const [info, setInfo] = useState<PublicSiteInfo | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);

  useEffect(() => {
    setDismissed(localStorage.getItem(DISMISSED_KEY));
    metaosClient.getSiteInfo().then(setInfo).catch(() => {
      // No banner when the backend can't be reached; the rest of the site works as usual.
    });
  }, []);

  const a = info?.announcement;
  if (!a || !a.text || pathname.startsWith('/admin') || dismissed === a.text) return null;

  return (
    <AnnouncementBar
      text={a.text}
      tone={a.tone}
      onDismiss={() => {
        localStorage.setItem(DISMISSED_KEY, a.text);
        setDismissed(a.text);
      }}
    />
  );
}
