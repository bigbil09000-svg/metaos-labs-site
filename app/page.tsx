'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhoneDemo from "@/components/PhoneDemo";
import { useAuth } from "@/lib/auth-context";

// Ideas for the phone, shown as planned features (none of this is shipped yet).
const plannedFeatures = [
  { icon: '🏠', title: 'A home screen that thinks', text: 'Your day at a glance instead of a grid of icons: the next meeting, travel, and the replies that need you. Your apps are one swipe away.' },
  { icon: '🗣️', title: 'Ask once, done everywhere', text: 'One sentence becomes a plan that agents carry out together: book, schedule, pay and message.' },
  { icon: '✅', title: 'You approve what matters', text: 'Payments, bookings and messages to new people always ask first, and every action can be undone.' },
  { icon: '🧩', title: 'Screens on demand', text: "When words aren't enough, Meta-OS builds the screen you need on the spot: a comparison, a seat map, a checkout." },
  { icon: '🧠', title: 'Agents that add abilities', text: 'Add agents from the Agent Store to give Meta-OS new skills, alongside your apps. Each one gets only the permissions it needs.' },
  { icon: '🔐', title: 'A private memory you control', text: 'It remembers what helps you, encrypted on your phone. See it, edit it, or tell it to forget.' },
  { icon: '🌍', title: 'Live translation everywhere', text: 'Calls, messages and signs translated in real time, so you can talk to anyone in their language.' },
  { icon: '📶', title: 'Works without signal', text: "The core assistant runs on the phone's own AI chip, so the essentials keep working offline." },
  { icon: '🤝', title: 'Simple for everyone', text: 'Talking instead of tapping makes a smartphone easier for older people, kids and anyone with low vision.' },
];

// How Meta-OS fits around the apps people already use.
const appModes = [
  { icon: '🛠️', name: 'Doing', title: 'Meta-OS does it for you', text: 'Send, book, pay and schedule in one sentence. Meta-OS works across your apps and asks before anything important.', example: '“Tell Mum I’ll call her tonight.”' },
  { icon: '📥', name: 'Checking', title: 'One inbox, one summary', text: 'Messages and updates from all your apps land in one place, with a short summary of what needs you.', example: '“What did I miss in the family group?”' },
  { icon: '🎬', name: 'Enjoying', title: 'The app, full screen', text: 'Scrolling, watching, playing and creating happen in the apps you love. Meta-OS opens them when you want and stays one tap away.', example: '“Send this video to Sam.”' },
];

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <div className="inline-flex items-center gap-2 text-xs text-white/70 glass rounded-2xl px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/70" />
            Building the AI-native operating system
          </div>

          <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight">
            The complete AI-native mobile OS.
          </h1>

          <p className="mt-4 text-xl md:text-2xl font-medium text-white/90">
            No app maze. Just say what you want.
          </p>
          <p className="mt-4 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            METAOS LABS is building a complete AI operating system for phones. Meta-OS gets things done
            across the apps you already use, so you rarely need to open them. On-device AI, agents you
            control, privacy by design.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              href="/signup"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-sm hover:from-purple-500 hover:to-blue-500 transition text-center"
            >
              Join the Vision
            </Link>
            <a
              href="#demo"
              className="px-6 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition text-center"
            >
              ▶ Watch the demo
            </a>
            <Link
              href="/kernel"
              className="px-6 py-3 rounded-2xl glass text-sm hover:bg-white/10 transition text-center"
            >
              🌟 Try MetaOS AI
            </Link>
          </div>

          {/* Mini demo panel */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">METAOS in one sentence</div>
              <div className="mt-3 text-white/90 leading-relaxed">
                A complete AI operating system where you just talk to your phone, and AI agents get things done across all your apps.
              </div>
            </div>
            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">Example</div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="text-white/90">&gt; "Text Sarah I'll be 10 minutes late for our 3pm."</div>
                <div className="text-white/70">METAOS: "Message sent. Calendar updated. ETA shared."</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Phone demo */}
      <section id="demo" className="mx-auto max-w-6xl px-5 mt-16 md:mt-24 scroll-mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">See Meta-OS in action</h2>
          <p className="mt-3 text-white/75 max-w-2xl mx-auto">
            A short look at the AI-first phone we&apos;re building: how it will look, and what it will do for you.
          </p>
        </div>
        <div className="glass rounded-[32px] p-6 md:p-10">
          <PhoneDemo />
        </div>
      </section>

      {/* Your apps still work */}
      <section id="your-apps" className="mx-auto max-w-6xl px-5 mt-16 md:mt-24 scroll-mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Your apps still work</h2>
          <p className="mt-3 text-white/75 max-w-2xl mx-auto">
            No app maze doesn&apos;t mean no apps. Your chat, social, banking and other apps keep working.
            Meta-OS does the running between them, so you only open an app when you want to.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {appModes.map((mode) => (
            <div key={mode.name} className="glass rounded-3xl p-6">
              <div className="text-3xl">{mode.icon}</div>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-purple-300">{mode.name}</p>
              <h3 className="mt-1 text-lg font-semibold">{mode.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{mode.text}</p>
              <p className="mt-4 text-sm text-white/85 italic">{mode.example}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-white/85">Meta-OS removes the chores, not the fun.</p>
        <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3 text-sm">
          <Link href="/os#apps" className="rounded-2xl glass px-5 py-3 text-center hover:bg-white/10 transition">
            How Meta-OS works with your apps →
          </Link>
          <Link href="/faq#your-apps" className="rounded-2xl glass px-5 py-3 text-center hover:bg-white/10 transition">
            Questions about your apps? Read the FAQ →
          </Link>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="mx-auto max-w-6xl px-5 mt-16 md:mt-24">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Why Now?</h2>
            <p className="mt-5 text-lg text-white/75 leading-relaxed">
              Three fundamental shifts make METAOS possible today:
            </p>
            
            <div className="mt-10 grid md:grid-cols-3 gap-6 text-left">
              <div className="glass rounded-2xl p-6">
                <div className="text-2xl mb-3">⚡</div>
                <h3 className="font-semibold text-white mb-2">On-device AI accelerators</h3>
                <p className="text-sm text-white/70">
                  Modern phones now have dedicated neural processing units capable of running sophisticated models locally.
                </p>
              </div>
              
              <div className="glass rounded-2xl p-6">
                <div className="text-2xl mb-3">🧠</div>
                <h3 className="font-semibold text-white mb-2">Mature language models</h3>
                <p className="text-sm text-white/70">
                  AI has reached the inflection point where it truly understands intent, context, and can orchestrate complex tasks.
                </p>
              </div>
              
              <div className="glass rounded-2xl p-6">
                <div className="text-2xl mb-3">😮‍💨</div>
                <h3 className="font-semibold text-white mb-2">Users exhausted by apps</h3>
                <p className="text-sm text-white/70">
                  People are drowning in apps, notifications, and context switching. The market is ready for a new paradigm.
                </p>
              </div>
            </div>
            
            <p className="mt-8 text-white/60 italic">
              Meta-OS exists because the platform stack finally caught up to the idea.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="mx-auto max-w-6xl px-5 mt-16 md:mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">What METAOS Is Good At</h2>
          <p className="mt-3 text-white/75">Real scenarios where conversation beats apps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-6 hover:bg-white/5 transition">
            <div className="text-3xl mb-4">📅</div>
            <h3 className="text-xl font-semibold mb-3">Daily coordination</h3>
            <div className="mb-4 p-4 bg-black/20 rounded-2xl border border-white/10">
              <p className="text-sm text-green-400">"Reschedule my 3pm to tomorrow and notify everyone."</p>
            </div>
            <p className="text-sm text-white/70">
              METAOS handles calendar changes, sends updates, and adjusts related events — all from one sentence.
            </p>
          </div>

          <div className="glass rounded-3xl p-6 hover:bg-white/5 transition">
            <div className="text-3xl mb-4">💬</div>
            <h3 className="text-xl font-semibold mb-3">Communication cleanup</h3>
            <div className="mb-4 p-4 bg-black/20 rounded-2xl border border-white/10">
              <p className="text-sm text-green-400">"Summarize unread messages and draft replies."</p>
            </div>
            <p className="text-sm text-white/70">
              Get intelligent summaries across all channels and AI-drafted responses you can review before sending.
            </p>
          </div>

          <div className="glass rounded-3xl p-6 hover:bg-white/5 transition">
            <div className="text-3xl mb-4">✈️</div>
            <h3 className="text-xl font-semibold mb-3">Travel & planning</h3>
            <div className="mb-4 p-4 bg-black/20 rounded-2xl border border-white/10">
              <p className="text-sm text-green-400">"Plan my SF trip, track confirmations, and adjust my calendar."</p>
            </div>
            <p className="text-sm text-white/70">
              METAOS coordinates flights, hotels, activities, and automatically blocks time on your calendar.
            </p>
          </div>
        </div>
      </section>

      {/* Planned features */}
      <section className="mx-auto max-w-6xl px-5 mt-16 md:mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">What the Meta-OS phone will do</h2>
          <p className="mt-3 text-white/75 max-w-2xl mx-auto">
            Features we&apos;re designing for the first full AI mobile operating system. Have a better idea? Members can share it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {plannedFeatures.map((feature) => (
            <div key={feature.title} className="glass rounded-3xl p-6 hover:bg-white/5 transition">
              <div className="flex items-start justify-between">
                <div className="text-3xl">{feature.icon}</div>
                <span className="text-[11px] rounded-full border border-white/15 px-2 py-0.5 text-white/55">Planned</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/vision" className="glass rounded-3xl p-6 hover:bg-white/10 transition">
            <h3 className="text-lg font-semibold tracking-tight">Vision</h3>
            <p className="mt-2 text-sm text-white/75">Discover why we're building Meta-OS</p>
          </Link>
          
          <Link href="/technology" className="glass rounded-3xl p-6 hover:bg-white/10 transition">
            <h3 className="text-lg font-semibold tracking-tight">Technology</h3>
            <p className="mt-2 text-sm text-white/75">Our approach to AI-first computing</p>
          </Link>
          
          <Link href="/os" className="glass rounded-3xl p-6 hover:bg-white/10 transition">
            <h3 className="text-lg font-semibold tracking-tight">Meta-OS</h3>
            <p className="mt-2 text-sm text-white/75">Core system features and capabilities</p>
          </Link>
          
          <Link href="/agents" className="glass rounded-3xl p-6 hover:bg-white/10 transition">
            <h3 className="text-lg font-semibold tracking-tight">Agent Store</h3>
            <p className="mt-2 text-sm text-white/75">Add new abilities with agents</p>
          </Link>
        </div>
      </section>

      {/* Trust Principles */}
      <section className="mx-auto max-w-6xl px-5 mt-16 md:mt-24">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center">
              What We Will Never Do
            </h2>
            <p className="mt-4 text-center text-white/75">
              Trust is the foundation of an operating system. Here's our commitment to you.
            </p>
            
            <div className="mt-10 space-y-6">
              <div className="glass rounded-2xl p-6 flex items-start gap-4">
                <div className="text-2xl">🔒</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2">We will never sell your data</h3>
                  <p className="text-sm text-white/70">
                    Your conversations, preferences, and personal information stay private. We don't build advertising profiles or sell to third parties. Ever.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex items-start gap-4">
                <div className="text-2xl">👁️</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2">We will never run silent background actions</h3>
                  <p className="text-sm text-white/70">
                    Every action Meta-OS takes on your behalf requires your explicit permission or confirmation. No hidden operations, no surprises.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex items-start gap-4">
                <div className="text-2xl">🎛️</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2">We will never remove user control</h3>
                  <p className="text-sm text-white/70">
                    You own your device and your choices. Meta-OS augments your capabilities — it never locks you in or takes away control.
                  </p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl border border-blue-500/20">
                <p className="text-sm text-white/90 text-center">
                  <span className="font-semibold">Privacy by design.</span> Meta-OS is designed to run AI on your phone by default, so your data stays on your device unless you choose to share it.
                </p>
                <p className="mt-2 text-xs text-white/55 text-center">
                  Today&apos;s web preview, Try MetaOS AI, uses a cloud AI model, so please don&apos;t share sensitive personal details there.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community ideas */}
      <section className="mx-auto max-w-6xl px-5 mt-16 md:mt-24">
        <div className="rounded-[32px] border border-purple-400/20 bg-gradient-to-br from-purple-600/20 via-blue-600/10 to-transparent p-8 md:p-12 text-center">
          <div className="text-4xl">💡</div>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">Help build the first full AI mobile OS</h2>
          <p className="mt-4 text-white/75 max-w-2xl mx-auto leading-relaxed">
            Members share the ideas that shape Meta-OS: features, design, safety, partnerships, anything.
            The METAOS LABS team reads every one.
          </p>
          <Link
            href={isAuthenticated ? '/dashboard#ideas' : '/signup'}
            className="mt-8 inline-block px-6 py-3 rounded-2xl bg-white text-black font-semibold text-sm hover:opacity-90 transition"
          >
            {isAuthenticated ? 'Share your idea' : 'Join free and share your idea'}
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
