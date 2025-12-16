'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="text-lg font-semibold tracking-tight">{title}</div>
      <div className="mt-2 text-white/75 leading-relaxed">{desc}</div>
    </div>
  );
}

export default function AgentsPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Agent Store
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Install abilities, not icons. Agents extend what your OS can do — with clear capabilities and user consent.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Agents vs Apps: A New Paradigm
          </h2>
          <p className="mt-4 text-white/75 leading-relaxed max-w-3xl">
            Traditional apps are bloated, isolated, and permission-hungry. Agents are lightweight, 
            composable, and transparent about what they can do.
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {/* Traditional Apps */}
            <div className="glass rounded-3xl p-6 border border-red-500/20">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📱</span>
                <h3 className="text-xl font-semibold text-white/90">Traditional Apps</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">✗</span>
                  <div>
                    <div className="text-white/90 font-medium">Heavy & Bloated</div>
                    <div className="text-white/60 text-xs">50-500MB per app</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">✗</span>
                  <div>
                    <div className="text-white/90 font-medium">Siloed Experience</div>
                    <div className="text-white/60 text-xs">Apps don't talk to each other</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">✗</span>
                  <div>
                    <div className="text-white/90 font-medium">Hidden Permissions</div>
                    <div className="text-white/60 text-xs">Complex permission models</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">✗</span>
                  <div>
                    <div className="text-white/90 font-medium">Manual Discovery</div>
                    <div className="text-white/60 text-xs">Browse and search only</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Meta-OS Agents */}
            <div className="glass rounded-3xl p-6 border border-green-500/30">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">⚡</span>
                <h3 className="text-xl font-semibold text-white/90">Meta-OS Agents</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <div>
                    <div className="text-white/90 font-medium">Lightweight</div>
                    <div className="text-white/60 text-xs">1-10MB per agent</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <div>
                    <div className="text-white/90 font-medium">Intent-Based Orchestration</div>
                    <div className="text-white/60 text-xs">Agents work together seamlessly</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <div>
                    <div className="text-white/90 font-medium">Natural Language Permissions</div>
                    <div className="text-white/60 text-xs">Clear capability declarations</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <div>
                    <div className="text-white/90 font-medium">Voice-First Discovery</div>
                    <div className="text-white/60 text-xs">"Find me a photo editor agent"</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Discovery Demo */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Voice-First Discovery
          </h2>
          <p className="text-white/75 mb-8">
            No more endless scrolling through app stores. Just ask for what you need.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass rounded-2xl p-5">
              <div className="mb-3 p-3 bg-blue-600/20 rounded-xl">
                <div className="text-sm text-white/90">🎤 "Find me a photo editor agent"</div>
              </div>
              <div className="text-xs text-white/70">
                → Instant search across capabilities
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="mb-3 p-3 bg-blue-600/20 rounded-xl">
                <div className="text-sm text-white/90">🎤 "I need a workout tracker"</div>
              </div>
              <div className="text-xs text-white/70">
                → Semantic matching, not just keywords
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="mb-3 p-3 bg-blue-600/20 rounded-xl">
                <div className="text-sm text-white/90">🎤 "Show me travel agents"</div>
              </div>
              <div className="text-xs text-white/70">
                → Browse by category with voice
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Declarations */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Clear Capability Declarations
          </h2>
          <p className="text-white/75 mb-8">
            Every agent declares exactly what it can do in natural language. No confusing permission dialogs.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">✈️</span>
                <span className="font-semibold">Travel Agent</span>
              </div>
              <div className="text-xs text-white/60 mb-3">This agent can:</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Search and book flights</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Find and reserve hotels</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Add events to your calendar</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Access your location for nearby suggestions</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">💰</span>
                <span className="font-semibold">Finance Agent</span>
              </div>
              <div className="text-xs text-white/60 mb-3">This agent can:</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Read transaction history (with consent)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Categorize expenses automatically</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Send budget alerts via notifications</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span className="text-white/75">Create charts and spending reports</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Agents */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Featured Agents
          </h2>
          <p className="text-white/75 mb-8">
            Popular services reimagined as lightweight, composable agents.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Notion Agent */}
            <div className="glass rounded-2xl p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shrink-0">
                  📝
                </div>
                <div>
                  <div className="font-semibold">Notion</div>
                  <div className="text-xs text-white/60">Productivity</div>
                </div>
              </div>
              <div className="text-sm text-white/75 mb-3">
                Notes, docs, wikis with AI-powered organization
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">2.3 MB</span>
                <span className="glass rounded-full px-2 py-1">⭐ 4.9</span>
              </div>
            </div>

            {/* Spotify Agent */}
            <div className="glass rounded-2xl p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-2xl shrink-0">
                  🎵
                </div>
                <div>
                  <div className="font-semibold">Spotify</div>
                  <div className="text-xs text-white/60">Music</div>
                </div>
              </div>
              <div className="text-sm text-white/75 mb-3">
                Voice-controlled music with contextual playlists
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">4.1 MB</span>
                <span className="glass rounded-full px-2 py-1">⭐ 4.8</span>
              </div>
            </div>

            {/* WhatsApp Agent */}
            <div className="glass rounded-2xl p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center text-2xl shrink-0">
                  💬
                </div>
                <div>
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-xs text-white/60">Messaging</div>
                </div>
              </div>
              <div className="text-sm text-white/75 mb-3">
                Messaging with AI-powered smart replies
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">5.7 MB</span>
                <span className="glass rounded-full px-2 py-1">⭐ 4.7</span>
              </div>
            </div>

            {/* Uber Agent */}
            <div className="glass rounded-2xl p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-2xl shrink-0">
                  🚗
                </div>
                <div>
                  <div className="font-semibold">Uber</div>
                  <div className="text-xs text-white/60">Transportation</div>
                </div>
              </div>
              <div className="text-sm text-white/75 mb-3">
                Rides, deliveries with voice booking
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">3.8 MB</span>
                <span className="glass rounded-full px-2 py-1">⭐ 4.6</span>
              </div>
            </div>

            {/* Translate Agent */}
            <div className="glass rounded-2xl p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shrink-0">
                  🌐
                </div>
                <div>
                  <div className="font-semibold">Translate</div>
                  <div className="text-xs text-white/60">Language</div>
                </div>
              </div>
              <div className="text-sm text-white/75 mb-3">
                Real-time translation across 100+ languages
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">6.2 MB</span>
                <span className="glass rounded-full px-2 py-1">⭐ 4.9</span>
              </div>
            </div>

            {/* Fitbit Agent */}
            <div className="glass rounded-2xl p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-2xl shrink-0">
                  🏃
                </div>
                <div>
                  <div className="font-semibold">Fitbit</div>
                  <div className="text-xs text-white/60">Health</div>
                </div>
              </div>
              <div className="text-sm text-white/75 mb-3">
                Fitness tracking with conversational insights
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">7.4 MB</span>
                <span className="glass rounded-full px-2 py-1">⭐ 4.8</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intent Orchestration */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Intent-Based Orchestration
          </h2>
          <p className="text-white/75 mb-8">
            Agents don't work in isolation. The OS orchestrates them to complete complex workflows seamlessly.
          </p>

          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <div className="text-sm font-semibold text-blue-400 mb-3">Example: "Plan my workout and dinner tonight"</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-white/40">1.</span>
                  <div>
                    <span className="text-white/90">Fitbit Agent</span>
                    <span className="text-white/60"> suggests a 5K run based on your fitness level</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-white/40">2.</span>
                  <div>
                    <span className="text-white/90">Calendar</span>
                    <span className="text-white/60"> blocks 6-7pm for workout</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-white/40">3.</span>
                  <div>
                    <span className="text-white/90">Uber Agent</span>
                    <span className="text-white/60"> finds restaurants near your route</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-white/40">4.</span>
                  <div>
                    <span className="text-white/90">Notion Agent</span>
                    <span className="text-white/60"> logs the plan to your health journal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-sm font-semibold text-blue-400 mb-3">Example: "Help me plan my Tokyo trip"</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-white/40">1.</span>
                  <div>
                    <span className="text-white/90">Travel Agent</span>
                    <span className="text-white/60"> searches flights and hotels</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-white/40">2.</span>
                  <div>
                    <span className="text-white/90">Translate Agent</span>
                    <span className="text-white/60"> downloads Japanese language pack</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-white/40">3.</span>
                  <div>
                    <span className="text-white/90">Calendar</span>
                    <span className="text-white/60"> blocks travel dates and syncs timezone</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-white/40">4.</span>
                  <div>
                    <span className="text-white/90">Messages</span>
                    <span className="text-white/60"> notifies your team about OOO dates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Browse the Agent Store
          </h2>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Store Interface Mockup */}
            <div>
              <div className="mx-auto max-w-[340px] aspect-[9/19] bg-black/40 rounded-[2.5rem] p-3 border border-white/20">
                <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[2rem] p-5 flex flex-col">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold">Agent Store</h3>
                    <p className="text-xs text-white/60 mt-1">Extend your capabilities</p>
                  </div>

                  {/* Categories */}
                  <div className="flex gap-2 mb-4 overflow-x-auto">
                    <div className="px-3 py-1.5 bg-blue-600/80 rounded-full text-xs whitespace-nowrap">Featured</div>
                    <div className="px-3 py-1.5 glass rounded-full text-xs whitespace-nowrap">Productivity</div>
                    <div className="px-3 py-1.5 glass rounded-full text-xs whitespace-nowrap">Lifestyle</div>
                  </div>

                  {/* Agent listings */}
                  <div className="flex-1 space-y-3 overflow-y-auto">
                    {/* Travel Agent */}
                    <div className="glass rounded-2xl p-4">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl shrink-0">
                          ✈️
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold">Travel Agent</div>
                          <div className="text-xs text-white/60 mt-0.5">by TravelCo</div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-yellow-400">⭐⭐⭐⭐⭐</span>
                            <span className="text-xs text-white/50">4.8 (2.1k)</span>
                          </div>
                          <div className="text-xs text-white/75 mt-2">
                            Book flights, hotels, rental cars. Get itinerary suggestions.
                          </div>
                          <div className="mt-3 flex gap-2">
                            <button className="flex-1 px-3 py-2 bg-blue-600/80 rounded-xl text-xs font-medium">
                              Install
                            </button>
                            <button className="px-3 py-2 glass rounded-xl text-xs">
                              Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Finance Agent */}
                    <div className="glass rounded-2xl p-4">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-xl shrink-0">
                          💰
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold">Finance Agent</div>
                          <div className="text-xs text-white/60 mt-0.5">by MoneyWise</div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-yellow-400">⭐⭐⭐⭐⭐</span>
                            <span className="text-xs text-white/50">4.9 (3.4k)</span>
                          </div>
                          <div className="text-xs text-white/75 mt-2">
                            Track expenses, set budgets, get spending insights.
                          </div>
                          <div className="mt-3">
                            <button className="w-full px-3 py-2 glass rounded-xl text-xs font-medium text-white/60">
                              Installed ✓
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Fitness Agent */}
                    <div className="glass rounded-2xl p-4">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xl shrink-0">
                          🏋️
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold">Fitness Agent</div>
                          <div className="text-xs text-white/60 mt-0.5">by FitLabs</div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-yellow-400">⭐⭐⭐⭐</span>
                            <span className="text-xs text-white/50">4.6 (1.8k)</span>
                          </div>
                          <div className="text-xs text-white/75 mt-2">
                            Workout plans, nutrition tracking, health metrics.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="mt-4 flex justify-around text-xs border-t border-white/10 pt-3">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-blue-400">🏪</span>
                      <span className="text-blue-400">Store</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-white/60">
                      <span>📦</span>
                      <span>Installed</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-white/60">
                      <span>⚙️</span>
                      <span>Settings</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Agent Details */}
            <div className="space-y-4">
              <div className="glass rounded-2xl p-6">
                <h4 className="font-semibold mb-3">One-Tap Installation</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <span className="text-lg">👆</span>
                    <div>
                      <div className="font-medium text-white/90">Add Agent in One Tap</div>
                      <div className="text-white/60 text-xs mt-1">Tap "Add Agent" and you're done. No multi-step installation, no app store redirects.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">🔐</span>
                    <div>
                      <div className="font-medium text-white/90">Clear Scope Permissions</div>
                      <div className="text-white/60 text-xs mt-1">"This agent can: read your messages, send messages with your approval." Crystal clear, no hidden access.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">🤖</span>
                    <div>
                      <div className="font-medium text-white/90">AI Orchestrator Registration</div>
                      <div className="text-white/60 text-xs mt-1">After install, the agent registers with Meta-OS's AI orchestrator and becomes available system-wide.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">🔄</span>
                    <div>
                      <div className="font-medium text-white/90">Seamless Auto-Updates</div>
                      <div className="text-white/60 text-xs mt-1">Updates install silently in the background, like Chrome extensions. Always up-to-date, zero effort.</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <h4 className="font-semibold mb-3">What Makes Agents Different?</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <span className="text-lg">🔐</span>
                    <div>
                      <div className="font-medium text-white/90">Permission-Based</div>
                      <div className="text-white/60 text-xs mt-1">You grant specific capabilities. Agents can't access anything without your consent.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">🔄</span>
                    <div>
                      <div className="font-medium text-white/90">Interoperable</div>
                      <div className="text-white/60 text-xs mt-1">Agents work together through the OS. Travel + Calendar + Messages coordinate automatically.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">✅</span>
                    <div>
                      <div className="font-medium text-white/90">Verified & Trusted</div>
                      <div className="text-white/60 text-xs mt-1">All agents are code-signed, sandboxed, and reviewed for security.</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <h4 className="font-semibold mb-3">Example: Travel Planning</h4>
                <div className="space-y-2 text-sm">
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="text-white/90 mb-1">You: "Plan a trip to Tokyo next month"</div>
                  </div>
                  <div className="bg-blue-600/20 rounded-xl p-3">
                    <div className="text-xs text-blue-300 mb-1">Travel Agent activated</div>
                    <div className="text-white/75 text-xs">✓ Found flights ($850)</div>
                    <div className="text-white/75 text-xs">✓ Suggested 3 hotels</div>
                    <div className="text-white/75 text-xs">✓ Created draft itinerary</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="text-white/75 text-xs">Calendar: Blocked travel dates</div>
                    <div className="text-white/75 text-xs">Messages: Notified team about OOO</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
