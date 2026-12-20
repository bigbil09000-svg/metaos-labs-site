'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/*
 * Concept demo of the Meta-OS phone. It plays like a short video: each scene
 * animates on the phone while the caption explains the feature. Built from
 * HTML instead of a video file so it stays sharp, small and easy to update.
 */

type Scene = {
  key: string;
  icon: string;
  label: string;
  title: string;
  caption: string;
  duration: number; // ms
  Screen: (props: { t: number }) => JSX.Element;
};

// ---------- tiny animation helpers (t runs from 0 to 1 across a scene) ----------

const on = (t: number, at: number) => t >= at;

const appear = (visible: boolean) =>
  `transition-all duration-500 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`;

const typed = (text: string, t: number, start: number, end: number) => {
  if (t <= start) return '';
  if (t >= end) return text;
  return text.slice(0, Math.ceil((text.length * (t - start)) / (end - start)));
};

// A finger tap that lasts a moment (a fraction of the scene), starting at `at`.
const tapAt = (t: number, at: number, length = 0.07) => on(t, at) && !on(t, at + length);

function Tap({ pressed, className = '', children }: { pressed: boolean; className?: string; children: ReactNode }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center transition-transform duration-200 ${
        pressed ? 'scale-95' : 'scale-100'
      } ${className}`}
    >
      {children}
      {pressed && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="absolute h-6 w-6 rounded-full bg-white/30 ring-1 ring-white/60" />
          <span className="absolute h-6 w-6 rounded-full bg-white/40 motion-safe:animate-ping" />
        </span>
      )}
    </span>
  );
}

function Orb({ size = 28, active = false }: { size?: number; active?: boolean }) {
  return (
    <span
      className={`metaos-orb inline-block shrink-0 rounded-full bg-[conic-gradient(from_180deg,#a855f7,#3b82f6,#22d3ee,#a855f7)] ${
        active ? 'shadow-[0_0_24px_rgba(168,85,247,0.9)]' : 'shadow-[0_0_12px_rgba(168,85,247,0.5)]'
      }`}
      style={{ width: size, height: size }}
    />
  );
}

function AskBar({ listening = false, text = '' }: { listening?: boolean; text?: string }) {
  return (
    <div className="absolute inset-x-3 bottom-4 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.07] px-3 py-2.5 backdrop-blur">
      <Orb size={22} active={listening} />
      <span className="flex-1 truncate text-[12px] text-white/60">{text || (listening ? 'Listening…' : 'Ask Meta-OS anything')}</span>
      {listening ? (
        <span className="flex h-4 items-center gap-[3px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="metaos-wave-bar block h-4 w-[3px] rounded-full bg-purple-300"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </span>
      ) : (
        <span className="text-[13px] text-white/50">🎙️</span>
      )}
    </div>
  );
}

function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-2xl border border-white/10 bg-white/[0.06] p-3 ${className}`}>{children}</div>;
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-purple-600 to-blue-600 px-3 py-2 text-[12px] leading-snug text-white">
      {children}
    </div>
  );
}

// ---------- scenes ----------

function HomeScreen({ t }: { t: number }) {
  const cards = [
    { at: 0.1, icon: '📅', title: 'Design review · 10:00', sub: 'Leave in 25 min' },
    { at: 0.24, icon: '✈️', title: 'Flight to Lagos · Friday', sub: 'On time · check-in tomorrow' },
    { at: 0.38, icon: '💬', title: '3 replies need you', sub: 'Tap for a summary' },
  ];
  return (
    <div className="pt-5">
      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Monday morning</p>
      <h4 className="mt-1 text-[24px] font-semibold leading-tight">
        Good morning,
        <br />
        Ada
      </h4>
      <p className="mt-1 text-[12px] text-white/60">Here&apos;s what matters right now.</p>
      <div className="mt-4 space-y-2.5">
        {cards.map((c, i) => (
          <Card
            key={c.title}
            className={`${appear(on(t, c.at))} ${i === 2 && on(t, 0.68) && !on(t, 0.78) ? 'scale-[0.97] ring-2 ring-purple-300/70' : ''}`}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-[18px]">{c.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-medium">{c.title}</p>
                <p className="truncate text-[11px] text-white/55">{c.sub}</p>
              </div>
            </div>
          </Card>
        ))}
        <Card className={`${appear(on(t, 0.8))} border-purple-400/30 bg-purple-500/10`}>
          <p className="text-[11.5px] leading-snug text-white/85">
            <span className="font-medium">Sam</span> asks about dinner tonight. <span className="font-medium">Mum</span> sent
            photos. The team moved stand-up to 9:30.
          </p>
        </Card>
      </div>
      <p className={`${appear(on(t, 0.5))} absolute inset-x-0 bottom-[66px] text-center text-[10px] text-white/40`}>
        ︿ Swipe up for your apps
      </p>
      <AskBar />
    </div>
  );
}

const PLAN = [
  { icon: '🍽️', text: 'Find a table near your office', by: 'Dining agent' },
  { icon: '📅', text: 'Add it to your calendar', by: 'Calendar' },
  { icon: '💬', text: 'Send Sam the details', by: 'Messages' },
];

function AskScreen({ t }: { t: number }) {
  const request = 'Book dinner for two near the office at 7, and let Sam know.';
  const listening = t < 0.45;
  return (
    <div className="pt-6 space-y-3">
      {on(t, 0.04) && <UserBubble>{typed(request, t, 0.04, 0.4)}</UserBubble>}
      <div className={`${appear(on(t, 0.48))} flex items-start gap-2`}>
        <Orb size={20} />
        <div className="flex-1 space-y-2">
          <p className="text-[12px] text-white/85">Here&apos;s my plan:</p>
          {PLAN.map((step, i) => (
            <Card key={step.text} className={`${appear(on(t, 0.56 + i * 0.1))} flex items-center gap-2 py-2`}>
              <span className="text-[15px]">{step.icon}</span>
              <div className="min-w-0">
                <p className="text-[11.5px] leading-tight">{step.text}</p>
                <p className="text-[10px] text-purple-300/90">{step.by}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <AskBar listening={listening} text={listening && on(t, 0.04) ? 'Listening…' : ''} />
    </div>
  );
}

function ApproveScreen({ t }: { t: number }) {
  const sheetOpen = on(t, 0.06) && !on(t, 0.55);
  const results = [
    { at: 0.6, text: 'Table booked at Luca’s Kitchen, 7:00 PM' },
    { at: 0.68, text: 'Added to your calendar' },
    { at: 0.76, text: 'Sam has the time and address' },
  ];
  return (
    <div className="pt-6">
      <div className={`space-y-2 transition-opacity duration-500 ${on(t, 0.55) ? 'opacity-0' : 'opacity-40'}`}>
        {PLAN.map((step) => (
          <Card key={step.text} className="flex items-center gap-2 py-2">
            <span className="text-[15px]">{step.icon}</span>
            <p className="text-[11.5px]">{step.text}</p>
          </Card>
        ))}
      </div>

      <div className={`absolute inset-x-4 top-16 space-y-2 ${on(t, 0.58) ? '' : 'pointer-events-none'}`}>
        {results.map((r) => (
          <div key={r.text} className={`${appear(on(t, r.at))} flex items-center gap-2 rounded-2xl bg-green-500/10 border border-green-400/30 px-3 py-2`}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-[11px] text-black">✓</span>
            <p className="text-[11.5px] text-white/90">{r.text}</p>
          </div>
        ))}
        <div className={`${appear(on(t, 0.84))} flex items-center justify-between pt-1`}>
          <p className="text-[10.5px] text-white/55">Changed your mind?</p>
          <span className="rounded-full border border-white/20 px-3 py-1 text-[10.5px]">↩ Undo</span>
        </div>
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-white/15 bg-[#121526] p-4 pb-6 transition-transform duration-500 ease-out ${
          sheetOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" />
        <p className="text-[10px] uppercase tracking-widest text-purple-300">Needs your OK</p>
        <p className="mt-1 text-[15px] font-semibold">Book this table?</p>
        <div className="mt-3 space-y-1.5 text-[11.5px] text-white/80">
          <p>🍽️ Luca&apos;s Kitchen · 400 m from your office</p>
          <p>🕖 Tonight · 7:00 PM · 2 people</p>
          <p>💳 $20 deposit · refundable until 5 PM</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[12px] font-medium">
          <span className="rounded-xl border border-white/15 py-2 text-center text-white/80">Change</span>
          <Tap pressed={tapAt(t, 0.42)} className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-2">
            Approve
          </Tap>
        </div>
      </div>
    </div>
  );
}

function ScreensOnDemand({ t }: { t: number }) {
  const flights = [
    { time: '08:05 → 16:40', info: '1 stop', price: '$742', tag: '' },
    { time: '11:30 → 18:15', info: 'Nonstop', price: '$868', tag: 'Fastest' },
    { time: '22:10 → 07:55', info: '1 stop', price: '$689', tag: 'Cheapest' },
  ];
  const picked = on(t, 0.6);
  return (
    <div className="pt-6 space-y-3">
      {on(t, 0.02) && <UserBubble>{typed('Flights to Lagos next Friday, under $900', t, 0.02, 0.24)}</UserBubble>}
      <div className={`${appear(on(t, 0.3))} rounded-2xl border border-purple-400/40 bg-gradient-to-b from-purple-500/15 to-transparent p-3`}>
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">Friday · to Lagos</p>
          <span className="text-[9.5px] text-purple-200/80">✨ made for you</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {flights.map((f, i) => (
            <div
              key={f.time}
              className={`${appear(on(t, 0.36 + i * 0.06))} flex items-center justify-between rounded-xl px-2.5 py-2 text-[11px] ${
                picked && i === 1 ? 'bg-white/15 ring-1 ring-purple-300' : 'bg-white/[0.05]'
              }`}
            >
              <div>
                <p className="font-medium">{f.time}</p>
                <p className="text-white/55">
                  {f.info}
                  {f.tag && <span className="ml-1.5 rounded-full bg-purple-500/30 px-1.5 text-[9.5px] text-purple-100">{f.tag}</span>}
                </p>
              </div>
              <p className="text-[12.5px] font-semibold">{f.price}</p>
            </div>
          ))}
        </div>
      </div>
      <Card className={`${appear(on(t, 0.7))} flex items-center justify-between gap-2`}>
        <p className="text-[11.5px] text-white/85">{on(t, 0.88) ? 'Fare held for 24 hours ✓' : 'Hold this fare free for 24 hours?'}</p>
        {!on(t, 0.88) && (
          <Tap pressed={tapAt(t, 0.8)} className="shrink-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 text-[11px] font-medium">
            Hold
          </Tap>
        )}
      </Card>
      <AskBar />
    </div>
  );
}

function ProactiveScreen({ t }: { t: number }) {
  const done = on(t, 0.6);
  return (
    <div className="pt-4">
      <div className="text-center">
        <p className="text-[44px] font-light leading-none tracking-tight">8:15</p>
        <p className="mt-1 text-[11px] text-white/55">Monday</p>
      </div>
      <div className={`mt-6 transition-all duration-500 ease-out ${on(t, 0.08) ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'}`}>
        <Card className="bg-white/[0.09]">
          <div className="flex items-center gap-2">
            <Orb size={18} />
            <p className="text-[10px] uppercase tracking-widest text-white/60">Heads-up</p>
          </div>
          {done ? (
            <p className="mt-2 text-[12px] leading-snug">
              <span className="text-green-300">Done ✓</span> Gym moved to 6:00 PM and your coach knows.
            </p>
          ) : (
            <>
              <p className="mt-2 text-[12px] leading-snug">
                Your 3:00 PM meeting moved to 4:00 PM. Want me to move your gym class to 6:00 PM?
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[11.5px] font-medium">
                <span className="rounded-xl border border-white/15 py-1.5 text-center text-white/75">Not now</span>
                <Tap pressed={tapAt(t, 0.48)} className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-1.5">
                  Do it
                </Tap>
              </div>
            </>
          )}
        </Card>
      </div>
      <Card className={`${appear(on(t, 0.72))} mt-3`}>
        <p className="text-[11.5px] leading-snug text-white/85">
          🌙 I&apos;ll keep things quiet until 4:00, except calls from family.
        </p>
      </Card>
      <p className={`${appear(on(t, 0.84))} mt-4 text-center text-[10.5px] text-white/45`}>Suggestions only. Nothing happens without you.</p>
    </div>
  );
}

function AgentsScreen({ t }: { t: number }) {
  const sheet = on(t, 0.3) && !on(t, 0.76);
  const added = on(t, 0.76);
  const perms = [
    { at: 0.38, ok: true, text: 'Read your calendar' },
    { at: 0.45, ok: true, text: 'Book travel up to $500, always asking first' },
    { at: 0.52, ok: false, text: 'No access to your messages or photos' },
  ];
  return (
    <div className="pt-5">
      <p className="text-[18px] font-semibold">Agent Store</p>
      <div className="mt-2 rounded-xl bg-white/[0.07] px-3 py-2 text-[11px] text-white/45">🔎 Search abilities</div>
      <div className="mt-3 space-y-2">
        {[
          { icon: '✈️', name: 'Travel Agent', desc: 'Plans trips, tracks bookings, rebooks delays', main: true },
          { icon: '🧾', name: 'Money Agent', desc: 'Splits bills, tracks spending' },
          { icon: '🏃', name: 'Fitness Agent', desc: 'Plans workouts around your day' },
        ].map((a) => (
          <Card key={a.name} className="flex items-center gap-2.5 py-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/40 to-blue-500/40 text-[17px]">
              {a.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium">{a.name}</p>
              <p className="truncate text-[10.5px] text-white/55">{a.desc}</p>
            </div>
            {a.main ? (
              <Tap pressed={tapAt(t, 0.18)} className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium ${added ? 'bg-green-500/20 text-green-200' : 'bg-white/15'}`}>
                {added ? 'Added ✓' : 'Add'}
              </Tap>
            ) : (
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] text-white/70">Add</span>
            )}
          </Card>
        ))}
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-white/15 bg-[#121526] p-4 pb-6 transition-transform duration-500 ease-out ${
          sheet ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" />
        <p className="text-[14px] font-semibold">Travel Agent is asking for:</p>
        <div className="mt-3 space-y-2">
          {perms.map((p) => (
            <div key={p.text} className={`${appear(on(t, p.at))} flex items-start gap-2 text-[11.5px]`}>
              <span className={p.ok ? 'text-green-300' : 'text-red-300'}>{p.ok ? '✓' : '✕'}</span>
              <span className="text-white/85">{p.text}</span>
            </div>
          ))}
        </div>
        <Tap pressed={tapAt(t, 0.64)} className="mt-4 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-2 text-[12px] font-medium">
          Allow
        </Tap>
      </div>
    </div>
  );
}

function PrivacyScreen({ t }: { t: number }) {
  const rows = [
    { at: 0.08, time: '8:02', text: 'Read your calendar', badge: 'On this phone', tone: 'bg-green-500/15 text-green-200' },
    { at: 0.16, time: '8:05', text: 'Booked Luca’s Kitchen', badge: 'You approved', tone: 'bg-purple-500/20 text-purple-200' },
    { at: 0.24, time: '8:06', text: 'Texted Sam the address', badge: 'You approved', tone: 'bg-purple-500/20 text-purple-200' },
    { at: 0.32, time: '8:10', text: 'Searched flights', badge: 'Cloud · no personal data', tone: 'bg-blue-500/20 text-blue-200' },
  ];
  const forgotten = on(t, 0.78);
  return (
    <div className="pt-5">
      <div className="flex items-baseline justify-between">
        <p className="text-[18px] font-semibold">Activity</p>
        <p className="text-[10.5px] text-white/50">Today</p>
      </div>
      <div className="mt-3 space-y-1.5">
        {rows.map((r) => (
          <div key={r.text} className={`${appear(on(t, r.at))} rounded-xl bg-white/[0.05] px-3 py-2`}>
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-[11.5px]">
                <span className="text-white/45">{r.time}</span> {r.text}
              </p>
            </div>
            <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9.5px] ${r.tone}`}>{r.badge}</span>
          </div>
        ))}
      </div>
      <Card className={`${appear(on(t, 0.48))} mt-3`}>
        <p className="text-[10px] uppercase tracking-widest text-white/50">Memory</p>
        {forgotten ? (
          <p className="mt-1.5 text-[11.5px] text-white/80">Forgotten ✓ It&apos;s gone from this phone.</p>
        ) : (
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <p className="text-[11.5px] text-white/85">Sam prefers vegetarian places.</p>
            <Tap pressed={tapAt(t, 0.66)} className="shrink-0 rounded-full border border-white/20 px-2.5 py-1 text-[10.5px]">
              Forget
            </Tap>
          </div>
        )}
      </Card>
      <p className={`${appear(on(t, 0.86))} mt-3 text-center text-[10.5px] text-white/45`}>🔒 Memory is encrypted on your phone.</p>
    </div>
  );
}

function TranslateScreen({ t }: { t: number }) {
  const lines = [
    { at: 0.12, who: 'Lucía', said: '¿Llegas a las siete?', meant: 'Are you arriving at seven?' },
    { at: 0.38, who: 'You', said: 'Yes, I booked a table at Luca’s.', meant: 'Sí, reservé una mesa en Luca’s.' },
    { at: 0.64, who: 'Lucía', said: '¡Perfecto, nos vemos allí!', meant: 'Perfect, see you there!' },
  ];
  const seconds = 134 + Math.floor(t * 8);
  return (
    <div className="flex h-full flex-col pt-5 pb-5">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-[22px] font-semibold">
          L
        </span>
        <p className="mt-2 text-[15px] font-semibold">Lucía</p>
        <p className="text-[11px] text-white/55">
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')} · Spanish ↔ English
        </p>
        <span className="mt-2 inline-block rounded-full bg-green-500/15 px-2.5 py-0.5 text-[9.5px] text-green-200">
          Translated on this phone · works offline
        </span>
      </div>
      <div className="mt-4 flex-1 space-y-2">
        {lines.map((l) => (
          <div
            key={l.said}
            className={`${appear(on(t, l.at))} rounded-2xl px-3 py-2 ${l.who === 'You' ? 'ml-6 bg-purple-500/20' : 'mr-6 bg-white/[0.07]'}`}
          >
            <p className="text-[10px] text-white/45">{l.who}</p>
            <p className="text-[12px] leading-snug">{l.meant}</p>
            <p className="text-[10.5px] italic text-white/45">“{l.said}”</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[16px]">🔇</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-[16px]">📞</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[16px]">🔊</span>
      </div>
    </div>
  );
}

const INBOX = [
  { at: 0.04, who: 'Mum', app: 'Chats', icon: '💬', tone: 'bg-teal-400/20', text: 'Did you see the photos? 📸', time: '8:02' },
  { at: 0.1, who: 'Sam', app: 'Social', icon: '📷', tone: 'bg-pink-400/20', text: 'Loved your post! Dinner tonight?', time: '7:55' },
  { at: 0.16, who: 'Team', app: 'Email', icon: '✉️', tone: 'bg-blue-400/20', text: 'Stand-up moved to 9:30', time: '7:40' },
  { at: 0.22, who: 'Courier', app: 'Texts', icon: '📦', tone: 'bg-amber-400/20', text: 'Your parcel arrives 2–4 PM', time: '7:31' },
];

function InboxScreen({ t }: { t: number }) {
  const asking = on(t, 0.3) && !on(t, 0.52);
  const sheetOpen = on(t, 0.52) && !on(t, 0.76);
  const sent = on(t, 0.76);
  return (
    <div className="pt-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[20px] font-semibold leading-tight">Inbox</p>
          <p className="mt-0.5 text-[11px] text-white/55">All your apps in one place</p>
        </div>
        <span className="rounded-full bg-purple-500/25 px-2 py-0.5 text-[10px] text-purple-100">{sent ? '3 new' : '4 new'}</span>
      </div>
      <div className="mt-3 space-y-2">
        {INBOX.map((m, i) => {
          const replied = i === 0 && sent;
          return (
            <Card key={m.who} className={`${appear(on(t, m.at))} py-2 ${replied ? 'border-green-400/30 bg-green-500/10' : ''}`}>
              <div className="flex items-center gap-2.5">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[14px] ${m.tone}`}>{m.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[12px] font-medium">
                      {m.who} <span className="font-normal text-white/45">· {m.app}</span>
                    </p>
                    <span className="shrink-0 text-[9.5px] text-white/40">{replied ? 'now' : m.time}</span>
                  </div>
                  <p className={`truncate text-[11px] ${replied ? 'text-green-200' : 'text-white/60'}`}>
                    {replied ? 'You: I’ll call you tonight ❤️' : m.text}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      <p className={`${appear(on(t, 0.82))} mt-3 text-center text-[10.5px] leading-snug text-white/55`}>
        Replied in Chats, the app Mum uses. Nothing changes for her.
      </p>
      <AskBar listening={asking} text={asking ? typed('Tell Mum I’ll call her tonight', t, 0.3, 0.46) : ''} />
      <div
        className={`absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-white/15 bg-[#121526] p-4 pb-6 transition-transform duration-500 ease-out ${
          sheetOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" />
        <p className="text-[10px] uppercase tracking-widest text-purple-300">Reply in Chats · to Mum</p>
        <div className="ml-auto mt-2 w-fit max-w-[85%] rounded-2xl rounded-br-md bg-teal-500/25 px-3 py-2 text-[12.5px]">
          I’ll call you tonight ❤️
        </div>
        <p className="mt-2 text-[10.5px] text-white/55">Sent from your own account, in the app Mum uses.</p>
        <div className="mt-3 flex gap-2">
          <span className="flex-1 rounded-xl border border-white/20 py-2 text-center text-[12px]">Edit</span>
          <Tap pressed={tapAt(t, 0.68)} className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-2 text-[12px] font-medium">
            Send
          </Tap>
        </div>
      </div>
    </div>
  );
}

const LIBRARY = [
  { icon: '📷', name: 'Social' },
  { icon: '💬', name: 'Chats' },
  { icon: '🎬', name: 'Video' },
  { icon: '🎵', name: 'Music' },
  { icon: '🏦', name: 'Bank' },
  { icon: '🗺️', name: 'Maps' },
  { icon: '🛍️', name: 'Shop' },
  { icon: '🚕', name: 'Rides' },
  { icon: '🎮', name: 'Games' },
  { icon: '📰', name: 'News' },
  { icon: '📸', name: 'Camera' },
  { icon: '📝', name: 'Notes' },
];

function AppsScreen({ t }: { t: number }) {
  const inApp = on(t, 0.32);
  const scroll = Math.min(Math.max((t - 0.36) / 0.2, 0), 1) * 118;
  const asking = on(t, 0.6);
  const sent = on(t, 0.8);
  return (
    <div className="pt-5">
      {/* The app library: every app you installed, one swipe up from home */}
      <div className={`transition-opacity duration-300 ${inApp ? 'opacity-0' : 'opacity-100'}`}>
        <p className="text-[20px] font-semibold leading-tight">Your apps</p>
        <p className="mt-0.5 text-[11px] text-white/55">One swipe up from home, whenever you want them</p>
        <div className="mt-3 rounded-xl bg-white/[0.07] px-3 py-2 text-[11px] text-white/45">🔍 Search apps</div>
        <div className="mt-4 grid grid-cols-4 gap-x-2 gap-y-3.5">
          {LIBRARY.map((a, i) => (
            <div key={a.name} className={`${appear(on(t, 0.03 + i * 0.012))} flex flex-col items-center gap-1`}>
              <Tap pressed={i === 0 && tapAt(t, 0.24)} className="h-11 w-11 rounded-2xl bg-white/[0.08] text-[20px]">
                {a.icon}
              </Tap>
              <span className="text-[9.5px] text-white/65">{a.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* The app itself, full screen */}
      <div
        className={`absolute inset-0 bg-[#0b0c12] px-4 pt-3 transition-all duration-500 ease-out ${
          inApp ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-semibold tracking-tight">social</p>
          <span className="text-[13px] text-white/70">♡ ✉</span>
        </div>
        <div className="mt-3 overflow-hidden">
          <div style={{ transform: `translateY(-${scroll}px)` }}>
            <div className="flex gap-2.5">
              {['You', 'Sam', 'Lucía', 'Kofi', 'Mia'].map((n) => (
                <div key={n} className="flex flex-col items-center gap-1">
                  <span className="h-10 w-10 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[2px]">
                    <span className="block h-full w-full rounded-full bg-[#1c1f2e]" />
                  </span>
                  <span className="text-[9px] text-white/60">{n}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-gradient-to-br from-pink-400 to-orange-300" />
              <p className="text-[11.5px] font-medium">Lucía</p>
            </div>
            <div className="relative mt-2 h-[190px] overflow-hidden rounded-xl bg-gradient-to-b from-orange-300 via-pink-500 to-indigo-800">
              <span className="absolute bottom-9 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-amber-100/90" />
              <span className="absolute inset-x-0 bottom-0 h-11 bg-indigo-950/75" />
            </div>
            <p className="mt-2 text-[14px] text-white/80">♡ 💬 ↗</p>
            <p className="mt-1 text-[11px] text-white/70">
              <span className="font-medium text-white">Lucía</span> Sunset by the water
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-gradient-to-br from-emerald-300 to-sky-500" />
              <p className="text-[11.5px] font-medium">Kofi</p>
            </div>
            <div className="relative mt-2 h-[150px] overflow-hidden rounded-xl bg-gradient-to-b from-sky-300 via-teal-400 to-emerald-700">
              <span className="absolute inset-x-0 bottom-0 h-20 bg-emerald-950/70 [clip-path:polygon(0_100%,0_55%,28%_10%,48%_60%,72%_0,100%_50%,100%_100%)]" />
            </div>
          </div>
        </div>

        {/* Meta-OS stays one tap away */}
        <div className={`absolute bottom-5 right-4 transition-opacity duration-300 ${on(t, 0.4) && !asking ? 'opacity-100' : 'opacity-0'}`}>
          <Tap pressed={tapAt(t, 0.54)} className="rounded-full">
            <Orb size={34} />
          </Tap>
        </div>
        <div
          className={`absolute inset-x-3 bottom-4 flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 backdrop-blur transition-all duration-500 ${
            asking ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          } ${sent ? 'border-green-400/30 bg-green-500/15' : 'border-white/10 bg-white/[0.09]'}`}
        >
          <Orb size={22} active={asking && !sent} />
          <span className={`flex-1 truncate text-[12px] ${sent ? 'text-green-200' : 'text-white/80'}`}>
            {sent ? 'Sent to Sam in Chats ✓' : typed('Send this to Sam', t, 0.6, 0.72)}
          </span>
        </div>
      </div>
    </div>
  );
}

export const SCENES: Scene[] = [
  {
    key: 'home',
    icon: '🏠',
    label: 'Home',
    title: 'A home that shows what matters now',
    caption: 'No grid of icons to hunt through. Meta-OS greets you with your day: what’s next, what changed, and who needs a reply. Your apps are one swipe away.',
    duration: 7000,
    Screen: HomeScreen,
  },
  {
    key: 'inbox',
    icon: '📥',
    label: 'Inbox',
    title: 'All your apps, one inbox',
    caption: 'Messages from your chat, social, email and text apps arrive in one place. Reply in a sentence, and Meta-OS sends it through the app the person uses.',
    duration: 8000,
    Screen: InboxScreen,
  },
  {
    key: 'ask',
    icon: '🗣️',
    label: 'Ask',
    title: 'Just say what you want',
    caption: 'One sentence becomes a plan. Meta-OS works out the steps and which agents should handle each one.',
    duration: 8000,
    Screen: AskScreen,
  },
  {
    key: 'approve',
    icon: '✅',
    label: 'Approve',
    title: 'You approve anything that matters',
    caption: 'Bookings, payments and messages to new people always ask first, and every action can be undone.',
    duration: 8000,
    Screen: ApproveScreen,
  },
  {
    key: 'screens',
    icon: '🧩',
    label: 'Screens',
    title: 'Screens appear when you need them',
    caption: 'When words aren’t enough, Meta-OS builds the screen on the spot, like this flight comparison, then gets out of the way.',
    duration: 8000,
    Screen: ScreensOnDemand,
  },
  {
    key: 'apps',
    icon: '📲',
    label: 'Your apps',
    title: 'Your apps, whenever you want them',
    caption: 'Scrolling, watching and playing still happen in the apps you love. They live in your app library, open full screen, and Meta-OS stays one tap away.',
    duration: 8000,
    Screen: AppsScreen,
  },
  {
    key: 'proactive',
    icon: '🔔',
    label: 'Proactive',
    title: 'Helpful before you ask',
    caption: 'It notices changes in your day and suggests fixes. You decide. It never acts behind your back.',
    duration: 7500,
    Screen: ProactiveScreen,
  },
  {
    key: 'agents',
    icon: '🧠',
    label: 'Agents',
    title: 'Agents add new abilities',
    caption: 'Add agents from the Agent Store to give Meta-OS new skills, alongside your apps. Each one gets only the permissions it needs, and you see exactly what they are.',
    duration: 8000,
    Screen: AgentsScreen,
  },
  {
    key: 'privacy',
    icon: '🔐',
    label: 'Privacy',
    title: 'Private by design',
    caption: 'Every action is logged. AI runs on your phone by default, and you can see, edit or erase what it remembers.',
    duration: 8000,
    Screen: PrivacyScreen,
  },
  {
    key: 'translate',
    icon: '🌍',
    label: 'Translate',
    title: 'Talk to anyone, in any language',
    caption: 'Live translation on calls and messages, running on the phone itself, even without signal.',
    duration: 8000,
    Screen: TranslateScreen,
  },
];

export default function PhoneDemo({ autoPlay = true }: { autoPlay?: boolean }) {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);

  // People who prefer less motion get still scenes they can step through.
  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Play while the demo is on screen; pause when it scrolls away.
  useEffect(() => {
    if (!autoPlay || reduced || !rootRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setPlaying(false);
        else if (!userPaused.current) setPlaying(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [autoPlay, reduced]);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      if (!document.hidden) setElapsed((e) => e + dt);
    }, 50);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (elapsed >= SCENES[index].duration) {
      setIndex((i) => (i + 1) % SCENES.length);
      setElapsed(0);
    }
  }, [elapsed, index]);

  const scene = SCENES[index];
  const t = reduced && !playing ? 1 : Math.min(elapsed / scene.duration, 1);
  const Screen = scene.Screen;

  const goTo = (i: number) => {
    setIndex(i);
    setElapsed(0);
    userPaused.current = false;
    setPlaying(!reduced);
  };
  const togglePlay = () => {
    userPaused.current = playing;
    setPlaying(!playing);
  };

  return (
    <div ref={rootRef} className="grid items-center gap-10 lg:grid-cols-[auto,1fr]">
      {/* The phone */}
      <div aria-hidden="true" className="mx-auto">
        <div className="relative h-[560px] w-[270px] rounded-[2.8rem] bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-900 p-[9px] shadow-[0_30px_80px_-20px_rgba(124,58,237,0.55)] sm:h-[610px] sm:w-[294px]">
          <span className="absolute -left-[3px] top-28 h-14 w-[3px] rounded-l bg-zinc-600" />
          <span className="absolute -right-[3px] top-36 h-20 w-[3px] rounded-r bg-zinc-600" />
          <div className="relative h-full w-full overflow-hidden rounded-[2.3rem] bg-[#06070d] text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_55%_at_50%_0%,rgba(124,58,237,0.38),transparent_60%),radial-gradient(90%_45%_at_50%_100%,rgba(37,99,235,0.28),transparent_60%)]" />
            <div className="relative z-10 flex items-center justify-between px-6 pt-2 text-[11px] font-medium text-white/85">
              <span>8:15</span>
              <span className="flex items-center gap-1.5">
                <span className="flex items-center gap-1 rounded-full bg-green-500/15 px-1.5 py-px text-[8.5px] text-green-200">
                  <span className="h-1 w-1 rounded-full bg-green-300" />
                  AI on device
                </span>
                <span className="flex items-end gap-px">
                  {[4, 6, 8, 10].map((h) => (
                    <span key={h} className="w-[2px] rounded-sm bg-white/80" style={{ height: h }} />
                  ))}
                </span>
                <span className="flex h-[9px] w-[18px] items-center rounded-[3px] border border-white/70 p-px">
                  <span className="h-full w-3/4 rounded-[1px] bg-white/85" />
                </span>
              </span>
            </div>
            <div key={scene.key} className="absolute inset-x-0 bottom-0 top-7 px-4">
              <Screen t={t} />
            </div>
          </div>
        </div>
      </div>

      {/* Caption, progress and chapters */}
      <div className="min-w-0">
        <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-200">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-300" />
          Concept preview · features in development
        </span>

        <div className="mt-5 min-h-[150px]">
          <p className="text-sm text-white/50">
            {index + 1} / {SCENES.length}
          </p>
          <h3 className="mt-1 text-2xl md:text-3xl font-semibold tracking-tight">
            {scene.icon} {scene.title}
          </h3>
          <p className="mt-3 max-w-xl text-white/75 leading-relaxed">{scene.caption}</p>
        </div>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {SCENES.map((s, i) => (
            <span key={s.key} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                style={{ width: `${i < index ? 100 : i === index ? t * 100 : 0}%` }}
              />
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:opacity-90"
          >
            <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span> {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => goTo(0)}
            className="rounded-xl glass px-4 py-2 text-sm transition hover:bg-white/10"
          >
            <span aria-hidden="true">↺</span> Start over
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {SCENES.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index ? 'step' : undefined}
              aria-label={`${s.label}, scene ${i + 1} of ${SCENES.length}: ${s.title}`}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                i === index
                  ? 'border-purple-400/60 bg-purple-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-white/65 hover:bg-white/10'
              }`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
