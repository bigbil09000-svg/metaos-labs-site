'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

type Scene = {
  id: number;
  title: string;
  duration: number; // in seconds
  type: 'voice' | 'action' | 'feature';
  userInput?: string;
  aiResponse?: string;
  systemActions?: Array<{
    icon: string;
    label: string;
    detail: string;
    status: 'pending' | 'active' | 'complete';
  }>;
  highlight?: string;
};

const demoScenes: Scene[] = [
  {
    id: -1,
    title: 'Boot Animation',
    duration: 3,
    type: 'feature',
    aiResponse: 'Initializing RUA...',
    highlight: 'Boot sequence with RUA logo'
  },
  {
    id: 0,
    title: 'RUA: Complete AI Orchestration Platform',
    duration: 8,
    type: 'feature',
    aiResponse: 'World\'s first AI-native mobile operating system - built from the ground up',
    systemActions: [
      { icon: '🤖', label: 'AI-Native OS', detail: 'Complete operating system, not a layer', status: 'complete' },
      { icon: '🎙️', label: 'Voice-First', detail: 'Conversation replaces apps', status: 'complete' },
      { icon: '⚡', label: 'Native OS', detail: 'Built from ground up', status: 'complete' },
      { icon: '🧠', label: 'On-Device AI', detail: 'All intelligence runs locally', status: 'complete' },
    ],
    highlight: 'Complete operating system that replaces Android/iOS with AI-first design'
  },
  {
    id: 1,
    title: 'RUA Assistant - Voice Interface',
    duration: 12,
    type: 'voice',
    userInput: 'What\'s my battery level?',
    aiResponse: "Your battery is at 78%. WiFi connected to Home-WiFi. You have 3 notifications and 12 apps running.",
    systemActions: [
      { icon: '🧠', label: 'On-Device LLM', detail: '3-7B model on NNAPI', status: 'complete' },
      { icon: '🎤', label: 'Voice Recognition', detail: 'Whisper-tiny local', status: 'complete' },
      { icon: '📊', label: 'System Query', detail: 'Direct OS integration', status: 'complete' },
      { icon: '🔊', label: 'TTS Response', detail: 'Natural voice output', status: 'complete' },
    ],
    highlight: 'Voice-first conversational AI hub with system-level access'
  },
  {
    id: 2,
    title: 'Phone App - AI Dialer',
    duration: 10,
    type: 'voice',
    userInput: 'Call Sarah Johnson',
    aiResponse: "Calling Sarah Johnson at +1 (555) 123-4567...",
    systemActions: [
      { icon: '📱', label: 'Contact Search', detail: 'AI-powered lookup', status: 'complete' },
      { icon: '🎙️', label: 'Voice Command', detail: 'Natural language parsing', status: 'complete' },
      { icon: '📞', label: 'Dialer Intent', detail: 'System call handler', status: 'complete' },
      { icon: '📋', label: 'Call History', detail: 'Auto-logging call data', status: 'complete' },
    ],
    highlight: 'AI dialer with voice commands - no manual dialing needed'
  },
  {
    id: 3,
    title: 'Messages - Smart Messaging',
    duration: 10,
    type: 'voice',
    userInput: 'Reply to Sarah: Yes, sounds good! See you at noon',
    aiResponse: "Message sent to Sarah Johnson. AI suggests: 'Looking forward to it!' as follow-up.",
    systemActions: [
      { icon: '💬', label: 'Message Compose', detail: 'Voice-to-text conversion', status: 'complete' },
      { icon: '🤖', label: 'AI Suggestions', detail: 'Context-aware replies', status: 'complete' },
      { icon: '📱', label: 'Multi-Platform', detail: 'SMS, WhatsApp, Telegram', status: 'complete' },
      { icon: '✅', label: 'Smart Send', detail: 'Auto-delivery with status', status: 'complete' },
    ],
    highlight: 'Smart messaging with AI reply suggestions and multi-platform support'
  },
  {
    id: 4,
    title: 'Contacts - AI-Enriched Management',
    duration: 9,
    type: 'voice',
    userInput: 'Show me everyone I spoke to about the project',
    aiResponse: "Found 3 contacts: Sarah Johnson (Tech Solutions), John Smith, and Peter Chen. All discussed Cyprus project last week.",
    systemActions: [
      { icon: '🔍', label: 'Semantic Search', detail: 'AI-powered query understanding', status: 'complete' },
      { icon: '👥', label: 'Contact Graph', detail: 'Relationship mapping', status: 'complete' },
      { icon: '💬', label: 'Interaction History', detail: 'Calls, messages, meetings', status: 'complete' },
      { icon: '🧠', label: 'Context Memory', detail: 'Topic and conversation tracking', status: 'complete' },
    ],
    highlight: 'AI-enriched contact management with interaction history and smart search'
  },
  {
    id: 5,
    title: 'Calendar - Conversational Scheduling',
    duration: 10,
    type: 'voice',
    userInput: 'Schedule lunch with Sarah tomorrow at noon',
    aiResponse: "Created event: Lunch with Sarah - Tomorrow 12:00 PM. Sent invite to sarah.johnson@email.com. Calendar updated.",
    systemActions: [
      { icon: '📅', label: 'Event Creation', detail: 'Natural language parsing', status: 'complete' },
      { icon: '🔍', label: 'Contact Lookup', detail: 'Sarah Johnson found', status: 'complete' },
      { icon: '📧', label: 'Auto-Invite', detail: 'Email invitation sent', status: 'complete' },
      { icon: '⏰', label: 'Smart Reminder', detail: '30 min before notification', status: 'complete' },
    ],
    highlight: 'Conversational scheduling with voice commands and auto-invites'
  },
  {
    id: 6,
    title: 'Personal Memory - AI Memory Vault',
    duration: 10,
    type: 'voice',
    userInput: 'What did Peter say about the Cyprus investment?',
    aiResponse: "Peter mentioned Cyprus project needs $50K seed funding. Has 3 key clients lined up. Market research looks promising. Discussed 2 weeks ago.",
    systemActions: [
      { icon: '🧠', label: 'Semantic Search', detail: 'AI-powered memory retrieval', status: 'complete' },
      { icon: '💡', label: 'Memory Insights', detail: 'Pattern recognition', status: 'complete' },
      { icon: '🔗', label: 'Context Linking', detail: 'People, topics, events', status: 'complete' },
      { icon: '📊', label: 'Relevance Scoring', detail: '92% match confidence', status: 'complete' },
    ],
    highlight: 'Never forget important conversations - AI-powered memory vault'
  },
  {
    id: 7,
    title: 'System Integration - Complete Architecture',
    duration: 10,
    type: 'feature',
    aiResponse: 'Full RUA system with 6 core apps, agent orchestration, and backend integration',
    systemActions: [
      { icon: '🤖', label: 'RUA Assistant', detail: 'Voice-first AI companion', status: 'complete' },
      { icon: '📱', label: 'Phone + Messages', detail: 'Smart communication', status: 'complete' },
      { icon: '👥', label: 'Contacts + Calendar', detail: 'AI-enriched management', status: 'complete' },
      { icon: '🧠', label: 'Personal Memory', detail: 'Conversation vault', status: 'complete' },
      { icon: '🔧', label: 'Backend APIs', detail: 'FastAPI + MongoDB', status: 'complete' },
      { icon: '⚡', label: 'Live System', detail: 'Running at rua-layer.preview', status: 'complete' },
    ],
    highlight: 'Complete AI-native OS with all apps tested and working'
  }
];

export default function ProductDemo() {
  const [currentScene, setCurrentScene] = useState(-1);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [actionProgress, setActionProgress] = useState<number[]>([]);

  const totalDuration = demoScenes.reduce((sum, scene) => sum + scene.duration, 0);

  useEffect(() => {
    if (!isPlaying) return;

    const scene = demoScenes.find(s => s.id === currentScene);
    if (!scene) return;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const progress = Math.min((elapsed / scene.duration) * 100, 100);
      setSceneProgress(progress);

      // Animate actions
      if (scene.systemActions) {
        const actionsComplete = scene.systemActions.map((_, idx) => {
          const actionStart = (idx / scene.systemActions!.length) * scene.duration;
          const actionEnd = ((idx + 1) / scene.systemActions!.length) * scene.duration;
          if (elapsed < actionStart) return 0;
          if (elapsed > actionEnd) return 100;
          return ((elapsed - actionStart) / (actionEnd - actionStart)) * 100;
        });
        setActionProgress(actionsComplete);
      }

      if (progress >= 100) {
        const currentIndex = demoScenes.findIndex(s => s.id === currentScene);
        if (currentIndex < demoScenes.length - 1) {
          setCurrentScene(demoScenes[currentIndex + 1].id);
          setSceneProgress(0);
          setActionProgress([]);
        } else {
          setIsPlaying(false);
          setSceneProgress(0);
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, currentScene]);

  const startDemo = () => {
    setCurrentScene(-1); // Start with boot animation
    setSceneProgress(0);
    setActionProgress([]);
    setIsPlaying(true);
  };

  const pauseDemo = () => {
    setIsPlaying(false);
  };

  const resetDemo = () => {
    setIsPlaying(false);
    setCurrentScene(-1); // Reset to boot animation
    setSceneProgress(0);
    setActionProgress([]);
  };

  const scene = demoScenes.find(s => s.id === currentScene) || demoScenes[0];
  const currentIndex = demoScenes.findIndex(s => s.id === currentScene);
  const elapsedTime = demoScenes.slice(0, Math.max(0, currentIndex)).reduce((sum, s) => sum + s.duration, 0) + 
                      (scene.duration * sceneProgress / 100);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0E14] to-[#070A0F] text-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-5 pt-8 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <Link 
                href="/" 
                className="px-4 py-2 bg-white/10 rounded-xl font-medium hover:bg-white/20 transition flex items-center gap-2 text-sm"
              >
                <span>←</span> Home
              </Link>
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold">RUA: AI-Native Mobile OS</h1>
            <p className="text-white/60 mt-2">Complete operating system built from the ground up for AI - 3 minute demo</p>
          </div>
          <div className="flex gap-3">
            <a
              href="/api/demo/download"
              className="px-6 py-3 bg-white/10 rounded-2xl font-medium hover:bg-white/20 transition flex items-center gap-2"
            >
              <span>⬇️</span> Download Demo Video
            </a>
            {!isPlaying ? (
              <button
                onClick={startDemo}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-medium hover:opacity-90 transition flex items-center gap-2"
              >
                <span>▶️</span> {currentScene > 0 ? 'Resume' : 'Start Demo'}
              </button>
            ) : (
              <button
                onClick={pauseDemo}
                className="px-6 py-3 bg-white/10 rounded-2xl font-medium hover:bg-white/20 transition flex items-center gap-2"
              >
                <span>⏸️</span> Pause
              </button>
            )}
            <button
              onClick={resetDemo}
              className="px-6 py-3 bg-white/10 rounded-2xl font-medium hover:bg-white/20 transition"
            >
              ↺ Reset
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm text-white/60 mb-2">
            <span>{formatTime(elapsedTime)}</span>
            <span>{formatTime(totalDuration)}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
              style={{ width: `${(elapsedTime / totalDuration) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-white/40">
            {demoScenes.map((s, idx) => (
              <div 
                key={s.id} 
                className={`cursor-pointer hover:text-white/80 transition ${idx === currentScene ? 'text-blue-400 font-semibold' : ''}`}
                onClick={() => {
                  setCurrentScene(idx);
                  setSceneProgress(0);
                  setActionProgress([]);
                }}
              >
                Scene {idx + 1}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Demo Area */}
      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Phone Mockup */}
          <div className="flex flex-col items-center">
            <div className="text-sm text-white/60 mb-4 flex items-center gap-2">
              <span>📱</span> RUA running on mobile hardware
            </div>
            {/* Enhanced realistic phone frame */}
            <div className="relative">
              {/* Phone shadow and glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl rounded-[4rem] scale-110"></div>
              
              {/* Phone device */}
              <div className="relative w-[360px] h-[740px] bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-[3.5rem] p-2 shadow-2xl border-[14px] border-gray-900">
                {/* Camera notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-8 bg-black rounded-b-3xl z-30 flex items-end justify-center pb-1">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                    <div className="w-14 h-1 bg-gray-800 rounded-full"></div>
                  </div>
                </div>
                
                {/* Physical buttons */}
                <div className="absolute -right-[16px] top-32 w-1 h-16 bg-gray-700 rounded-r-sm shadow-inner"></div>
                <div className="absolute -left-[16px] top-28 w-1 h-12 bg-gray-700 rounded-l-sm shadow-inner"></div>
                <div className="absolute -left-[16px] top-44 w-1 h-12 bg-gray-700 rounded-l-sm shadow-inner"></div>
                
                {/* Screen */}
                <div className="h-full bg-gradient-to-b from-[#0A0E14] to-[#070A0F] rounded-[2.5rem] overflow-hidden shadow-inner flex flex-col relative">
                  {/* Mobile OS Status Bar */}
                  <div className="flex justify-between items-center px-6 pt-10 pb-3 text-xs text-white/70 bg-black/20 backdrop-blur-sm relative z-20">
                    <div className="flex items-center gap-2">
                      <span>9:41</span>
                      <span className="text-[10px]">Mon, Dec 30</span>
                    </div>
                      <div className="px-2 py-0.5 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-full border border-purple-500/30">
                      <span className="font-semibold text-[10px] bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">RUA</span>
                    </div>
                    <div className="flex gap-1.5 items-center">
                      <span className="text-[10px]">📶</span>
                      <span className="text-[10px]">5G</span>
                      <span className="text-[10px]">🔋</span>
                      <span className="text-[10px]">95%</span>
                    </div>
                  </div>
                  
                  {/* AI Processing Notification - appears when active */}
                  {isPlaying && sceneProgress > 20 && sceneProgress < 80 && currentScene > 0 && (
                    <div className="absolute top-20 left-4 right-4 z-30 animate-fade-in">
                      <div className="bg-black/80 backdrop-blur-xl rounded-2xl p-3 border border-purple-500/30 shadow-2xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                            <span className="text-xl">🤖</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-semibold text-white">RUA AI</div>
                            <div className="text-[10px] text-white/60">Processing on-device...</div>
                          </div>
                          <div className="flex gap-1">
                            <div className="w-1 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                            <div className="w-1 h-4 bg-purple-500 rounded-full animate-pulse delay-75"></div>
                            <div className="w-1 h-4 bg-blue-500 rounded-full animate-pulse delay-150"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                {/* Boot Animation for Scene -1 */}
                {currentScene === -1 && (
                  <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
                    <div className="relative">
                      {/* Animated glow rings */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="absolute w-32 h-32 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 animate-ping"></div>
                        <div className="absolute w-24 h-24 rounded-full bg-gradient-to-r from-blue-500/30 to-green-500/30 animate-pulse"></div>
                      </div>
                      
                      {/* RUA Logo */}
                        <div className="relative z-10 w-28 h-28 rounded-3xl bg-gradient-to-br from-purple-600 via-blue-600 to-green-600 flex items-center justify-center shadow-2xl shadow-purple-500/50 animate-scale-in">
                        <div className="text-5xl font-black text-white drop-shadow-lg">R</div>
                      </div>
                    </div>
                    
                    {/* Boot text */}
                    <div className="mt-12 text-center space-y-3 animate-fade-in-delay">
                      <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-green-400 bg-clip-text text-transparent">
                        RUA
                      </div>
                      
                      {/* Loading dots */}
                      <div className="flex justify-center gap-2 pt-4">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"></div>
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce delay-100"></div>
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-bounce delay-200"></div>
                      </div>
                      
                      <div className="text-xs text-white/40 pt-2">Initializing...</div>
                    </div>
                  </div>
                )}

                {/* Home Screen for Scene 0 */}
                {currentScene === 0 && (
                  <div className="flex-1 flex flex-col items-center justify-between py-4 px-4 animate-fade-in">
                    {/* Time and Date */}
                    <div className="text-center mb-6 mt-2">
                      <div className="text-4xl font-light text-white mb-1">9:41</div>
                      <div className="text-sm text-white/60">Monday, December 30</div>
                    </div>

                    {/* System Status Cards */}
                    <div className="w-full space-y-2 mb-4">
                      <div className="flex gap-2">
                        <div className="flex-1 glass rounded-xl p-2 text-xs flex items-center gap-2">
                          <span>🔋</span>
                          <span className="text-green-400">78%</span>
                        </div>
                        <div className="flex-1 glass rounded-xl p-2 text-xs flex items-center gap-2">
                          <span>📶</span>
                          <span className="text-white/70">5G</span>
                        </div>
                        <div className="flex-1 glass rounded-xl p-2 text-xs flex items-center gap-2">
                          <span>💾</span>
                          <span className="text-white/70">42GB</span>
                        </div>
                      </div>
                    </div>

                    {/* RUA Branding */}
                    <div className="text-center mb-6">
                      <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-1">
                        RUA
                      </div>
                      <div className="text-xs text-white/60">AI-Native Operating System</div>
                    </div>

                    {/* Core Apps Grid - Matching actual RUA launcher */}
                    <div className="grid grid-cols-3 gap-4 w-full mb-6">
                      {[
                        { icon: '🤖', label: 'RUA Assistant', color: '#00ff88' },
                        { icon: '📱', label: 'Phone', color: '#00aaff' },
                        { icon: '💬', label: 'Messages', color: '#ff4444' },
                        { icon: '👥', label: 'Contacts', color: '#ff9900' },
                        { icon: '📅', label: 'Calendar', color: '#9c27b0' },
                        { icon: '🧠', label: 'Memory', color: '#ff6b6b' }
                      ].map((app, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1.5">
                          <div 
                            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                            style={{ backgroundColor: `${app.color}20`, border: `1px solid ${app.color}40` }}
                          >
                            <span className="text-2xl">{app.icon}</span>
                          </div>
                          <span className="text-xs text-white/80 text-center leading-tight">{app.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Quick Actions Bar */}
                    <div className="flex justify-center gap-6 w-full glass rounded-2xl py-3 px-4">
                      <button className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white">
                        <span className="text-lg">🎙️</span>
                        <span>Voice</span>
                      </button>
                      <button className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white">
                        <span className="text-lg">🔍</span>
                        <span>Search</span>
                      </button>
                      <button className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white">
                        <span className="text-lg">⚙️</span>
                        <span>Settings</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Scene Title for other scenes */}
                {currentScene > 0 && (
                  <div className="px-4 mb-3 pt-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <button className="text-white/60 hover:text-white" onClick={() => setCurrentScene(0)}>←</button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {currentScene === 1 && <span className="text-lg">🤖</span>}
                          {currentScene === 2 && <span className="text-lg">📱</span>}
                          {currentScene === 3 && <span className="text-lg">💬</span>}
                          {currentScene === 4 && <span className="text-lg">👥</span>}
                          {currentScene === 5 && <span className="text-lg">📅</span>}
                          {currentScene === 6 && <span className="text-lg">🧠</span>}
                          <span className="text-lg font-semibold text-white">{scene.title.split(' - ')[1] || scene.title}</span>
                        </div>
                        {scene.highlight && (
                          <div className="text-xs text-purple-400 mt-1 italic">{scene.highlight}</div>
                        )}
                      </div>
                      <button className="text-white/60 hover:text-white" onClick={() => setCurrentScene(0)}>🏠</button>
                    </div>
                  </div>
                )}

                {/* App-Specific UI Mockups */}
                {currentScene === 2 && sceneProgress > 15 && ( // Phone App
                  <div className="px-4 space-y-2 animate-fade-in">
                    {/* Recent Calls List */}
                    <div className="text-xs text-white/60 mb-2">Recent Calls</div>
                    {[
                      { name: 'Sarah Johnson', time: '2 hours ago', type: 'incoming', color: '#00ff88' },
                      { name: 'Mom', time: 'Yesterday', type: 'outgoing', color: '#00aaff' },
                      { name: 'Peter Chen', time: '2 days ago', type: 'missed', color: '#ff4444' }
                    ].map((call, idx) => (
                      <div key={idx} className="glass rounded-xl p-3 flex items-center gap-3 border border-white/10">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: call.color }}></div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-white">{call.name}</div>
                          <div className="text-xs text-white/60">{call.time}</div>
                        </div>
                        <button className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                          <span className="text-sm">📞</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {currentScene === 3 && sceneProgress > 15 && ( // Messages App
                  <div className="px-4 space-y-2 animate-fade-in">
                    <div className="text-xs text-white/60 mb-2">Conversations</div>
                    {[
                      { name: 'Sarah Johnson', preview: 'Hey! Are we still on for lunch tomorrow?', time: '2 min ago', unread: 2, platform: 'sms' },
                      { name: 'Team Chat', preview: 'Great work everyone! 👏', time: '1 hour ago', unread: 0, platform: 'whatsapp' },
                    ].map((conv, idx) => (
                      <div key={idx} className="glass rounded-xl p-3 border border-white/10">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                            {conv.name[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-semibold text-white">{conv.name}</span>
                              <span className="text-xs text-white/50">{conv.time}</span>
                            </div>
                            <div className="text-xs text-white/60 truncate">{conv.preview}</div>
                          </div>
                          {conv.unread > 0 && (
                            <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-xs font-bold">
                              {conv.unread}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentScene === 4 && sceneProgress > 15 && ( // Contacts App
                  <div className="px-4 space-y-2 animate-fade-in">
                    {/* Search Bar */}
                    <div className="glass rounded-xl p-2 flex items-center gap-2 border border-white/10 mb-3">
                      <span className="text-sm text-white/50">🔍</span>
                      <input 
                        type="text" 
                        placeholder="Search contacts..."
                        className="flex-1 bg-transparent text-sm text-white placeholder-white/40 outline-none"
                        defaultValue="Cyprus project"
                      />
                      <span className="text-sm text-green-400">🎤</span>
                    </div>
                    
                    {/* Contact Results */}
                    <div className="text-xs text-white/60 mb-2">3 contacts found</div>
                    {[
                      { name: 'Sarah Johnson', company: 'Tech Solutions', interaction: 'Message 2h ago', color: '#00aaff' },
                      { name: 'John Smith', company: 'Marketing Plus', interaction: 'Meeting 3d ago', color: '#ff9900' },
                      { name: 'Peter Chen', company: 'Investment Corp', interaction: 'Call 1w ago', color: '#9c27b0' }
                    ].map((contact, idx) => (
                      <div key={idx} className="glass rounded-xl p-3 border border-white/10">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: `${contact.color}40` }}>
                            {contact.name[0]}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-white">{contact.name}</div>
                            <div className="text-xs text-white/60">{contact.company}</div>
                            <div className="text-xs text-white/50 mt-1">💬 {contact.interaction}</div>
                          </div>
                          <span className="text-yellow-400">⭐</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentScene === 5 && sceneProgress > 15 && ( // Calendar App
                  <div className="px-4 space-y-2 animate-fade-in">
                    <div className="text-xs text-white/60 mb-2">Tomorrow's Schedule</div>
                    {[
                      { title: 'Team Meeting', time: '09:00 AM', duration: '1h', color: '#00aaff', location: 'Conf Room A' },
                      { title: 'Lunch with Sarah', time: '12:00 PM', duration: '1h 30m', color: '#ff9900', location: 'Downtown Cafe' },
                      { title: 'Doctor Appointment', time: '03:00 PM', duration: '45m', color: '#ff4444', location: 'Medical Center' }
                    ].map((event, idx) => (
                      <div key={idx} className="glass rounded-xl p-3 border-l-4 border-white/10" style={{ borderLeftColor: event.color }}>
                        <div className="flex items-start gap-3">
                          <div className="text-xl">📅</div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-white">{event.title}</div>
                            <div className="text-xs text-white/60 mt-1">{event.time} • {event.duration}</div>
                            <div className="text-xs text-white/50 mt-1">📍 {event.location}</div>
                          </div>
                          {idx === 1 && <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-lg">New</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentScene === 6 && sceneProgress > 15 && ( // Memory App
                  <div className="px-4 space-y-2 animate-fade-in">
                    <div className="text-xs text-white/60 mb-2">Relevant Memories</div>
                    {[
                      { 
                        title: 'Cyprus Project Discussion', 
                        content: 'Peter mentioned Cyprus project needs $50K seed funding. Has 3 key clients lined up...', 
                        date: '2 weeks ago',
                        tags: ['Peter', 'Investment', 'Cyprus'],
                        relevance: 92
                      },
                      { 
                        title: 'Market Research Notes', 
                        content: 'Market looks promising. Competitors analysis shows gap in mobile sector...', 
                        date: '10 days ago',
                        tags: ['Research', 'Market'],
                        relevance: 78
                      }
                    ].map((memory, idx) => (
                      <div key={idx} className="glass rounded-xl p-3 border border-white/10">
                        <div className="flex items-start gap-2 mb-2">
                          <span className="text-lg">🧠</span>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-white">{memory.title}</div>
                            <div className="text-xs text-white/50 mt-1">{memory.date}</div>
                          </div>
                          <div className="text-xs text-red-400 font-semibold">{memory.relevance}%</div>
                        </div>
                        <div className="text-xs text-white/70 leading-relaxed mb-2">{memory.content}</div>
                        <div className="flex gap-1.5 flex-wrap">
                          {memory.tags.map((tag, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-lg">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-red-500" style={{ width: `${memory.relevance}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Conversation Area for non-home scenes */}
                {currentScene > 0 && (
                  <div className="flex-1 px-4 space-y-4 overflow-auto pb-24">
                  {/* User Input */}
                  {scene.userInput && sceneProgress > 10 && currentScene > 0 && (
                    <div className="flex justify-end animate-fade-in">
                      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-[85%] shadow-lg">
                        {scene.userInput}
                      </div>
                    </div>
                  )}

                  {/* AI Response */}
                  {scene.aiResponse && sceneProgress > 25 && currentScene > 0 && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl rounded-tl-sm px-4 py-3 text-sm max-w-[85%] border border-white/10 shadow-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-purple-400">RUA</span>
                        </div>
                        {scene.aiResponse}
                      </div>
                    </div>
                  )}

                  {/* System Actions */}
                  {scene.systemActions && sceneProgress > 40 && currentScene > 0 && (
                    <div className="space-y-3 pt-3 animate-fade-in">
                      {scene.systemActions.map((action, idx) => (
                        <div 
                          key={idx}
                          className={`bg-white/5 backdrop-blur rounded-2xl p-4 border transition-all duration-500 ${
                            actionProgress[idx] > 50 
                              ? 'border-green-500/50 bg-green-500/10' 
                              : 'border-white/10'
                          }`}
                          style={{
                            opacity: Math.min((actionProgress[idx] || 0) / 30, 1),
                            transform: `translateY(${Math.max(20 - (actionProgress[idx] || 0) / 5, 0)}px)`
                          }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{action.icon}</span>
                              <span className="text-sm font-semibold">{action.label}</span>
                            </div>
                            {actionProgress[idx] >= 100 ? (
                              <span className="text-green-400 text-xs">✓ Done</span>
                            ) : actionProgress[idx] > 0 ? (
                              <span className="text-blue-400 text-xs">⏳ Working...</span>
                            ) : (
                              <span className="text-white/40 text-xs">Pending</span>
                            )}
                          </div>
                          <div className="text-xs text-white/70">{action.detail}</div>
                          {actionProgress[idx] > 0 && actionProgress[idx] < 100 && (
                            <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-500 transition-all duration-300"
                                style={{ width: `${actionProgress[idx]}%` }}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                )}

                {/* Floating Voice Button - Mobile OS Style */}
                {currentScene > 0 && (
                  <div className="absolute bottom-28 right-6 z-30 animate-fade-in">
                    <div className="relative">
                      {isPlaying && scene.type === 'voice' && (
                        <div className="absolute inset-0 bg-blue-500/50 rounded-full animate-ping"></div>
                      )}
                      <button className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 ${
                        isPlaying && scene.type === 'voice'
                          ? 'bg-gradient-to-br from-red-500 to-red-600 shadow-red-500/50'
                          : 'bg-gradient-to-br from-blue-600 to-purple-600 shadow-blue-500/50'
                      }`}>
                        <span className="text-2xl">{isPlaying && scene.type === 'voice' ? '⏹️' : '🎤'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Mobile OS Navigation Bar - Bottom gesture bar */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-3 z-20">
                  <div className="w-32 h-1.5 bg-white/30 rounded-full hover:bg-white/50 transition cursor-pointer"></div>
                </div>
              </div>
            </div>
            
            {/* Device label */}
            <div className="mt-4 text-center space-y-1">
              <div className="text-xs text-white/50">Complete AI-native operating system</div>
              <div className="text-[10px] text-purple-400/60">Hardware: Snapdragon 8 Gen 3 • NNAPI Acceleration</div>
            </div>
          </div>
        </div>

          {/* Info Panel */}
          <div className="flex flex-col justify-center">
            <div className="glass rounded-3xl p-8">
              {currentScene === 0 ? (
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold mb-4">AI-Native Operating System</h2>
                  <p className="text-white/90 leading-relaxed">
                    RUA is the world's first complete AI-native mobile operating system, built from the ground up to 
                    replace Android and iOS. A completely new user experience - no apps, no icons, 
                    just natural conversation powered by on-device AI.
                  </p>
                  
                  <div className="mt-6 space-y-3">
                    <div className="glass rounded-2xl p-4 border-l-4 border-blue-500">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">�️</span>
                        <div className="font-semibold text-sm">Complete Operating System</div>
                      </div>
                      <div className="text-xs text-white/70">
                        Not a layer or launcher - a complete standalone AI-native OS. 
                        Replaces Android/iOS entirely with AI-first architecture.
                      </div>
                    </div>
                    
                    <div className="glass rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">💬</span>
                        <div className="font-semibold text-sm">Conversation Replaces Apps</div>
                      </div>
                      <div className="text-xs text-white/70">
                        No app icons, no launchers. Just talk to your phone naturally. 
                        The OS understands intent and executes capabilities through agents.
                      </div>
                    </div>
                    
                    <div className="glass rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🧠</span>
                        <div className="font-semibold text-sm">On-Device Intelligence</div>
                      </div>
                      <div className="text-xs text-white/70">
                        3-7B parameter LLM runs entirely on-device using NNAPI acceleration. 
                        Your data never leaves your phone - complete privacy by design.
                      </div>
                    </div>
                    
                    <div className="glass rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🤖</span>
                        <div className="font-semibold text-sm">Agent-Based Architecture</div>
                      </div>
                      <div className="text-xs text-white/70">
                        Capabilities delivered through autonomous agents - email agent, calendar agent, 
                        navigation agent. No apps to install or manage.
                      </div>
                    </div>
                    
                    <div className="glass rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">�</span>
                        <div className="font-semibold text-sm">Privacy-First Design</div>
                      </div>
                      <div className="text-xs text-white/70">
                        All processing on-device. Your conversations, data, and context stay local. 
                        Open-source core ensures transparency and auditability.
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold mb-4">{scene.title}</h2>
              
              {scene.type === 'voice' && (
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-white/60 mb-2">What's Happening</div>
                    <p className="text-white/90 leading-relaxed">
                      {scene.highlight}
                    </p>
                  </div>
                  
                  {scene.systemActions && (
                    <div>
                      <div className="text-sm text-white/60 mb-2">OS Orchestration</div>
                      <ul className="space-y-2">
                        {scene.systemActions.map((action, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-white/80">
                            <span>{action.icon}</span>
                            <span><strong>{action.label}</strong>: {action.detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {scene.type === 'feature' && (
                <div className="space-y-4">
                  <p className="text-white/90 leading-relaxed text-lg">
                    {scene.highlight}
                  </p>
                  
                  {scene.systemActions && (
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      {scene.systemActions.map((action, idx) => (
                        <div key={idx} className="glass rounded-2xl p-4">
                          <div className="text-2xl mb-2">{action.icon}</div>
                          <div className="text-sm font-semibold mb-1">{action.label}</div>
                          <div className="text-xs text-white/60">{action.detail}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              </>
              )}

              {currentScene === demoScenes.length - 1 && (
                <div className="mt-8 space-y-4">
                  <div className="p-6 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl border border-purple-500/30">
                    <h3 className="text-xl font-semibold mb-3">The Future of Mobile Computing</h3>
                    <p className="text-white/80 mb-4">
                      RUA is the world's first complete AI-native mobile operating system. Built from 
                      the ground up to replace Android and iOS - no apps, no icons, just natural conversation. 
                      On-device AI, agent-based architecture, complete privacy. Join us in building the future.
                    </p>
                    <div className="flex gap-3">
                      <a 
                        href="/join" 
                        className="px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-medium hover:opacity-90 transition text-center"
                      >
                        Join Waitlist
                      </a>
                      <a 
                        href="/vision" 
                        className="px-5 py-3 bg-white/10 rounded-2xl font-medium hover:bg-white/20 transition text-center"
                      >
                        Explore Vision
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl mb-2">🎙️</div>
                <div className="text-xs font-semibold">Voice Control</div>
                <div className="text-xs text-white/50 mt-1">Talk, don't tap</div>
              </div>
              <div className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl mb-2">📱</div>
                <div className="text-xs font-semibold">No Switching</div>
                <div className="text-xs text-white/50 mt-1">Apps work together</div>
              </div>
              <div className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl mb-2">⚡</div>
                <div className="text-xs font-semibold">Instant</div>
                <div className="text-xs text-white/50 mt-1">On-device AI</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
