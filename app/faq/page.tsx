import Link from 'next/link';

export default function FAQPage() {
  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is Meta-OS?",
          a: "Meta-OS is a complete AI operating system for phones, designed around conversation. Instead of hunting through apps and menus, you say what you want, and Meta-OS gets it done across AI agents and the apps you already use."
        },
        {
          q: "How is Meta-OS different from Android and iOS?",
          a: "On Android and iOS, you do the work: open an app, find the right screen, copy details into another app. On Meta-OS, the AI is the center of the phone. It understands what you want, works across your apps for you, asks before anything important, and keeps a private log of what it did, with undo. Like the phone systems from Samsung and Xiaomi, Meta-OS is planned to build on Android's open-source foundation, so the Android apps you rely on keep working."
        },
        {
          q: "Is Meta-OS just a launcher or theme?",
          a: "No. Meta-OS is a complete operating system: the home screen, the AI, permissions, memory and the activity log are all Meta-OS. The first version you'll be able to try is planned as an AI home screen and assistant for Android phones, so you can use Meta-OS before the full system and our own phone are ready."
        }
      ]
    },
    {
      category: "Your Apps",
      id: "your-apps",
      questions: [
        {
          q: "Can I still use WhatsApp, Instagram and my other apps?",
          a: "Yes. Meta-OS is designed to run the Android apps you already use, including WhatsApp, Instagram and your banking apps. The difference is that you rarely need to open them for everyday tasks. Say \u201cTell Mum I'll call her tonight\u201d and Meta-OS prepares the message and sends it through the app Mum uses. When you want to scroll, watch or play, the app opens full screen as usual, and Meta-OS stays one tap away."
        },
        {
          q: "If there's no app maze, where do my apps live?",
          a: "In your app library, one swipe up from the home screen. The home screen shows your day instead of a grid of icons, but every app you install is still there whenever you want it."
        },
        {
          q: "How does the AI use my apps?",
          a: "In order of preference: through agents built for Meta-OS; through the standard features every Android app supports, like notifications, quick replies, sharing and opening straight to the right screen; through the service's website; and, only as a last resort, by tapping through the app for you, on screen, with your permission, and only where the app's rules allow it."
        },
        {
          q: "Will Meta-OS use unofficial versions of my apps?",
          a: "No. Meta-OS uses the official apps and follows each app's rules. It never uses modified copies or scrapes your accounts. WhatsApp, for example, bans accounts that use unofficial versions, and Meta-OS will never put your account at risk."
        },
        {
          q: "What about banking apps?",
          a: "Your bank's own app keeps working and stays in charge of security. Meta-OS can take you straight to the right screen, but you always confirm payments with your face or fingerprint in the bank's app."
        },
        {
          q: "How do I add new abilities?",
          a: "Through agents from the Agent Store, installed alongside your apps. Agents give Meta-OS new skills, like travel planning or budgeting, and each one gets only the permissions it needs."
        },
        {
          q: "Can developers build for Meta-OS?",
          a: "Yes! Developers can build agents for the Agent Store, and app makers will be able to connect their existing apps so Meta-OS can use them directly. Building an agent is lighter than building a full app: you define capabilities, APIs and conversation flows rather than entire screens."
        }
      ]
    },
    {
      category: "Privacy & Security",
      questions: [
        {
          q: "Where does my data go?",
          a: "Meta-OS is designed to run its AI on your phone, using local models of 3-7B parameters, so your conversations, personal data and memories stay on your device unless you choose to share them. Today's web preview, Try MetaOS AI, uses a cloud AI model, so please don't share sensitive personal details there."
        },
        {
          q: "Is my voice data stored?",
          a: "Meta-OS is designed to recognize your voice on the phone itself. Voice data is processed in real time and isn't sent to outside servers unless you choose a cloud service."
        },
        {
          q: "How does Personal Memory work?",
          a: "Personal Memory is planned as your private AI vault. It keeps conversations, context and information on your device, encrypted, and never syncs them to the cloud without your permission. You can see, edit or delete anything it remembers."
        }
      ]
    },
    {
      category: "Technical",
      questions: [
        {
          q: "What hardware does Meta-OS run on?",
          a: "Meta-OS is designed for modern smartphones with sufficient processing power for on-device AI (3-7B parameter models). Specific hardware requirements will be announced closer to launch."
        },
        {
          q: "How does on-device AI work?",
          a: "Meta-OS uses optimized small language models (3-7B parameters) that run using Neural Network API (NNAPI) and hardware acceleration. This allows real-time AI responses without internet connectivity."
        },
        {
          q: "Does Meta-OS work offline?",
          a: "That's the plan. Core AI features, voice recognition and built-in features are designed to work offline. Apps and services that need the internet, like social media, streaming or web browsing, still need a connection."
        },
        {
          q: "What about battery life?",
          a: "On-device AI is optimized for power efficiency using hardware acceleration (NPU/TPU). Battery impact is comparable to or better than constantly syncing cloud-based AI services."
        }
      ]
    },
    {
      category: "Availability",
      questions: [
        {
          q: "When will Meta-OS be available?",
          a: "Meta-OS is currently in active development. Create a free account (or join our mailing list) to be notified when we launch beta testing and public releases."
        },
        {
          q: "Will there be a beta program?",
          a: "Yes! We'll be launching a beta program for early adopters and developers. Create a free account to get early access."
        },
        {
          q: "How much will Meta-OS cost?",
          a: "Pricing details will be announced closer to launch. Our goal is to make AI-native computing accessible to everyone."
        }
      ]
    },
    {
      category: "For Developers",
      questions: [
        {
          q: "How do I build an agent for Meta-OS?",
          a: "Agent development uses our SDK which allows you to define capabilities, conversation flows, and API integrations. Check our developer documentation for detailed guides and examples."
        },
        {
          q: "What programming languages are supported?",
          a: "The Meta-OS SDK supports multiple languages including JavaScript/TypeScript, Python, and native development options. Agents are lightweight and focus on defining capabilities rather than full UIs."
        },
        {
          q: "Can I monetize my agents?",
          a: "Yes! The Agent Store supports both free and paid agents. Developers can set their own pricing models including one-time purchases, subscriptions, or usage-based pricing."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0E14] to-[#070A0F] text-white">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-5 pt-24 pb-12">
        {/* Back to Home Button */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-xl border border-white/10 hover:border-white/30 transition-all text-white/70 hover:text-white"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Home
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-green-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-white/70 text-lg">
            Everything you need to know about Meta-OS
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {faqs.map((category, idx) => (
            <div key={idx} id={category.id} className="scroll-mt-24">
              <h2 className="text-2xl font-semibold mb-6 text-white/90 border-b border-white/10 pb-3">
                {category.category}
              </h2>
              <div className="space-y-6">
                {category.questions.map((faq, qIdx) => (
                  <div key={qIdx} className="glass rounded-2xl p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      {faq.q}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-white/45">
          WhatsApp and Instagram are trademarks of their owners. METAOS LABS is not affiliated with them.
        </p>

        {/* Contact Section */}
        <div className="mt-16 text-center glass rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-semibold mb-3">Still have questions?</h2>
          <p className="text-white/70 mb-6">
            Can't find the answer you're looking for? Reach out to our team.
          </p>
          <a 
            href="mailto:investors@metaoslabs.com"
            className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Email us
          </a>
        </div>
      </div>
    </div>
  );
}
