'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SecurityPage() {
  return (
    <main>
      <Navbar />

      <div className="mx-auto max-w-4xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-3xl p-8 md:p-12 mb-16">
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              🔐 Security
            </h1>
            <p className="text-lg text-white/75">
              Our approach to security is foundational, not reactive.
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            {/* Design Principles */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Design Principles</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="glass rounded-xl p-5">
                  <div className="text-2xl mb-3">🎯</div>
                  <h3 className="text-lg font-semibold mb-2">Least Privilege</h3>
                  <p className="text-sm text-white/75">
                    Agents only get declared capabilities
                  </p>
                </div>
                <div className="glass rounded-xl p-5">
                  <div className="text-2xl mb-3">✋</div>
                  <h3 className="text-lg font-semibold mb-2">Human Approval</h3>
                  <p className="text-sm text-white/75">
                    Sensitive actions require confirmation
                  </p>
                </div>
                <div className="glass rounded-xl p-5">
                  <div className="text-2xl mb-3">👁️</div>
                  <h3 className="text-lg font-semibold mb-2">Transparency</h3>
                  <p className="text-sm text-white/75">
                    Users can see what the system is doing
                  </p>
                </div>
              </div>
            </section>

            {/* Data Protection */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Data Protection</h2>
              <div className="space-y-3">
                <div className="glass rounded-xl p-5 flex items-start gap-4">
                  <span className="text-2xl">🔒</span>
                  <div>
                    <h3 className="font-semibold mb-2">Encryption in Transit</h3>
                    <p className="text-sm text-white/75">
                      All network communication uses HTTPS/TLS 1.3 to prevent interception and tampering.
                    </p>
                  </div>
                </div>
                <div className="glass rounded-xl p-5 flex items-start gap-4">
                  <span className="text-2xl">💾</span>
                  <div>
                    <h3 className="font-semibold mb-2">Secure Storage</h3>
                    <p className="text-sm text-white/75">
                      Any retained data is encrypted at rest using AES-256. Sensitive data uses hardware-backed secure enclaves.
                    </p>
                  </div>
                </div>
                <div className="glass rounded-xl p-5 flex items-start gap-4">
                  <span className="text-2xl">🔑</span>
                  <div>
                    <h3 className="font-semibold mb-2">Access Controls</h3>
                    <p className="text-sm text-white/75">
                      Role-based access controls and audit logs track who accessed what data and when.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* AI Safety */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">3. AI Safety</h2>
              <div className="space-y-3">
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <div>
                    <span className="font-semibold text-white/90">Capability-based execution:</span>
                    <span className="text-sm text-white/75 ml-2">Agents only execute declared capabilities</span>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <div>
                    <span className="font-semibold text-white/90">No silent background actions:</span>
                    <span className="text-sm text-white/75 ml-2">Users are notified of all significant operations</span>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <div>
                    <span className="font-semibold text-white/90">Memory is optional and erasable:</span>
                    <span className="text-sm text-white/75 ml-2">Complete user control over stored data</span>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <div>
                    <span className="font-semibold text-white/90">Clear boundaries:</span>
                    <span className="text-sm text-white/75 ml-2">Separation between agents and system tools</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Responsible Disclosure */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Responsible Disclosure</h2>
              <div className="glass rounded-xl p-6 bg-gradient-to-br from-red-600/10 to-orange-600/10 border border-red-500/20">
                <p className="text-white/75 mb-4">
                  If you discover a security issue:
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">📧</span>
                  <a href="mailto:investors@metaoslabs.com" className="text-xl font-semibold text-blue-400 hover:text-blue-300">
                    investors@metaoslabs.com
                  </a>
                </div>
                <p className="text-sm text-white/70">
                  We welcome responsible disclosure and will respond promptly. We're committed to working with the security community to keep Meta-OS safe.
                </p>
              </div>
            </section>

            {/* Roadmap */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Security Roadmap</h2>
              <p className="text-white/75 mb-4">
                As Meta-OS matures, we plan to add:
              </p>
              <div className="space-y-3">
                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">🔍</span>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Third-Party Security Reviews</div>
                    <div className="text-xs text-white/60">Independent audits and penetration testing</div>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">🛡️</span>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Formal Threat Modeling</div>
                    <div className="text-xs text-white/60">Systematic identification and mitigation of threats</div>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">⚙️</span>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Expanded User Controls</div>
                    <div className="text-xs text-white/60">Granular privacy settings and data management tools</div>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-pink-600/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">🏢</span>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Enterprise-Grade Security</div>
                    <div className="text-xs text-white/60">SOC 2, ISO 27001, and compliance certifications</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Best Practices */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">6. User Security Best Practices</h2>
              <p className="text-white/75 mb-4">
                Help us keep your Meta-OS experience secure:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="glass rounded-xl p-5">
                  <div className="text-lg mb-2">🔐</div>
                  <h3 className="font-semibold mb-2">Use Strong Authentication</h3>
                  <p className="text-sm text-white/75">
                    Enable biometric authentication or strong passwords
                  </p>
                </div>
                <div className="glass rounded-xl p-5">
                  <div className="text-lg mb-2">🔄</div>
                  <h3 className="font-semibold mb-2">Keep Updated</h3>
                  <p className="text-sm text-white/75">
                    Allow automatic updates for latest security patches
                  </p>
                </div>
                <div className="glass rounded-xl p-5">
                  <div className="text-lg mb-2">📱</div>
                  <h3 className="font-semibold mb-2">Review Permissions</h3>
                  <p className="text-sm text-white/75">
                    Regularly audit which agents have access to your data
                  </p>
                </div>
                <div className="glass rounded-xl p-5">
                  <div className="text-lg mb-2">⚠️</div>
                  <h3 className="font-semibold mb-2">Report Suspicious Activity</h3>
                  <p className="text-sm text-white/75">
                    Contact us immediately if you notice unusual behavior
                  </p>
                </div>
              </div>
            </section>

            {/* Contact */}
            <section className="glass rounded-2xl p-6 bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20">
              <h2 className="text-xl font-semibold mb-4">Security Contact</h2>
              <div className="flex flex-col gap-3 text-sm">
                <div>
                  <span className="text-white/60">Security issues: </span>
                  <a href="mailto:investors@metaoslabs.com" className="text-blue-400 hover:text-blue-300">investors@metaoslabs.com</a>
                </div>
                <div>
                  <span className="text-white/60">General inquiries: </span>
                  <a href="mailto:investors@metaoslabs.com" className="text-blue-400 hover:text-blue-300">investors@metaoslabs.com</a>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <span className="text-white/60">Legal pages: </span>
                  <Link href="/legal/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</Link>
                  <span className="text-white/40"> • </span>
                  <Link href="/legal/terms" className="text-blue-400 hover:text-blue-300">Terms of Service</Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
