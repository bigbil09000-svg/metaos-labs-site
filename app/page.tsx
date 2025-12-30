'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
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

          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            METAOS LABS is building a complete operating system that replaces Android and iOS. 
            No apps, no icons - just conversation. On-device AI, agent-based architecture, 
            complete privacy. The future of mobile computing.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              href="/demo"
              className="px-5 py-3 rounded-2xl bg-green-600 text-white font-medium text-sm hover:bg-green-500 transition text-center"
            >
              Try Live Demo
            </Link>
            <Link
              href="/vision"
              className="px-5 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition text-center"
            >
              Explore the Vision
            </Link>
            <Link
              href="/join"
              className="px-5 py-3 rounded-2xl glass text-sm hover:bg-white/10 transition text-center"
            >
              Join the Journey
            </Link>
          </div>

          {/* Mini demo panel */}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">METAOS in one sentence</div>
              <div className="mt-3 text-white/90 leading-relaxed">
                A complete operating system forked from AOSP where you just talk to your phone. 
                No apps, no icons - AI agents handle everything through natural conversation.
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

      {/* Product Mockups */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Experience METAOS</h2>
          <p className="mt-3 text-white/75">A glimpse into the future of mobile computing</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* AI Home Screen Mockup */}
          <div className="glass rounded-3xl p-6">
            <div className="text-sm text-white/70 mb-4">AI Home Screen</div>
            
            {/* Phone mockup */}
            <div className="mx-auto max-w-[300px] aspect-[9/19] bg-black/40 rounded-[2.5rem] p-3 border border-white/20">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[2rem] p-4 flex flex-col justify-between">
                {/* Time and Date */}
                <div className="text-center mb-4">
                  <div className="text-3xl font-light text-white mb-1">9:41</div>
                  <div className="text-xs text-white/60">Monday, December 30</div>
                </div>

                {/* System Status Cards */}
                <div className="space-y-2 mb-4">
                  <div className="flex gap-2">
                    <div className="flex-1 glass rounded-xl p-2 text-xs flex items-center gap-2">
                      <span>🔋</span>
                      <span className="text-green-400">78%</span>
                    </div>
                    <div className="flex-1 glass rounded-xl p-2 text-xs flex items-center gap-2">
                      <span>📶</span>
                      <span className="text-white/70">5G</span>
                    </div>
                    <div className="flex-1 glass rounded-xl p-2 text-xs flex items-center gap-2">
                      <span>💾</span>
                      <span className="text-white/70">42GB</span>
                    </div>
                  </div>
                </div>

                {/* METAOS Branding */}
                <div className="text-center mb-4">
                  <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-1">
                    METAOS
                  </div>
                  <div className="text-xs text-white/60">AI-Native Operating System</div>
                </div>

                {/* Core Apps Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { icon: '🤖', label: 'Meta Assistant', color: '#00ff88' },
                    { icon: '📱', label: 'Phone', color: '#00aaff' },
                    { icon: '💬', label: 'Messages', color: '#ff4444' },
                    { icon: '👥', label: 'Contacts', color: '#ff9900' },
                    { icon: '📅', label: 'Calendar', color: '#9c27b0' },
                    { icon: '🧠', label: 'Memory', color: '#ff6b6b' }
                  ].map((app, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                        style={{ backgroundColor: `${app.color}20`, border: `1px solid ${app.color}40` }}
                      >
                        <span className="text-lg">{app.icon}</span>
                      </div>
                      <span className="text-[9px] text-white/80 text-center leading-tight">{app.label}</span>
                    </div>
                  ))}
                </div>

                {/* Quick Actions Bar */}
                <div className="flex justify-center gap-4 glass rounded-xl py-2 px-3">
                  <button className="flex items-center gap-1 text-xs text-white/70">
                    <span className="text-sm">🎙️</span>
                    <span>Voice</span>
                  </button>
                  <button className="flex items-center gap-1 text-xs text-white/70">
                    <span className="text-sm">🔍</span>
                    <span>Search</span>
                  </button>
                  <button className="flex items-center gap-1 text-xs text-white/70">
                    <span className="text-sm">⚙️</span>
                    <span>Settings</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Agent Store Mockup */}
          <div className="glass rounded-3xl p-6">
            <div className="text-sm text-white/70 mb-4">Agent Store</div>
            
            {/* Phone mockup */}
            <div className="mx-auto max-w-[300px] aspect-[9/19] bg-black/40 rounded-[2.5rem] p-3 border border-white/20">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[2rem] p-4 flex flex-col">
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold">Agent Store</h3>
                  <p className="text-xs text-white/60">Install new capabilities</p>
                </div>

                {/* Search */}
                <div className="glass rounded-2xl px-3 py-2 mb-4">
                  <input 
                    type="text" 
                    placeholder="Search agents..." 
                    className="bg-transparent text-sm w-full outline-none text-white/60"
                    disabled
                  />
                </div>

                {/* Agent cards */}
                <div className="flex-1 space-y-3 overflow-hidden">
                  <div className="glass rounded-2xl p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
                        ✈️
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm">Travel Agent</div>
                        <div className="text-xs text-white/60 mt-1">Book flights, hotels & manage trips</div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs glass rounded-full px-2 py-0.5">⭐ 4.8</span>
                          <span className="text-xs text-white/50">12.3k installs</span>
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-blue-600/80 rounded-xl text-xs font-medium">
                        Install
                      </button>
                    </div>
                  </div>

                  <div className="glass rounded-2xl p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-lg">
                        💰
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm">Finance Agent</div>
                        <div className="text-xs text-white/60 mt-1">Track spending & manage budgets</div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs glass rounded-full px-2 py-0.5">⭐ 4.9</span>
                          <span className="text-xs text-white/50">8.7k installs</span>
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-blue-600/80 rounded-xl text-xs font-medium">
                        Install
                      </button>
                    </div>
                  </div>

                  <div className="glass rounded-2xl p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-lg">
                        🍽️
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm">Restaurant Agent</div>
                        <div className="text-xs text-white/60 mt-1">Discover & book restaurants</div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs glass rounded-full px-2 py-0.5">⭐ 4.7</span>
                          <span className="text-xs text-white/50">15.2k installs</span>
                        </div>
                      </div>
                      <button className="px-3 py-1 glass rounded-xl text-xs font-medium">
                        Installed
                      </button>
                    </div>
                  </div>

                  <div className="glass rounded-2xl p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-lg">
                        🏋️
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm">Fitness Agent</div>
                        <div className="text-xs text-white/60 mt-1">Workouts, nutrition & health tracking</div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs glass rounded-full px-2 py-0.5">⭐ 4.6</span>
                          <span className="text-xs text-white/50">6.1k installs</span>
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-blue-600/80 rounded-xl text-xs font-medium">
                        Install
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="mt-4 flex justify-around text-xs text-white/60 border-t border-white/10 pt-3">
                  <div className="text-blue-400">🏪 Store</div>
                  <div>📦 Installed</div>
                  <div>⚙️ Settings</div>
                </div>
              </div>
            </div>
          </div>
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
            <p className="mt-2 text-sm text-white/75">Install abilities, not apps</p>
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
                  <span className="font-semibold">Privacy by design.</span> All AI processing happens on your device by default. Your data never leaves your phone unless you explicitly choose to share it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
