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
              href="/kernel"
              className="px-5 py-3 rounded-2xl bg-purple-600 text-white font-medium text-sm hover:bg-purple-500 transition text-center"
            >
              🌟 Try MetaOS AI
            </Link>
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
                A complete AI-native operating system where you just talk to your phone. 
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
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-green-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative glass rounded-3xl p-8 border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-white">Meta-OS Interface</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-xs text-green-400 font-medium">Online</span>
                </div>
              </div>
              
              {/* Phone mockup with enhanced design */}
              <div className="mx-auto max-w-[320px]">
                {/* Phone frame with subtle glow */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-[3rem] blur-xl"></div>
                  <div className="relative aspect-[9/19] bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-4 shadow-2xl border border-white/20">
                    {/* Camera notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    
                    {/* Screen */}
                    <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#050810] rounded-[2.5rem] overflow-hidden shadow-inner">
                      {/* Status Bar - More polished */}
                      <div className="px-4 pt-8 pb-4 bg-gradient-to-b from-black/40 to-transparent backdrop-blur-sm">
                        {/* Top row - Time and Date */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-semibold text-base">01:11</span>
                            <div className="w-1 h-1 rounded-full bg-white/30"></div>
                            <span className="text-white/70 text-xs">Wed, Dec 31</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="flex gap-0.5">
                              <div className="w-0.5 h-2.5 bg-white/70 rounded-full"></div>
                              <div className="w-0.5 h-2.5 bg-white/70 rounded-full"></div>
                              <div className="w-0.5 h-2.5 bg-white/50 rounded-full"></div>
                              <div className="w-0.5 h-2.5 bg-white/30 rounded-full"></div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Bottom row - System stats */}
                        <div className="flex items-center gap-3 text-xs">
                          <div className="flex items-center gap-1.5 px-2 py-1 bg-green-500/10 rounded-lg border border-green-500/20">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                            <span className="text-green-400 font-medium">78%</span>
                          </div>
                          <div className="flex items-center gap-1.5 px-2 py-1 glass rounded-lg border border-white/10">
                            <span className="text-white/50">📶</span>
                            <span className="text-white/70">Home-WiFi</span>
                          </div>
                          <div className="flex items-center gap-1.5 px-2 py-1 glass rounded-lg border border-white/10">
                            <span className="text-white/50">💾</span>
                            <span className="text-white/70">45GB</span>
                          </div>
                          <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-500/10 rounded-lg border border-blue-500/20">
                            <span className="text-blue-400 font-medium">3</span>
                            <span className="text-blue-400/70 text-xs">new</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Content */}
                      <div className="px-4 pb-4 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(100% - 120px)' }}>
                        {/* Branding */}
                        <div className="text-center py-4">
                          <div className="text-lg font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-green-400 bg-clip-text text-transparent mb-1">
                            Meta-OS
                          </div>
                          <div className="text-xs text-white/50">AI-First Operating System</div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center justify-center gap-3">
                          {[
                            { icon: '🎙️', label: 'Voice' },
                            { icon: '📸', label: 'Camera' },
                            { icon: '🔍', label: 'Search' }
                          ].map((action, idx) => (
                            <button key={idx} className="flex flex-col items-center gap-1 px-3 py-2 glass rounded-xl border border-white/10 hover:border-white/30 transition-all">
                              <span className="text-lg">{action.icon}</span>
                              <span className="text-xs text-white/60">{action.label}</span>
                            </button>
                          ))}
                        </div>

                        {/* Core System Apps */}
                        <div>
                          <div className="text-xs font-semibold text-white/70 uppercase tracking-wide mb-3 px-2">Core System Apps</div>
                          <div className="space-y-2">
                            {[
                              { icon: '🤖', name: 'Meta Assistant', desc: 'Your AI companion', color: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/30' },
                              { icon: '📱', name: 'Phone', desc: 'AI-powered calling', color: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/30' },
                              { icon: '💬', name: 'Messages', desc: 'Smart messaging', color: 'from-red-500/20 to-pink-500/20', border: 'border-red-500/30' },
                              { icon: '👥', name: 'Contacts', desc: 'AI-enriched people', color: 'from-orange-500/20 to-amber-500/20', border: 'border-orange-500/30' },
                              { icon: '📅', name: 'Calendar', desc: 'Conversational scheduling', color: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-500/30' },
                              { icon: '🧠', name: 'Personal Memory', desc: 'Your AI memory vault', color: 'from-pink-500/20 to-rose-500/20', border: 'border-pink-500/30' }
                            ].map((app, idx) => (
                              <div key={idx} className={`flex items-center gap-3 p-3 bg-gradient-to-br ${app.color} backdrop-blur-sm rounded-xl border ${app.border} hover:border-white/30 transition-all cursor-pointer`}>
                                <span className="text-xl">{app.icon}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm font-semibold text-white truncate">{app.name}</div>
                                  <div className="text-xs text-white/50 truncate">{app.desc}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Agent Store Section */}
                        <div>
                          <div className="text-xs font-semibold text-white/70 uppercase tracking-wide mb-3 px-2">Agent Store</div>
                          <div className="glass rounded-xl p-4 border border-white/10">
                            <div className="flex items-start gap-3 mb-3">
                              <span className="text-2xl">🛒</span>
                              <div className="flex-1">
                                <div className="text-sm font-bold text-white mb-1">Revolutionary Agent Store</div>
                                <div className="text-xs text-white/60 leading-relaxed">
                                  Not just apps - install AI agents and capabilities! ✨ Voice-first discovery • 🧠 AI-powered agents • 🔗 Seamless integration
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* More Apps Coming Soon */}
                        <div>
                          <div className="text-xs font-semibold text-white/70 uppercase tracking-wide mb-3 px-2">More Apps</div>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { icon: '📸', label: 'Camera' },
                              { icon: '🌐', label: 'Browser' },
                              { icon: '📝', label: 'Notes' },
                              { icon: '🎵', label: 'Music' },
                              { icon: '🗺️', label: 'Maps' },
                              { icon: '🌤️', label: 'Weather' }
                            ].map((app, idx) => (
                              <div key={idx} className="flex flex-col items-center gap-1 p-2 glass rounded-xl border border-white/10 hover:border-white/30 transition-all cursor-pointer">
                                <span className="text-xl">{app.icon}</span>
                                <span className="text-xs text-white/60 truncate w-full text-center">{app.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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
