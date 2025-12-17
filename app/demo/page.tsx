'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function DemoPage() {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Status Bar */}
      <div className="bg-zinc-900/80 backdrop-blur-sm px-4 py-3 flex items-center justify-between text-xs border-b border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            <span className="text-zinc-400">Home-WiFi</span>
          </div>
          <div className="text-zinc-400">
            45GB free
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            <span className="text-zinc-400">3 notifications</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
            </svg>
            <span className="text-green-400">78%</span>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="px-4 py-3">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-4 pb-6">
        {/* AI Welcome Message */}
        <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                  <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="bg-zinc-900 rounded-2xl rounded-tl-sm p-4 border border-zinc-800">
                  <p className="text-white/90 leading-relaxed mb-3">
                    Hello! I'm your Meta-OS assistant. I can help you with anything on your phone — just ask naturally.
                  </p>
                  <div className="text-sm text-zinc-400 space-y-1.5">
                    <p>Try saying things like:</p>
                    <ul className="list-disc list-inside space-y-1 text-green-400/80">
                      <li>"Text Mom I'll be home in 20 minutes"</li>
                      <li>"What's on my calendar today?"</li>
                      <li>"Take a photo and send it to the team"</li>
                      <li>"Find a good Italian restaurant nearby"</li>
                    </ul>
                  </div>
                </div>
                <div className="text-xs text-zinc-500 mt-2">Meta Assistant • Just now</div>
              </div>
            </div>
          </div>

          {/* Voice Button */}
          <div className="mb-6">
            <div className="flex flex-col items-center">
              <button
                onMouseDown={() => setIsListening(true)}
                onMouseUp={() => setIsListening(false)}
                onTouchStart={() => setIsListening(true)}
                onTouchEnd={() => setIsListening(false)}
                className={`w-24 h-24 rounded-full transition-all duration-200 ${
                  isListening 
                    ? 'bg-green-500 scale-110 shadow-lg shadow-green-500/50' 
                    : 'bg-green-600 hover:bg-green-500 shadow-lg shadow-green-600/30'
                }`}
              >
                <svg className="w-12 h-12 mx-auto text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                </svg>
              </button>
              <p className="mt-4 text-sm text-zinc-400 font-medium">
                {isListening ? (
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Listening...
                  </span>
                ) : (
                  'Hold to speak'
                )}
              </p>
            </div>
          </div>

          {/* Text Input */}
          <div className="w-full">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Or type your message..."
                className="flex-1 bg-transparent outline-none px-3 py-2 text-white placeholder:text-zinc-500"
              />
              <button 
                className={`p-3 rounded-xl transition-colors ${
                  message.trim() 
                    ? 'bg-green-600 hover:bg-green-500 text-white' 
                    : 'bg-zinc-800 text-zinc-600'
                }`}
                disabled={!message.trim()}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-zinc-500 mt-2 text-center">
              Press and hold the microphone or type to interact with Meta-OS
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="px-4 py-3 border-t border-zinc-800 bg-zinc-900/50">
        <div className="max-w-2xl mx-auto flex items-center justify-between text-xs">
          <div className="text-zinc-400">Meta-OS MVP Demo</div>
          <div className="flex items-center gap-2 text-green-400">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
            System Online
          </div>
        </div>
      </div>
    </main>
  );
}
