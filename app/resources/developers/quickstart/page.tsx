export default function QuickstartPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Quickstart Guide</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Build and test your first METAOS agent in under 5 minutes.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Install the CLI</h2>
      
      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-4">
        <p className="text-yellow-200 text-sm">
          ⚠️ <strong>Not yet published to npm.</strong> Use local development setup below.
        </p>
      </div>

      <p className="text-gray-300 mb-4">
        Clone the repository and link the CLI globally:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`git clone https://github.com/BilBillions/metaos-labs-site
cd metaos-labs-site/cli
npm install
npm link`}</code></pre>
      </div>

      <p className="text-gray-300 text-sm mb-6">
        This makes the <code className="text-purple-400">metaos</code> command available globally on your system.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. Initialize Your Project</h2>
      
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`mkdir my-agent && cd my-agent
metaos init`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        This creates a <code className="text-purple-400">metaos.json</code> configuration file:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`{
  "backendUrl": "http://localhost:3001",
  "authToken": null,
  "agents": []
}`}</code></pre>
      </div>

      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-6">
        <p className="text-yellow-200 text-sm">
          💡 <strong>Add your JWT token:</strong> Get it from <code>/v1/auth/signup</code> or login, then add to <code>authToken</code>
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. Start the Backend (Local Testing)</h2>

      <p className="text-gray-300 mb-4">
        In the backend directory, start the development server:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`cd metaos-labs-site/backend
pnpm install
pnpm prisma:generate
pnpm start:dev

# Backend starts on http://localhost:3001/v1`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6 text-sm">
        <strong>Note:</strong> Requires PostgreSQL with pgvector. Configure <code className="text-purple-400">backend/.env</code> first.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Test Your First Agent</h2>

      <p className="text-gray-300 mb-4">
        Run an agent with the CLI. The backend currently supports <code className="text-purple-400">storage.write</code> for demo purposes:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`metaos agent run travel --intent notes.write "Trip to Paris - remember Eiffel Tower"

# Output:
# 🤖 Running agent: travel
# 📝 Intent: notes.write
# 📦 Args: Trip to Paris - remember Eiffel Tower
# 
# ┌─────────────────────────────────────┐
# │  ✅ Saved to notes                  │
# │  📁 Path: metaos://notes/travel...  │
# │  📊 Size: 43 bytes                  │
# └─────────────────────────────────────┘`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Understanding the Zero-Trust Flow</h2>

      <p className="text-gray-300 mb-6">
        Here's what happens when you run an agent:
      </p>

      <ol className="list-decimal list-inside text-gray-300 mb-6 space-y-3">
        <li>CLI sends HTTP POST to <code className="text-purple-400">/v1/tools/call</code> with JWT token</li>
        <li>Tool Gateway validates: Agent installed → Capability granted → Policy check</li>
        <li>Policy decides: ALLOW (read ops), REQUIRE_APPROVAL (writes), or DENY (dangerous)</li>
        <li>If allowed, executes tool and logs to audit table</li>
        <li>Returns result: <code className="text-purple-400">{`{success:true, data:{...}}`}</code></li>
        <li>CLI displays formatted output card</li>
      </ol>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">🔧 Zero-Trust Tool Gateway</h3>
        <p className="text-gray-300 text-sm mb-4">
          Every tool call flows through a 4-step validation pipeline:
        </p>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li><strong>1. Agent Installation Check:</strong> Is the agent installed for this user?</li>
          <li><strong>2. Capability Grant Check:</strong> Has the user granted this specific capability?</li>
          <li><strong>3. Policy Evaluation:</strong> Does the policy engine allow/deny/require approval?</li>
          <li><strong>4. Audit Logging:</strong> Every action logged with success/failure and metadata</li>
        </ul>
        <p className="text-gray-400 text-xs mt-3">
          <strong>Currently tested:</strong> 37 tests passing, 65%+ coverage on core services
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Production Use</h2>

      <p className="text-gray-300 mb-4">
        For production, update your <code className="text-purple-400">metaos.json</code> to point to the live backend:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`{
  "backendUrl": "https://metaos-backend.onrender.com/v1",
  "authToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "agents": []
}`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        Get your JWT token from <code className="text-purple-400">/v1/auth/login</code> or the dashboard.
      </p>

      <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-green-400">✅ What's Working Now</h3>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li><strong>Agent Marketplace:</strong> Browse, install, and manage agents via UI</li>
          <li><strong>Capability Grants:</strong> Fine-grained permission control per agent (grant/revoke)</li>
          <li><strong>Zero-Trust Gateway:</strong> Policy evaluation with approval system</li>
          <li><strong>Audit Logs:</strong> Every action logged to database with full metadata</li>
          <li><strong>Real Embeddings:</strong> HuggingFace semantic search (no mocks!)</li>
          <li><strong>Test Coverage:</strong> 37 tests passing, 65%+ coverage</li>
        </ul>
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">🚧 Coming Soon</h3>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li><strong>More Tools:</strong> web.search, calendar.create, email.send, terminal.exec</li>
          <li><strong>Approval UI:</strong> Visual dashboard for pending approvals</li>
          <li><strong>Agent Analytics:</strong> Usage metrics and API call tracking</li>
          <li><strong>Voice Interface:</strong> Speech-to-text integration</li>
        </ul>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Next Steps</h2>

      <div className="grid grid-cols-1 gap-4">
        <a href="/resources/developers/examples" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">📚 View Example Agents</h3>
          <p className="text-gray-400 text-sm">Travel planner, meeting scheduler, and more</p>
        </a>
        <a href="/resources/developers/api" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">📖 Explore Tool APIs</h3>
          <p className="text-gray-400 text-sm">Calendar, messages, contacts, storage, and more</p>
        </a>
        <a href="/resources/developers/manifest" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">📋 Manifest Specification</h3>
          <p className="text-gray-400 text-sm">Complete reference for agent metadata</p>
        </a>
      </div>
    </div>
  );
}
