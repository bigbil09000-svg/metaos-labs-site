'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CoreConceptsPage() {
  return (
    <main>
      <Navbar />

      <div className="mx-auto max-w-5xl px-5 pt-14 md:pt-20">
        {/* Breadcrumb */}
        <div className="text-sm text-white/60 mb-6">
          <Link href="/resources/docs" className="hover:text-white">Documentation</Link>
          <span className="mx-2">/</span>
          <Link href="/resources/docs" className="hover:text-white">Getting Started</Link>
          <span className="mx-2">/</span>
          <span className="text-white/90">Core Concepts</span>
        </div>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/quickstart" className="text-blue-400 hover:text-blue-300">
              ← Previous: Quickstart
            </Link>
            <Link href="/resources/docs/getting-started/security-model" className="text-blue-400 hover:text-blue-300">
              Next: Security Model →
            </Link>
          </div>
        </div>

        {/* Content */}
        <article className="glass rounded-3xl p-8 md:p-12 mb-8">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
            Core Concepts
          </h1>

          <p className="text-lg text-white/75 leading-relaxed mb-8">
            Understanding these foundational concepts will help you think like Meta-OS and leverage 
            its full potential — whether you're a user or developer.
          </p>

          {/* Concept 1: Intent-Based Architecture */}
          <div className="glass rounded-2xl p-8 mb-8 bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">🎯</span>
              <div>
                <h2 className="text-2xl font-semibold">Intent-Based Architecture</h2>
                <p className="text-sm text-white/60 mt-1">The foundation of how Meta-OS works</p>
              </div>
            </div>

            <p className="text-white/75 mb-4">
              Traditional operating systems are <strong>app-centric</strong>: you launch an app, navigate its UI, and manually complete tasks. Meta-OS is <strong>intent-centric</strong>: you express what you want, and the OS figures out how to do it.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm font-semibold text-red-400 mb-2">Traditional OS</div>
                <div className="text-xs space-y-1 text-white/70">
                  <div>1. Open calendar app</div>
                  <div>2. Tap "New Event"</div>
                  <div>3. Enter event details</div>
                  <div>4. Open contacts</div>
                  <div>5. Find person</div>
                  <div>6. Send invite</div>
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm font-semibold text-green-400 mb-2">Meta-OS</div>
                <div className="text-xs space-y-1 text-white/70">
                  <div><strong>You:</strong> "Schedule lunch with Sarah tomorrow at noon"</div>
                  <div className="text-green-400 mt-2">✓ Done in one step</div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 text-sm">
              <div className="font-semibold mb-2">How Intent Resolution Works:</div>
              <div className="space-y-1 text-white/75 text-xs">
                <div>1. <strong>Parse:</strong> AI understands natural language → Extract entities (Sarah, tomorrow, noon, lunch)</div>
                <div>2. <strong>Plan:</strong> Determine required capabilities → Need Calendar + Contacts</div>
                <div>3. <strong>Orchestrate:</strong> Invoke agents in sequence → Lookup Sarah → Create event → Send invite</div>
                <div>4. <strong>Confirm:</strong> Report results → "Added to calendar. Invite sent to Sarah."</div>
              </div>
            </div>
          </div>

          {/* Concept 2: Agents vs Apps */}
          <div className="glass rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">⚡</span>
              <div>
                <h2 className="text-2xl font-semibold">Agents vs Apps</h2>
                <p className="text-sm text-white/60 mt-1">Capabilities, not applications</p>
              </div>
            </div>

            <p className="text-white/75 mb-4">
              Apps are monolithic programs with their own UIs. Agents are lightweight capability providers that extend the OS without visible interfaces.
            </p>

            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-2 px-3">Characteristic</th>
                    <th className="text-left py-2 px-3">Traditional Apps</th>
                    <th className="text-left py-2 px-3">Meta-OS Agents</th>
                  </tr>
                </thead>
                <tbody className="text-white/75 text-xs">
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-3">Size</td>
                    <td className="py-2 px-3">50-500MB</td>
                    <td className="py-2 px-3 text-green-400">1-10MB</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-3">Interface</td>
                    <td className="py-2 px-3">Custom UI required</td>
                    <td className="py-2 px-3 text-green-400">API-only, OS provides UI</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-3">Discovery</td>
                    <td className="py-2 px-3">Browse app store</td>
                    <td className="py-2 px-3 text-green-400">Voice + visual store</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-2 px-3">Interoperability</td>
                    <td className="py-2 px-3">Limited, manual sharing</td>
                    <td className="py-2 px-3 text-green-400">Built-in orchestration</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3">Updates</td>
                    <td className="py-2 px-3">Manual, user-initiated</td>
                    <td className="py-2 px-3 text-green-400">Auto-update background</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-4 text-sm">
              <div className="font-semibold mb-2">Example: Spotify Agent vs Spotify App</div>
              <div className="text-white/75 text-xs mb-3">
                The Spotify agent (4.1MB) provides playback control via voice. When you say "Play my Discover Weekly," the agent handles authentication and playback — but the OS provides the interface (now playing card, controls).
              </div>
              <div className="text-white/60 text-xs">
                The full Spotify app (200MB+) includes UI frameworks, images, animations — all unnecessary when the OS handles presentation.
              </div>
            </div>
          </div>

          {/* Concept 3: AI Orchestrator */}
          <div className="glass rounded-2xl p-8 mb-8 bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">🤖</span>
              <div>
                <h2 className="text-2xl font-semibold">The AI Orchestrator</h2>
                <p className="text-sm text-white/60 mt-1">Meta-OS's brain</p>
              </div>
            </div>

            <p className="text-white/75 mb-4">
              The AI Orchestrator is the core intelligence layer that coordinates agents, maintains context, and ensures secure execution.
            </p>

            <div className="space-y-3 mb-4">
              <div className="glass rounded-xl p-4">
                <div className="text-sm font-semibold mb-2">🧠 Context Management</div>
                <div className="text-xs text-white/75">
                  Maintains conversational context across interactions. Knows "the movie" from earlier conversation, who "Sarah" is from contacts, what "tomorrow" means based on current time.
                </div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="text-sm font-semibold mb-2">🔗 Agent Coordination</div>
                <div className="text-xs text-white/75">
                  Determines which agents to invoke, in what order, and how to pass data between them. Handles failures gracefully (if restaurant booking fails, suggests alternatives).
                </div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="text-sm font-semibold mb-2">🔐 Security Enforcement</div>
                <div className="text-xs text-white/75">
                  Verifies each agent has permission before allowing access to data or capabilities. Sandboxes agent execution to prevent unauthorized access.
                </div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="text-sm font-semibold mb-2">⚡ Performance Optimization</div>
                <div className="text-xs text-white/75">
                  Balances on-device vs cloud AI, caches results, pre-loads likely-needed agents based on user patterns.
                </div>
              </div>
            </div>
          </div>

          {/* Concept 4: Capability Declarations */}
          <div className="glass rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">📋</span>
              <div>
                <h2 className="text-2xl font-semibold">Capability Declarations</h2>
                <p className="text-sm text-white/60 mt-1">Transparent permissions</p>
              </div>
            </div>

            <p className="text-white/75 mb-4">
              Every agent must declare exactly what it can do in structured, human-readable format. No hidden permissions.
            </p>

            <div className="bg-white/5 rounded-xl p-5 mb-4 font-mono text-xs">
              <div className="text-green-400 mb-2">// Example: Weather Agent capability declaration</div>
              <div className="space-y-1 text-white/80">
                <div>{'{'}</div>
                <div className="ml-4">"agentId": "com.weatherco.weather",</div>
                <div className="ml-4">"version": "1.2.0",</div>
                <div className="ml-4">"capabilities": [</div>
                <div className="ml-8">{'{'}</div>
                <div className="ml-12">"type": "location.read",</div>
                <div className="ml-12">"purpose": "Fetch weather for your current location",</div>
                <div className="ml-12">"frequency": "on_demand"</div>
                <div className="ml-8">{'},'},</div>
                <div className="ml-8">{'{'}</div>
                <div className="ml-12">"type": "network.fetch",</div>
                <div className="ml-12">"purpose": "Download weather data from api.weather.com",</div>
                <div className="ml-12">"domains": ["api.weather.com"]</div>
                <div className="ml-8">{'},'},</div>
                <div className="ml-8">{'{'}</div>
                <div className="ml-12">"type": "notifications.send",</div>
                <div className="ml-12">"purpose": "Alert you to severe weather",</div>
                <div className="ml-12">"maxPerDay": 5</div>
                <div className="ml-8">{'}'}</div>
                <div className="ml-4">]</div>
                <div>{'}'}</div>
              </div>
            </div>

            <div className="text-sm text-white/75 mb-3">
              Users see this as:
            </div>
            <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-4 text-sm">
              <div className="font-semibold mb-2">This agent can:</div>
              <ul className="space-y-1 text-xs text-white/75">
                <li>✓ Access your current location (to fetch local weather)</li>
                <li>✓ Download data from api.weather.com</li>
                <li>✓ Send up to 5 notifications per day (severe weather alerts)</li>
              </ul>
            </div>
          </div>

          {/* Concept 5: Agent Lifecycle */}
          <div className="glass rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">🔄</span>
              <div>
                <h2 className="text-2xl font-semibold">Agent Lifecycle</h2>
                <p className="text-sm text-white/60 mt-1">From discovery to uninstall</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="bg-blue-600/50 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-sm font-bold">1</div>
                <div>
                  <div className="font-semibold">Discovery</div>
                  <div className="text-sm text-white/75">Voice search ("I need a photo editor") or visual browse in Agent Store</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-600/50 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-sm font-bold">2</div>
                <div>
                  <div className="font-semibold">Installation</div>
                  <div className="text-sm text-white/75">Review capabilities → One tap to install → Agent registers with orchestrator</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-600/50 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-sm font-bold">3</div>
                <div>
                  <div className="font-semibold">Invocation</div>
                  <div className="text-sm text-white/75">Orchestrator calls agent when user intent matches capabilities</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-600/50 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-sm font-bold">4</div>
                <div>
                  <div className="font-semibold">Execution</div>
                  <div className="text-sm text-white/75">Agent runs in sandbox, accesses only declared capabilities, returns results</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-600/50 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-sm font-bold">5</div>
                <div>
                  <div className="font-semibold">Updates</div>
                  <div className="text-sm text-white/75">Auto-update in background (like Chrome extensions). New capabilities require re-approval.</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-600/50 rounded-full w-8 h-8 flex items-center justify-center shrink-0 text-sm font-bold">6</div>
                <div>
                  <div className="font-semibold">Removal</div>
                  <div className="text-sm text-white/75">Say "Remove [agent]" or long-press in store. All permissions instantly revoked.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Concept 6: On-Device AI */}
          <div className="glass rounded-2xl p-8 mb-8 bg-gradient-to-br from-green-600/10 to-teal-600/10 border border-green-500/20">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-3xl">📱</span>
              <div>
                <h2 className="text-2xl font-semibold">On-Device AI</h2>
                <p className="text-sm text-white/60 mt-1">Privacy through local processing</p>
              </div>
            </div>

            <p className="text-white/75 mb-4">
              Meta-OS runs a powerful on-device AI model that handles most tasks locally, without sending data to the cloud.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm font-semibold text-green-400 mb-2">On-Device (Private)</div>
                <div className="text-xs space-y-1 text-white/70">
                  <div>✓ Intent understanding</div>
                  <div>✓ Contact lookup</div>
                  <div>✓ Calendar operations</div>
                  <div>✓ Message drafting</div>
                  <div>✓ Basic Q&A</div>
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-sm font-semibold text-blue-400 mb-2">Cloud (When Needed)</div>
                <div className="text-xs space-y-1 text-white/70">
                  <div>• Complex reasoning</div>
                  <div>• Real-time data (weather, stocks)</div>
                  <div>• External API calls</div>
                  <div>• Agent downloads</div>
                </div>
              </div>
            </div>

            <div className="text-xs text-white/60 bg-white/5 rounded-xl p-4">
              <strong>Technical:</strong> Meta-OS uses quantized LLMs optimized for mobile hardware (similar to Apple's on-device models). Typical inference: 50-200ms for voice commands on device.
            </div>
          </div>

          <div className="glass rounded-2xl p-6 bg-blue-600/10 border border-blue-500/20 mt-10">
            <div className="flex gap-4">
              <span className="text-2xl shrink-0">🔒</span>
              <div>
                <div className="font-semibold mb-2">Next: Security Model</div>
                <p className="text-sm text-white/75 mb-3">
                  Now that you understand how Meta-OS works, let's dive into how it keeps your data private and secure.
                </p>
                <Link href="/resources/docs/getting-started/security-model" className="text-sm text-blue-400 hover:text-blue-300">
                  Continue to Security Model →
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-16">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/quickstart" className="text-blue-400 hover:text-blue-300">
              ← Previous: Quickstart
            </Link>
            <Link href="/resources/docs/getting-started/security-model" className="text-blue-400 hover:text-blue-300">
              Next: Security Model →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
