export default function DevelopersPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">METAOS Developer SDK</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Build agents that plug into the METAOS platform through a safe, permissioned tool layer.
      </p>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">What is the METAOS SDK?</h2>
        <p className="text-gray-300">
          The METAOS Developer SDK enables you to create <strong>agents</strong> (autonomous abilities) 
          that users can install and grant permissions to. Agents can read calendars, send messages, 
          manage notes, and more—all with explicit user consent and zero-trust security.
        </p>
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6">SDK Components</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-gray-900 border border-purple-500/20 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">📋 Agent Manifest</h3>
          <p className="text-gray-300 text-sm">
            Declares your agent's identity, required capabilities, and permission scopes.
          </p>
          <a href="/resources/developers/manifest" className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block">
            Learn more →
          </a>
        </div>

        <div className="bg-gray-900 border border-purple-500/20 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">⚙️ Agent Runtime</h3>
          <p className="text-gray-300 text-sm">
            Executes your agent logic and provides a standard API to call OS tools.
          </p>
          <a href="/resources/developers/sdk" className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block">
            Learn more →
          </a>
        </div>

        <div className="bg-gray-900 border border-purple-500/20 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">🛠️ Development Tools</h3>
          <p className="text-gray-300 text-sm">
            CLI for scaffolding, testing, and packaging agents. Includes local simulator.
          </p>
          <a href="/resources/developers/quickstart" className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block">
            Get started →
          </a>
        </div>

        <div className="bg-gray-900 border border-purple-500/20 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-purple-400">🎨 UI Cards</h3>
          <p className="text-gray-300 text-sm">
            Return rich UI components that render inside the METAOS feed with suggestions and actions.
          </p>
          <a href="/resources/developers/cards" className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block">
            View schema →
          </a>
        </div>
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6">Quick Example</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-6 mb-8">
        <pre className="text-sm text-gray-300 overflow-x-auto">
{`// manifest.json
{
  "id": "com.example.meeting-scheduler",
  "name": "Meeting Scheduler",
  "version": "1.0.0",
  "capabilities": [
    "calendar.read",
    "calendar.write",
    "messages.send"
  ]
}

// agent.js
export async function handleIntent(intent, context) {
  if (intent === "schedule_meeting") {
    // Check calendar availability
    const events = await tools.calendar.listEvents({
      start: context.date,
      end: context.date
    });
    
    // Request approval to send invite
    const approved = await tools.approval.request({
      action: "Send meeting invite",
      preview: {
        to: context.attendees,
        subject: context.topic
      }
    });
    
    if (approved) {
      await tools.messages.send({
        to: context.attendees,
        subject: \`Meeting: \${context.topic}\`
      });
      
      return {
        type: "result",
        title: "Meeting scheduled",
        body: \`Invite sent to \${context.attendees.length} people\`
      };
    }
  }
}`}
        </pre>
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6">Next Steps</h2>

      <div className="grid grid-cols-1 gap-4 mb-12">
        <a 
          href="/resources/developers/quickstart" 
          className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg p-6 block transition-colors"
        >
          <h3 className="text-xl font-semibold mb-2">📚 Quickstart Guide</h3>
          <p className="text-purple-100 text-sm">Build your first agent in 5 minutes</p>
        </a>

        <a 
          href="/resources/developers/api" 
          className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 block transition-colors"
        >
          <h3 className="text-xl font-semibold mb-2">📖 API Reference</h3>
          <p className="text-gray-300 text-sm">Complete documentation for all tools and capabilities</p>
        </a>

        <a 
          href="/resources/developers/examples" 
          className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 block transition-colors"
        >
          <h3 className="text-xl font-semibold mb-2">💡 Example Agents</h3>
          <p className="text-gray-300 text-sm">Learn from real-world agent implementations</p>
        </a>
      </div>

      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-yellow-400">⚠️ Early Access</h3>
        <p className="text-gray-300 text-sm">
          The METAOS SDK is currently in early access. APIs may change before general availability.
          Join our developer community to stay updated.
        </p>
      </div>
    </div>
  );
}
