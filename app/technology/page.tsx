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
            METAOS is a complete AI-native operating system, built from the ground up around 
            AI-native architecture. On-device intelligence, agent-based capabilities, conversation as 
            the primary interface.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Complete OS architecture built for AI from day one.
          </h2>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <Feature
              title="Native Architecture"
              desc="A complete OS on Android's open-source foundation: full control from the kernel to the interface, and Android apps keep working."
            />
            <Feature
              title="Agent Framework"
              desc="Capabilities delivered through agents, which can also use the apps you already have."
            />
            <Feature
              title="Conversation Interface"
              desc="Natural language comes first. Apps open full screen only when you want them."
            />
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <Feature
              title="On-Device LLM (3-7B)"
              desc="Complete AI processing on-device using NNAPI acceleration. Zero cloud dependency."
            />
            <Feature
              title="Privacy Architecture"
              desc="All conversations and data stay on-device. Open-source core for transparency."
            />
            <Feature
              title="Native Performance"
              desc="Built from the ground up. No overhead from running on top of Android/iOS."
            />
            <Feature
              title="Agent Ecosystem"
              desc="Extensible capability system. Agents provide functionality without app stores."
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
