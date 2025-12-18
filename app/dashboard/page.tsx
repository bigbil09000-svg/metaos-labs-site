'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useAgents } from '@/lib/use-agents';
import { useTools } from '@/lib/use-tools';
import { useApprovals } from '@/lib/use-approvals';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const { listAgents, installAgent, grantCapability } = useAgents();
  const { callTool } = useTools();
  const { approvals, approveAction, denyAction } = useApprovals();
  const router = useRouter();

  const [agents, setAgents] = useState<any[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Load agents
    listAgents().then(setAgents).catch(console.error);
  }, [isAuthenticated]);

  const handleInstallAgent = async (agentId: string) => {
    try {
      await installAgent(agentId);
      alert('Agent installed! Now grant capabilities.');
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleGrantCapability = async (agentId: string, capability: string) => {
    try {
      await grantCapability(agentId, capability);
      alert(`Granted capability: ${capability}`);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleCallTool = async () => {
    if (!selectedAgent) {
      alert('Select an agent first');
      return;
    }

    try {
      const response = await callTool({
        agent_id: selectedAgent,
        capability: 'calendar.read',
        tool: 'calendar.listEvents',
        args: {},
      });

      if (response.status === 'ok') {
        alert('Success: ' + JSON.stringify(response.result));
      } else if (response.status === 'approval_required') {
        alert('Approval required! Check approvals tab.');
      } else {
        alert('Denied: ' + response.reason);
      }
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">METAOS Dashboard</h1>
            <p className="text-gray-400 mt-1">
              Welcome, {user?.email}
            </p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Agents */}
          <div className="bg-gray-900/50 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Available Agents</h2>
            <div className="space-y-3">
              {agents.length === 0 ? (
                <p className="text-gray-400">No agents published yet</p>
              ) : (
                agents.map((agent) => (
                  <div
                    key={agent.id}
                    className="bg-black/50 border border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold">{agent.manifest.name}</h3>
                        <p className="text-sm text-gray-400">
                          {agent.manifest.id}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedAgent(agent.id)}
                        className={`px-3 py-1 rounded text-sm ${
                          selectedAgent === agent.id
                            ? 'bg-blue-600'
                            : 'bg-gray-700'
                        }`}
                      >
                        Select
                      </button>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => handleInstallAgent(agent.id)}
                        className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
                      >
                        Install
                      </button>
                      {agent.manifest.capabilities.map((cap: string) => (
                        <button
                          key={cap}
                          onClick={() => handleGrantCapability(agent.id, cap)}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
                        >
                          Grant {cap}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {selectedAgent && (
              <button
                onClick={handleCallTool}
                className="w-full mt-4 px-4 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium"
              >
                Test Tool Call
              </button>
            )}
          </div>

          {/* Approvals */}
          <div className="bg-gray-900/50 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">
              Pending Approvals ({approvals.length})
            </h2>
            <div className="space-y-3">
              {approvals.length === 0 ? (
                <p className="text-gray-400">No pending approvals</p>
              ) : (
                approvals.map((approval) => (
                  <div
                    key={approval.id}
                    className="bg-black/50 border border-yellow-500/50 rounded-lg p-4"
                  >
                    <h3 className="font-bold mb-1">{approval.action}</h3>
                    <p className="text-sm text-gray-400 mb-1">
                      Agent: {approval.agentId}
                    </p>
                    <p className="text-sm text-gray-400 mb-3">
                      {JSON.stringify(approval.details)}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => approveAction(approval.id)}
                        className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => denyAction(approval.id)}
                        className="flex-1 px-3 py-2 bg-red-600 hover:bg-red-700 rounded"
                      >
                        Deny
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-gray-900/50 backdrop-blur-xl border border-blue-500/20 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-blue-400">
              {agents.length}
            </div>
            <div className="text-sm text-gray-400 mt-1">Agents</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-xl border border-blue-500/20 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-yellow-400">
              {approvals.length}
            </div>
            <div className="text-sm text-gray-400 mt-1">Pending</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-xl border border-blue-500/20 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-green-400">
              {selectedAgent ? '1' : '0'}
            </div>
            <div className="text-sm text-gray-400 mt-1">Selected</div>
          </div>
        </div>
      </div>
    </div>
  );
}
