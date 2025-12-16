'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SecurityModelPage() {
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
          <span className="text-white/90">Security Model</span>
        </div>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/core-concepts" className="text-blue-400 hover:text-blue-300">
              ← Previous: Core Concepts
            </Link>
            <Link href="/resources/docs/getting-started/glossary" className="text-blue-400 hover:text-blue-300">
              Next: Glossary →
            </Link>
          </div>
        </div>

        {/* Content */}
        <article className="glass rounded-3xl p-8 md:p-12 mb-8">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
            Security Model
          </h1>

          <p className="text-lg text-white/75 leading-relaxed mb-8">
            Meta-OS is designed with privacy and security as foundational principles, not afterthoughts. 
            Here's how we protect your data and give you control.
          </p>

          {/* Security Principles */}
          <div className="glass rounded-2xl p-8 mb-8 bg-gradient-to-br from-green-600/10 to-teal-600/10 border border-green-500/20">
            <h2 className="text-2xl font-semibold mb-4">Core Security Principles</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-xl p-5">
                <div className="text-lg mb-2">🔒</div>
                <div className="font-semibold mb-2">Privacy by Default</div>
                <div className="text-sm text-white/75">
                  Most processing happens on-device. Your data never leaves your phone unless explicitly required.
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <div className="text-lg mb-2">🎯</div>
                <div className="font-semibold mb-2">Least Privilege</div>
                <div className="text-sm text-white/75">
                  Agents only get the minimum permissions needed. No blanket "access all contacts" — only "read Sarah's contact when scheduled."
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <div className="text-lg mb-2">👁️</div>
                <div className="font-semibold mb-2">Full Transparency</div>
                <div className="text-sm text-white/75">
                  Every capability is declared in plain language. Audit logs show exactly what each agent accessed.
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <div className="text-lg mb-2">⚡</div>
                <div className="font-semibold mb-2">Instant Revocation</div>
                <div className="text-sm text-white/75">
                  Remove agent permissions anytime. Changes take effect immediately, no restart required.
                </div>
              </div>
            </div>
          </div>

          {/* Agent Sandboxing */}
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Agent Sandboxing</h2>
            <p className="text-white/75 mb-6">
              Every agent runs in an isolated sandbox with zero default permissions. The AI Orchestrator 
              mediates all access to system resources and user data.
            </p>

            <div className="space-y-4">
              <div className="glass rounded-xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-xl">🧱</span>
                  <div>
                    <div className="font-semibold">Process Isolation</div>
                    <div className="text-sm text-white/60">Each agent runs in its own process</div>
                  </div>
                </div>
                <div className="text-sm text-white/75">
                  Agents cannot see or interfere with each other. If one agent crashes, it doesn't affect 
                  others or the system. Memory is isolated and wiped after execution.
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-xl">🚫</span>
                  <div>
                    <div className="font-semibold">No Direct System Access</div>
                    <div className="text-sm text-white/60">All system calls go through orchestrator</div>
                  </div>
                </div>
                <div className="text-sm text-white/75">
                  Agents can't directly access filesystem, network, sensors, or contacts. They must request 
                  data through the orchestrator, which verifies permissions first.
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-xl">⏱️</span>
                  <div>
                    <div className="font-semibold">Resource Limits</div>
                    <div className="text-sm text-white/60">CPU, memory, and network quotas</div>
                  </div>
                </div>
                <div className="text-sm text-white/75">
                  Agents have strict time and resource limits. If an agent tries to use excessive CPU 
                  (cryptomining) or memory, it's automatically terminated.
                </div>
              </div>
            </div>
          </div>

          {/* Capability-Based Permissions */}
          <div className="glass rounded-2xl p-8 mb-8 bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20">
            <h2 className="text-2xl font-semibold mb-4">Capability-Based Permissions</h2>
            <p className="text-white/75 mb-6">
              Meta-OS uses fine-grained capability declarations instead of all-or-nothing permissions.
            </p>

            <div className="space-y-6">
              <div>
                <div className="text-sm font-semibold mb-3">❌ Traditional Mobile OS (iOS/Android)</div>
                <div className="bg-red-600/10 border border-red-500/20 rounded-xl p-4 text-sm">
                  <div className="text-white/90 mb-2">"Allow Uber to access your location?"</div>
                  <div className="text-white/60 text-xs space-y-1">
                    <div>• Always (even when app is closed)</div>
                    <div>• Only while using the app</div>
                    <div>• Never</div>
                  </div>
                  <div className="text-red-400 text-xs mt-3">
                    ⚠️ No context on why, how often, or what data is collected
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold mb-3">✅ Meta-OS Capability Declaration</div>
                <div className="bg-green-600/10 border border-green-500/20 rounded-xl p-4 text-sm">
                  <div className="text-white/90 mb-3 font-medium">Travel Agent capabilities:</div>
                  <div className="space-y-2 text-xs text-white/75">
                    <div className="bg-white/5 rounded-lg p-2">
                      <strong>location.read</strong> • Purpose: Find nearby hotels and restaurants • Frequency: Only when you ask for trip suggestions
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <strong>calendar.write</strong> • Purpose: Add travel dates to your calendar • User approval required for each event
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <strong>network.fetch</strong> • Domains: booking.com, tripadvisor.com • Purpose: Fetch flight and hotel prices
                    </div>
                  </div>
                  <div className="text-green-400 text-xs mt-3">
                    ✓ Clear purpose, specific scope, user control
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Privacy */}
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Data Privacy</h2>
            
            <div className="space-y-4 mb-6">
              <div className="glass rounded-xl p-5">
                <div className="font-semibold mb-2">On-Device Processing</div>
                <div className="text-sm text-white/75 mb-3">
                  The on-device AI model handles:
                </div>
                <ul className="text-xs text-white/70 space-y-1">
                  <li>✓ All voice command understanding</li>
                  <li>✓ Contact lookups and calendar operations</li>
                  <li>✓ Message drafting and intent parsing</li>
                  <li>✓ Personal Memory searches</li>
                  <li>✓ Basic Q&A using local knowledge</li>
                </ul>
                <div className="text-xs text-white/60 mt-3 bg-white/5 rounded-lg p-3">
                  <strong>Result:</strong> Most interactions never touch the internet. Your conversations, 
                  contacts, and calendar remain private on your device.
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="font-semibold mb-2">Cloud Processing (Opt-In)</div>
                <div className="text-sm text-white/75 mb-3">
                  Cloud AI is only used when:
                </div>
                <ul className="text-xs text-white/70 space-y-1">
                  <li>• Complex reasoning beyond device capabilities</li>
                  <li>• Real-time external data (weather, news, stock prices)</li>
                  <li>• Agent downloads from the store</li>
                </ul>
                <div className="text-xs text-white/60 mt-3 bg-white/5 rounded-lg p-3">
                  <strong>User control:</strong> You're always notified when data leaves your device. 
                  Disable cloud processing in Settings (may limit some features).
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="font-semibold mb-2">Data Encryption</div>
                <div className="text-sm text-white/75 space-y-2">
                  <div className="flex gap-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-xs">At rest: AES-256 encryption for all local data</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-xs">In transit: TLS 1.3 for all network communication</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-xs">Secure enclave: Biometric data, encryption keys</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audit & Transparency */}
          <div className="glass rounded-2xl p-8 mb-8 bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20">
            <h2 className="text-2xl font-semibold mb-4">Audit & Transparency</h2>
            <p className="text-white/75 mb-6">
              Meta-OS maintains a complete audit log of all agent activity. You can see exactly what 
              each agent accessed, when, and why.
            </p>

            <div className="bg-white/5 rounded-xl p-5 mb-4">
              <div className="text-sm font-semibold mb-3">Example Audit Log</div>
              <div className="space-y-2 text-xs font-mono">
                <div className="bg-blue-600/10 rounded p-2">
                  <div className="text-blue-400">12:34 PM • Weather Agent</div>
                  <div className="text-white/70 mt-1">✓ Read location (37.7749° N, 122.4194° W)</div>
                  <div className="text-white/60">Purpose: Fetch local weather forecast</div>
                </div>
                <div className="bg-green-600/10 rounded p-2">
                  <div className="text-green-400">12:35 PM • Calendar Agent</div>
                  <div className="text-white/70 mt-1">✓ Created event "Lunch with Sarah"</div>
                  <div className="text-white/60">Purpose: User requested via voice command</div>
                </div>
                <div className="bg-purple-600/10 rounded p-2">
                  <div className="text-purple-400">12:36 PM • Messages Agent</div>
                  <div className="text-white/70 mt-1">✓ Sent SMS to Sarah (+1-555-0123)</div>
                  <div className="text-white/60">Purpose: Calendar invite notification</div>
                </div>
              </div>
            </div>

            <div className="text-sm text-white/75">
              Access audit logs anytime: <span className="font-mono bg-white/10 px-2 py-1 rounded">Settings → Privacy → Activity Log</span>
            </div>
          </div>

          {/* Agent Verification */}
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Agent Verification & Trust</h2>
            <p className="text-white/75 mb-6">
              All agents in the Meta-OS Agent Store are verified, code-signed, and continuously monitored.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass rounded-xl p-5">
                <div className="text-lg mb-2">✍️</div>
                <div className="font-semibold mb-2">Code Signing</div>
                <div className="text-sm text-white/75">
                  Every agent is cryptographically signed by its developer. Meta-OS verifies signatures 
                  before installation and blocks tampered agents.
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="text-lg mb-2">🔍</div>
                <div className="font-semibold mb-2">Security Review</div>
                <div className="text-sm text-white/75">
                  Automated analysis checks for malicious patterns, excessive permissions, or suspicious 
                  network activity before agents reach the store.
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="text-lg mb-2">🏆</div>
                <div className="font-semibold mb-2">Verified Developers</div>
                <div className="text-sm text-white/75">
                  Well-known companies (Spotify, Uber, etc.) get verified badges. Enterprise agents can 
                  be whitelisted for corporate deployments.
                </div>
              </div>

              <div className="glass rounded-xl p-5">
                <div className="text-lg mb-2">📊</div>
                <div className="font-semibold mb-2">Behavior Monitoring</div>
                <div className="text-sm text-white/75">
                  Agents are monitored post-install. If an update introduces suspicious behavior 
                  (data exfiltration, excessive API calls), it's flagged for review.
                </div>
              </div>
            </div>
          </div>

          {/* User Control */}
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">User Control</h2>
            <p className="text-white/75 mb-6">
              You have complete control over agent permissions and data access.
            </p>

            <div className="space-y-3">
              <div className="glass rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg">🔧</span>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">Granular Permission Management</div>
                    <div className="text-sm text-white/75">
                      Enable/disable individual capabilities per agent. E.g., allow Weather Agent to read 
                      location but disable notifications.
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg">⏸️</span>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">Pause Agents</div>
                    <div className="text-sm text-white/75">
                      Temporarily disable an agent without uninstalling. Useful for troubleshooting or 
                      reducing background activity.
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg">🗑️</span>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">Complete Removal</div>
                    <div className="text-sm text-white/75">
                      Uninstalling an agent removes all its data, cached content, and permissions. 
                      No traces left behind.
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg">📤</span>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">Data Export</div>
                    <div className="text-sm text-white/75">
                      Export your Personal Memory, calendar, contacts, and agent data anytime. 
                      Standard formats (JSON, CSV) for portability.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto mb-8">
            <div className="text-xl font-semibold mb-4">Security Comparison</div>
            <table className="w-full text-sm border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-white/5">
                  <th className="text-left py-3 px-4 font-semibold">Feature</th>
                  <th className="text-left py-3 px-4 font-semibold">iOS/Android</th>
                  <th className="text-left py-3 px-4 font-semibold">Meta-OS</th>
                </tr>
              </thead>
              <tbody className="text-white/75">
                <tr className="border-t border-white/5">
                  <td className="py-3 px-4">Permission Model</td>
                  <td className="py-3 px-4">Binary (Allow/Deny)</td>
                  <td className="py-3 px-4 text-green-400">Capability-based</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="py-3 px-4">Permission Transparency</td>
                  <td className="py-3 px-4">Vague categories</td>
                  <td className="py-3 px-4 text-green-400">Plain language declarations</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="py-3 px-4">On-Device AI</td>
                  <td className="py-3 px-4">Limited (Siri, Assistant)</td>
                  <td className="py-3 px-4 text-green-400">Core architecture</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="py-3 px-4">Audit Logs</td>
                  <td className="py-3 px-4">Limited to recent</td>
                  <td className="py-3 px-4 text-green-400">Complete history</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="py-3 px-4">App Sandboxing</td>
                  <td className="py-3 px-4">Yes</td>
                  <td className="py-3 px-4 text-green-400">Yes + resource limits</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="py-3 px-4">Data Portability</td>
                  <td className="py-3 px-4">App-dependent</td>
                  <td className="py-3 px-4 text-green-400">Built-in export</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="glass rounded-2xl p-6 bg-blue-600/10 border border-blue-500/20 mt-10">
            <div className="flex gap-4">
              <span className="text-2xl shrink-0">📖</span>
              <div>
                <div className="font-semibold mb-2">Next: Glossary</div>
                <p className="text-sm text-white/75 mb-3">
                  Complete your understanding with the Meta-OS terminology reference guide.
                </p>
                <Link href="/resources/docs/getting-started/glossary" className="text-sm text-blue-400 hover:text-blue-300">
                  Continue to Glossary →
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-16">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/core-concepts" className="text-blue-400 hover:text-blue-300">
              ← Previous: Core Concepts
            </Link>
            <Link href="/resources/docs/getting-started/glossary" className="text-blue-400 hover:text-blue-300">
              Next: Glossary →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
