import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-16">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="font-semibold mb-3 text-sm md:text-base">Product</div>
            <div className="space-y-2 text-xs md:text-sm text-white/70">
              <Link href="/vision" className="block hover:text-white">Vision</Link>
              <Link href="/technology" className="block hover:text-white">Technology</Link>
              <Link href="/os" className="block hover:text-white">Meta-OS</Link>
              <Link href="/agents" className="block hover:text-white">Agent Store</Link>
              <Link href="/roadmap" className="block hover:text-white">Roadmap</Link>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-3 text-sm md:text-base">Company</div>
            <div className="space-y-2 text-xs md:text-sm text-white/70">
              <Link href="/blog" className="block hover:text-white">Blog</Link>
              <Link href="/investors" className="block hover:text-white">Investors</Link>
              <Link href="/press" className="block hover:text-white">Press</Link>
              <Link href="/join" className="block hover:text-white">Careers</Link>
              <a href="mailto:investors@metaoslabs.com" className="block hover:text-white">Contact</a>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-3 text-sm md:text-base">Resources</div>
            <div className="space-y-2 text-xs md:text-sm text-white/70">
              <Link href="/resources/docs" className="block hover:text-white">Documentation</Link>
              <Link href="/resources/developers" className="block hover:text-white">Developer SDK</Link>
              <Link href="/resources/developers/api" className="block hover:text-white">API Reference</Link>
              <Link href="/resources/developers/examples" className="block hover:text-white">Examples</Link>
              <a href="https://discord.gg/metaos" target="_blank" rel="noopener noreferrer" className="block hover:text-white">Community</a>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-3 text-sm md:text-base">Legal</div>
            <div className="space-y-2 text-xs md:text-sm text-white/70">
              <Link href="/legal/privacy" className="block hover:text-white">Privacy Policy</Link>
              <Link href="/legal/terms" className="block hover:text-white">Terms of Service</Link>
              <Link href="/legal/security" className="block hover:text-white">Security</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-center md:text-left">
          <div className="text-xs md:text-sm text-white/70">
            © {new Date().getFullYear()} METAOS LABS. All rights reserved.
          </div>
           {/* <div className="text-sm text-white/70 flex gap-5">
          <a href="https://twitter.com/metaoslabs" target="_blank" rel="noopener noreferrer" className="hover:text-white">Twitter</a>
            <a href="https://github.com/metaoslabs" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://linkedin.com/company/metaoslabs" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          </div>*/}
        </div>
      </div>
    </footer>
  );
}