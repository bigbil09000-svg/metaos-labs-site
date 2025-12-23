import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';

export default function PressPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Press & Media
          </h1>
          <p className="mt-4 text-lg text-white/75 max-w-2xl">
            Resources for journalists, writers, and media professionals covering Meta-OS.
          </p>
        </div>
      </section>

      {/* Company Description */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-4">Company Overview</h2>
          <p className="text-white/90 leading-relaxed">
            <strong>METAOS LABS</strong> is building the first AI-first operating system where conversation replaces apps. 
            Meta-OS enables users to express intent naturally while the system orchestrates everything — messages, 
            calendar, camera, and intelligent agents — without app switching. Founded on the belief that the next 
            era of mobile computing will be conversational, private, and human-centered.
          </p>
        </div>
      </section>

      {/* Key Facts */}
      <section className="mx-auto max-w-6xl px-5 mt-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-6">
            <h3 className="text-sm text-white/70 mb-2">Mission</h3>
            <p className="text-white/90">Replace app overload with conversational intelligence</p>
          </div>
          
          <div className="glass rounded-3xl p-6">
            <h3 className="text-sm text-white/70 mb-2">Founded</h3>
            <p className="text-white/90">2025</p>
          </div>
          
          <div className="glass rounded-3xl p-6">
            <h3 className="text-sm text-white/70 mb-2">Location</h3>
            <p className="text-white/90">Northern Cyprus.</p>
          </div>
        </div>
      </section>

      {/* Founder Quote */}
      <section className="mx-auto max-w-6xl px-5 mt-12">
        <div className="glass rounded-3xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto">
            <svg className="w-12 h-12 text-white/20 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <blockquote className="text-xl md:text-2xl text-white/90 leading-relaxed mb-4">
              "We're not building another app launcher. We're reimagining the entire relationship between humans and their devices. 
              Meta-OS is what happens when you put conversation at the core and intelligence in the system, not the cloud."
            </blockquote>
            <p className="text-white/70">
              — Founder, Bil, CHINEDU OKAFOR - METAOS LABS
            </p>
          </div>
        </div>
      </section>

      {/* Key Messaging */}
      <section className="mx-auto max-w-6xl px-5 mt-12">
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Key Messages</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-white mb-2">The Headline</h3>
              <p className="text-white/90">
                Meta-OS: The AI-first operating system that replaces apps with conversation
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h3 className="font-semibold text-white mb-2">The Problem</h3>
              <p className="text-white/90">
                Users are drowning in apps, notifications, and constant context switching. The average phone 
                has 80+ apps, but we only use 9 daily. This fragmentation creates cognitive overhead and 
                wastes time.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h3 className="font-semibold text-white mb-2">The Solution</h3>
              <p className="text-white/90">
                Meta-OS enables users to express intent in natural language. The system orchestrates 
                everything — calendar changes, message sending, photo taking, agent coordination — without 
                opening a single app. Intelligence lives at the OS level, not in siloed applications.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h3 className="font-semibold text-white mb-2">Why Now</h3>
              <p className="text-white/90">
                Three shifts make Meta-OS possible: on-device AI accelerators in modern phones, mature 
                language models that understand intent, and users exhausted by app overload. The platform 
                stack has finally caught up to the idea.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Assets */}
      <section className="mx-auto max-w-6xl px-5 mt-12">
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-4">Brand Assets</h2>
          <p className="text-white/70 mb-6">
            High-resolution logos, screenshots, and visual assets available upon request.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="font-semibold text-white mb-2">Logo Package</h3>
              <p className="text-sm text-white/70">SVG, PNG (transparent & dark backgrounds)</p>
            </div>
            
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="font-semibold text-white mb-2">Product Screenshots</h3>
              <p className="text-sm text-white/70">Demo interface, Agent Store, system UI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="mx-auto max-w-6xl px-5 mt-12 pb-16">
        <div className="glass rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Media Contact</h2>
          <p className="text-white/75 mb-6">
            For press inquiries, interviews, or additional information:
          </p>
          
          <a 
            href="mailto:investors@metaoslabs.com" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-2xl font-medium hover:opacity-90 transition"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            investors@metaoslabs.com
          </a>

          <p className="mt-6 text-sm text-white/60">
            We typically respond within 24 hours
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
