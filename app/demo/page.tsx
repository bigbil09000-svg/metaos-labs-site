'use client';

import { useState, useRef, useEffect } from 'react';
import ProductDemo from '@/components/ProductDemo';
import Link from 'next/link';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
};

export default function DemoPage() {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [systemStatus, setSystemStatus] = useState<any>(null);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  // Load chat history and system status on mount
  useEffect(() => {
    loadChatHistory();
    loadSystemStatus();
    const interval = setInterval(loadSystemStatus, 10000); // Update status every 10s
    return () => clearInterval(interval);
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          if (finalTranscript) {
            setTranscript(prev => prev + finalTranscript);
          } else {
            setTranscript(prev => prev + interimTranscript);
          }
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const loadChatHistory = async () => {
    try {
      const res = await fetch('/api/chat/history');
      const data = await res.json();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const loadSystemStatus = async () => {
    try {
      const res = await fetch('/api/system/status');
      const data = await res.json();
      setSystemStatus(data.status);
    } catch (error) {
      console.error('Failed to load system status:', error);
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.response,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    sendMessage(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript('');
      setIsListening(true);
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      setIsListening(false);
      recognitionRef.current.stop();
      
      // Send the transcript after a short delay to ensure we get the final result
      setTimeout(() => {
        if (transcript.trim()) {
          sendMessage(transcript.trim());
          setTranscript('');
        }
      }, 300);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Status Bar */}
      <div className="bg-zinc-900/80 backdrop-blur-sm px-4 py-3 flex items-center justify-between text-xs border-b border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            <span className="text-zinc-400">{systemStatus?.network?.name || 'Home-WiFi'}</span>
          </div>
          <div className="text-zinc-400">
            {systemStatus?.storage?.available || 45}GB free
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            <span className="text-zinc-400">{systemStatus?.notifications?.count || 3} notifications</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
            </svg>
            <span className="text-green-400">{systemStatus?.battery?.level || 78}%</span>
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
      <div className="flex-1 flex flex-col px-4 pb-6 overflow-hidden">
        {/* Messages Container */}
        <div className="flex-1 flex flex-col justify-end max-w-2xl mx-auto w-full overflow-y-auto">
          <div className="space-y-6 mb-8">
            {messages.map((msg) => (
              <div key={msg.id} className="flex items-start gap-3">
                {msg.role === 'assistant' && (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                      <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                    </svg>
                  </div>
                )}
                <div className="flex-1">
                  <div className={`rounded-2xl p-4 border ${
                    msg.role === 'assistant' 
                      ? 'bg-zinc-900 border-zinc-800 rounded-tl-sm' 
                      : 'bg-green-600/10 border-green-600/20 ml-auto max-w-md'
                  }`}>
                    <p className="text-white/90 leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>
                  <div className={`text-xs text-zinc-500 mt-2 ${msg.role === 'user' ? 'text-right' : ''}`}>
                    {msg.role === 'assistant' ? 'Meta Assistant' : 'You'} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="bg-zinc-900 rounded-2xl rounded-tl-sm p-4 border border-zinc-800">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-75"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-150"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Voice Button - Only show when no messages or minimal messages */}
          {messages.length <= 1 && (
            <div className="mb-6">
              <div className="flex flex-col items-center">
                <button
                  onMouseDown={startListening}
                  onMouseUp={stopListening}
                  onMouseLeave={stopListening}
                  onTouchStart={startListening}
                  onTouchEnd={stopListening}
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
                    <span className="flex flex-col items-center gap-2">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Listening...
                      </span>
                      {transcript && (
                        <span className="text-xs text-green-400 max-w-md text-center">
                          "{transcript}"
                        </span>
                      )}
                    </span>
                  ) : (
                    'Hold to speak'
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Text Input */}
          <div className="w-full">
            <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Or type your message..."
                className="flex-1 bg-transparent outline-none px-3 py-2 text-white placeholder:text-zinc-500"
                disabled={isLoading}
              />
              <button 
                type="submit"
                className={`p-3 rounded-xl transition-colors ${
                  message.trim() && !isLoading
                    ? 'bg-green-600 hover:bg-green-500 text-white' 
                    : 'bg-zinc-800 text-zinc-600'
                }`}
                disabled={!message.trim() || isLoading}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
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
