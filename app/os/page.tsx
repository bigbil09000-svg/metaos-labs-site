'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MetaOSPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            METAOS
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            A complete AI-native operating system forked from AOSP. No apps, no icons - just 
            conversation with autonomous agents that handle all capabilities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Core System Capabilities
          </h2>
          <p className="text-white/75 mb-8 max-w-3xl">
            METAOS provides capabilities through autonomous agents. No app icons to launch - 
            just natural conversation with AI that understands intent and executes actions.
          </p>

          <div className="space-y-6">
            {/* Conversation Interface */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl shrink-0">
                  💬
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Conversation Interface</h3>
                  <p className="text-sm text-white/60 mt-1">Natural language as primary UI</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Your home screen is a conversation. Just talk to your phone naturally - the on-device 
                    AI understands intent and routes to the right capability agent. Voice-first with text 
                    fallback. No apps to launch, no icons to find.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Voice-first interface</span>
                    <span className="glass rounded-full px-3 py-1">Intent understanding</span>
                    <span className="glass rounded-full px-3 py-1">Multi-turn conversations</span>
                    <span className="glass rounded-full px-3 py-1">On-device processing</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-2xl shrink-0">
                  📞
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Phone</h3>
                  <p className="text-sm text-white/60 mt-1">AI dialer with voice commands & call simulation</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Make calls with voice commands, get real-time transcription, and let AI handle spam. 
                    Smart caller ID enriched with context from your contacts and history. Call simulation 
                    prepares you for important conversations with AI-generated talking points.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Voice dialing</span>
                    <span className="glass rounded-full px-3 py-1">Live transcription</span>
                    <span className="glass rounded-full px-3 py-1">Spam defense</span>
                    <span className="glass rounded-full px-3 py-1">Call simulation</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-2xl shrink-0">
                  💬
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Messages</h3>
                  <p className="text-sm text-white/60 mt-1">Smart messaging with AI reply suggestions</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Unified messaging across SMS, email, and messaging apps with intelligent reply suggestions 
                    that match your tone. AI drafts responses based on context, summarizes long threads, and 
                    suggests actions like calendar events or reminders.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Smart replies</span>
                    <span className="glass rounded-full px-3 py-1">Thread summaries</span>
                    <span className="glass rounded-full px-3 py-1">Action suggestions</span>
                    <span className="glass rounded-full px-3 py-1">Unified inbox</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contacts */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-2xl shrink-0">
                  👥
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Contacts</h3>
                  <p className="text-sm text-white/60 mt-1">AI-enriched contact management with interaction history</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Context-aware contact profiles that remember your relationships. See interaction history, 
                    conversation highlights, shared calendar events, and AI-generated insights about communication 
                    patterns. Never forget important details about the people in your life.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Interaction history</span>
                    <span className="glass rounded-full px-3 py-1">Relationship insights</span>
                    <span className="glass rounded-full px-3 py-1">Smart grouping</span>
                    <span className="glass rounded-full px-3 py-1">Context awareness</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-2xl shrink-0">
                  📅
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Calendar</h3>
                  <p className="text-sm text-white/60 mt-1">Conversational scheduling with voice commands</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Schedule meetings, reschedule events, and find time with voice commands. AI suggests optimal 
                    meeting times, handles conflicts, and coordinates with attendees automatically. Proactive 
                    reminders with context about what you need to prepare.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Voice scheduling</span>
                    <span className="glass rounded-full px-3 py-1">Smart suggestions</span>
                    <span className="glass rounded-full px-3 py-1">Auto-coordination</span>
                    <span className="glass rounded-full px-3 py-1">Proactive reminders</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Memory */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center text-2xl shrink-0">
                  🧠
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">Personal Memory</h3>
                  <p className="text-sm text-white/60 mt-1">AI-powered memory vault with semantic search</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Private recall of everything you've asked, done, and decided. Semantic search finds 
                    information by meaning, not just keywords. On-device storage ensures complete privacy. 
                    Your digital memory, encrypted and under your control.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Semantic search</span>
                    <span className="glass rounded-full px-3 py-1">On-device storage</span>
                    <span className="glass rounded-full px-3 py-1">End-to-end encrypted</span>
                    <span className="glass rounded-full px-3 py-1">Timeline view</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Agent Store */}
            <div className="glass rounded-3xl p-6 hover:bg-white/10 transition border-2 border-blue-500/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-2xl shrink-0">
                  🛒
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-semibold">Agent Store</h3>
                    <span className="glass rounded-full px-2 py-0.5 text-xs text-blue-400 border border-blue-400/30">
                      REVOLUTIONARY
                    </span>
                  </div>
                  <p className="text-sm text-white/60 mt-1">Capability-based software distribution</p>
                  <p className="text-white/75 mt-3 leading-relaxed">
                    Install abilities, not apps. The Agent Store represents a fundamental shift in software 
                    distribution—capabilities that integrate directly with the OS, work together seamlessly, 
                    and respect your privacy by design. From travel planning to fitness tracking, agents extend 
                    Meta-OS without the overhead of traditional apps.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="glass rounded-full px-3 py-1">Capability-based</span>
                    <span className="glass rounded-full px-3 py-1">Sandboxed execution</span>
                    <span className="glass rounded-full px-3 py-1">Composable agents</span>
                    <span className="glass rounded-full px-3 py-1">Transparent permissions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Everything works together.
            </h2>
            <p className="mt-4 text-white/75 leading-relaxed">
              The real magic happens when these features coordinate through Meta Assistant. 
              Your calendar, contacts, messages, and agents all share context to deliver 
              experiences that feel intelligent and effortless.
            </p>

            <div className="mt-6 space-y-3">
              <div className="glass rounded-2xl p-4">
                <div className="text-sm font-semibold mb-2">Example: Travel Planning</div>
                <div className="text-xs text-white/70 space-y-1">
                  <div>1. "Plan my trip to Tokyo next month"</div>
                  <div>2. Travel Agent finds flights & hotels</div>
                  <div>3. Calendar blocks travel dates</div>
                  <div>4. Messages notifies your team</div>
                  <div>5. Personal Memory saves itinerary</div>
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <div className="text-sm font-semibold mb-2">Example: Meeting Prep</div>
                <div className="text-xs text-white/70 space-y-1">
                  <div>1. Calendar reminds you 30min before</div>
                  <div>2. Personal Memory recalls previous discussions</div>
                  <div>3. Contacts shows interaction history</div>
                  <div>4. Phone offers call simulation practice</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8">
            <div className="text-sm text-white/70 mb-4">Interactive Mockup</div>
            
            {/* Enhanced Phone mockup */}
            <div className="mx-auto max-w-[320px] aspect-[9/19] bg-black/40 rounded-[2.5rem] p-3 border border-white/20">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[2rem] p-4 flex flex-col">
                {/* Status bar */}
                <div className="flex justify-between items-center text-xs text-white/60 mb-3">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <span>📶</span>
                    <span>🔋 95%</span>
                  </div>
                </div>

                {/* Main conversation area */}
                <div className="flex-1 space-y-3 overflow-hidden mb-4">
                  <div className="text-right">
                    <div className="inline-block bg-blue-600/80 rounded-2xl px-4 py-2 text-sm max-w-[85%]">
                      Move my meeting to tomorrow afternoon
                    </div>
                  </div>
                  
                  <div className="text-left">
                    <div className="inline-block bg-white/10 rounded-2xl px-4 py-2 text-sm max-w-[85%]">
                      I've rescheduled your 3:00 PM meeting to tomorrow at 2:00 PM and notified all attendees.
                    </div>
                  </div>

                  {/* System cards */}
                  <div className="space-y-2 pt-2">
                    <div className="glass rounded-2xl p-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold">📅 Calendar</span>
                        <span className="text-green-400">Updated</span>
                      </div>
                      <div className="text-sm text-white/90">Team Sync</div>
                      <div className="text-xs text-white/60 mt-1">Tomorrow • 2:00 PM → 3:00 PM</div>
                    </div>

                    <div className="glass rounded-2xl p-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold">💬 Messages</span>
                        <span className="text-blue-400">Sent (3)</span>
                      </div>
                      <div className="text-xs text-white/75">Sarah, John, Mike</div>
                      <div className="text-xs text-white/60 mt-1">"Meeting moved to tomorrow 2pm"</div>
                    </div>

                    <div className="glass rounded-2xl p-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold">🔔 Reminders</span>
                        <span className="text-white/60">Set</span>
                      </div>
                      <div className="text-xs text-white/75">Meeting prep reminder</div>
                      <div className="text-xs text-white/60 mt-1">Tomorrow at 1:45 PM</div>
                    </div>
                  </div>
                </div>

                {/* Input bar */}
                <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
                  <span className="text-white/40 text-sm flex-1">What can I help with?</span>
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-sm">
                      ➕
                    </div>
                    <div className="w-7 h-7 rounded-full bg-blue-600/80 flex items-center justify-center text-sm">
                      🎤
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-white/60 text-sm text-center">
              Conversational interface with real-time system coordination
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
