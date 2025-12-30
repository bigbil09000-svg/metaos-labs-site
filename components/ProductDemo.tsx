'use client';

import { useState, useEffect } from 'react';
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
    id: 0,
    title: 'METAOS: Complete AI Operating System',
    duration: 8,
    type: 'feature',
    aiResponse: 'World\'s first AI-native mobile operating system - built from the ground up',
    systemActions: [
      { icon: '🤖', label: 'AI-Native OS', detail: 'Complete operating system, not a layer', status: 'complete' },
      { icon: '🎙️', label: 'Voice-First', detail: 'Conversation replaces apps', status: 'complete' },
      { icon: '⚡', label: 'AOSP Fork', detail: 'Built on custom Android fork', status: 'complete' },
      { icon: '🧠', label: 'On-Device AI', detail: 'All intelligence runs locally', status: 'complete' },
    ],
    highlight: 'Complete operating system that replaces Android/iOS with AI-first design'
  },
  {
    id: 1,
    title: 'On-Device Processing',
    duration: 9,
    type: 'voice',
    userInput: 'Hey Meta, I need to reschedule my 3pm meeting to tomorrow afternoon',
    aiResponse: "I'll move your Team Sync meeting to tomorrow at 2:00 PM and notify all attendees. [⚡ 0.8s on-device]",
    systemActions: [
      { icon: '🧠', label: 'LLM Inference', detail: '3.1B quantized (Q4) - 0.3s', status: 'complete' },
      { icon: '🎤', label: 'ASR Processing', detail: 'Whisper-tiny - 0.2s', status: 'complete' },
      { icon: '📅', label: 'Calendar App', detail: 'Intent-based control', status: 'complete' },
      { icon: '💬', label: 'Messaging App', detail: 'Multi-app orchestration', status: 'complete' },
    ],
    highlight: 'No more app switching - AI coordinates everything for you'
  },
  {
    id: 2,
    title: 'Mock App Control Interface',
    duration: 10,
    type: 'voice',
    userInput: 'Open Gmail, navigate to calendar, and set an alarm for 7am',
    aiResponse: "Opening Gmail, switching to Calendar, setting alarm. [Mock UI/UX Demo]",
    systemActions: [
      { icon: '🎨', label: 'UI Mock', detail: 'App control interface (prototype)', status: 'complete' },
      { icon: '📧', label: 'Gmail Control', detail: 'Intent system (mocked)', status: 'complete' },
      { icon: '📅', label: 'Calendar Switch', detail: 'Navigation handler (mocked)', status: 'complete' },
      { icon: '⏰', label: 'Alarm Action', detail: 'System integration (mocked)', status: 'complete' },
      { icon: '🔧', label: 'Agent Framework', detail: 'Coordination layer active', status: 'complete' },
    ],
    highlight: 'Mock app control - AI-first vision with placeholder integration'
  },
  {
    id: 3,
    title: 'Vision + Speech Integration',
    duration: 9,
    type: 'voice',
    userInput: '*Points camera at business card* Save this contact',
    aiResponse: "I can see the card. Extracted name, email, phone. Adding to contacts.",
    systemActions: [
      { icon: '👁️', label: 'Vision Model', detail: 'Lightweight ViT (quantized)', status: 'complete' },
      { icon: '📝', label: 'Text Extraction', detail: 'OCR processing on-device', status: 'complete' },
      { icon: '👥', label: 'Contacts App', detail: 'Intent-based write', status: 'complete' },
      { icon: '🔒', label: 'Safety Filter', detail: 'On-device validation', status: 'complete' },
    ],
    highlight: 'Multimodal AI with vision, speech, and app integration'
  },
  {
    id: 4,
    title: 'Agent Architecture (Placeholder)',
    duration: 8,
    type: 'feature',
    userInput: 'Show me the agent framework',
    aiResponse: 'Agent architecture with intent router, capability registry, and execution sandbox.',
    systemActions: [
      { icon: '🧩', label: 'Intent Router', detail: 'Parses commands (placeholder)', status: 'complete' },
      { icon: '📋', label: 'Capability Registry', detail: 'Available actions (mocked)', status: 'complete' },
      { icon: '🔒', label: 'Execution Sandbox', detail: 'Safe agent runtime (framework)', status: 'complete' },
      { icon: '🔗', label: 'App Connectors', detail: 'Intent bridges (mocked)', status: 'complete' },
      { icon: '🎯', label: 'Agent Controller', detail: 'Orchestration engine', status: 'complete' },
    ],
    highlight: 'Complete agent framework architecture - UI/UX ready'
  },
  {
    id: 5,
    title: 'Hardware Acceleration',
    duration: 8,
    type: 'feature',
    userInput: 'How fast can you process this?',
    aiResponse: 'Using device NPU for accelerated inference. Median latency: 0.8s',
    systemActions: [
      { icon: '⚡', label: 'Android NNAPI', detail: 'Neural network acceleration', status: 'complete' },
      { icon: '🔧', label: 'Vendor SDK', detail: 'Qualcomm QNN/HTP support', status: 'complete' },
      { icon: '🍎', label: 'iOS Core ML', detail: 'Apple Neural Engine', status: 'complete' },
      { icon: '⏱️', label: 'Performance', detail: '<1.2s task latency achieved', status: 'complete' },
    ],
    highlight: 'Hardware acceleration with NNAPI, vendor SDKs, and Core ML'
  },
  {
    id: 6,
    title: 'AI Runtime Stack',
    duration: 8,
    type: 'feature',
    aiResponse: 'Complete on-device AI runtime with model management and safety',
    systemActions: [
      { icon: '🧠', label: 'Model Manager', detail: 'ExecuTorch/ONNX Runtime', status: 'complete' },
      { icon: '🎤', label: 'Speech I/O', detail: 'Whisper ASR + Piper TTS', status: 'complete' },
      { icon: '👁️', label: 'Vision Stack', detail: 'CLIP/ViT quantized', status: 'complete' },
      { icon: '🛡️', label: 'Safety Layer', detail: 'On-device filters + policies', status: 'complete' },
      { icon: '⚡', label: 'Power Scheduler', detail: 'Battery-aware inference', status: 'complete' },
      { icon: '💾', label: 'Model Cache', detail: 'Optimized loading', status: 'complete' },
    ],
    highlight: 'Full AI runtime with LLM, speech, vision, and safety guardrails'
  },
  {
    id: 7,
    title: 'Mocked System Integration',
    duration: 8,
    type: 'feature',
    aiResponse: 'System integration layer (mocked) - AI-first vision with placeholder services',
    systemActions: [
      { icon: '🎨', label: 'UI/UX Layer', detail: 'Complete interface designed', status: 'complete' },
      { icon: '🔌', label: 'App Bridges', detail: 'Integration points (mocked)', status: 'complete' },
      { icon: '🤖', label: 'Agent Runtime', detail: 'Framework architecture ready', status: 'complete' },
      { icon: '📱', label: 'System APIs', detail: 'Interface definitions (placeholder)', status: 'complete' },
      { icon: '🔧', label: 'Mock Services', detail: 'Demo-ready system layer', status: 'complete' },
      { icon: '✅', label: 'Vision Intact', detail: 'AI-first design validated', status: 'complete' },
    ],
    highlight: 'Full system mockup - build real integration next'
  }
];

export default function ProductDemo() {
  const [currentScene, setCurrentScene] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [actionProgress, setActionProgress] = useState<number[]>([]);

  const totalDuration = demoScenes.reduce((sum, scene) => sum + scene.duration, 0);

  useEffect(() => {
    if (!isPlaying) return;

    const scene = demoScenes[currentScene];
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
        if (currentScene < demoScenes.length - 1) {
          setCurrentScene(prev => prev + 1);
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
    setCurrentScene(0);
    setSceneProgress(0);
    setActionProgress([]);
    setIsPlaying(true);
  };

  const pauseDemo = () => {
    setIsPlaying(false);
  };

  const resetDemo = () => {
    setIsPlaying(false);
    setCurrentScene(0);
    setSceneProgress(0);
    setActionProgress([]);
  };

  const scene = demoScenes[currentScene];
  const elapsedTime = demoScenes.slice(0, currentScene).reduce((sum, s) => sum + s.duration, 0) + 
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
            <h1 className="text-3xl md:text-4xl font-semibold">METAOS: AI-Native Mobile OS</h1>
            <p className="text-white/60 mt-2">Complete operating system built from the ground up for AI - 3 minute demo</p>
          </div>
          <div className="flex gap-3">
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
              <span>📱</span> METAOS running on mobile hardware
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
                      <span className="font-semibold text-[10px] bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">METAOS</span>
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
                            <div className="text-xs font-semibold text-white">METAOS AI</div>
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

                {/* Home Screen for Scene 0 */}
                {currentScene === 0 && (
                  <div className="flex-1 flex flex-col items-center justify-center space-y-6 animate-fade-in">
                    {/* Meta Assistant Icon */}
                    <div className="relative">
                      <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                        <span className="text-5xl">🤖</span>
                      </div>
                      {sceneProgress > 20 && (
                        <div className="absolute -bottom-1 -right-1 px-2 py-1 bg-green-500 rounded-lg text-xs font-bold border-2 border-[#0A0E14]">
                          AI
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    {sceneProgress > 15 && (
                      <div className="text-center space-y-2 animate-fade-in">
                        <h1 className="text-2xl font-bold">METAOS</h1>
                        <p className="text-xs text-white/60">AI-Native Operating System</p>
                        <p className="text-xs text-green-400">⚡ Full OS • AOSP Fork • On-Device AI</p>
                      </div>
                    )}

                    {/* System Status */}
                    {sceneProgress > 40 && (
                      <div className="w-full px-4 space-y-2 animate-fade-in">
                        <div className="glass rounded-xl p-3 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold">🧠 LLM</span>
                            <span className="text-green-400">Llama 3.1 8B (Q4)</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[85%]"></div>
                          </div>
                        </div>
                        <div className="glass rounded-xl p-3 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold">🎤 Speech</span>
                            <span className="text-green-400">Whisper-tiny</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[92%]"></div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Quick Actions */}
                    {sceneProgress > 60 && (
                      <div className="grid grid-cols-4 gap-3 w-full px-4 animate-fade-in">
                        {[
                          { icon: '📱', label: 'Apps', color: 'from-green-500 to-emerald-500' },
                          { icon: '🎙️', label: 'Voice', color: 'from-blue-500 to-cyan-500' },
                          { icon: '⚙️', label: 'Control', color: 'from-orange-500 to-red-500' },
                          { icon: '🤖', label: 'Agents', color: 'from-purple-500 to-pink-500' }
                        ].map((app, idx) => (
                          <div key={idx} className="flex flex-col items-center gap-2">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${app.color} flex items-center justify-center shadow-lg`}>
                              <span className="text-2xl">{app.icon}</span>
                            </div>
                            <span className="text-xs text-white/80">{app.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Hint */}
                    {sceneProgress > 80 && (
                      <div className="absolute bottom-24 left-0 right-0 text-center animate-fade-in">
                        <p className="text-xs text-white/50 italic">Hotword or push-to-talk 🎤</p>
                        <p className="text-xs text-green-400 mt-1">Latency: &lt;1.2s on-device</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Scene Title for other scenes */}
                {currentScene > 0 && (
                  <div className="px-4 mb-4 pt-2">
                    <div className="text-lg font-semibold text-white">{scene.title}</div>
                    {scene.highlight && (
                      <div className="text-xs text-purple-400 mt-1 italic">{scene.highlight}</div>
                    )}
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
                          <span className="text-xs text-purple-400">METAOS</span>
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
              <div className="text-xs text-white/50">Running on custom AOSP fork</div>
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
                    METAOS is the world's first complete AI-native mobile operating system, built from the ground up to 
                    replace Android and iOS. Forked from AOSP with a completely new user experience - no apps, no icons, 
                    just natural conversation powered by on-device AI.
                  </p>
                  
                  <div className="mt-6 space-y-3">
                    <div className="glass rounded-2xl p-4 border-l-4 border-blue-500">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">�️</span>
                        <div className="font-semibold text-sm">Complete Operating System</div>
                      </div>
                      <div className="text-xs text-white/70">
                        Not a layer or launcher - a complete standalone OS forked from AOSP. 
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
                      METAOS is the world's first complete AI-native mobile operating system. Built from 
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
