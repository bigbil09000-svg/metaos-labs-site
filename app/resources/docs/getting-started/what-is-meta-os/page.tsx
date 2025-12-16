'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function WhatIsMetaOSPage() {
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
          <span className="text-white/90">What is Meta-OS?</span>
        </div>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <div className="text-white/60">Previous: —</div>
            <Link href="/resources/docs/getting-started/quickstart" className="text-blue-400 hover:text-blue-300">
              Next: Quickstart Guide →
            </Link>
          </div>
        </div>

        {/* Content */}
        <article className="glass rounded-3xl p-8 md:p-12 mb-8">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
            What is Meta-OS?
          </h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-white/75 leading-relaxed mb-8">
              Meta-OS is the world's first AI-first mobile operating system. Unlike traditional mobile operating 
              systems that treat AI as an add-on feature, Meta-OS is built from the ground up with intelligence 
              at its core.
            </p>

            <h2 className="text-2xl font-semibold mt-10 mb-4">The Problem with Traditional Mobile OS</h2>
            <p className="text-white/75 leading-relaxed mb-6">
              Today's mobile operating systems were designed in the pre-AI era. iOS and Android force users to:
            </p>
            <ul className="space-y-2 text-white/75 mb-6">
              <li className="flex gap-3">
                <span className="text-red-400 shrink-0">✗</span>
                <span>Download heavy apps (50-500MB each) for every task</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 shrink-0">✗</span>
                <span>Manually switch between apps to accomplish multi-step tasks</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 shrink-0">✗</span>
                <span>Navigate complex UIs with taps, swipes, and menus</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 shrink-0">✗</span>
                <span>Accept opaque permission models without understanding data usage</span>
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-10 mb-4">The Meta-OS Approach</h2>
            <p className="text-white/75 leading-relaxed mb-6">
              Meta-OS reimagines mobile computing for the AI era:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-2">🗣️ Conversation-First Interface</h3>
                <p className="text-sm text-white/75">
                  Express intent in natural language. The OS handles the execution across all necessary 
                  system components and agents.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-2">⚡ Lightweight Agents</h3>
                <p className="text-sm text-white/75">
                  Install capabilities, not apps. Agents are 1-10MB vs 50-500MB for traditional apps, 
                  yet provide the same or better functionality.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-2">🤖 AI Orchestration</h3>
                <p className="text-sm text-white/75">
                  The OS coordinates agents automatically. Say "Book dinner near the theater after the movie" 
                  and multiple agents work together seamlessly.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-2">🔐 Transparent Permissions</h3>
                <p className="text-sm text-white/75">
                  Every agent declares exactly what it can do in plain language. You grant specific 
                  capabilities, not broad system access.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mt-10 mb-4">Example: A Day with Meta-OS</h2>
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-white/90 font-medium mb-1">Morning (8:00 AM)</div>
                  <div className="text-white/70">
                    <strong>You:</strong> "Good morning. What's my day look like?"<br/>
                    <strong>Meta-OS:</strong> "3 meetings, 12 unread messages. Coffee with Sarah at 10am. 
                    Traffic is heavy — leave by 9:30am."
                  </div>
                </div>
                <div>
                  <div className="text-white/90 font-medium mb-1">Commute (9:30 AM)</div>
                  <div className="text-white/70">
                    <strong>You:</strong> "Text Sarah I'm running 10 minutes late"<br/>
                    <strong>Meta-OS:</strong> "Sent. Updated your calendar ETA."
                  </div>
                </div>
                <div>
                  <div className="text-white/90 font-medium mb-1">Lunch (12:30 PM)</div>
                  <div className="text-white/70">
                    <strong>You:</strong> "Find a good sushi place nearby and book for 2 at 1pm"<br/>
                    <strong>Meta-OS:</strong> "Found 3 options. Booked Sushi Den for 1pm. Added to calendar."
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mt-10 mb-4">Key Differences from iOS/Android</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm mb-6">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 font-semibold">Feature</th>
                    <th className="text-left py-3 px-4 font-semibold">iOS/Android</th>
                    <th className="text-left py-3 px-4 font-semibold">Meta-OS</th>
                  </tr>
                </thead>
                <tbody className="text-white/75">
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">Primary Interface</td>
                    <td className="py-3 px-4">Touch + tap UI</td>
                    <td className="py-3 px-4">Voice + conversation</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">App Size</td>
                    <td className="py-3 px-4">50-500MB average</td>
                    <td className="py-3 px-4">1-10MB agents</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">Task Execution</td>
                    <td className="py-3 px-4">Manual app switching</td>
                    <td className="py-3 px-4">AI orchestrates agents</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-3 px-4">Permissions</td>
                    <td className="py-3 px-4">Binary on/off toggles</td>
                    <td className="py-3 px-4">Capability declarations</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">AI Integration</td>
                    <td className="py-3 px-4">Add-on feature</td>
                    <td className="py-3 px-4">Core architecture</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-semibold mt-10 mb-4">Who is Meta-OS For?</h2>
            <div className="space-y-4 mb-6">
              <div className="glass rounded-2xl p-5">
                <h3 className="font-semibold mb-2">👤 End Users</h3>
                <p className="text-sm text-white/75">
                  Anyone frustrated with app clutter, context switching, and complex UIs. Perfect for users 
                  who want their phone to understand intent and handle tasks intelligently.
                </p>
              </div>
              <div className="glass rounded-2xl p-5">
                <h3 className="font-semibold mb-2">👨‍💻 Developers</h3>
                <p className="text-sm text-white/75">
                  Build lightweight agents instead of heavy apps. Leverage system-wide AI orchestration. 
                  Reach users through natural language discovery instead of app store SEO.
                </p>
              </div>
              <div className="glass rounded-2xl p-5">
                <h3 className="font-semibold mb-2">🏢 Enterprises</h3>
                <p className="text-sm text-white/75">
                  Deploy custom agents for internal workflows. Control permissions granularly. Benefit from 
                  on-device AI for enhanced privacy and security.
                </p>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 bg-blue-600/10 border border-blue-500/20 mt-10">
              <div className="flex gap-4">
                <span className="text-2xl shrink-0">💡</span>
                <div>
                  <div className="font-semibold mb-2">Next Steps</div>
                  <p className="text-sm text-white/75 mb-3">
                    Ready to dive deeper? The Quickstart Guide will walk you through your first interaction 
                    with Meta-OS in under 5 minutes.
                  </p>
                  <Link href="/resources/docs/getting-started/quickstart" className="text-sm text-blue-400 hover:text-blue-300">
                    Continue to Quickstart Guide →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-16">
          <div className="flex items-center justify-between text-sm">
            <div className="text-white/60">Previous: —</div>
            <Link href="/resources/docs/getting-started/quickstart" className="text-blue-400 hover:text-blue-300">
              Next: Quickstart Guide →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
