import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      <div className="glass">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-[50px] w-[50px] flex items-center justify-center relative group">
              <svg 
                viewBox="0 0 400 400" 
                className="w-[50px] h-[50px] relative z-10"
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
            <div className="leading-tight">
              <div className="font-semibold tracking-tight">METAOS LABS</div>
              <div className="text-xs text-white/60">AI-first mobile computing</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <Link href="/vision" className="hover:text-white">Vision</Link>
            <Link href="/technology" className="hover:text-white">Technology</Link>
            <Link href="/os" className="hover:text-white">Meta-OS</Link>
            <Link href="/agents" className="hover:text-white">Agents</Link>
            <Link href="/apps" className="hover:text-white">Apps</Link>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <Link href="/investors" className="hover:text-white">Investors</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/join"
              className="px-4 py-2 rounded-2xl glass text-sm hover:bg-white/10 transition"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}