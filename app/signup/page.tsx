'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SignupForm from "@/components/SignupForm";
import { useAuth } from '@/lib/auth-context';

export default function SignupPage() {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  // Already signed in when the page opened: go straight to the dashboard.
  // (Runs only once the saved session is checked, so it doesn't race the form's own redirect.)
  useEffect(() => {
    if (!loading && isAuthenticated) router.replace('/dashboard');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="w-full max-w-md">
          <div className="glass rounded-3xl p-8 md:p-10">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Join the Vision</h1>
              <p className="text-white/70">
                Create a free account to follow Meta-OS, get early access, and share your ideas for the first full AI mobile operating system.
              </p>
            </div>

            <SignupForm />

            <div className="mt-6 text-center text-sm text-white/70">
              Already have an account?{' '}
              <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium">
                Sign in
              </Link>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-white/60 hover:text-white/80">
              ← Back to home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
