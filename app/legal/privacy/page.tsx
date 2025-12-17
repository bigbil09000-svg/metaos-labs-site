'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />

      <div className="mx-auto max-w-4xl px-5 pt-14 md:pt-20">
        <div className="glass rounded-3xl p-8 md:p-12 mb-16">
          <div className="mb-8">
            <div className="glass rounded-xl p-4 bg-yellow-600/20 border border-yellow-500/30 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚖️</span>
                <div>
                  <div className="font-semibold text-yellow-300 mb-2">DRAFT - PENDING LEGAL REVIEW</div>
                  <div className="text-sm text-white/75">
                    This is a draft document prepared for legal counsel review. Sections marked with 
                    [LEGAL REVIEW] require specific attention before publication.
                  </div>
                </div>
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              📄 Privacy Policy
            </h1>
            <p className="text-sm text-white/60">Effective Date: [TO BE DETERMINED POST-REVIEW]</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                METAOS LABS ("we," "our," "us") builds AI-first computing systems designed around user intent, privacy, and transparency.
              </p>
              <p className="text-white/75 leading-relaxed mb-4">
                This Privacy Policy explains:
              </p>
              <ul className="space-y-2 text-white/75">
                <li>• what data we collect,</li>
                <li>• how we use it,</li>
                <li>• how we protect it, and</li>
                <li>• the choices you have.</li>
              </ul>
              <div className="glass rounded-xl p-4 mt-4 bg-blue-600/10 border border-blue-500/20">
                <p className="text-sm text-white/90">
                  <strong>We believe privacy is a design principle, not a feature.</strong>
                </p>
              </div>
            </section>

            {/* Information We Collect */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
              
              <div className="space-y-4">
                <div className="glass rounded-xl p-5">
                  <h3 className="text-lg font-semibold mb-3">a) Information You Provide</h3>
                  <ul className="space-y-2 text-sm text-white/75">
                    <li>• Email address (e.g. when joining a waitlist)</li>
                    <li>• Optional name or role (developer, partner, etc.)</li>
                    <li>• Communications you send to us</li>
                  </ul>
                </div>

                <div className="glass rounded-xl p-5">
                  <h3 className="text-lg font-semibold mb-3">b) Usage Information (Limited)</h3>
                  <p className="text-sm text-white/75 mb-3">
                    During demos or early previews, we may collect:
                  </p>
                  <ul className="space-y-2 text-sm text-white/75">
                    <li>• basic interaction events (page views, feature usage)</li>
                    <li>• anonymized performance metrics</li>
                  </ul>
                </div>

                <div className="glass rounded-xl p-5 bg-green-600/10 border border-green-500/20">
                  <h3 className="text-lg font-semibold mb-3">We do NOT collect:</h3>
                  <ul className="space-y-2 text-sm text-white/75">
                    <li>✗ private messages</li>
                    <li>✗ contacts</li>
                    <li>✗ photos</li>
                    <li>✗ microphone or camera data from your device without explicit action</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* AI & Memory */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">3. AI & Memory</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                Meta-OS is designed to run <strong>on-device first</strong> whenever possible.
              </p>
              <p className="text-white/75 leading-relaxed mb-4">
                If memory features are enabled:
              </p>
              <ul className="space-y-2 text-white/75 mb-4">
                <li>• memory is user-controlled</li>
                <li>• memory can be viewed, edited, or deleted</li>
                <li>• memory may be stored locally or securely, depending on configuration</li>
              </ul>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="glass rounded-xl p-4 bg-red-600/10 border border-red-500/20">
                  <p className="text-sm font-semibold text-white/90">
                    ✗ We do not sell personal data.
                  </p>
                </div>
                <div className="glass rounded-xl p-4 bg-red-600/10 border border-red-500/20">
                  <p className="text-sm font-semibold text-white/90">
                    ✗ We do not use user data to train public models without explicit consent.
                  </p>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">4. How We Use Information</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                We use collected information to:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">🔧</span>
                  <span className="text-sm text-white/75">operate and improve our website and demos</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">📧</span>
                  <span className="text-sm text-white/75">communicate updates you request</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">🔐</span>
                  <span className="text-sm text-white/75">ensure security and reliability</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">⚖️</span>
                  <span className="text-sm text-white/75">comply with legal obligations</span>
                </div>
              </div>
            </section>

            {/* Data Sharing */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Data Sharing</h2>
              <div className="glass rounded-xl p-5 bg-blue-600/10 border border-blue-500/20 mb-4">
                <p className="text-white/90 font-semibold">
                  We do not sell personal data.
                </p>
              </div>
              <p className="text-white/75 leading-relaxed mb-4">
                We may share limited data with:
              </p>
              <ul className="space-y-2 text-white/75 mb-4">
                <li>• infrastructure providers (hosting, analytics)</li>
                <li>• only as required to operate the service</li>
              </ul>
              <p className="text-sm text-white/60">
                All providers are expected to meet industry security standards.
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Data Retention</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                We retain data only as long as necessary:
              </p>
              <div className="space-y-3">
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-lg">📋</span>
                  <div>
                    <div className="text-sm font-semibold text-white/90">Waitlist data</div>
                    <div className="text-xs text-white/60">until you unsubscribe or request deletion</div>
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-lg">🧪</span>
                  <div>
                    <div className="text-sm font-semibold text-white/90">Demo data</div>
                    <div className="text-xs text-white/60">anonymized or deleted periodically</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Your Rights</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                Depending on your location, you may have the right to:
              </p>
              <div className="grid md:grid-cols-2 gap-3 mb-4">
                <div className="glass rounded-xl p-4">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-sm text-white/75">access your data</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-sm text-white/75">request correction or deletion</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-sm text-white/75">withdraw consent</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-green-400 mr-2">✓</span>
                  <span className="text-sm text-white/75">opt out of communications</span>
                </div>
              </div>
              <div className="glass rounded-xl p-5 bg-purple-600/10 border border-purple-500/20">
                <p className="text-sm text-white/90">
                  Contact us at <a href="mailto:investors@metaoslabs.com" className="text-blue-400 hover:text-blue-300">investors@metaoslabs.com</a> to exercise these rights.
                </p>
              </div>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Governing Law & Jurisdiction</h2>
              <div className="glass rounded-xl p-5 bg-yellow-600/10 border border-yellow-500/20 mb-4">
                <div className="text-sm font-semibold text-yellow-300 mb-2">[LEGAL REVIEW REQUIRED]</div>
                <p className="text-xs text-white/70">
                  Legal counsel should specify: jurisdiction, governing law, dispute resolution mechanism, 
                  GDPR/CCPA compliance statements, international data transfer provisions.
                </p>
              </div>
              <p className="text-white/75 leading-relaxed">
                This Privacy Policy is governed by the laws of [JURISDICTION TO BE SPECIFIED].
              </p>
              <p className="text-white/75 leading-relaxed mt-3">
                For users in the European Union: [GDPR COMPLIANCE LANGUAGE]
              </p>
              <p className="text-white/75 leading-relaxed mt-3">
                For users in California: [CCPA COMPLIANCE LANGUAGE]
              </p>
            </section>

            {/* Updates */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Updates</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                We may update this policy as Meta-OS evolves.
              </p>
              <p className="text-white/75 leading-relaxed">
                Material changes will be communicated clearly.
              </p>
            </section>

            {/* Contact */}
            <section className="glass rounded-2xl p-6 bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20">
              <h2 className="text-xl font-semibold mb-4">Questions?</h2>
              <p className="text-sm text-white/75 mb-4">
                If you have questions about this Privacy Policy, please contact us:
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <div>
                  <span className="text-white/60">Email: </span>
                  <a href="mailto:investors@metaoslabs.com" className="text-blue-400 hover:text-blue-300">investors@metaoslabs.com</a>
                </div>
                <div>
                  <span className="text-white/60">Legal pages: </span>
                  <Link href="/legal/terms" className="text-blue-400 hover:text-blue-300">Terms of Service</Link>
                  <span className="text-white/40"> • </span>
                  <Link href="/legal/security" className="text-blue-400 hover:text-blue-300">Security</Link>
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
