'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function GlossaryPage() {
  const terms = [
    {
      term: "Agent",
      definition: "A lightweight software component (1-10MB) that extends Meta-OS capabilities. Unlike traditional apps, agents have no UI and provide capabilities that the OS orchestrates."
    },
    {
      term: "AI Orchestrator",
      definition: "The core intelligence layer of Meta-OS that understands user intent, coordinates agents, manages context, and enforces security policies."
    },
    {
      term: "Capability Declaration",
      definition: "A structured manifest that specifies exactly what an agent can do, in plain language. Includes permissions, API domains, frequency limits, and purpose explanations."
    },
    {
      term: "Intent-Based Architecture",
      definition: "Design paradigm where users express what they want (intent) rather than navigating UIs. The OS determines how to fulfill the intent using available agents."
    },
    {
      term: "On-Device AI",
      definition: "AI models that run locally on your phone without internet. Meta-OS uses quantized LLMs for voice understanding, intent parsing, and basic reasoning — keeping data private."
    },
    {
      term: "Agent Store",
      definition: "Marketplace for discovering and installing agents. Supports voice discovery ('Find me a photo editor agent') and visual browsing with ratings and reviews."
    },
    {
      term: "Sandbox",
      definition: "Isolated execution environment where agents run. Prevents direct system access, enforces resource limits, and ensures agents can't interfere with each other."
    },
    {
      term: "Meta Assistant",
      definition: "The built-in conversational AI interface of Meta-OS. Your primary way to interact with the system via voice or text."
    },
    {
      term: "Personal Memory",
      definition: "AI-powered note-taking and memory vault. Stores ideas, meeting notes, and observations with automatic categorization and natural language search."
    },
    {
      term: "Orchestration",
      definition: "Process where the AI Orchestrator invokes multiple agents in sequence to complete complex tasks. Example: 'Book dinner after the movie' triggers Calendar → Maps → Restaurant agents."
    },
    {
      term: "Capability",
      definition: "Specific permission an agent requests (e.g., location.read, calendar.write, network.fetch). More granular than traditional app permissions."
    },
    {
      term: "Agent Lifecycle",
      definition: "The stages an agent goes through: Discovery → Installation → Registration → Invocation → Execution → Update → Removal."
    },
    {
      term: "Code Signing",
      definition: "Cryptographic signature applied by agent developers. Meta-OS verifies signatures to ensure agents haven't been tampered with."
    },
    {
      term: "Audit Log",
      definition: "Complete record of all agent activity: what data was accessed, when, and for what purpose. Accessible in Settings → Privacy → Activity Log."
    },
    {
      term: "Voice Discovery",
      definition: "Finding agents through natural language. Say 'I need a fitness tracker' and Meta-OS recommends relevant agents from the store."
    },
    {
      term: "Context Management",
      definition: "How the AI Orchestrator maintains conversational state. Remembers references like 'the movie,' 'Sarah,' 'tomorrow' across multiple interactions."
    },
    {
      term: "Verified Developer",
      definition: "Developer or company that's verified their identity with Meta-OS. Verified agents show a badge for enhanced trust (e.g., Spotify, Uber)."
    },
    {
      term: "Resource Limits",
      definition: "Constraints on agent execution: maximum CPU time, memory usage, network bandwidth. Prevents malicious agents from draining battery or data."
    },
    {
      term: "Least Privilege",
      definition: "Security principle where agents receive only the minimum permissions needed. Example: Access only one contact, not all contacts."
    },
    {
      term: "Agent Registry",
      definition: "System database where installed agents register their capabilities. The Orchestrator queries this registry to determine which agent to invoke for a given intent."
    },
    {
      term: "Expo Router",
      definition: "React Native navigation framework powering Meta-OS's seamless app transitions and deep linking."
    },
    {
      term: "Intent Resolution",
      definition: "Process of parsing natural language input, extracting entities (people, times, locations), and mapping to agent capabilities."
    },
    {
      term: "Auto-Update",
      definition: "Background update mechanism for agents, similar to Chrome extensions. Updates install silently unless new capabilities require user approval."
    },
    {
      term: "Secure Enclave",
      definition: "Hardware-isolated area of the processor used for storing encryption keys and biometric data. Ensures sensitive data never enters main memory."
    },
    {
      term: "Data Portability",
      definition: "Ability to export your data in standard formats (JSON, CSV). Meta-OS provides built-in export for calendar, contacts, Personal Memory, and agent data."
    },
    {
      term: "TLS 1.3",
      definition: "Transport Layer Security protocol used for encrypting all network communication between Meta-OS and cloud services."
    },
    {
      term: "Quantized LLM",
      definition: "Large Language Model optimized for mobile devices by reducing precision (e.g., 8-bit instead of 32-bit). Enables fast on-device AI with lower memory footprint."
    },
    {
      term: "Permission Revocation",
      definition: "Instantly removing agent access to capabilities. Changes take effect immediately without restart. Say 'Remove Weather Agent permissions' or use Settings."
    },
    {
      term: "API Domain Whitelist",
      definition: "List of approved domains an agent can access via network.fetch capability. Example: Weather Agent can only call api.weather.com, not arbitrary URLs."
    },
    {
      term: "Agent Manifest",
      definition: "JSON file included with every agent that declares metadata (name, version, developer), capabilities, and update URL."
    }
  ];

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
          <span className="text-white/90">Glossary</span>
        </div>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/security-model" className="text-blue-400 hover:text-blue-300">
              ← Previous: Security Model
            </Link>
            <Link href="/resources/docs" className="text-blue-400 hover:text-blue-300">
              Back to Documentation →
            </Link>
          </div>
        </div>

        {/* Content */}
        <article className="glass rounded-3xl p-8 md:p-12 mb-8">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
            Glossary
          </h1>

          <p className="text-lg text-white/75 leading-relaxed mb-8">
            A comprehensive reference of Meta-OS terminology, concepts, and technical terms.
          </p>

          <div className="space-y-6">
            {terms.map(({ term, definition }) => (
              <div key={term} className="glass rounded-2xl p-6 hover:bg-white/5 transition">
                <h3 className="text-lg font-semibold mb-2 text-blue-400">{term}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{definition}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-6 bg-blue-600/10 border border-blue-500/20 mt-12">
            <div className="flex gap-4">
              <span className="text-2xl shrink-0">❓</span>
              <div>
                <div className="font-semibold mb-2">Need More Help?</div>
                <p className="text-sm text-white/75 mb-4">
                  Can't find what you're looking for? Join our community or check out the API reference.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Link href="/resources/docs" className="text-sm px-4 py-2 glass rounded-xl hover:bg-white/10 transition">
                    ← Back to Docs
                  </Link>
                  <a href="https://discord.gg/metaos" target="_blank" rel="noopener noreferrer" className="text-sm px-4 py-2 glass rounded-xl hover:bg-white/10 transition">
                    Join Discord Community
                  </a>
                  <a href="https://github.com/metaoslabs" target="_blank" rel="noopener noreferrer" className="text-sm px-4 py-2 glass rounded-xl hover:bg-white/10 transition">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="glass rounded-2xl p-4 mb-16">
          <div className="flex items-center justify-between text-sm">
            <Link href="/resources/docs/getting-started/security-model" className="text-blue-400 hover:text-blue-300">
              ← Previous: Security Model
            </Link>
            <Link href="/resources/docs" className="text-blue-400 hover:text-blue-300">
              Back to Documentation →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
