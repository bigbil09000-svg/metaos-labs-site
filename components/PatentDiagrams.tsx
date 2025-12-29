'use client';

import { useState } from 'react';

type DiagramType = 'architecture' | 'agent-flow' | 'container' | 'voice-pipeline';

export default function PatentDiagrams() {
  const [activeDiagram, setActiveDiagram] = useState<DiagramType>('architecture');

  return (
    <div className="glass rounded-3xl p-8 md:p-12">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Patent-Pending Architecture
        </h2>
        <p className="text-white/75 leading-relaxed max-w-3xl">
          Technical diagrams illustrating our novel approach to AI-native operating systems, 
          multi-app container orchestration, and on-device agent frameworks.
        </p>
      </div>

      {/* Diagram Selector */}
      <div className="flex flex-wrap gap-3 mb-8">
        {[
          { id: 'architecture', label: 'System Architecture', icon: '🏗️' },
          { id: 'agent-flow', label: 'Agent Flow', icon: '🤖' },
          { id: 'container', label: 'Multi-App Container', icon: '📦' },
          { id: 'voice-pipeline', label: 'Voice Pipeline', icon: '🎤' },
        ].map((diagram) => (
          <button
            key={diagram.id}
            onClick={() => setActiveDiagram(diagram.id as DiagramType)}
            className={`px-4 py-2 rounded-xl font-medium transition flex items-center gap-2 ${
              activeDiagram === diagram.id
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <span>{diagram.icon}</span>
            {diagram.label}
          </button>
        ))}
      </div>

      {/* Diagram Display */}
      <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
        {activeDiagram === 'architecture' && <SystemArchitectureDiagram />}
        {activeDiagram === 'agent-flow' && <AgentFlowDiagram />}
        {activeDiagram === 'container' && <MultiAppContainerDiagram />}
        {activeDiagram === 'voice-pipeline' && <VoicePipelineDiagram />}
      </div>

      {/* Patent Notice */}
      <div className="mt-6 text-xs text-white/50 text-center">
        Patent Pending • Proprietary Architecture • © {new Date().getFullYear()} METAOS LABS
      </div>
    </div>
  );
}

function SystemArchitectureDiagram() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Fig. 1 - System Architecture</h3>
        <p className="text-sm text-white/60">Multi-layer AI-native operating system design</p>
      </div>

      <svg viewBox="0 0 800 600" className="w-full h-auto">
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="800" height="600" fill="url(#grid)" />

        {/* Layer 1: Hardware */}
        <g>
          <rect x="50" y="500" width="700" height="80" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2" rx="8" />
          <text x="400" y="535" textAnchor="middle" fill="#3b82f6" fontSize="14" fontWeight="bold">HARDWARE LAYER</text>
          <text x="150" y="560" fill="#93c5fd" fontSize="11">NPU/GPU</text>
          <text x="300" y="560" fill="#93c5fd" fontSize="11">NNAPI</text>
          <text x="450" y="560" fill="#93c5fd" fontSize="11">Core ML</text>
          <text x="600" y="560" fill="#93c5fd" fontSize="11">Vendor SDKs</text>
        </g>

        {/* Layer 2: AI Runtime */}
        <g>
          <rect x="50" y="390" width="700" height="90" fill="rgba(139, 92, 246, 0.2)" stroke="#8b5cf6" strokeWidth="2" rx="8" />
          <text x="400" y="425" textAnchor="middle" fill="#8b5cf6" fontSize="14" fontWeight="bold">AI RUNTIME LAYER</text>
          <text x="120" y="450" fill="#c4b5fd" fontSize="11">LLM Engine</text>
          <text x="250" y="450" fill="#c4b5fd" fontSize="11">Speech I/O</text>
          <text x="380" y="450" fill="#c4b5fd" fontSize="11">Vision Models</text>
          <text x="520" y="450" fill="#c4b5fd" fontSize="11">Model Manager</text>
          <text x="660" y="450" fill="#c4b5fd" fontSize="11">Safety Filter</text>
        </g>

        {/* Layer 3: OS Layer */}
        <g>
          <rect x="50" y="250" width="700" height="120" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="2" rx="8" />
          <text x="400" y="285" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="bold">METAOS LAYER (Patent Pending)</text>
          <text x="150" y="310" fill="#6ee7b7" fontSize="11">Intent Router</text>
          <text x="300" y="310" fill="#6ee7b7" fontSize="11">Capability Registry</text>
          <text x="500" y="310" fill="#6ee7b7" fontSize="11">Agent Sandbox</text>
          <text x="650" y="310" fill="#6ee7b7" fontSize="11">Context Manager</text>
          
          <text x="150" y="345" fill="#6ee7b7" fontSize="11">Multi-App Container</text>
          <text x="350" y="345" fill="#6ee7b7" fontSize="11">Permission Manager</text>
          <text x="550" y="345" fill="#6ee7b7" fontSize="11">State Coordinator</text>
        </g>

        {/* Layer 4: App Container */}
        <g>
          <rect x="50" y="140" width="700" height="90" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="2" rx="8" />
          <text x="400" y="175" textAnchor="middle" fill="#f59e0b" fontSize="14" fontWeight="bold">INTEGRATED APP LAYER</text>
          <text x="120" y="200" fill="#fcd34d" fontSize="11">📧 Gmail</text>
          <text x="220" y="200" fill="#fcd34d" fontSize="11">📅 Calendar</text>
          <text x="330" y="200" fill="#fcd34d" fontSize="11">💬 Messages</text>
          <text x="450" y="200" fill="#fcd34d" fontSize="11">🗺️ Maps</text>
          <text x="560" y="200" fill="#fcd34d" fontSize="11">👥 Contacts</text>
          <text x="670" y="200" fill="#fcd34d" fontSize="11">+ More</text>
        </g>

        {/* Layer 5: User Interface */}
        <g>
          <rect x="50" y="40" width="700" height="80" fill="rgba(236, 72, 153, 0.2)" stroke="#ec4899" strokeWidth="2" rx="8" />
          <text x="400" y="75" textAnchor="middle" fill="#ec4899" fontSize="14" fontWeight="bold">CONVERSATIONAL INTERFACE</text>
          <text x="200" y="100" fill="#f9a8d4" fontSize="11">🎙️ Voice Input</text>
          <text x="400" y="100" fill="#f9a8d4" fontSize="11">💬 Text Chat</text>
          <text x="600" y="100" fill="#f9a8d4" fontSize="11">👁️ Visual Context</text>
        </g>

        {/* Arrows showing data flow */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="rgba(255,255,255,0.5)" />
          </marker>
        </defs>
        
        {/* Bidirectional arrows */}
        <path d="M 400 120 L 400 140" stroke="rgba(255,255,255,0.3)" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <path d="M 400 230 L 400 250" stroke="rgba(255,255,255,0.3)" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <path d="M 400 370 L 400 390" stroke="rgba(255,255,255,0.3)" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <path d="M 400 480 L 400 500" stroke="rgba(255,255,255,0.3)" strokeWidth="2" markerEnd="url(#arrowhead)" />
      </svg>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-blue-400 mb-2">Layer 1: Hardware</div>
          <div className="text-xs text-white/70">Accelerated inference via NPU, GPU, and vendor-specific SDKs (NNAPI, Core ML)</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-purple-400 mb-2">Layer 2: AI Runtime</div>
          <div className="text-xs text-white/70">On-device LLM (3-7B), speech processing (Whisper), vision models, safety filters</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-green-400 mb-2">Layer 3: METAOS (Patent)</div>
          <div className="text-xs text-white/70">Novel OS layer with intent routing, agent sandbox, and multi-app orchestration</div>
        </div>
      </div>
    </div>
  );
}

function AgentFlowDiagram() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Fig. 2 - Agent Execution Flow</h3>
        <p className="text-sm text-white/60">Intent processing and capability-based agent orchestration</p>
      </div>

      <svg viewBox="0 0 800 700" className="w-full h-auto">
        <defs>
          <pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
          </pattern>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
          </marker>
        </defs>
        <rect width="800" height="700" fill="url(#grid2)" />

        {/* Step 1: User Input */}
        <g>
          <rect x="300" y="30" width="200" height="60" fill="rgba(236, 72, 153, 0.3)" stroke="#ec4899" strokeWidth="2" rx="8" />
          <text x="400" y="55" textAnchor="middle" fill="#ec4899" fontSize="12" fontWeight="bold">1. USER INPUT</text>
          <text x="400" y="75" textAnchor="middle" fill="#f9a8d4" fontSize="10">"Reschedule 3pm to tomorrow"</text>
        </g>

        {/* Step 2: Speech Processing */}
        <g>
          <rect x="300" y="130" width="200" height="60" fill="rgba(139, 92, 246, 0.3)" stroke="#8b5cf6" strokeWidth="2" rx="8" />
          <text x="400" y="155" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="bold">2. SPEECH → TEXT</text>
          <text x="400" y="175" textAnchor="middle" fill="#c4b5fd" fontSize="10">Whisper ASR (0.2s)</text>
        </g>

        {/* Step 3: Intent Analysis */}
        <g>
          <rect x="300" y="230" width="200" height="70" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="2" rx="8" />
          <text x="400" y="255" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">3. INTENT ROUTER</text>
          <text x="400" y="275" textAnchor="middle" fill="#6ee7b7" fontSize="10">LLM Analysis (0.3s)</text>
          <text x="400" y="290" textAnchor="middle" fill="#6ee7b7" fontSize="9">Extract: action, entity, time</text>
        </g>

        {/* Step 4: Capability Registry */}
        <g>
          <rect x="50" y="340" width="180" height="80" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="2" rx="8" />
          <text x="140" y="365" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">4a. CAPABILITY</text>
          <text x="140" y="380" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">REGISTRY</text>
          <text x="140" y="400" textAnchor="middle" fill="#fcd34d" fontSize="9">Query available agents:</text>
          <text x="140" y="413" textAnchor="middle" fill="#fcd34d" fontSize="9">• calendar.modify</text>
        </g>

        {/* Step 5: Permission Check */}
        <g>
          <rect x="310" y="340" width="180" height="80" fill="rgba(239, 68, 68, 0.3)" stroke="#ef4444" strokeWidth="2" rx="8" />
          <text x="400" y="365" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="bold">4b. PERMISSION</text>
          <text x="400" y="380" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="bold">CHECK</text>
          <text x="400" y="400" textAnchor="middle" fill="#fca5a5" fontSize="9">Verify user consent:</text>
          <text x="400" y="413" textAnchor="middle" fill="#fca5a5" fontSize="9">✓ calendar.write: allowed</text>
        </g>

        {/* Step 6: Context Manager */}
        <g>
          <rect x="570" y="340" width="180" height="80" fill="rgba(59, 130, 246, 0.3)" stroke="#3b82f6" strokeWidth="2" rx="8" />
          <text x="660" y="365" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="bold">4c. CONTEXT</text>
          <text x="660" y="380" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="bold">MANAGER</text>
          <text x="660" y="400" textAnchor="middle" fill="#93c5fd" fontSize="9">Load user context:</text>
          <text x="660" y="413" textAnchor="middle" fill="#93c5fd" fontSize="9">• Current calendar events</text>
        </g>

        {/* Step 7: Agent Execution */}
        <g>
          <rect x="300" y="460" width="200" height="70" fill="rgba(139, 92, 246, 0.3)" stroke="#8b5cf6" strokeWidth="2" rx="8" />
          <text x="400" y="485" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="bold">5. AGENT SANDBOX</text>
          <text x="400" y="505" textAnchor="middle" fill="#c4b5fd" fontSize="10">Execute in isolated context</text>
          <text x="400" y="520" textAnchor="middle" fill="#c4b5fd" fontSize="9">calendar.modify(event_id, new_time)</text>
        </g>

        {/* Step 8: App Integration */}
        <g>
          <rect x="300" y="570" width="200" height="60" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="2" rx="8" />
          <text x="400" y="595" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">6. APP INTEGRATION</text>
          <text x="400" y="615" textAnchor="middle" fill="#6ee7b7" fontSize="10">📅 Update Calendar + 💬 Notify</text>
        </g>

        {/* Arrows */}
        <path d="M 400 90 L 400 130" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 400 190 L 400 230" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 300 270 L 140 340" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 400 300 L 400 340" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 500 270 L 660 340" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 140 420 L 350 460" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 400 420 L 400 460" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 660 420 L 450 460" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />
        <path d="M 400 530 L 400 570" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrow)" />

        {/* Timing annotations */}
        <text x="520" y="110" fill="rgba(255,255,255,0.5)" fontSize="9">0.2s</text>
        <text x="520" y="210" fill="rgba(255,255,255,0.5)" fontSize="9">0.3s</text>
        <text x="520" y="320" fill="rgba(255,255,255,0.5)" fontSize="9">0.1s</text>
        <text x="520" y="490" fill="rgba(255,255,255,0.5)" fontSize="9">0.2s</text>
        <text x="520" y="600" fill="rgba(255,255,255,0.5)" fontSize="9">0.1s</text>
      </svg>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-purple-400 mb-2">Total Latency: &lt;1.2s</div>
          <div className="text-xs text-white/70">Speech (0.2s) + LLM (0.3s) + Registry (0.1s) + Execution (0.2s) + Integration (0.1s) = 0.9s median</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-green-400 mb-2">Patent Innovation</div>
          <div className="text-xs text-white/70">Novel capability-based agent orchestration with sandboxed execution and declarative permission model</div>
        </div>
      </div>
    </div>
  );
}

function MultiAppContainerDiagram() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Fig. 3 - Multi-App Container System</h3>
        <p className="text-sm text-white/60">Seamless app orchestration without context switching</p>
      </div>

      <svg viewBox="0 0 800 600" className="w-full h-auto">
        <defs>
          <pattern id="grid3" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="800" height="600" fill="url(#grid3)" />

        {/* Container Boundary */}
        <rect x="50" y="100" width="700" height="450" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="3" strokeDasharray="10,5" rx="12" />
        <text x="400" y="80" textAnchor="middle" fill="#10b981" fontSize="16" fontWeight="bold">METAOS MULTI-APP CONTAINER (Patent Pending)</text>

        {/* Individual Apps */}
        <g>
          {/* Gmail */}
          <rect x="100" y="150" width="150" height="120" fill="rgba(239, 68, 68, 0.3)" stroke="#ef4444" strokeWidth="2" rx="8" />
          <text x="175" y="180" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="bold">📧 Gmail</text>
          <text x="175" y="200" textAnchor="middle" fill="#fca5a5" fontSize="9">Status: Active</text>
          <text x="175" y="215" textAnchor="middle" fill="#fca5a5" fontSize="9">Capabilities:</text>
          <text x="175" y="230" textAnchor="middle" fill="#fca5a5" fontSize="8">• email.read</text>
          <text x="175" y="243" textAnchor="middle" fill="#fca5a5" fontSize="8">• email.send</text>
          <text x="175" y="256" textAnchor="middle" fill="#fca5a5" fontSize="8">• email.search</text>
        </g>

        <g>
          {/* Calendar */}
          <rect x="325" y="150" width="150" height="120" fill="rgba(59, 130, 246, 0.3)" stroke="#3b82f6" strokeWidth="2" rx="8" />
          <text x="400" y="180" textAnchor="middle" fill="#3b82f6" fontSize="14" fontWeight="bold">📅 Calendar</text>
          <text x="400" y="200" textAnchor="middle" fill="#93c5fd" fontSize="9">Status: Active</text>
          <text x="400" y="215" textAnchor="middle" fill="#93c5fd" fontSize="9">Capabilities:</text>
          <text x="400" y="230" textAnchor="middle" fill="#93c5fd" fontSize="8">• event.create</text>
          <text x="400" y="243" textAnchor="middle" fill="#93c5fd" fontSize="8">• event.modify</text>
          <text x="400" y="256" textAnchor="middle" fill="#93c5fd" fontSize="8">• event.query</text>
        </g>

        <g>
          {/* Messages */}
          <rect x="550" y="150" width="150" height="120" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="2" rx="8" />
          <text x="625" y="180" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="bold">💬 Messages</text>
          <text x="625" y="200" textAnchor="middle" fill="#6ee7b7" fontSize="9">Status: Suspended</text>
          <text x="625" y="215" textAnchor="middle" fill="#6ee7b7" fontSize="9">Capabilities:</text>
          <text x="625" y="230" textAnchor="middle" fill="#6ee7b7" fontSize="8">• sms.send</text>
          <text x="625" y="243" textAnchor="middle" fill="#6ee7b7" fontSize="8">• sms.read</text>
          <text x="625" y="256" textAnchor="middle" fill="#6ee7b7" fontSize="8">• notify</text>
        </g>

        <g>
          {/* Maps */}
          <rect x="100" y="310" width="150" height="120" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="2" rx="8" />
          <text x="175" y="340" textAnchor="middle" fill="#f59e0b" fontSize="14" fontWeight="bold">🗺️ Maps</text>
          <text x="175" y="360" textAnchor="middle" fill="#fcd34d" fontSize="9">Status: Ready</text>
          <text x="175" y="375" textAnchor="middle" fill="#fcd34d" fontSize="9">Capabilities:</text>
          <text x="175" y="390" textAnchor="middle" fill="#fcd34d" fontSize="8">• location.query</text>
          <text x="175" y="403" textAnchor="middle" fill="#fcd34d" fontSize="8">• navigate.to</text>
          <text x="175" y="416" textAnchor="middle" fill="#fcd34d" fontSize="8">• route.plan</text>
        </g>

        <g>
          {/* Contacts */}
          <rect x="325" y="310" width="150" height="120" fill="rgba(139, 92, 246, 0.3)" stroke="#8b5cf6" strokeWidth="2" rx="8" />
          <text x="400" y="340" textAnchor="middle" fill="#8b5cf6" fontSize="14" fontWeight="bold">👥 Contacts</text>
          <text x="400" y="360" textAnchor="middle" fill="#c4b5fd" fontSize="9">Status: Active</text>
          <text x="400" y="375" textAnchor="middle" fill="#c4b5fd" fontSize="9">Capabilities:</text>
          <text x="400" y="390" textAnchor="middle" fill="#c4b5fd" fontSize="8">• contact.read</text>
          <text x="400" y="403" textAnchor="middle" fill="#c4b5fd" fontSize="8">• contact.write</text>
          <text x="400" y="416" textAnchor="middle" fill="#c4b5fd" fontSize="8">• contact.search</text>
        </g>

        <g>
          {/* Plus More */}
          <rect x="550" y="310" width="150" height="120" fill="rgba(236, 72, 153, 0.3)" stroke="#ec4899" strokeWidth="2" rx="8" />
          <text x="625" y="340" textAnchor="middle" fill="#ec4899" fontSize="14" fontWeight="bold">+ More Apps</text>
          <text x="625" y="360" textAnchor="middle" fill="#f9a8d4" fontSize="9">Camera, Files,</text>
          <text x="625" y="375" textAnchor="middle" fill="#f9a8d4" fontSize="9">Notes, Settings,</text>
          <text x="625" y="390" textAnchor="middle" fill="#f9a8d4" fontSize="9">Browser, Music,</text>
          <text x="625" y="405" textAnchor="middle" fill="#f9a8d4" fontSize="9">Photos, etc.</text>
        </g>

        {/* Orchestrator in center */}
        <circle cx="400" cy="40" r="25" fill="rgba(16, 185, 129, 0.5)" stroke="#10b981" strokeWidth="2" />
        <text x="400" y="47" textAnchor="middle" fill="#fff" fontSize="20">🤖</text>
        <text x="400" y="25" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="bold">AI Orchestrator</text>

        {/* Connection lines from orchestrator */}
        <line x1="400" y1="65" x2="175" y2="150" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.5" />
        <line x1="400" y1="65" x2="400" y2="150" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.5" />
        <line x1="400" y1="65" x2="625" y2="150" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.5" />
        <line x1="400" y1="65" x2="175" y2="310" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.5" />
        <line x1="400" y1="65" x2="400" y2="310" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.5" />
        <line x1="400" y1="65" x2="625" y2="310" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.5" />

        {/* State indicator */}
        <rect x="50" y="470" width="200" height="60" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" rx="6" />
        <text x="150" y="490" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="bold">Container State</text>
        <text x="150" y="510" textAnchor="middle" fill="#6ee7b7" fontSize="9">3 Active • 1 Suspended</text>
        <text x="150" y="523" textAnchor="middle" fill="#6ee7b7" fontSize="9">2 Ready • Memory: 340MB</text>
      </svg>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-green-400 mb-2">Zero Context Switch</div>
          <div className="text-xs text-white/70">Apps run in unified container managed by AI. No manual switching, instant coordination.</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-blue-400 mb-2">Intelligent State Management</div>
          <div className="text-xs text-white/70">Active apps stay warm, suspended apps release resources, ready apps load on-demand.</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-purple-400 mb-2">Capability Declaration</div>
          <div className="text-xs text-white/70">Each app declares capabilities. AI orchestrator routes intents to appropriate handlers.</div>
        </div>
      </div>
    </div>
  );
}

function VoicePipelineDiagram() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Fig. 4 - Voice Processing Pipeline</h3>
        <p className="text-sm text-white/60">End-to-end on-device speech processing with &lt;1.2s latency</p>
      </div>

      <svg viewBox="0 0 800 650" className="w-full h-auto">
        <defs>
          <pattern id="grid4" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
          </pattern>
          <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
          </marker>
        </defs>
        <rect width="800" height="650" fill="url(#grid4)" />

        {/* Pipeline stages */}
        <g>
          {/* Stage 1: Audio Capture */}
          <rect x="50" y="100" width="180" height="100" fill="rgba(236, 72, 153, 0.3)" stroke="#ec4899" strokeWidth="2" rx="8" />
          <text x="140" y="130" textAnchor="middle" fill="#ec4899" fontSize="13" fontWeight="bold">1. AUDIO CAPTURE</text>
          <circle cx="140" cy="160" r="15" fill="#ec4899" opacity="0.5" />
          <text x="140" y="165" textAnchor="middle" fill="#fff" fontSize="18">🎤</text>
          <text x="140" y="190" textAnchor="middle" fill="#f9a8d4" fontSize="9">16kHz, mono, 16-bit</text>
        </g>

        <g>
          {/* Stage 2: VAD */}
          <rect x="50" y="250" width="180" height="100" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="2" rx="8" />
          <text x="140" y="280" textAnchor="middle" fill="#f59e0b" fontSize="13" fontWeight="bold">2. VAD FILTER</text>
          <text x="140" y="300" textAnchor="middle" fill="#fcd34d" fontSize="10">Voice Activity Detection</text>
          <text x="140" y="320" textAnchor="middle" fill="#fcd34d" fontSize="9">Silero VAD</text>
          <text x="140" y="335" textAnchor="middle" fill="#fcd34d" fontSize="9">Latency: ~10ms</text>
        </g>

        <g>
          {/* Stage 3: ASR */}
          <rect x="50" y="400" width="180" height="120" fill="rgba(139, 92, 246, 0.3)" stroke="#8b5cf6" strokeWidth="2" rx="8" />
          <text x="140" y="430" textAnchor="middle" fill="#8b5cf6" fontSize="13" fontWeight="bold">3. ASR ENGINE</text>
          <text x="140" y="450" textAnchor="middle" fill="#c4b5fd" fontSize="10">Whisper-tiny (39M)</text>
          <text x="140" y="470" textAnchor="middle" fill="#c4b5fd" fontSize="9">Quantized INT8</text>
          <text x="140" y="485" textAnchor="middle" fill="#c4b5fd" fontSize="9">NNAPI Accelerated</text>
          <text x="140" y="505" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="bold">Latency: ~200ms</text>
        </g>

        <g>
          {/* Stage 4: NLU */}
          <rect x="310" y="250" width="180" height="120" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="2" rx="8" />
          <text x="400" y="280" textAnchor="middle" fill="#10b981" fontSize="13" fontWeight="bold">4. NLU PROCESSING</text>
          <text x="400" y="300" textAnchor="middle" fill="#6ee7b7" fontSize="10">Llama 3.1 8B (Q4)</text>
          <text x="400" y="320" textAnchor="middle" fill="#6ee7b7" fontSize="9">Intent Classification</text>
          <text x="400" y="335" textAnchor="middle" fill="#6ee7b7" fontSize="9">Entity Extraction</text>
          <text x="400" y="350" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="bold">Latency: ~300ms</text>
        </g>

        <g>
          {/* Stage 5: Action Execution */}
          <rect x="570" y="250" width="180" height="120" fill="rgba(59, 130, 246, 0.3)" stroke="#3b82f6" strokeWidth="2" rx="8" />
          <text x="660" y="280" textAnchor="middle" fill="#3b82f6" fontSize="13" fontWeight="bold">5. ACTION EXEC</text>
          <text x="660" y="300" textAnchor="middle" fill="#93c5fd" fontSize="10">Agent Sandbox</text>
          <text x="660" y="320" textAnchor="middle" fill="#93c5fd" fontSize="9">Capability Routing</text>
          <text x="660" y="335" textAnchor="middle" fill="#93c5fd" fontSize="9">App Integration</text>
          <text x="660" y="350" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="bold">Latency: ~200ms</text>
        </g>

        <g>
          {/* Stage 6: TTS (Optional) */}
          <rect x="570" y="400" width="180" height="120" fill="rgba(236, 72, 153, 0.3)" stroke="#ec4899" strokeWidth="2" rx="8" />
          <text x="660" y="430" textAnchor="middle" fill="#ec4899" fontSize="13" fontWeight="bold">6. TTS OUTPUT</text>
          <text x="660" y="450" textAnchor="middle" fill="#f9a8d4" fontSize="10">Piper TTS (Optional)</text>
          <text x="660" y="470" textAnchor="middle" fill="#f9a8d4" fontSize="9">Neural Voice</text>
          <text x="660" y="485" textAnchor="middle" fill="#f9a8d4" fontSize="9">Streaming</text>
          <text x="660" y="505" textAnchor="middle" fill="#f9a8d4" fontSize="9" fontWeight="bold">Latency: ~150ms</text>
        </g>

        {/* Arrows showing flow */}
        <path d="M 140 200 L 140 250" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow2)" />
        <path d="M 140 350 L 140 400" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow2)" />
        <path d="M 230 460 L 310 310" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow2)" />
        <path d="M 490 310 L 570 310" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow2)" />
        <path d="M 660 370 L 660 400" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow2)" />

        {/* Timing labels */}
        <text x="260" y="240" fill="rgba(255,255,255,0.6)" fontSize="10">~10ms</text>
        <text x="260" y="380" fill="rgba(255,255,255,0.6)" fontSize="10">~200ms</text>
        <text x="520" y="300" fill="rgba(255,255,255,0.6)" fontSize="10">~300ms</text>
        <text x="720" y="305" fill="rgba(255,255,255,0.6)" fontSize="10">~200ms</text>

        {/* Total latency box */}
        <rect x="250" y="550" width="300" height="70" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="3" rx="8" />
        <text x="400" y="575" textAnchor="middle" fill="#10b981" fontSize="15" fontWeight="bold">TOTAL PIPELINE LATENCY</text>
        <text x="400" y="600" textAnchor="middle" fill="#6ee7b7" fontSize="13">VAD (10ms) + ASR (200ms) + NLU (300ms) + Exec (200ms)</text>
        <text x="400" y="618" textAnchor="middle" fill="#10b981" fontSize="16" fontWeight="bold">= ~710ms median (target: &lt;1200ms)</text>

        {/* Hardware acceleration note */}
        <rect x="50" y="550" width="160" height="50" fill="rgba(139, 92, 246, 0.2)" stroke="#8b5cf6" strokeWidth="1" rx="6" />
        <text x="130" y="570" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontWeight="bold">Hardware Accel</text>
        <text x="130" y="585" textAnchor="middle" fill="#c4b5fd" fontSize="8">NNAPI • Core ML</text>
        <text x="130" y="596" textAnchor="middle" fill="#c4b5fd" fontSize="8">Vendor NPU/DSP</text>
      </svg>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-purple-400 mb-2">On-Device Processing</div>
          <div className="text-xs text-white/70">100% local inference. No cloud required for core voice interactions. Complete privacy.</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-green-400 mb-2">Sub-Second Latency</div>
          <div className="text-xs text-white/70">Median 710ms end-to-end. Hardware acceleration via NNAPI/Core ML for real-time feel.</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-sm font-semibold text-blue-400 mb-2">Streaming Architecture</div>
          <div className="text-xs text-white/70">VAD enables instant wake. Partial ASR results feed NLU. Action execution starts before TTS.</div>
        </div>
      </div>
    </div>
  );
}
