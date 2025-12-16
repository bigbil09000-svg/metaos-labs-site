'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function QuickstartPage() {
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
          <span className="text-white/90">Quickstart</span>
        </div>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/what-is-meta-os" className="text-blue-400 hover:text-blue-300">
              ← Previous: What is Meta-OS?
            </Link>
            <Link href="/resources/docs/getting-started/core-concepts" className="text-blue-400 hover:text-blue-300">
              Next: Core Concepts →
            </Link>
          </div>
        </div>

        {/* Content */}
        <article className="glass rounded-3xl p-8 md:p-12 mb-8">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
            Quickstart Guide
          </h1>

          <p className="text-lg text-white/75 leading-relaxed mb-8">
            Get up and running with Meta-OS in under 5 minutes. This guide covers your first interactions, 
            installing your first agent, and understanding the conversation-first workflow.
          </p>

          <div className="glass rounded-2xl p-6 bg-yellow-600/10 border border-yellow-500/20 mb-8">
            <div className="flex gap-3">
              <span className="text-xl shrink-0">⚠️</span>
              <div className="text-sm">
                <div className="font-semibold mb-1">Pre-Release Status</div>
                <div className="text-white/75">
                  Meta-OS is currently in private beta. <Link href="/join" className="text-blue-400 hover:text-blue-300">Join the waitlist</Link> to get early access.
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">1. First Boot</h2>
          <p className="text-white/75 mb-4">
            When you first power on your Meta-OS device, you'll be greeted by Meta Assistant:
          </p>
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="space-y-3 text-sm font-mono">
              <div className="text-blue-400">Meta Assistant: "Welcome to Meta-OS. I'm your AI assistant. How can I help you today?"</div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">2. Basic Voice Commands</h2>
          <p className="text-white/75 mb-4">
            Meta-OS is designed for natural conversation. Try these examples:
          </p>
          <div className="space-y-4 mb-6">
            <div className="glass rounded-2xl p-5">
              <div className="font-semibold mb-2">📱 Making Calls</div>
              <div className="text-sm space-y-2">
                <div className="text-white/90"><strong>You:</strong> "Call Mom"</div>
                <div className="text-white/70"><strong>Meta-OS:</strong> "Calling Mom on mobile..."</div>
              </div>
            </div>
            <div className="glass rounded-2xl p-5">
              <div className="font-semibold mb-2">💬 Sending Messages</div>
              <div className="text-sm space-y-2">
                <div className="text-white/90"><strong>You:</strong> "Text John I'll be there in 10 minutes"</div>
                <div className="text-white/70"><strong>Meta-OS:</strong> "Sent to John."</div>
              </div>
            </div>
            <div className="glass rounded-2xl p-5">
              <div className="font-semibold mb-2">📅 Calendar Management</div>
              <div className="text-sm space-y-2">
                <div className="text-white/90"><strong>You:</strong> "What's on my calendar today?"</div>
                <div className="text-white/70"><strong>Meta-OS:</strong> "You have 3 events: Team standup at 9am, Lunch with Sarah at noon, Design review at 3pm."</div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">3. Installing Your First Agent</h2>
          <p className="text-white/75 mb-4">
            Let's install a weather agent to check forecasts:
          </p>

          <div className="space-y-4 mb-6">
            <div className="glass rounded-2xl p-5">
              <div className="text-sm font-semibold text-blue-400 mb-2">Step 1: Voice Discovery</div>
              <div className="text-sm space-y-2">
                <div className="text-white/90"><strong>You:</strong> "I want to check weather"</div>
                <div className="text-white/70"><strong>Meta-OS:</strong> "I can recommend the Weather Agent (2.1MB). It can check current conditions, forecasts, and severe weather alerts. Add it?"</div>
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="text-sm font-semibold text-blue-400 mb-2">Step 2: Review Permissions</div>
              <div className="text-sm mb-3 text-white/75">
                Before installation, you'll see clear capability declarations:
              </div>
              <div className="bg-white/5 rounded-xl p-4 text-sm space-y-1">
                <div className="text-white/90 font-medium">This agent can:</div>
                <div className="text-white/70">✓ Access your current location</div>
                <div className="text-white/70">✓ Fetch weather data from external APIs</div>
                <div className="text-white/70">✓ Send you notifications for severe weather</div>
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="text-sm font-semibold text-blue-400 mb-2">Step 3: One-Tap Install</div>
              <div className="text-sm space-y-2">
                <div className="text-white/90"><strong>You:</strong> "Yes, add it"</div>
                <div className="text-white/70"><strong>Meta-OS:</strong> "Weather Agent installed. Try asking 'What's the weather today?'"</div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">4. Multi-Agent Orchestration</h2>
          <p className="text-white/75 mb-4">
            The real power of Meta-OS is agent orchestration. Watch multiple agents work together:
          </p>
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="space-y-3 text-sm">
              <div className="text-white/90"><strong>You:</strong> "Book dinner near the theater after tonight's movie"</div>
              <div className="text-white/70 space-y-1">
                <div><strong>Meta-OS:</strong> "Let me help with that."</div>
                <div className="text-blue-400 text-xs">→ Calendar Agent: Movie starts at 7pm, ends ~9pm</div>
                <div className="text-blue-400 text-xs">→ Maps Agent: Theater is downtown on Main St</div>
                <div className="text-blue-400 text-xs">→ Restaurant Agent: Found 5 options nearby</div>
                <div className="text-white/70 mt-2">
                  "I recommend Bella Vista (Italian, 0.2mi from theater). Book for 9:30pm?"
                </div>
              </div>
              <div className="text-white/90"><strong>You:</strong> "Perfect"</div>
              <div className="text-white/70"><strong>Meta-OS:</strong> "Reserved table for 2 at Bella Vista, 9:30pm. Added to your calendar."</div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">5. Exploring the Agent Store</h2>
          <p className="text-white/75 mb-4">
            Browse available agents through conversation or the visual interface:
          </p>
          <div className="space-y-4 mb-6">
            <div className="glass rounded-2xl p-5">
              <div className="font-semibold mb-2">Voice Browse</div>
              <div className="text-sm space-y-2">
                <div className="text-white/90"><strong>You:</strong> "Show me productivity agents"</div>
                <div className="text-white/70"><strong>Meta-OS:</strong> "Found 12 productivity agents. Top rated: Notion Agent, Todoist Agent, Focus Timer..."</div>
              </div>
            </div>
            <div className="glass rounded-2xl p-5">
              <div className="font-semibold mb-2">Visual Store</div>
              <div className="text-sm text-white/75">
                Tap the Agent Store icon to browse categories, see ratings, and read detailed capability descriptions.
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">6. Understanding System Status</h2>
          <p className="text-white/75 mb-4">
            The Meta-OS launcher gives you an at-a-glance system overview:
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="glass rounded-xl p-4">
              <div className="text-2xl mb-2">📱</div>
              <div className="text-sm font-semibold mb-1">Connectivity</div>
              <div className="text-xs text-white/60">Network, Bluetooth, sync status</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-2xl mb-2">🔋</div>
              <div className="text-sm font-semibold mb-1">Battery</div>
              <div className="text-xs text-white/60">Current level and AI usage</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-2xl mb-2">🤖</div>
              <div className="text-sm font-semibold mb-1">Active Agents</div>
              <div className="text-xs text-white/60">Which agents are running</div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mt-10 mb-4">7. Privacy & Data Control</h2>
          <p className="text-white/75 mb-4">
            Meta-OS keeps your data private by default:
          </p>
          <ul className="space-y-2 text-white/75 mb-6">
            <li className="flex gap-3">
              <span className="text-green-400 shrink-0">✓</span>
              <span><strong>On-device AI:</strong> Most processing happens locally, not in the cloud</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-400 shrink-0">✓</span>
              <span><strong>Granular permissions:</strong> Grant specific capabilities, not broad access</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-400 shrink-0">✓</span>
              <span><strong>Audit log:</strong> See exactly what each agent has accessed</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-400 shrink-0">✓</span>
              <span><strong>Instant revocation:</strong> Remove agent access anytime with "Remove Weather Agent permissions"</span>
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">Common First-Time Questions</h2>
          <div className="space-y-4 mb-6">
            <div className="glass rounded-xl p-5">
              <div className="font-semibold mb-2">Q: Do I need internet for Meta-OS to work?</div>
              <div className="text-sm text-white/75">
                <strong>A:</strong> Core features work offline. The on-device AI can handle calls, messages, calendar, and contacts without internet. Some agents (like weather, maps) require connectivity.
              </div>
            </div>
            <div className="glass rounded-xl p-5">
              <div className="font-semibold mb-2">Q: Can I still use touch/tap interface?</div>
              <div className="text-sm text-white/75">
                <strong>A:</strong> Absolutely. Voice is the primary interface, but every feature is accessible via touch as well. Use whichever feels natural.
              </div>
            </div>
            <div className="glass rounded-xl p-5">
              <div className="font-semibold mb-2">Q: How do I uninstall an agent?</div>
              <div className="text-sm text-white/75">
                <strong>A:</strong> Say "Remove [Agent Name]" or long-press the agent in the Agent Store and tap Remove.
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 bg-blue-600/10 border border-blue-500/20 mt-10">
            <div className="flex gap-4">
              <span className="text-2xl shrink-0">🎯</span>
              <div>
                <div className="font-semibold mb-2">Next: Dive into Core Concepts</div>
                <p className="text-sm text-white/75 mb-3">
                  Now that you've experienced the basics, learn about the architectural principles that make Meta-OS different: AI orchestration, capability declarations, and the agent lifecycle.
                </p>
                <Link href="/resources/docs/getting-started/core-concepts" className="text-sm text-blue-400 hover:text-blue-300">
                  Continue to Core Concepts →
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-16">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/what-is-meta-os" className="text-blue-400 hover:text-blue-300">
              ← Previous: What is Meta-OS?
            </Link>
            <Link href="/resources/docs/getting-started/core-concepts" className="text-blue-400 hover:text-blue-300">
              Next: Core Concepts →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
