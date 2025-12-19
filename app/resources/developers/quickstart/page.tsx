export default function QuickstartPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Quickstart Guide</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Build and test your first METAOS agent in under 5 minutes.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Install the CLI</h2>
      
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>npm install -g @metaoslabs/cli</code></pre>
      </div>

      <p className="text-gray-300 mb-4">
        Or for local development, clone the repo and link:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`git clone https://github.com/metaoslabs/metaos-labs-site
cd metaos-labs-site/cli
npm link`}</code></pre>
      </div>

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
  "backendUrl": "http://localhost:4000",
  "agents": []
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. Start the Backend (Local Testing)</h2>

      <p className="text-gray-300 mb-4">
        In the backend directory, start the development server:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`cd metaos-labs-site/backend
npm run start:dev

# Backend starts on http://localhost:4000`}</code></pre>
      </div>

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

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Understanding the Flow</h2>

      <p className="text-gray-300 mb-6">
        Here's what happens when you run an agent:
      </p>

      <ol className="list-decimal list-inside text-gray-300 mb-6 space-y-3">
        <li>CLI sends HTTP POST to <code className="text-purple-400">/v1/tools/call</code></li>
        <li>Backend's Tool Gateway receives the request</li>
        <li>In demo mode (no auth), handles basic tools like <code className="text-purple-400">storage.write</code></li>
        <li>Returns result: <code className="text-purple-400">{`{status:'ok', result:{ok:true, path, bytes}}`}</code></li>
        <li>CLI displays formatted output card</li>
      </ol>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">🔧 Tool Gateway Architecture</h3>
        <p className="text-gray-300 text-sm mb-4">
          The Tool Gateway supports two modes:
        </p>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li><strong>Demo Mode:</strong> No authentication required, returns mock responses (perfect for testing)</li>
          <li><strong>Authenticated Mode:</strong> Full platform controls with agent verification, capability grants, policy evaluation, approvals, and audit logs</li>
        </ul>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Production Use</h2>

      <p className="text-gray-300 mb-4">
        For production, update your <code className="text-purple-400">metaos.json</code> to point to the live backend:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`{
  "backendUrl": "https://metaos-backend.onrender.com/v1",
  "agents": []
}`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        Authenticate with your API key (from dashboard) for full platform capabilities.
      </p>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">💡 Current Status & Roadmap</h3>
        <p className="text-gray-300 text-sm mb-4">
          The CLI and Tool Gateway are functional for basic testing. Coming soon:
        </p>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li><strong>More Tools:</strong> storage.read, web.search, web.fetch, terminal.exec, and more</li>
          <li><strong>Agent Registry:</strong> Publish and discover agents via the marketplace</li>
          <li><strong>Capability Grants:</strong> Fine-grained permission control per agent</li>
          <li><strong>Approval System:</strong> User confirmation for sensitive operations</li>
          <li><strong>Audit Logs:</strong> Track all agent actions for security and debugging</li>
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
