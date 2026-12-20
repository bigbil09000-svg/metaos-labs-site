'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhoneDemo from '@/components/PhoneDemo';
import { useAuth } from '@/lib/auth-context';

export default function DemoPage() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="mx-auto w-full max-w-6xl px-5 pt-14 md:pt-20">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">See Meta-OS in action</h1>
        <p className="mt-5 max-w-2xl text-base md:text-lg text-white/75 leading-relaxed">
          A concept preview of the first full AI mobile operating system: no app maze, just a phone you talk to. It works across the apps you already use, asks before it acts, and keeps your data on your device. Every scene shows a feature we&apos;re
          building.
        </p>

        <div className="mt-10 glass rounded-[32px] p-6 md:p-10">
          <PhoneDemo />
        </div>

        <div className="mt-10 mb-4 grid gap-4 md:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <h2 className="text-lg font-semibold">Want something in this demo?</h2>
            <p className="mt-2 text-sm text-white/70">
              Members share the ideas that shape Meta-OS. The team reads every one.
            </p>
            <Link
              href={isAuthenticated ? '/dashboard#ideas' : '/signup'}
              className="mt-4 inline-block rounded-xl bg-white px-4 py-2 text-sm font-medium text-black hover:opacity-90 transition"
            >
              {isAuthenticated ? 'Share your idea' : 'Join free and share your idea'}
            </Link>
          </div>
          <div className="glass rounded-3xl p-6">
            <h2 className="text-lg font-semibold">Try the AI today</h2>
            <p className="mt-2 text-sm text-white/70">
              Talk to the MetaOS kernel in your browser and get a feel for an AI-first operating system.
            </p>
            <Link
              href="/kernel"
              className="mt-4 inline-block rounded-xl glass px-4 py-2 text-sm font-medium hover:bg-white/10 transition"
            >
              🌟 Try MetaOS AI
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
