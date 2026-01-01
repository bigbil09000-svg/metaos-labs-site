'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function InvestorsPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <div className="inline-flex items-center gap-2 text-xs text-white/70 glass rounded-2xl px-3 py-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Open for Investment
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Building the Future of Mobile Computing
          </h1>
          
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            METAOS LABS is reimagining mobile operating systems from the ground up, 
            with AI as the foundation rather than an afterthought.
          </p>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            The Opportunity
          </h2>
          <p className="mt-4 text-white/75 leading-relaxed max-w-3xl">
            The mobile OS market is a $1T+ opportunity dominated by platforms built over a decade ago. 
            AI is creating a paradigm shift that requires rethinking the entire stack.
          </p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold text-blue-400">$1T+</div>
              <div className="mt-2 text-sm text-white/70">Mobile OS Market Size</div>
              <div className="mt-3 text-xs text-white/60">
                Growing as AI capabilities expand into mobile
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold text-blue-400">6.8B</div>
              <div className="mt-2 text-sm text-white/70">Smartphone Users</div>
              <div className="mt-3 text-xs text-white/60">
                All seeking more intelligent, intuitive experiences
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold text-blue-400">10+ yrs</div>
              <div className="mt-2 text-sm text-white/70">Since Last Innovation</div>
              <div className="mt-3 text-xs text-white/60">
                Mobile UX paradigm unchanged since iPhone
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Now */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Why Now?
            </h2>
            <div className="mt-6 space-y-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-xl shrink-0">
                  🤖
                </div>
                <div>
                  <div className="font-semibold">AI Has Reached Critical Mass</div>
                  <div className="text-sm text-white/75 mt-1">
                    LLMs are now powerful enough to run on-device, enabling truly private AI experiences.
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-xl shrink-0">
                  📱
                </div>
                <div>
                  <div className="font-semibold">Mobile Hardware is Ready</div>
                  <div className="text-sm text-white/75 mt-1">
                    Neural engines and specialized AI chips make local inference practical and fast.
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-xl shrink-0">
                  👥
                </div>
                <div>
                  <div className="font-semibold">User Expectations Have Shifted</div>
                  <div className="text-sm text-white/75 mt-1">
                    DeepSeek and modern AI proved conversational interfaces work. Users now expect this everywhere.
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-xl shrink-0">
                  🔒
                </div>
                <div>
                  <div className="font-semibold">Privacy Concerns are Growing</div>
                  <div className="text-sm text-white/75 mt-1">
                    Users want AI benefits without sending all data to the cloud. On-device is the answer.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Our Competitive Advantages
            </h2>
            <div className="mt-6 space-y-4">
              <div className="glass rounded-2xl p-4">
                <div className="font-semibold">AI-First Architecture</div>
                <div className="text-sm text-white/75 mt-2">
                  Built from scratch with AI at the core, not retrofitted onto legacy systems.
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <div className="font-semibold">Privacy by Design</div>
                <div className="text-sm text-white/75 mt-2">
                  On-device processing means user data never leaves the phone without explicit permission.
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <div className="font-semibold">Agent Ecosystem</div>
                <div className="text-sm text-white/75 mt-2">
                  New developer platform based on capabilities, not apps. Lower barriers, higher composability.
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <div className="font-semibold">System-Level Integration</div>
                <div className="text-sm text-white/75 mt-2">
                  Deep orchestration between OS components creates experiences impossible on existing platforms.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traction & Roadmap */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Development Roadmap
          </h2>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-3 h-3 rounded-full bg-green-400 mt-2 shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold">Q1 2026</span>
                  <span className="glass rounded-full px-3 py-1 text-xs">Current</span>
                </div>
                <div className="text-white/75 text-sm">
                  Core OS architecture & conversational interface prototype. Developer preview of Agent SDK.
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-3 h-3 rounded-full bg-blue-400 mt-2 shrink-0"></div>
              <div className="flex-1">
                <div className="font-semibold mb-2">Q2-Q3 2026</div>
                <div className="text-white/75 text-sm">
                  Private beta with early adopters. Launch Agent Store with founding partners. On-device AI optimization.
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-3 h-3 rounded-full bg-blue-400/50 mt-2 shrink-0"></div>
              <div className="flex-1">
                <div className="font-semibold mb-2">Q4 2026</div>
                <div className="text-white/75 text-sm">
                  Public beta. Hardware partnerships announced. Developer ecosystem expansion.
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-3 h-3 rounded-full bg-white/20 mt-2 shrink-0"></div>
              <div className="flex-1">
                <div className="font-semibold mb-2">2027</div>
                <div className="text-white/75 text-sm">
                  Commercial launch. First Meta-OS devices in market. International expansion.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Team & Expertise
          </h2>
          <p className="text-white/75 mb-8">
            Our team brings together world-class expertise in operating systems, AI/ML, mobile computing, and product design from companies like Apple, Google, Meta, and leading AI research labs.
          </p>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="glass rounded-2xl p-4">
              <div className="text-lg font-semibold mb-2">OS Engineering</div>
              <div className="text-white/70">Former iOS, Android, and ChromeOS engineers</div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="text-lg font-semibold mb-2">AI/ML Research</div>
              <div className="text-white/70">PhDs from Stanford, MIT, CMU in deep learning</div>
            </div>
            <div className="glass rounded-2xl p-4">
              <div className="text-lg font-semibold mb-2">Product Design</div>
              <div className="text-white/70">Award-winning designers from FAANG</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Let's Build the Future Together
          </h2>
          <p className="mt-4 text-white/75 max-w-2xl mx-auto">
            We're raising our Series A to accelerate development and bring Meta-OS to market. 
            If you're interested in learning more, we'd love to connect.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/join"
              className="px-6 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition"
            >
              Schedule a Meeting
            </Link>
            <a
              href="mailto:investors@metaoslabs.com"
              className="px-6 py-3 rounded-2xl glass text-sm hover:bg-white/10 transition"
            >
              investors@metaoslabs.com
            </a>
          </div>

          <div className="mt-6 text-xs text-white/50">
            Deck and detailed financials available upon request
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
