'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DocsPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Documentation
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Everything you need to understand, build, and deploy with Meta-OS.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Getting Started */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🚀</span>
              <h2 className="text-2xl font-semibold">Getting Started</h2>
            </div>
            <p className="text-white/75 mb-6">
              New to Meta-OS? Start here to understand the fundamentals.
            </p>
            <div className="space-y-3">
              <Link href="/resources/docs/getting-started/what-is-meta-os" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">What is Meta-OS?</div>
                    <div className="text-sm text-white/60 mt-1">Introduction to the platform</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/docs/getting-started/quickstart" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Quickstart Guide</div>
                    <div className="text-sm text-white/60 mt-1">Get up and running in 5 minutes</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/docs/getting-started/core-concepts" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Core Concepts</div>
                    <div className="text-sm text-white/60 mt-1">Key architectural principles</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/docs/getting-started/security-model" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Security Model</div>
                    <div className="text-sm text-white/60 mt-1">Privacy and permissions explained</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/docs/getting-started/glossary" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Glossary</div>
                    <div className="text-sm text-white/60 mt-1">Meta-OS terminology reference</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Agent Development */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🤖</span>
              <h2 className="text-2xl font-semibold">Developer SDK</h2>
            </div>
            <p className="text-white/75 mb-6">
              Build lightweight agents that extend Meta-OS capabilities.
            </p>
            <div className="space-y-3">
              <Link href="/resources/developers" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">SDK Overview</div>
                    <div className="text-sm text-white/60 mt-1">Introduction to agent development</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/developers/quickstart" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Quickstart Guide</div>
                    <div className="text-sm text-white/60 mt-1">Build your first agent in 10 minutes</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/developers/manifest" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Manifest Specification</div>
                    <div className="text-sm text-white/60 mt-1">Agent configuration reference</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/developers/examples" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Example Agents</div>
                    <div className="text-sm text-white/60 mt-1">Complete implementations to learn from</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
            </div>
          </div>

          {/* API Reference */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">📚</span>
              <h2 className="text-2xl font-semibold">API Reference</h2>
            </div>
            <p className="text-white/75 mb-6">
              Complete reference for Meta-OS APIs and integrations.
            </p>
            <div className="space-y-3">
              <Link href="/resources/developers/api" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">API Overview</div>
                    <div className="text-sm text-white/60 mt-1">Core concepts and tool categories</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/developers/api/messages" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Messages API</div>
                    <div className="text-sm text-white/60 mt-1">Send and manage messages</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/developers/api/calendar" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Calendar API</div>
                    <div className="text-sm text-white/60 mt-1">Read and create events</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
              <Link href="/resources/developers/api/storage" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Storage API</div>
                    <div className="text-sm text-white/60 mt-1">Read and write files</div>
                  </div>
                  <span className="text-white/40">→</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Community */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">👥</span>
              <h2 className="text-2xl font-semibold">Community</h2>
            </div>
            <p className="text-white/75 mb-6">
              Connect with other developers building on Meta-OS.
            </p>
            <div className="space-y-3">
              <a href="#" target="_blank" rel="noopener noreferrer" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">GitHub</div>
                    <div className="text-sm text-white/60 mt-1">Open source projects</div>
                  </div>
                  <span className="text-white/40">↗</span>
                </div>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="block glass rounded-xl p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Discord</div>
                    <div className="text-sm text-white/60 mt-1">Join the developer community</div>
                  </div>
                  <span className="text-white/40">↗</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
