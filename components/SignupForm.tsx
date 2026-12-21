'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, getNextPath } from '@/lib/auth-context';
import { metaosClient } from '@/lib/metaos-client';

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition';

/** Account creation form, open to anyone who wants to be part of the MetaOS vision. */
export default function SignupForm() {
  const router = useRouter();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // The team can pause sign-ups from the admin panel; the backend refuses new accounts then too.
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    metaosClient
      .getSiteInfo()
      .then((site) => setPaused(!site.signupsOpen))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup(email.trim(), password, name.trim() || undefined);
      router.push(getNextPath('/dashboard?welcome=1'));
    } catch (err: any) {
      setError(err.message || 'Something went wrong while creating your account.');
      setLoading(false);
    }
  };

  if (paused) {
    return (
      <div role="status" className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-5" data-signups-paused>
        <p className="font-medium text-amber-100">Sign-ups are paused right now.</p>
        <p className="mt-1 text-sm text-white/70">
          Please check back soon. Questions? Email{' '}
          <a href="mailto:investors@metaoslabs.com" className="text-purple-300 underline hover:text-purple-200">investors@metaoslabs.com</a>.
        </p>
        <Link href="/login" className="mt-3 inline-block text-sm text-purple-300 underline hover:text-purple-200">
          Already a member? Sign in
        </Link>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div role="alert" className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
          <p className="text-red-400 text-sm">{error}</p>
          {error.toLowerCase().includes('already exists') && (
            <Link href="/login" className="mt-2 inline-block text-sm text-purple-300 hover:text-purple-200 underline">
              Sign in instead
            </Link>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="signup-name" className="block text-sm font-medium mb-2">
            Full Name
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            className={inputClass}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium mb-2">
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-sm font-medium mb-2">
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              maxLength={128}
              className={`${inputClass} pr-20`}
              placeholder="At least 8 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 text-xs text-white/60 hover:text-white"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <p className="text-xs text-white/50 mt-1">Minimum 8 characters</p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating your account...' : 'Create Free Account'}
        </button>

        <p className="text-xs text-white/50 text-center leading-relaxed">
          By creating an account you agree to our{' '}
          <Link href="/legal/terms" className="underline hover:text-white/80">Terms of Service</Link> and{' '}
          <Link href="/legal/privacy" className="underline hover:text-white/80">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
}
