'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SignupForm from "@/components/SignupForm";
import { useAuth } from '@/lib/auth-context';

export default function JoinPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const { isAuthenticated, user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xanrgakk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus('success');
        setMessage("You're on the list! We'll keep you posted.");
        setEmail('');
      } else {
        setStatus('error');
        setMessage('Something went wrong. Please try again.');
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
            Anyone who believes in the vision can be part of it. Create a free account to get early updates,
            developer previews, and pilot access as Meta-OS evolves.
          </p>

          {isAuthenticated ? (
            <div className="mt-7 max-w-xl glass rounded-2xl p-6">
              <p className="text-white/85">
                You&apos;re already part of the vision{user?.name ? `, ${user.name}` : ''}. 🎉
              </p>
              <Link
                href="/dashboard"
                className="mt-4 inline-block px-5 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition"
              >
                Go to my account
              </Link>
            </div>
          ) : (
            <div className="mt-7 max-w-md">
              <h2 className="text-xl font-semibold tracking-tight mb-4">Create your free account</h2>
              <SignupForm />
              <p className="mt-4 text-sm text-white/70">
                Already a member?{' '}
                <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium">Sign in</Link>
              </p>
            </div>
          )}

          <div className="mt-10 pt-8 border-t border-white/10">
            <h2 className="text-lg font-semibold tracking-tight">Just want email updates?</h2>
            <p className="mt-1 text-sm text-white/65">Join the mailing list instead. No account needed.</p>
          </div>

          <form
            className="mt-4 grid sm:grid-cols-[1fr_auto] gap-3 max-w-xl"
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
              {status === 'loading' ? 'Joining...' : 'Get Updates'}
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
