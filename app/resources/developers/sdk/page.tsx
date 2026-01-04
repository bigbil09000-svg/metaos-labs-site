export default function SDKPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Agent Runtime & SDK</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Learn how the METAOS Agent Runtime executes your code and provides access to OS capabilities.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Runtime Architecture</h2>
      
      <p className="text-gray-300 mb-6">
        The Agent Runtime is a secure execution environment that:
      </p>

      <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
        <li><strong>Isolates agent code</strong> - Each agent runs in a sandboxed environment</li>
        <li><strong>Enforces permissions</strong> - Only granted capabilities are accessible</li>
        <li><strong>Manages lifecycle</strong> - Handles initialization, execution, and cleanup</li>
        <li><strong>Provides tool APIs</strong> - Standard interfaces for storage, calendar, messages, etc.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Agent Entry Point</h2>

      <p className="text-gray-300 mb-4">
        Every agent must export a <code className="text-purple-400">handleIntent</code> function:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`export async function handleIntent(intent, context, tools) {
  // Your agent logic here
  // Return a response card or perform actions
}

export const intents = ["save_note", "list_notes"];`}</code></pre>
      </div>

      <h3 className="text-xl font-semibold mt-6 mb-3">Parameters</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h4 className="font-semibold mb-2 text-purple-400">intent: string</h4>
          <p className="text-gray-300 text-sm">
            The user's action request (e.g., "save_note", "schedule_meeting"). Must match one of your declared intents.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h4 className="font-semibold mb-2 text-purple-400">context: object</h4>
          <p className="text-gray-300 text-sm mb-2">
            User input and session data:
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3 text-xs">
            <code>{`{
  text: "User's natural language input",
  params: { /* Extracted parameters */ },
  userId: "user-123",
  timestamp: 1702994400000
}`}</code>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h4 className="font-semibold mb-2 text-purple-400">tools: object</h4>
          <p className="text-gray-300 text-sm">
            API for calling OS capabilities (only tools you've been granted access to).
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Available Tools</h2>

      <p className="text-gray-300 mb-4">
        The <code className="text-purple-400">tools</code> object provides these APIs (when granted):
      </p>

      <div className="grid grid-cols-1 gap-4 mb-8">
        <a href="/resources/developers/api/storage" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">💾 tools.storage</h3>
          <p className="text-gray-400 text-sm">Read, write, and search user's local storage</p>
        </a>
        <a href="/resources/developers/api/calendar" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">📅 tools.calendar</h3>
          <p className="text-gray-400 text-sm">List events, create meetings, check availability</p>
        </a>
        <a href="/resources/developers/api/messages" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">💬 tools.messages</h3>
          <p className="text-gray-400 text-sm">Send texts, emails, and notifications</p>
        </a>
        <a href="/resources/developers/api/contacts" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">👥 tools.contacts</h3>
          <p className="text-gray-400 text-sm">Search and read contact information</p>
        </a>
        <a href="/resources/developers/api/approval" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">✋ tools.approval</h3>
          <p className="text-gray-400 text-sm">Request explicit user confirmation for sensitive actions</p>
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Example Agent</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`// Note-taking agent
export async function handleIntent(intent, context, tools) {
  if (intent === "save_note") {
    const timestamp = new Date().toISOString();
    const path = \`metaos://notes/\${timestamp}.md\`;
    
    await tools.storage.write({
      path,
      content: context.text
    });

    return {
      type: "result",
      title: "Note saved",
      body: \`Saved "\${context.text.substring(0, 50)}..."\`,
      actions: [
        { label: "View all notes", intent: "list_notes" }
      ]
    };
  }

  if (intent === "list_notes") {
    const notes = await tools.storage.list({
      path: "metaos://notes/*"
    });

    return {
      type: "list",
      title: "Your Notes",
      items: notes.map(note => ({
        title: note.name,
        subtitle: new Date(note.created).toLocaleDateString(),
        action: { intent: "view_note", params: { id: note.id } }
      }))
    };
  }

  return {
    type: "error",
    title: "Unknown intent",
    body: \`I don't know how to "\${intent}"\`
  };
}

export const intents = ["save_note", "list_notes", "view_note"];`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Error Handling</h2>

      <p className="text-gray-300 mb-4">
        The runtime catches errors and displays them to users. You can also return explicit error cards:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`try {
  await tools.storage.write({ path, content });
} catch (error) {
  return {
    type: "error",
    title: "Failed to save note",
    body: error.message
  };
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Current Implementation Status</h2>

      <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-green-400">✅ Production-Ready Features</h3>
        <p className="text-gray-300 text-sm mb-4">
          The platform includes zero-trust security and full agent lifecycle:
        </p>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li><strong>Authentication:</strong> JWT tokens required for all API calls</li>
          <li><strong>Zero-Trust Gateway:</strong> 4-step validation (installation → capability → policy → audit)</li>
          <li><strong>Agent Marketplace:</strong> Browse, install, and manage agents via dashboard</li>
          <li><strong>Capability Grants:</strong> Fine-grained permission control per agent</li>
          <li><strong>Policy Engine:</strong> ALLOW/DENY/REQUIRE_APPROVAL decisions</li>
          <li><strong>Audit Logs:</strong> Full action tracking with metadata and outcomes</li>
        </ul>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Next Steps</h2>

      <div className="grid grid-cols-1 gap-4">
        <a href="/resources/developers/quickstart" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">🚀 Try the CLI</h3>
          <p className="text-gray-400 text-sm">Install the CLI and test your first agent locally</p>
        </a>
        <a href="/resources/developers/manifest" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">📋 Manifest Specification</h3>
          <p className="text-gray-400 text-sm">Learn how to declare capabilities and metadata</p>
        </a>
        <a href="/resources/developers/cards" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">🎨 Response Cards</h3>
          <p className="text-gray-400 text-sm">Design rich UI responses for your agents</p>
        </a>
      </div>
    </div>
  );
}
