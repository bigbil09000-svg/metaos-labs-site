'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAgents, Agent } from '@/lib/use-agents';

interface InstalledAgent {
  agentId: string;
  installedAt: string;
  capabilities: {
    capability: string;
    granted: boolean;
  }[];
}

export default function MarketplacePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { listAgents, installAgent, getInstalledAgents, grantCapability, revokeCapability } = useAgents();
  
  const [agents, setAgents] = useState<Agent[]>([]);
  const [installedAgents, setInstalledAgents] = useState<InstalledAgent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);
  const [installing, setInstalling] = useState<string | null>(null);
  const [view, setView] = useState<'browse' | 'installed'>('browse');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    loadData();
  }, [isAuthenticated, router]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [agentsData, installedData] = await Promise.all([
        listAgents(),
        getInstalledAgents(),
      ]);
      setAgents(agentsData || []);
      setInstalledAgents(installedData || []);
    } catch (err) {
      console.error('Failed to load agents:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInstall = async (agentId: string) => {
    setInstalling(agentId);
    try {
      await installAgent(agentId);
      await loadData();
      alert('Agent installed successfully!');
    } catch (err: any) {
      alert(`Failed to install: ${err.message}`);
    } finally {
      setInstalling(null);
    }
  };

  const handleToggleCapability = async (agentId: string, capability: string, currentlyGranted: boolean) => {
    try {
      if (currentlyGranted) {
        await revokeCapability(agentId, capability);
      } else {
        await grantCapability(agentId, capability);
      }
      await loadData();
    } catch (err: any) {
      alert(`Failed to update capability: ${err.message}`);
    }
  };

  const isInstalled = (agentId: string) => {
    return installedAgents.some(ia => ia.agentId === agentId);
  };

  const getInstalledAgentInfo = (agentId: string) => {
    return installedAgents.find(ia => ia.agentId === agentId);
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white/70">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="glass border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-semibold text-lg">METAOS LABS</Link>
            <span className="text-white/40">|</span>
            <span className="text-white/70">Agent Marketplace</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-white/70 hover:text-white transition">
              Dashboard
            </Link>
            <div className="text-sm px-3 py-1 rounded-lg glass">
              {user?.email}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12">
        {/* Title & Tabs */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Agent Marketplace</h1>
          <p className="text-white/70 mb-6">Discover and install agents to extend your OS capabilities</p>
          
          <div className="flex gap-2">
            <button
              onClick={() => setView('browse')}
              className={`px-6 py-2 rounded-xl transition ${
                view === 'browse' 
                  ? 'bg-purple-600 text-white' 
                  : 'glass text-white/70 hover:text-white'
              }`}
            >
              Browse All ({agents.length})
            </button>
            <button
              onClick={() => setView('installed')}
              className={`px-6 py-2 rounded-xl transition ${
                view === 'installed' 
                  ? 'bg-purple-600 text-white' 
                  : 'glass text-white/70 hover:text-white'
              }`}
            >
              Installed ({installedAgents.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
            <p className="text-white/70">Loading agents...</p>
          </div>
        ) : (
          <>
            {/* Browse View */}
            {view === 'browse' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {agents.length === 0 ? (
                  <div className="col-span-full glass rounded-2xl p-12 text-center">
                    <div className="text-4xl mb-4">🤖</div>
                    <h3 className="text-xl font-semibold mb-2">No Agents Available</h3>
                    <p className="text-white/60">Check back soon or publish your own agent!</p>
                  </div>
                ) : (
                  agents.map((agent) => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      installed={isInstalled(agent.id)}
                      installing={installing === agent.id}
                      onInstall={() => handleInstall(agent.id)}
                      onClick={() => setSelectedAgent(agent)}
                    />
                  ))
                )}
              </div>
            )}

            {/* Installed View */}
            {view === 'installed' && (
              <div className="space-y-6">
                {installedAgents.length === 0 ? (
                  <div className="glass rounded-2xl p-12 text-center">
                    <div className="text-4xl mb-4">📦</div>
                    <h3 className="text-xl font-semibold mb-2">No Agents Installed</h3>
                    <p className="text-white/60 mb-6">Browse the marketplace to install your first agent</p>
                    <button
                      onClick={() => setView('browse')}
                      className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
                    >
                      Browse Agents
                    </button>
                  </div>
                ) : (
                  installedAgents.map((installedAgent) => {
                    const agent = agents.find(a => a.id === installedAgent.agentId);
                    if (!agent) return null;
                    
                    return (
                      <InstalledAgentCard
                        key={installedAgent.agentId}
                        agent={agent}
                        installedInfo={installedAgent}
                        onToggleCapability={handleToggleCapability}
                      />
                    );
                  })
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Agent Detail Modal */}
      {selectedAgent && (
        <AgentDetailModal
          agent={selectedAgent}
          installed={isInstalled(selectedAgent.id)}
          installedInfo={getInstalledAgentInfo(selectedAgent.id)}
          onClose={() => setSelectedAgent(null)}
          onInstall={() => handleInstall(selectedAgent.id)}
          onToggleCapability={handleToggleCapability}
        />
      )}
    </main>
  );
}

// Agent Card Component
function AgentCard({ 
  agent, 
  installed, 
  installing, 
  onInstall, 
  onClick 
}: { 
  agent: Agent; 
  installed: boolean; 
  installing: boolean; 
  onInstall: () => void; 
  onClick: () => void;
}) {
  return (
    <div className="glass rounded-2xl p-6 hover:bg-white/5 transition cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">🤖</div>
        {installed && (
          <span className="px-3 py-1 rounded-lg bg-green-600/20 text-green-400 text-xs font-medium">
            Installed
          </span>
        )}
      </div>
      
      <h3 className="text-xl font-semibold mb-2">{agent.manifest.name}</h3>
      <p className="text-sm text-white/60 mb-4 line-clamp-2">
        {agent.manifest.description || 'No description provided'}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {agent.manifest.capabilities.slice(0, 3).map((cap) => (
          <span key={cap} className="px-2 py-1 rounded-lg bg-purple-600/20 text-purple-300 text-xs">
            {cap}
          </span>
        ))}
        {agent.manifest.capabilities.length > 3 && (
          <span className="px-2 py-1 rounded-lg bg-white/10 text-white/60 text-xs">
            +{agent.manifest.capabilities.length - 3} more
          </span>
        )}
      </div>
      
      <div className="flex items-center justify-between text-xs text-white/40">
        <span>v{agent.manifest.version}</span>
        <span>{agent.manifest.capabilities.length} capabilities</span>
      </div>
      
      {!installed && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onInstall();
          }}
          disabled={installing}
          className="w-full mt-4 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition disabled:opacity-50"
        >
          {installing ? 'Installing...' : 'Install'}
        </button>
      )}
    </div>
  );
}

// Installed Agent Card Component
function InstalledAgentCard({
  agent,
  installedInfo,
  onToggleCapability,
}: {
  agent: Agent;
  installedInfo: InstalledAgent;
  onToggleCapability: (agentId: string, capability: string, granted: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="text-3xl">🤖</div>
          <div>
            <h3 className="text-xl font-semibold">{agent.manifest.name}</h3>
            <p className="text-sm text-white/60">v{agent.manifest.version}</p>
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition"
        >
          {expanded ? 'Hide' : 'Manage'} Capabilities
        </button>
      </div>

      {expanded && (
        <div className="mt-6 pt-6 border-t border-white/10">
          <h4 className="text-sm font-semibold mb-4 text-white/70">Capabilities</h4>
          <div className="space-y-3">
            {agent.manifest.capabilities.map((capability) => {
              const capInfo = installedInfo.capabilities?.find(c => c.capability === capability);
              const isGranted = capInfo?.granted || false;

              return (
                <div key={capability} className="flex items-center justify-between p-3 rounded-xl glass">
                  <div className="flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full ${isGranted ? 'bg-green-500' : 'bg-gray-500'}`} />
                    <span className="text-sm font-mono">{capability}</span>
                  </div>
                  <button
                    onClick={() => onToggleCapability(agent.id, capability, isGranted)}
                    className={`px-3 py-1 rounded-lg text-xs transition ${
                      isGranted
                        ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                        : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
                    }`}
                  >
                    {isGranted ? 'Revoke' : 'Grant'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Agent Detail Modal Component
function AgentDetailModal({
  agent,
  installed,
  installedInfo,
  onClose,
  onInstall,
  onToggleCapability,
}: {
  agent: Agent;
  installed: boolean;
  installedInfo?: InstalledAgent;
  onClose: () => void;
  onInstall: () => void;
  onToggleCapability: (agentId: string, capability: string, granted: boolean) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={onClose}>
      <div
        className="glass rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl">🤖</div>
            <div>
              <h2 className="text-2xl font-bold">{agent.manifest.name}</h2>
              <p className="text-white/60">v{agent.manifest.version} • {agent.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <p className="text-white/80 mb-6">
          {agent.manifest.description || 'No description provided'}
        </p>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Capabilities</h3>
          <div className="space-y-2">
            {agent.manifest.capabilities.map((capability) => {
              const capInfo = installedInfo?.capabilities?.find(c => c.capability === capability);
              const isGranted = capInfo?.granted || false;

              return (
                <div key={capability} className="flex items-center justify-between p-3 rounded-xl glass">
                  <span className="text-sm font-mono">{capability}</span>
                  {installed && (
                    <button
                      onClick={() => onToggleCapability(agent.id, capability, isGranted)}
                      className={`px-3 py-1 rounded-lg text-xs transition ${
                        isGranted
                          ? 'bg-green-600/20 text-green-400'
                          : 'bg-gray-600/20 text-gray-400'
                      }`}
                    >
                      {isGranted ? '✓ Granted' : 'Not Granted'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {!installed && (
          <button
            onClick={onInstall}
            className="w-full px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition font-semibold"
          >
            Install Agent
          </button>
        )}
      </div>
    </div>
  );
}
