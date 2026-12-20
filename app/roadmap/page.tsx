import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RoadmapPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Roadmap
          </h1>
          <p className="mt-4 text-lg text-white/75 max-w-2xl">
            Our journey from conversational demo to a complete AI-first operating system.
          </p>
        </div>
      </section>

      {/* Roadmap Columns */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Now */}
          <div className="glass rounded-3xl p-8">
            <div className="inline-flex items-center gap-2 text-xs text-white/70 glass rounded-2xl px-3 py-2 mb-4">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              In Progress
            </div>
            <h2 className="text-2xl font-semibold mb-6">Now</h2>
            
            <div className="space-y-4">
              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">Conversational OS Demo</h3>
                <p className="text-sm text-white/70">
                  Live demonstration of voice-first interactions and natural language understanding.
                </p>
              </div>

              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">Core System Apps</h3>
                <p className="text-sm text-white/70">
                  Messages, calendar, camera, and phone — rebuilt for conversational interaction.
                </p>
              </div>

              <div className="pb-4">
                <h3 className="font-semibold text-white mb-2">Agent SDK (Preview)</h3>
                <p className="text-sm text-white/70">
                  Early developer tools for building intelligent agents that integrate with Meta-OS.
                </p>
              </div>
            </div>
          </div>

          {/* Next */}
          <div className="glass rounded-3xl p-8">
            <div className="inline-flex items-center gap-2 text-xs text-white/70 glass rounded-2xl px-3 py-2 mb-4">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Next Phase
            </div>
            <h2 className="text-2xl font-semibold mb-6">Next</h2>
            
            <div className="space-y-4">
              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">On-device Inference</h3>
                <p className="text-sm text-white/70">
                  Full AI processing on your phone — private, fast, and always available offline.
                </p>
              </div>

              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">Agent Store (Beta)</h3>
                <p className="text-sm text-white/70">
                  Curated marketplace of intelligent agents for specialized tasks and workflows.
                </p>
              </div>

              <div className="pb-4">
                <h3 className="font-semibold text-white mb-2">Meta-OS for Android Phones</h3>
                <p className="text-sm text-white/70">
                  The first version you can try: an AI home screen and assistant that works with the apps you already use.
                </p>
              </div>
            </div>
          </div>

          {/* Later */}
          <div className="glass rounded-3xl p-8">
            <div className="inline-flex items-center gap-2 text-xs text-white/70 glass rounded-2xl px-3 py-2 mb-4">
              <span className="h-2 w-2 rounded-full bg-purple-400" />
              Future Vision
            </div>
            <h2 className="text-2xl font-semibold mb-6">Later</h2>
            
            <div className="space-y-4">
              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">The Full Meta-OS System</h3>
                <p className="text-sm text-white/70">
                  The complete operating system for selected phones, with deeper control and privacy.
                </p>
              </div>

              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">A Meta-OS Phone</h3>
                <p className="text-sm text-white/70">
                  Purpose-built with a hardware partner for AI-first interaction and on-device intelligence.
                </p>
              </div>

              <div className="pb-4 border-b border-white/10">
                <h3 className="font-semibold text-white mb-2">Multi-device Orchestration</h3>
                <p className="text-sm text-white/70">
                  Seamless coordination across phone, tablet, desktop, and wearables.
                </p>
              </div>

              <div className="pb-4">
                <h3 className="font-semibold text-white mb-2">Enterprise & Regulated Environments</h3>
                <p className="text-sm text-white/70">
                  Secure, compliant versions for healthcare, finance, and enterprise deployments.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Long-term Thinking Note */}
        <div className="mt-12 glass rounded-3xl p-8 text-center">
          <p className="text-white/70 max-w-2xl mx-auto">
            This roadmap reflects our vision and direction. Specific features and timing will evolve based on technical progress, user feedback, and market readiness. We're committed to building Meta-OS thoughtfully and sustainably.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
