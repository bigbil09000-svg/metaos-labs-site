'use client';

import { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function JoinPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message || 'Successfully joined the waitlist!');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Join the Journey
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Get early updates, developer previews, and pilot access as Meta-OS evolves.
          </p>

          <form
            className="mt-7 grid sm:grid-cols-[1fr_auto] gap-3 max-w-xl"
            onSubmit={handleSubmit}
          >
            <input
              className="px-4 py-3 rounded-2xl bg-white/5 border border-white/15 outline-none focus:border-white/30"
              placeholder="Email address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading'}
            />
            <button 
              className="px-5 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition disabled:opacity-50"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
            </button>
          </form>

          {status === 'success' && (
            <div className="mt-4 text-sm text-green-400">
              {message}
            </div>
          )}

          {status === 'error' && (
            <div className="mt-4 text-sm text-red-400">
              {message}
            </div>
          )}

          <div className="mt-4 text-xs text-white/55">
            We respect privacy. No spam. Unsubscribe anytime.
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-semibold tracking-tight">Early Access</h3>
            <p className="mt-3 text-white/75 text-sm leading-relaxed">
              Be among the first to experience Meta-OS. Get priority access to beta releases and developer tools.
            </p>
          </div>

          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-semibold tracking-tight">Community</h3>
            <p className="mt-3 text-white/75 text-sm leading-relaxed">
              Join a community of builders, designers, and early adopters shaping the future of mobile computing.
            </p>
          </div>

          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-semibold tracking-tight">Developer Tools</h3>
            <p className="mt-3 text-white/75 text-sm leading-relaxed">
              Access SDKs, documentation, and support to build agents and integrations for Meta-OS.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
