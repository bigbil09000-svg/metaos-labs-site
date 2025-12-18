export default function StorageAPIPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Storage API</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Read and write files in the user's METAOS storage.
      </p>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-8">
        <p className="text-sm text-blue-200">
          <strong>💡 Scoped Access:</strong> Use manifest scopes to limit storage paths your agent can access.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">storage.read()</h2>

      <p className="text-gray-300 mb-4">
        Read file contents from user's storage.
      </p>

      <h3 className="text-xl font-semibold mb-3">Parameters</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="text-left p-3 text-purple-400">Parameter</th>
              <th className="text-left p-3 text-purple-400">Type</th>
              <th className="text-left p-3 text-purple-400">Required</th>
              <th className="text-left p-3 text-purple-400">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>path</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">File path (metaos:// URI)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`const content = await tools.storage.read({
  path: "metaos://notes/travel/trip-plan.md"
});

// Returns:
{
  path: "metaos://notes/travel/trip-plan.md",
  content: "# Paris Trip\n\nFlight: AF123...",
  contentType: "text/markdown",
  size: 1024,
  lastModified: "2024-03-15T10:30:00Z"
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">storage.write()</h2>

      <p className="text-gray-300 mb-4">
        Write or update file contents in user's storage.
      </p>

      <h3 className="text-xl font-semibold mb-3">Parameters</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="text-left p-3 text-purple-400">Parameter</th>
              <th className="text-left p-3 text-purple-400">Type</th>
              <th className="text-left p-3 text-purple-400">Required</th>
              <th className="text-left p-3 text-purple-400">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>path</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">File path (metaos:// URI)</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>content</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">File content to write</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>contentType</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">MIME type (default: text/plain)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`await tools.storage.write({
  path: "metaos://notes/travel/packing-list.md",
  content: "# Packing List\\n- Passport\\n- Tickets\\n- Camera",
  contentType: "text/markdown"
});

// Returns:
{
  path: "metaos://notes/travel/packing-list.md",
  size: 56,
  lastModified: "2024-03-15T14:00:00Z"
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Path Scoping</h2>

      <p className="text-gray-300 mb-4">
        Limit your agent's storage access using manifest scopes:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`{
  "capabilities": ["storage.read", "storage.write"],
  "scopes": {
    "storage.read": ["metaos://notes/travel/*"],
    "storage.write": ["metaos://notes/travel/*"]
  }
}`}</code></pre>
      </div>

      <p className="text-gray-300 mb-6">
        With this scope, your agent can only access files under <code>metaos://notes/travel/</code>.
        Attempts to read/write other paths will throw <code>SCOPE_VIOLATION</code>.
      </p>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Complete Example</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`export async function handleIntent({ intent, context, tools }) {
  // Save a note
  if (intent.action === "save_note") {
    const { title, content } = intent.parameters;
    
    await tools.storage.write({
      path: \`metaos://notes/\${title}.md\`,
      content: content,
      contentType: "text/markdown"
    });

    return {
      type: "result",
      title: "✅ Note saved",
      description: \`Saved "\${title}"\`
    };
  }

  // List all notes
  if (intent.action === "list_notes") {
    const files = await tools.storage.list({
      path: "metaos://notes/"
    });

    return {
      type: "summary",
      title: "Your Notes",
      items: files.map(f => ({
        title: f.name,
        subtitle: f.lastModified
      }))
    };
  }

  // Read a note
  if (intent.action === "read_note") {
    const { name } = intent.parameters;
    
    const file = await tools.storage.read({
      path: \`metaos://notes/\${name}.md\`
    });

    return {
      type: "result",
      title: name,
      description: file.content
    };
  }
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Required Capabilities</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`{
  "capabilities": [
    "storage.read",   // for storage.read(), storage.list()
    "storage.write"   // for storage.write()
  ]
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Error Codes</h2>

      <div className="space-y-3">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">CAPABILITY_DENIED</code>
          <p className="text-sm text-gray-300 mt-2">
            User has not granted storage.read or storage.write capability.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">SCOPE_VIOLATION</code>
          <p className="text-sm text-gray-300 mt-2">
            Attempting to access path outside manifest scopes.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">FILE_NOT_FOUND</code>
          <p className="text-sm text-gray-300 mt-2">
            File does not exist at specified path.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">STORAGE_QUOTA_EXCEEDED</code>
          <p className="text-sm text-gray-300 mt-2">
            User's storage quota is full.
          </p>
        </div>
      </div>
    </div>
  );
}
