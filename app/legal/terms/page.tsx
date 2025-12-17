'use client';

import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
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
              📄 Terms of Service
            </h1>
            <p className="text-sm text-white/60">Effective Date: [TO BE DETERMINED POST-REVIEW]</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            {/* Acceptance */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                By accessing METAOS LABS websites, demos, or services, you agree to these Terms.
              </p>
              <div className="glass rounded-xl p-4 bg-yellow-600/10 border border-yellow-500/20">
                <p className="text-sm text-white/90">
                  If you do not agree, please do not use the services.
                </p>
              </div>
            </section>

            {/* Nature of Service */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Nature of the Service</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                METAOS LABS provides:
              </p>
              <div className="grid md:grid-cols-3 gap-3 mb-4">
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">📚</span>
                  <span className="text-sm text-white/75">informational content</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">🧪</span>
                  <span className="text-sm text-white/75">early demos and previews</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-lg mr-2">🤖</span>
                  <span className="text-sm text-white/75">experimental AI software</span>
                </div>
              </div>
              <div className="glass rounded-xl p-5 bg-blue-600/10 border border-blue-500/20">
                <p className="text-sm text-white/90 mb-2">
                  <strong>Meta-OS is under active development.</strong>
                </p>
                <p className="text-xs text-white/70">
                  Features may change, break, or be removed.
                </p>
              </div>
            </section>

            {/* Use of Service */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Use of the Service</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                You agree to:
              </p>
              <div className="space-y-3">
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span className="text-sm text-white/75">use the service lawfully</span>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span className="text-sm text-white/75">not interfere with system security</span>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-green-400">✓</span>
                  <span className="text-sm text-white/75">not attempt to reverse engineer or misuse the platform</span>
                </div>
              </div>
            </section>

            {/* AI Disclaimer */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">4. AI Output Disclaimer</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                AI-generated responses:
              </p>
              <div className="space-y-3 mb-4">
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-yellow-400">⚠️</span>
                  <span className="text-sm text-white/75">may be incorrect or incomplete</span>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-yellow-400">⚠️</span>
                  <span className="text-sm text-white/75">should not be relied upon as professional advice</span>
                </div>
                <div className="glass rounded-xl p-4 flex items-start gap-3">
                  <span className="text-yellow-400">⚠️</span>
                  <span className="text-sm text-white/75">are provided "as is"</span>
                </div>
              </div>
              <div className="glass rounded-xl p-5 bg-red-600/10 border border-red-500/20">
                <p className="text-sm text-white/90">
                  <strong>You remain responsible for decisions you make.</strong>
                </p>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Intellectual Property</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                All content, software, and branding belong to METAOS LABS unless stated otherwise.
              </p>
              <div className="glass rounded-xl p-5 bg-purple-600/10 border border-purple-500/20">
                <p className="text-sm text-white/90">
                  You may not copy, distribute, or commercialize without permission.
                </p>
              </div>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Termination</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                We may suspend or terminate access:
              </p>
              <ul className="space-y-2 text-white/75">
                <li>• for misuse</li>
                <li>• for security reasons</li>
                <li>• during development changes</li>
              </ul>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
              <p className="text-white/75 leading-relaxed mb-4">
                METAOS LABS is not liable for:
              </p>
              <div className="grid md:grid-cols-3 gap-3 mb-4">
                <div className="glass rounded-xl p-4">
                  <span className="text-red-400 mr-2">✗</span>
                  <span className="text-sm text-white/75">data loss</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-red-400 mr-2">✗</span>
                  <span className="text-sm text-white/75">service interruptions</span>
                </div>
                <div className="glass rounded-xl p-4">
                  <span className="text-red-400 mr-2">✗</span>
                  <span className="text-sm text-white/75">indirect or consequential damages</span>
                </div>
              </div>
              <p className="text-xs text-white/60">
                To the maximum extent permitted by law.
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Governing Law</h2>
              <div className="glass rounded-xl p-5 bg-yellow-600/10 border border-yellow-500/20 mb-4">
                <div className="text-sm font-semibold text-yellow-300 mb-2">[LEGAL REVIEW REQUIRED]</div>
                <p className="text-xs text-white/70">
                  Legal counsel should specify: state/country jurisdiction, arbitration clause (if applicable), 
                  class action waiver, venue for disputes, choice of law provisions.
                </p>
              </div>
              <p className="text-white/75 leading-relaxed">
                These Terms are governed by the laws of JURISDICTION of California, United States.
              </p>
              <p className="text-white/75 leading-relaxed mt-3">
                [ARBITRATION CLAUSE IF APPLICABLE]
              </p>
              <p className="text-white/75 leading-relaxed mt-3">
                [CLASS ACTION WAIVER IF APPLICABLE]
              </p>
            </section>

            {/* Severability */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Severability & Entire Agreement</h2>
              <div className="glass rounded-xl p-5 bg-yellow-600/10 border border-yellow-500/20 mb-4">
                <div className="text-sm font-semibold text-yellow-300 mb-2">[LEGAL REVIEW REQUIRED]</div>
                <p className="text-xs text-white/70">
                  Standard severability and entire agreement clauses. Confirm language with counsel.
                </p>
              </div>
              <p className="text-white/75 leading-relaxed mb-3">
                If any provision of these Terms is found to be unenforceable, the remaining provisions 
                will remain in full force and effect.
              </p>
              <p className="text-white/75 leading-relaxed">
                These Terms constitute the entire agreement between you and METAOS LABS regarding 
                the use of the Service.
              </p>
            </section>

            {/* Contact */}
            <section className="glass rounded-2xl p-6 bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20">
              <h2 className="text-xl font-semibold mb-4">Questions?</h2>
              <p className="text-sm text-white/75 mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <div>
                  <span className="text-white/60">Email: </span>
                  <a href="mailto:investors@metaoslabs.com" className="text-blue-400 hover:text-blue-300">investors@metaoslabs.com</a>
                </div>
                <div>
                  <span className="text-white/60">Legal pages: </span>
                  <Link href="/legal/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</Link>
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
