export default function QuickstartPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Quickstart Guide</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Build and test your first METAOS agent in under 5 minutes.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Install the CLI</h2>
      
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>npm install -g @metaos/cli</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. Create a New Agent</h2>
      
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`metaos create my-agent
cd my-agent`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        This scaffolds a new agent project with the following structure:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`my-agent/
├── manifest.json    # Agent metadata & capabilities
├── agent.js         # Main agent logic
├── test/           # Test files
└── package.json    # Dependencies`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. Define Your Manifest</h2>

      <p className="text-gray-300 mb-4">
        Edit <code className="text-purple-400">manifest.json</code> to declare your agent's identity and required capabilities:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`{
  "id": "com.example.note-taker",
  "name": "Smart Note Taker",
  "version": "0.1.0",
  "description": "Automatically captures and organizes notes",
  "capabilities": [
    "storage.write",
    "storage.read"
  ],
  "scopes": {
    "storage.write": ["metaos://notes/*"]
  }
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Implement Agent Logic</h2>

      <p className="text-gray-300 mb-4">
        Edit <code className="text-purple-400">agent.js</code> to handle user intents:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`export async function handleIntent(intent, context, tools) {
  if (intent === "save_note") {
    // Save note to storage
    await tools.storage.write({
      path: "metaos://notes/" + Date.now() + ".md",
      content: context.text
    });

    // Return success card
    return {
      type: "result",
      title: "Note saved",
      body: \`Saved "\${context.text.substring(0, 50)}..."\`
    };
  }

  if (intent === "list_notes") {
    // Read all notes
    const notes = await tools.storage.read({
      path: "metaos://notes/*"
    });

    return {
      type: "summary",
      title: "Your Notes",
      body: \`You have \${notes.length} notes\`,
      actions: [
        { label: "View all", intent: "notes.viewAll" }
      ]
    };
  }
}

export const intents = ["save_note", "list_notes"];`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Test Locally</h2>

      <p className="text-gray-300 mb-4">
        Run your agent in the local simulator:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`metaos dev

# In another terminal, trigger intents:
metaos test save_note --text "Remember to buy milk"`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        The simulator provides:
      </p>

      <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
        <li>Fake tool implementations (no real data modified)</li>
        <li>Mock user context</li>
        <li>Approval flow preview</li>
        <li>Trace logging (intent → tools → response)</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Package & Publish</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300"><code>{`metaos build
metaos publish`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        This creates a signed package and submits it to the METAOS agent registry.
      </p>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">💡 What Happens Next?</h3>
        <p className="text-gray-300 text-sm mb-4">
          After publishing:
        </p>
        <ol className="list-decimal list-inside text-gray-300 text-sm space-y-2">
          <li>METAOS reviews your agent (privacy, permissions, content policy)</li>
          <li>Once approved, users can discover and install your agent</li>
          <li>Users explicitly grant capabilities (storage.write, etc.)</li>
          <li>Your agent runs securely in their personal OS</li>
        </ol>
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
