'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AppsPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Build for Meta-OS
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Create intelligent agents for the next generation of mobile computing. 
            Join the developers shaping the AI-first OS.
          </p>
        </div>
      </section>

      {/* Why Build for Meta-OS */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-3xl font-semibold mb-6">Why Build Agents for Meta-OS?</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-6">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-semibold text-white mb-2">Priority Access</h3>
              <p className="text-sm text-white/70">
                Early developers get first access to new APIs, beta features, and direct feedback loops with our team.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-2xl mb-3">🔧</div>
              <h3 className="font-semibold text-white mb-2">Influence the Platform</h3>
              <p className="text-sm text-white/70">
                Shape the Agent SDK and system APIs. Your feedback directly influences how Meta-OS evolves.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-2xl mb-3">🏆</div>
              <h3 className="font-semibold text-white mb-2">Public Recognition</h3>
              <p className="text-sm text-white/70">
                Featured placement in the Agent Store, developer spotlights, and co-marketing opportunities.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-2xl mb-3">💰</div>
              <h3 className="font-semibold text-white mb-2">Monetization Built-In</h3>
              <p className="text-sm text-white/70">
                Simple subscription models, one-time purchases, or freemium tiers — with transparent revenue sharing.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="font-semibold text-white mb-2">Distribution at Scale</h3>
              <p className="text-sm text-white/70">
                Your agent reaches every Meta-OS user. No marketing required — the platform brings users to you.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-2xl mb-3">🤝</div>
              <h3 className="font-semibold text-white mb-2">Developer Community</h3>
              <p className="text-sm text-white/70">
                Join a curated community of builders shaping the future of mobile. Direct access to our Discord and forums.
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-green-600/10 to-emerald-600/10 rounded-2xl border border-green-500/20">
            <p className="text-center text-white/90">
              <span className="font-semibold">Early builder advantage:</span> Developers who join now will be grandfathered into favorable revenue splits and gain founder-level status in the ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Launcher */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🏠</span>
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Meta-OS Launcher</h2>
              <p className="text-sm text-white/60 mt-1">System status, app grid, quick actions</p>
            </div>
            <span className="ml-auto glass rounded-full px-3 py-1 text-xs text-green-400">✅ Ready</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <div className="mx-auto max-w-[320px] aspect-[9/19] bg-black/40 rounded-[2.5rem] p-3 border border-white/20">
                <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[2rem] p-4 flex flex-col">
                  {/* Status bar */}
                  <div className="flex justify-between items-center text-xs text-white/60 mb-4">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <span>📶</span>
                      <span>🔋 85%</span>
                    </div>
                  </div>

                  {/* System status card */}
                  <div className="glass rounded-3xl p-4 mb-4">
                    <div className="text-xs text-white/60 mb-2">Good morning, Alex</div>
                    <div className="text-sm font-semibold mb-3">3 notifications • 2 upcoming events</div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="glass rounded-xl p-2 text-center">
                        <div className="text-xs">📱</div>
                        <div className="text-xs text-white/60 mt-1">Connected</div>
                      </div>
                      <div className="glass rounded-xl p-2 text-center">
                        <div className="text-xs">🔋</div>
                        <div className="text-xs text-white/60 mt-1">85%</div>
                      </div>
                      <div className="glass rounded-xl p-2 text-center">
                        <div className="text-xs">☁️</div>
                        <div className="text-xs text-white/60 mt-1">Synced</div>
                      </div>
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="mb-4">
                    <div className="text-xs text-white/60 mb-2">Quick Actions</div>
                    <div className="flex gap-2">
                      <button className="flex-1 glass rounded-2xl px-3 py-2 text-xs">📞 Call</button>
                      <button className="flex-1 glass rounded-2xl px-3 py-2 text-xs">💬 Message</button>
                      <button className="flex-1 glass rounded-2xl px-3 py-2 text-xs">🤖 Ask AI</button>
                    </div>
                  </div>

                  {/* App grid */}
                  <div className="flex-1">
                    <div className="text-xs text-white/60 mb-2">Apps</div>
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        ['🤖', 'Assistant'],
                        ['📞', 'Phone'],
                        ['💬', 'Messages'],
                        ['👥', 'Contacts'],
                        ['📅', 'Calendar'],
                        ['🧠', 'Memory'],
                        ['🛒', 'Agents'],
                        ['⚙️', 'Settings']
                      ].map(([emoji, name]) => (
                        <div key={name} className="flex flex-col items-center gap-1">
                          <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-xl">
                            {emoji}
                          </div>
                          <div className="text-xs text-white/70">{name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="glass rounded-2xl p-5">
                <h4 className="font-semibold mb-2">Smart Status Display</h4>
                <p className="text-sm text-white/75">
                  At-a-glance system status shows battery, connectivity, sync status, and AI-generated 
                  daily summary. Contextual greeting adapts to time of day.
                </p>
              </div>
              <div className="glass rounded-2xl p-5">
                <h4 className="font-semibold mb-2">One-Tap Quick Actions</h4>
                <p className="text-sm text-white/75">
                  Launch common tasks instantly: make calls, send messages, or ask Meta Assistant — 
                  all from the home screen without diving into apps.
                </p>
              </div>
              <div className="glass rounded-2xl p-5">
                <h4 className="font-semibold mb-2">Minimal App Grid</h4>
                <p className="text-sm text-white/75">
                  Core Meta-OS apps and installed agents in a clean, organized grid. 
                  Voice search: "Open Calendar" launches apps instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meta Assistant & Phone */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Meta Assistant */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🤖</span>
              <div>
                <h3 className="text-xl font-semibold">Meta Assistant</h3>
                <p className="text-xs text-white/60">Voice interface, AI chat integration</p>
              </div>
              <span className="ml-auto glass rounded-full px-2 py-1 text-xs text-green-400">✅</span>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/19] bg-black/30 rounded-[2rem] p-2.5 border border-white/10">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[1.75rem] p-3 flex flex-col">
                <div className="text-center mb-3">
                  <div className="text-lg font-semibold">Meta Assistant</div>
                  <div className="text-xs text-white/60">Ask me anything</div>
                </div>

                <div className="flex-1 space-y-2 overflow-hidden text-xs">
                  <div className="text-right">
                    <div className="inline-block bg-blue-600/80 rounded-xl px-3 py-2">
                      Schedule lunch with Sarah tomorrow
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="inline-block bg-white/10 rounded-xl px-3 py-2">
                      I found Sarah in your contacts. What time works?
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="inline-block bg-blue-600/80 rounded-xl px-3 py-2">
                      12pm
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="inline-block bg-white/10 rounded-xl px-3 py-2">
                      Added to calendar. Sent invite to Sarah.
                    </div>
                  </div>
                </div>

                <div className="mt-3 glass rounded-xl px-3 py-2 flex items-center gap-2">
                  <input placeholder="Type or speak..." className="flex-1 bg-transparent text-xs outline-none" disabled />
                  <div className="w-6 h-6 rounded-full bg-blue-600/80 flex items-center justify-center">
                    🎤
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone App */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">📞</span>
              <div>
                <h3 className="text-xl font-semibold">Phone App</h3>
                <p className="text-xs text-white/60">Dialpad, recent calls, voice commands</p>
              </div>
              <span className="ml-auto glass rounded-full px-2 py-1 text-xs text-green-400">✅</span>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/19] bg-black/30 rounded-[2rem] p-2.5 border border-white/10">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[1.75rem] p-3 flex flex-col">
                <div className="mb-3">
                  <div className="text-xs text-white/60 mb-2">Recent</div>
                  <div className="space-y-2">
                    <div className="glass rounded-xl p-2 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600/50 flex items-center justify-center text-xs">
                        SA
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold">Sarah Johnson</div>
                        <div className="text-xs text-white/50">Mobile • 2 hours ago</div>
                      </div>
                      <div className="text-green-400 text-xs">📞</div>
                    </div>
                    <div className="glass rounded-xl p-2 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-purple-600/50 flex items-center justify-center text-xs">
                        JD
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold">John Doe</div>
                        <div className="text-xs text-white/50">Work • Yesterday</div>
                      </div>
                      <div className="text-red-400 text-xs">📵</div>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-3 mb-3">
                  <div className="text-sm text-center text-white/90 mb-2">+1 (555) 123-4567</div>
                  <div className="grid grid-cols-3 gap-2">
                    {['1','2','3','4','5','6','7','8','9','*','0','#'].map(n => (
                      <div key={n} className="glass rounded-lg p-2 text-center text-sm">{n}</div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 glass rounded-xl py-2 text-xs">🎤 Voice Dial</button>
                  <button className="flex-1 bg-green-600/80 rounded-xl py-2 text-xs">📞 Call</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Messages & Contacts */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Messages App */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">💬</span>
              <div>
                <h3 className="text-xl font-semibold">Messages App</h3>
                <p className="text-xs text-white/60">Conversations, AI reply suggestions</p>
              </div>
              <span className="ml-auto glass rounded-full px-2 py-1 text-xs text-green-400">✅</span>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/19] bg-black/30 rounded-[2rem] p-2.5 border border-white/10">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[1.75rem] p-3 flex flex-col">
                <div className="mb-3">
                  <div className="text-sm font-semibold mb-2">Messages</div>
                  <div className="space-y-2">
                    <div className="glass rounded-xl p-2">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-full bg-pink-600/50 text-xs flex items-center justify-center">MJ</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold">Mom</div>
                          <div className="text-xs text-white/60">Dinner this Sunday?</div>
                        </div>
                        <div className="text-xs text-white/40">2m</div>
                      </div>
                    </div>
                    <div className="glass rounded-xl p-2">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-full bg-blue-600/50 text-xs flex items-center justify-center">SA</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold">Sarah</div>
                          <div className="text-xs text-white/60">See you tomorrow!</div>
                        </div>
                        <div className="text-xs text-white/40">1h</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-3 flex-1">
                  <div className="text-xs text-white/60 mb-2">Conversation with Mom</div>
                  <div className="space-y-2 mb-3">
                    <div className="text-left">
                      <div className="inline-block bg-white/10 rounded-lg px-2 py-1 text-xs">
                        Dinner this Sunday?
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-xs text-blue-400 mb-2">AI Suggestions:</div>
                  <div className="space-y-1">
                    <button className="w-full glass rounded-lg px-2 py-1.5 text-left text-xs">
                      "Sounds great! What time?"
                    </button>
                    <button className="w-full glass rounded-lg px-2 py-1.5 text-left text-xs">
                      "Can we do Saturday instead?"
                    </button>
                  </div>
                </div>

                <div className="mt-2 glass rounded-xl px-3 py-2 flex gap-2">
                  <input placeholder="Type message..." className="flex-1 bg-transparent text-xs outline-none" disabled />
                  <span className="text-xs">📎</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contacts App */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">👥</span>
              <div>
                <h3 className="text-xl font-semibold">Contacts App</h3>
                <p className="text-xs text-white/60">AI-enriched contact management</p>
              </div>
              <span className="ml-auto glass rounded-full px-2 py-1 text-xs text-green-400">✅</span>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/19] bg-black/30 rounded-[2rem] p-2.5 border border-white/10">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[1.75rem] p-3 flex flex-col">
                <div className="glass rounded-xl px-3 py-2 mb-3">
                  <input placeholder="🔍 Search contacts..." className="w-full bg-transparent text-xs outline-none" disabled />
                </div>

                <div className="flex-1 space-y-2 overflow-hidden">
                  <div className="glass rounded-xl p-3">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-blue-600/60 flex items-center justify-center text-sm font-semibold">
                        SA
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Sarah Johnson</div>
                        <div className="text-xs text-white/60">Friend • Designer</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-xs">
                      <div className="glass rounded-lg p-2">
                        <div className="text-white/60 mb-1">Last contact</div>
                        <div className="text-white/90">Called 2 hours ago • 12 min</div>
                      </div>
                      <div className="glass rounded-lg p-2">
                        <div className="text-white/60 mb-1">AI Insights</div>
                        <div className="text-white/90">Usually replies within 30min</div>
                      </div>
                      <div className="glass rounded-lg p-2">
                        <div className="text-white/60 mb-1">Upcoming</div>
                        <div className="text-white/90">Lunch tomorrow at 12pm</div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 glass rounded-lg py-1.5 text-xs">📞 Call</button>
                      <button className="flex-1 glass rounded-lg py-1.5 text-xs">💬 Message</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar & Memory */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Calendar App */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">📅</span>
              <div>
                <h3 className="text-xl font-semibold">Calendar App</h3>
                <p className="text-xs text-white/60">Conversational scheduling, timeline view</p>
              </div>
              <span className="ml-auto glass rounded-full px-2 py-1 text-xs text-green-400">✅</span>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/19] bg-black/30 rounded-[2rem] p-2.5 border border-white/10">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[1.75rem] p-3 flex flex-col">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <div className="text-sm font-semibold">December 2025</div>
                    <div className="text-xs text-white/60">3 events today</div>
                  </div>
                  <button className="glass rounded-lg px-2 py-1 text-xs">+ New</button>
                </div>

                <div className="glass rounded-xl p-2 mb-3">
                  <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
                    {['S','M','T','W','T','F','S'].map(d => (
                      <div key={d} className="text-white/40">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-xs text-center">
                    {Array.from({length: 31}, (_, i) => (
                      <div key={i} className={`py-1 rounded ${i === 15 ? 'bg-blue-600/80' : i % 7 === 0 ? 'text-white/40' : ''}`}>
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 space-y-2 overflow-hidden">
                  <div className="text-xs text-white/60 mb-1">Today's Events</div>
                  <div className="glass rounded-xl p-2">
                    <div className="text-xs font-semibold">Team Standup</div>
                    <div className="text-xs text-white/60">9:00 AM - 9:30 AM</div>
                    <div className="text-xs text-blue-400 mt-1">📞 Join call</div>
                  </div>
                  <div className="glass rounded-xl p-2">
                    <div className="text-xs font-semibold">Lunch with Sarah</div>
                    <div className="text-xs text-white/60">12:00 PM - 1:00 PM</div>
                    <div className="text-xs text-white/50 mt-1">Cafe downtown</div>
                  </div>
                </div>

                <div className="mt-2 glass rounded-xl px-3 py-2 flex gap-2">
                  <input placeholder="🎤 'Schedule a meeting...'" className="flex-1 bg-transparent text-xs outline-none" disabled />
                </div>
              </div>
            </div>
          </div>

          {/* Personal Memory App */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🧠</span>
              <div>
                <h3 className="text-xl font-semibold">Personal Memory</h3>
                <p className="text-xs text-white/60">AI-powered memory vault</p>
              </div>
              <span className="ml-auto glass rounded-full px-2 py-1 text-xs text-green-400">✅</span>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/19] bg-black/30 rounded-[2rem] p-2.5 border border-white/10">
              <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[1.75rem] p-3 flex flex-col">
                <div className="mb-3">
                  <div className="text-sm font-semibold mb-2">Personal Memory</div>
                  <div className="glass rounded-xl px-3 py-2">
                    <input placeholder="🔍 Search memories..." className="w-full bg-transparent text-xs outline-none" disabled />
                  </div>
                </div>

                <div className="flex gap-2 mb-3 overflow-x-auto">
                  <div className="glass rounded-full px-3 py-1 text-xs whitespace-nowrap bg-blue-600/50">All</div>
                  <div className="glass rounded-full px-3 py-1 text-xs whitespace-nowrap">Work</div>
                  <div className="glass rounded-full px-3 py-1 text-xs whitespace-nowrap">Personal</div>
                  <div className="glass rounded-full px-3 py-1 text-xs whitespace-nowrap">Ideas</div>
                </div>

                <div className="flex-1 space-y-2 overflow-hidden">
                  <div className="glass rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">💡</span>
                      <div className="text-xs text-white/60">2 hours ago</div>
                    </div>
                    <div className="text-xs font-semibold mb-1">App idea: AI fitness coach</div>
                    <div className="text-xs text-white/70">
                      Uses voice commands and learns from workout patterns...
                    </div>
                  </div>

                  <div className="glass rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">📝</span>
                      <div className="text-xs text-white/60">Yesterday</div>
                    </div>
                    <div className="text-xs font-semibold mb-1">Meeting notes: Q4 Planning</div>
                    <div className="text-xs text-white/70">
                      Key decisions: Launch in March, hire 2 engineers...
                    </div>
                  </div>

                  <div className="glass rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">🎯</span>
                      <div className="text-xs text-white/60">Dec 10</div>
                    </div>
                    <div className="text-xs font-semibold mb-1">Restaurant recommendation</div>
                    <div className="text-xs text-white/70">
                      Sarah recommended Cafe Luna for brunch
                    </div>
                  </div>
                </div>

                <div className="mt-2 glass rounded-xl px-3 py-2 flex gap-2">
                  <input placeholder="🎤 'Remember that...'" className="flex-1 bg-transparent text-xs outline-none" disabled />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation System */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🧭</span>
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Navigation System</h2>
              <p className="text-sm text-white/60 mt-1">Seamless app transitions, expo-router powered</p>
            </div>
            <span className="ml-auto glass rounded-full px-3 py-1 text-xs text-green-400">✅ Ready</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-6">
              <div className="text-lg mb-2">⚡</div>
              <h4 className="font-semibold mb-2">Instant Transitions</h4>
              <p className="text-sm text-white/75">
                Zero lag between apps. Expo Router ensures smooth, native-feeling navigation 
                with predictive preloading.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-lg mb-2">🔄</div>
              <h4 className="font-semibold mb-2">Context Preservation</h4>
              <p className="text-sm text-white/75">
                App states are maintained. Return to exactly where you left off, 
                with scroll positions and inputs preserved.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-lg mb-2">🎯</div>
              <h4 className="font-semibold mb-2">Deep Linking</h4>
              <p className="text-sm text-white/75">
                Jump directly to specific views within apps via voice commands or 
                notifications. "Open Sarah's contact" works instantly.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-lg mb-2">📱</div>
              <h4 className="font-semibold mb-2">Gesture Navigation</h4>
              <p className="text-sm text-white/75">
                Swipe gestures for back, home, and app switching. 
                Natural interactions that feel intuitive from day one.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-lg mb-2">🗺️</div>
              <h4 className="font-semibold mb-2">Navigation Stack</h4>
              <p className="text-sm text-white/75">
                Intelligent navigation history. The system remembers your journey 
                and suggests relevant next steps.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-lg mb-2">🎨</div>
              <h4 className="font-semibold mb-2">Smooth Animations</h4>
              <p className="text-sm text-white/75">
                Fluid transitions with shared element animations. 
                Visual continuity makes the OS feel cohesive and polished.
              </p>
            </div>
          </div>

          <div className="mt-8 glass rounded-2xl p-6">
            <h4 className="font-semibold mb-3">Example Navigation Flow</h4>
            <div className="flex items-center gap-2 overflow-x-auto text-sm">
              <div className="glass rounded-xl px-4 py-2 whitespace-nowrap">🏠 Launcher</div>
              <div className="text-white/40">→</div>
              <div className="glass rounded-xl px-4 py-2 whitespace-nowrap">💬 Messages</div>
              <div className="text-white/40">→</div>
              <div className="glass rounded-xl px-4 py-2 whitespace-nowrap">👥 Contact Detail</div>
              <div className="text-white/40">→</div>
              <div className="glass rounded-xl px-4 py-2 whitespace-nowrap">📅 Schedule Meeting</div>
              <div className="text-white/40">→</div>
              <div className="glass rounded-xl px-4 py-2 whitespace-nowrap">✅ Confirmed</div>
            </div>
            <p className="text-xs text-white/60 mt-3">
              Seamless flow with context carried through each step, powered by expo-router's native navigation stack.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            Experience Meta-OS
          </h2>
          <p className="text-white/75 mb-6 max-w-2xl mx-auto">
            Every app, every feature, every interaction designed with AI-first principles. 
            This is mobile computing reimagined from the ground up.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/join" className="px-6 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition">
              Join the Waitlist
            </Link>
            <Link href="/investors" className="px-6 py-3 rounded-2xl glass text-sm hover:bg-white/10 transition">
              For Investors
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
