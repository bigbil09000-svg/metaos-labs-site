'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const blogPosts = [
  {
    id: 'ai-first-operating-system',
    title: 'Why We\'re Building an AI-First Operating System',
    excerpt: 'Mobile computing hasn\'t fundamentally changed in over a decade. It\'s time for a new paradigm where AI is not an app, but the interface itself.',
    date: 'December 10, 2025',
    readTime: '5 min read',
    category: 'Vision',
    author: 'METAOS LABS Team'
  },
  {
    id: 'conversation-as-interface',
    title: 'Conversation as the Universal Interface',
    excerpt: 'Why natural language will replace tapping through endless menus, and how Meta-OS makes this vision a reality.',
    date: 'December 5, 2025',
    readTime: '7 min read',
    category: 'Technology',
    author: 'METAOS LABS Team'
  },
  {
    id: 'agent-architecture',
    title: 'The Agent Store: A New App Ecosystem',
    excerpt: 'How capability-based agents differ from traditional apps, and why this matters for privacy, security, and user experience.',
    date: 'November 28, 2025',
    readTime: '6 min read',
    category: 'Technology',
    author: 'METAOS LABS Team'
  },
  {
    id: 'privacy-by-design',
    title: 'Privacy by Design: On-Device AI for Everyone',
    excerpt: 'How Meta-OS keeps your data private while delivering intelligent experiences through local-first AI models.',
    date: 'November 20, 2025',
    readTime: '8 min read',
    category: 'Privacy',
    author: 'METAOS LABS Team'
  },
  {
    id: 'orchestration-layer',
    title: 'System-Level Orchestration: Making Apps Work Together',
    excerpt: 'The technical architecture behind Meta-OS\'s ability to coordinate calendar, messages, and agents seamlessly.',
    date: 'November 12, 2025',
    readTime: '10 min read',
    category: 'Technology',
    author: 'METAOS LABS Team'
  },
  {
    id: 'future-of-mobile',
    title: 'The Future of Mobile Computing',
    excerpt: 'A vision for the next decade of mobile technology, where intelligence is built into the operating system from day one.',
    date: 'November 1, 2025',
    readTime: '6 min read',
    category: 'Vision',
    author: 'METAOS LABS Team'
  }
];

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-[32px] p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Blog
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
            Insights, updates, and deep dives into building the AI-first operating system.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <article key={post.id} className="glass rounded-3xl p-6 hover:bg-white/10 transition group">
              <div className="flex items-center gap-2 text-xs text-white/60 mb-3">
                <span className="glass rounded-full px-3 py-1">{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-xl md:text-2xl font-semibold tracking-tight group-hover:text-blue-400 transition">
                {post.title}
              </h2>

              <p className="mt-3 text-white/75 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-white/60">{post.author}</span>
                <span className="text-sm text-blue-400 group-hover:underline">Read more →</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="mx-auto max-w-6xl px-5 mt-12 md:mt-16">
        <div className="glass rounded-3xl p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Stay Updated
          </h2>
          <p className="mt-3 text-white/75 max-w-xl mx-auto">
            Get the latest posts, updates, and announcements delivered to your inbox.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/15 outline-none focus:border-white/30"
            />
            <button className="px-6 py-3 rounded-2xl bg-white text-black font-medium text-sm hover:opacity-90 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
