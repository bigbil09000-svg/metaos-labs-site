'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50">
      <div className="glass">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 md:gap-3">
            <div className="h-[40px] w-[40px] md:h-[50px] md:w-[50px] flex items-center justify-center relative group">
              <svg 
                viewBox="0 0 400 400" 
                className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] relative z-10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Circle border gradient */}
                  <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                  {/* Left M gradient */}
                  <linearGradient id="mLeftGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                  {/* Right M gradient */}
                  <linearGradient id="mRightGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
                
                {/* Outer circle border */}
                <circle cx="200" cy="200" r="180" stroke="url(#circleGradient)" strokeWidth="20" fill="none" />
                
                {/* M letter - left stroke with 3D effect */}
                <path 
                  d="M 120 140 L 120 260 L 150 260 L 150 190 L 200 260 L 230 260 L 200 180 Z" 
                  fill="url(#mLeftGradient)"
                />
                
                {/* M letter - right stroke with 3D effect */}
                <path 
                  d="M 280 140 L 280 260 L 250 260 L 250 190 L 200 260 L 170 260 L 200 180 Z" 
                  fill="url(#mRightGradient)"
                />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="leading-tight hidden sm:block">
              <div className="font-semibold tracking-tight text-sm md:text-base">METAOS LABS</div>
              <div className="text-[10px] md:text-xs text-white/60">AI-first mobile computing</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-white/80">
            <Link href="/vision" className="hover:text-white transition">Vision</Link>
            <Link href="/technology" className="hover:text-white transition">Technology</Link>
            <Link href="/os" className="hover:text-white transition">Meta-OS</Link>
            <Link href="/agents" className="hover:text-white transition">Agents</Link>
            <Link href="/apps" className="hover:text-white transition">Apps</Link>
            <Link href="/faq" className="hover:text-white transition">FAQ</Link>
            <Link href="/blog" className="hover:text-white transition">Blog</Link>
            <Link href="/investors" className="hover:text-white transition">Investors</Link>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="hidden sm:block px-4 py-2 rounded-2xl glass text-sm hover:bg-white/10 transition"
              >
                My Account
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden md:block px-4 py-2 rounded-2xl text-sm text-white/80 hover:text-white transition"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="hidden sm:block px-4 py-2 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition"
                >
                  Join the Vision
                </Link>
              </>
            )}
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl glass hover:bg-white/10 transition"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/10">
            <nav className="mx-auto max-w-6xl px-5 py-4 flex flex-col gap-3">
              <Link 
                href="/vision" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Vision
              </Link>
              <Link 
                href="/technology" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Technology
              </Link>
              <Link 
                href="/os" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Meta-OS
              </Link>
              <Link 
                href="/agents" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Agents
              </Link>
              <Link 
                href="/apps" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Apps
              </Link>
              <Link 
                href="/faq" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                FAQ
              </Link>
              <Link 
                href="/resources/developers" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Developers
              </Link>
              <Link 
                href="/blog" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <Link 
                href="/investors" 
                className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Investors
              </Link>
              {isAuthenticated ? (
                <Link 
                  href="/dashboard" 
                  className="px-4 py-3 rounded-xl bg-white text-black font-medium text-center hover:opacity-90 transition"
                  onClick={() => setIsOpen(false)}
                >
                  My Account
                </Link>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="px-4 py-2 rounded-xl hover:bg-white/5 transition text-white/80 hover:text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign in
                  </Link>
                  <Link 
                    href="/signup" 
                    className="px-4 py-3 rounded-xl bg-white text-black font-medium text-center hover:opacity-90 transition"
                    onClick={() => setIsOpen(false)}
                  >
                    Join the Vision
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}