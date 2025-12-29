'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PatentDiagrams from "@/components/PatentDiagrams";

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="text-lg font-semibold tracking-tight">{title}</div>
      <div className="mt-2 text-white/75 leading-relaxed">{desc}</div>
    </div>
  );
}

export default function TechnologyPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Technology
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Meta-OS is built to support on-device intelligence, fast orchestration, and clear user
            consent. We focus on capability-based design: every action is scoped, transparent, and reversible.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Technology that feels natural — and stays under your control.
          </h2>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <Feature
              title="On-device first"
              desc="Run core interactions locally for speed, privacy, and resilience."
            />
            <Feature
              title="Capability sandbox"
              desc="Agents declare what they can do. The OS enforces boundaries."
            />
            <Feature
              title="Orchestration layer"
              desc="Calendar + Contacts + Messages work together through intent."
            />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <Feature
              title="Local AI models"
              desc="Small, efficient models run on-device for instant responses and complete privacy."
            />
            <Feature
              title="Hybrid intelligence"
              desc="Seamlessly combine on-device and cloud AI when needed, with your permission."
            />
            <Feature
              title="Secure architecture"
              desc="End-to-end encryption, sandboxed agents, and zero-knowledge design."
            />
            <Feature
              title="Open standards"
              desc="Built on open protocols to ensure interoperability and prevent lock-in."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <PatentDiagrams />
      </section>

      <Footer />
    </main>
  );
}
