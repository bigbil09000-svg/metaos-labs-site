'use client';

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Our Vision
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Mobile computing hasn't fundamentally changed in over a decade. We're building the AI-first OS that puts humans first.
          </p>
        </div>
      </section>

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
              We're building the AI-first OS.
            </h2>
            <p className="mt-4 text-white/75 leading-relaxed">
              Meta-OS is designed around conversation — with a capability-based ecosystem that lets
              intelligence coordinate the system, not just answer questions.
            </p>
            <div className="mt-6 space-y-3">
              <Feature
                title="AI as the interface"
                desc="Voice-first, text-second. The conversation is the home screen."
              />
              <Feature
                title="Agents, not apps"
                desc="Install abilities. The right agent appears when needed."
              />
              <Feature
                title="Privacy by design"
                desc="On-device first. You control what's remembered and what's shared."
              />
              <Feature
                title="System-level integration"
                desc="Intelligence lives inside the OS — not bolted on top."
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
