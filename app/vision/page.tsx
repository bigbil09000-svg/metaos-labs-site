'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PatentDiagrams from "@/components/PatentDiagrams";

function Pill({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="text-sm text-white/70">{title}</div>
      <div className="mt-2 text-base text-white/90 leading-relaxed">{desc}</div>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="text-lg font-semibold tracking-tight">{title}</div>
      <div className="mt-2 text-white/75 leading-relaxed">{desc}</div>
    </div>
  );
}

export default function VisionPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Our Vision
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-3xl leading-relaxed">
            We're building the world's first AI-native mobile operating system. Not a layer on Android/iOS, 
            not an app - a complete standalone OS built from the ground up that replaces them entirely.
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              The app-centric model is broken.
            </h2>
            <p className="mt-4 text-white/75 leading-relaxed">
              Mobile computing hasn't fundamentally changed in over a decade. We still tap through
              endless screens, menus, and apps — forcing humans to adapt to machines.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <Pill title="Too many apps" desc="Users don't want icons. They want outcomes." />
              <Pill title="Too much friction" desc="Every task becomes a sequence of steps." />
              <Pill title="Too little intelligence" desc="Software rarely understands context." />
              <Pill title="Wrong interface" desc="Touch is great. But intent is better." />
            </div>
          </div>

          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              We're building a complete AI-native OS.
            </h2>
            <p className="mt-4 text-white/75 leading-relaxed">
              METAOS is a complete AI operating system for phones, designed around conversation from the ground up.
              No app maze: you say what you want, and AI agents get it done across the apps you already use.
            </p>
            <div className="mt-6 space-y-3">
              <Feature
                title="A complete operating system"
                desc="The home screen, the AI, permissions and memory are all Meta-OS, built on Android's open-source base so your apps keep working."
              />
              <Feature
                title="Conversation as interface"
                desc="No app maze. Just talk to your phone. Your apps wait in a library for when you want them."
              />
              <Feature
                title="Agent-based capabilities"
                desc="Email, calendar and travel agents handle tasks for you, working across the apps you already use."
              />
              <Feature
                title="On-device intelligence"
                desc="3-7B LLM runs locally. Complete privacy, zero cloud dependency."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Vision */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            Built on Modern, Proven Technology
          </h2>
          <p className="text-white/75 leading-relaxed mb-8 max-w-3xl">
            We're leveraging the most advanced AI models, mobile frameworks, and infrastructure to deliver a production-ready operating system that's fast, secure, and infinitely extensible.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Mobile Stack */}
            <div className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border border-purple-500/20 rounded-2xl p-6">
              <div className="text-3xl mb-3">📱</div>
              <h3 className="text-xl font-semibold mb-3">Mobile-First Platform</h3>
              <div className="space-y-2 text-sm text-white/70">
                <div className="flex items-start gap-2">
                  <span className="text-purple-400">→</span>
                  <span>React Native + Expo 52+ for cross-platform performance</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400">→</span>
                  <span>NativeWind for beautiful, responsive UI</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400">→</span>
                  <span>60fps animations with Reanimated 3</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400">→</span>
                  <span>Native iOS & Android integrations</span>
                </div>
              </div>
            </div>

            {/* AI Stack */}
            <div className="bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-blue-500/20 rounded-2xl p-6">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="text-xl font-semibold mb-3">AI-Native Intelligence</h3>
              <div className="space-y-2 text-sm text-white/70">
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">→</span>
                  <span>DeepSeek AI for conversational OS kernel</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">→</span>
                  <span>Whisper large-v3 for speech recognition</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">→</span>
                  <span>On-device Llama models for privacy</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-400">→</span>
                  <span>LangChain for AI orchestration</span>
                </div>
              </div>
            </div>

            {/* Backend Stack */}
            <div className="bg-gradient-to-br from-cyan-600/10 to-teal-600/10 border border-cyan-500/20 rounded-2xl p-6">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-xl font-semibold mb-3">Production Infrastructure</h3>
              <div className="space-y-2 text-sm text-white/70">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">→</span>
                  <span>FastAPI + NestJS for high-performance APIs</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">→</span>
                  <span>MongoDB + PostgreSQL with pgvector</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">→</span>
                  <span>Google Cloud Platform for scale</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">→</span>
                  <span>Kubernetes for orchestration</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {/* Voice & Audio */}
            <div className="bg-gradient-to-br from-pink-600/10 to-purple-600/10 border border-pink-500/20 rounded-2xl p-6">
              <div className="text-3xl mb-3">🎙️</div>
              <h3 className="text-xl font-semibold mb-3">Voice-First Interface</h3>
              <div className="space-y-2 text-sm text-white/70">
                <div className="flex items-start gap-2">
                  <span className="text-pink-400">→</span>
                  <span>Expo Speech for natural text-to-speech</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-pink-400">→</span>
                  <span>WebRTC for real-time audio processing</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-pink-400">→</span>
                  <span>Eleven Labs for premium voice quality</span>
                </div>
              </div>
            </div>

            {/* Security & Privacy */}
            <div className="bg-gradient-to-br from-green-600/10 to-emerald-600/10 border border-green-500/20 rounded-2xl p-6">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="text-xl font-semibold mb-3">Security & Privacy</h3>
              <div className="space-y-2 text-sm text-white/70">
                <div className="flex items-start gap-2">
                  <span className="text-green-400">→</span>
                  <span>Zero-trust architecture from day one</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400">→</span>
                  <span>Capability-based permission system</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400">→</span>
                  <span>End-to-end encryption for all data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            The Path Forward
          </h2>
          <p className="text-white/75 leading-relaxed mb-8 max-w-3xl">
            We're taking a phased approach to build the most ambitious mobile OS ever created. Each phase builds on proven technology while pushing the boundaries of what's possible.
          </p>

          <div className="space-y-6">
            {/* Phase 1 */}
            <div className="border-l-4 border-green-500 pl-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-sm font-semibold text-green-400">PHASE 1 · COMPLETE</div>
                <div className="text-xs text-white/50">Q4 2024</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Developer Platform Foundation</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-3">
                Proven web platform with authentication, agent SDK, CLI tools, and 14 core tool implementations. Developer documentation complete.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-xs text-green-400">✓ Web Platform</span>
                <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-xs text-green-400">✓ Tool Gateway</span>
                <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-xs text-green-400">✓ CLI</span>
                <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-xs text-green-400">✓ 14 Tools</span>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="border-l-4 border-blue-500 pl-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-sm font-semibold text-blue-400">PHASE 2 · IN PROGRESS</div>
                <div className="text-xs text-white/50">Q1 2025</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Agent Marketplace & Registry</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-3">
                Full agent publishing workflow, capability grants system, approval mechanisms, and marketplace UI for discovering and installing agents.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400">Agent Registry</span>
                <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400">Capability Grants</span>
                <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400">Approval System</span>
                <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400">Marketplace UI</span>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="border-l-4 border-purple-500 pl-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-sm font-semibold text-purple-400">PHASE 3 · PLANNED</div>
                <div className="text-xs text-white/50">Q2 2025</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Mobile OS Foundation</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-3">
                React Native + Expo mobile application with voice interface, on-device AI, and native platform integrations for iOS and Android.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-xs text-purple-400">React Native App</span>
                <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-xs text-purple-400">Voice Interface</span>
                <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-xs text-purple-400">On-Device AI</span>
                <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-xs text-purple-400">iOS/Android</span>
              </div>
            </div>

            {/* Phase 4 */}
            <div className="border-l-4 border-pink-500 pl-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-sm font-semibold text-pink-400">PHASE 4 · VISION</div>
                <div className="text-xs text-white/50">Q3-Q4 2025</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Full AI Operating System</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-3">
                Complete OS replacement with advanced multimodal AI, agent collaboration, edge computing, and production-scale infrastructure on GCP/AWS.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-pink-500/10 border border-pink-500/20 rounded text-xs text-pink-400">Multimodal AI</span>
                <span className="px-2 py-1 bg-pink-500/10 border border-pink-500/20 rounded text-xs text-pink-400">Agent Collaboration</span>
                <span className="px-2 py-1 bg-pink-500/10 border border-pink-500/20 rounded text-xs text-pink-400">Edge Computing</span>
                <span className="px-2 py-1 bg-pink-500/10 border border-pink-500/20 rounded text-xs text-pink-400">Production Scale</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patent Diagrams Section */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <PatentDiagrams />
      </section>

      {/* Investment Opportunity */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16 mb-16">
        <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Join Us in Building the Future
          </h2>
          <p className="text-white/80 leading-relaxed mb-6 max-w-3xl">
            We're at the inflection point where AI meets mobile computing. The next billion-dollar company won't be another app — it will be the platform that turns apps into tools an AI uses for you.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">$10T+</div>
              <div className="text-sm text-white/70">Global mobile market</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">3.5B+</div>
              <div className="text-sm text-white/70">Smartphone users worldwide</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">First</div>
              <div className="text-sm text-white/70">AI-native mobile OS</div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/investors" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-2xl font-semibold text-center transition">
              Investor Information
            </a>
            <a href="/signup" className="px-8 py-4 glass hover:bg-white/10 rounded-2xl font-semibold text-center transition">
              Join the Vision
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
