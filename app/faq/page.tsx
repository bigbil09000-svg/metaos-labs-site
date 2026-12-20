import Link from 'next/link';

export default function FAQPage() {
  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is Meta-OS?",
          a: "Meta-OS is a complete AI-native mobile operating system built from the ground up. Unlike traditional operating systems, Meta-OS is designed around conversation - you talk to your phone instead of tapping through apps and menus."
        },
        {
          q: "How is Meta-OS different from Android and iOS?",
          a: "Meta-OS is not a launcher or layer on top of Android/iOS. It's a standalone operating system that replaces them entirely. Instead of apps and icons, you have AI agents and voice-first interactions. Everything is conversational and context-aware."
        },
        {
          q: "Is Meta-OS just a launcher or theme?",
          a: "No. Meta-OS is a complete operating system, not a launcher, theme, or app running on Android. It's built from the ground up with AI-first architecture."
        }
      ]
    },
    {
      category: "App Compatibility",
      questions: [
        {
          q: "Can I use Instagram, Facebook, and other social media apps?",
          a: "Meta-OS takes a web-first approach. Popular services like Instagram, Facebook, Twitter, and TikTok can be accessed through their web versions in the browser. Additionally, developers can create AI agents that interface with these platforms' APIs, allowing voice-controlled posting and interaction without opening the app."
        },
        {
          q: "What about banking apps and other critical applications?",
          a: "Banking and financial apps can be accessed via their web versions, which most major banks now offer. For services requiring native apps, Meta-OS encourages developers to build lightweight AI agents through the Agent Store."
        },
        {
          q: "How do I install new capabilities?",
          a: "Instead of traditional apps, you install AI agents from the Agent Store. These agents add new capabilities to your OS - like weather updates, news summaries, or service integrations - all accessible via voice."
        },
        {
          q: "Can developers build for Meta-OS?",
          a: "Yes! The Agent Store allows developers to create AI agents and capabilities. Building an agent is lighter than building a full app - you define capabilities, APIs, and conversation flows rather than entire UIs."
        }
      ]
    },
    {
      category: "Privacy & Security",
      questions: [
        {
          q: "Where does my data go?",
          a: "All AI processing happens on-device. Meta-OS uses local LLMs (3-7B models) that run entirely on your phone. Your conversations, personal data, and memories never leave your device."
        },
        {
          q: "Is my voice data stored?",
          a: "Voice recognition happens locally using on-device models. Voice data is processed in real-time and not transmitted to external servers unless you explicitly use a cloud service."
        },
        {
          q: "How does Personal Memory work?",
          a: "Personal Memory is your private AI vault that stores conversations, context, and information locally on your device. It's encrypted and never synced to cloud servers without your explicit permission."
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
          a: "Yes! Core AI features, voice recognition, and all built-in apps work completely offline. Only cloud-based services (like web browsing or streaming) require internet."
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
            <div key={idx}>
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

        {/* Contact Section */}
        <div className="mt-16 text-center glass rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-semibold mb-3">Still have questions?</h2>
          <p className="text-white/70 mb-6">
            Can't find the answer you're looking for? Reach out to our team.
          </p>
          <a 
            href="mailto:hello@metaos.ai"
            className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
