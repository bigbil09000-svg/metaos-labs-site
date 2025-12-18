export default function APIOverviewPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">API Reference</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Complete reference for all METAOS tools and capabilities.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Core Concepts</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-purple-400">Intent</h3>
          <p className="text-gray-300 text-sm">
            User goal or action request (e.g., "schedule meeting", "send message")
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-purple-400">Context</h3>
          <p className="text-gray-300 text-sm">
            Current state including time, location, and recent activity
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-purple-400">Tool</h3>
          <p className="text-gray-300 text-sm">
            OS capability callable by agents (calendar, messages, etc.)
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-purple-400">Capability</h3>
          <p className="text-gray-300 text-sm">
            Permission to call a specific tool, granted by user
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-purple-400">Approval</h3>
          <p className="text-gray-300 text-sm">
            User confirmation required for sensitive operations
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-purple-400">Card</h3>
          <p className="text-gray-300 text-sm">
            UI payload returned by agent to display results
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Available Tools</h2>

      <div className="space-y-4">
        <a href="/resources/developers/api/messages" className="block bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold">Messages</h3>
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">messages.*</span>
          </div>
          <p className="text-gray-400 text-sm mb-3">
            List, send, and manage messages
          </p>
          <div className="flex gap-2">
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">messages.list()</span>
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">messages.send()</span>
          </div>
        </a>

        <a href="/resources/developers/api/calendar" className="block bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold">Calendar</h3>
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">calendar.*</span>
          </div>
          <p className="text-gray-400 text-sm mb-3">
            Read and create calendar events
          </p>
          <div className="flex gap-2">
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">calendar.listEvents()</span>
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">calendar.createEvent()</span>
          </div>
        </a>

        <a href="/resources/developers/api/contacts" className="block bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold">Contacts</h3>
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">contacts.*</span>
          </div>
          <p className="text-gray-400 text-sm mb-3">
            Search and access contact information
          </p>
          <div className="flex gap-2">
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">contacts.search()</span>
          </div>
        </a>

        <a href="/resources/developers/api/storage" className="block bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold">Storage</h3>
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">storage.*</span>
          </div>
          <p className="text-gray-400 text-sm mb-3">
            Read and write files/notes in user's storage
          </p>
          <div className="flex gap-2">
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">storage.read()</span>
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">storage.write()</span>
          </div>
        </a>

        <a href="/resources/developers/api/approval" className="block bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-6 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold">Approval</h3>
            <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">approval.*</span>
          </div>
          <p className="text-gray-400 text-sm mb-3">
            Request user confirmation for sensitive actions
          </p>
          <div className="flex gap-2">
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">approval.request()</span>
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">approval.result()</span>
          </div>
        </a>
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">📅 Coming Soon</h3>
        <p className="text-gray-300 text-sm mb-3">
          Additional tools in development:
        </p>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
          <li><strong>audio.*</strong> - Voice transcription and text-to-speech</li>
          <li><strong>vision.*</strong> - Document scanning and image analysis</li>
          <li><strong>location.*</strong> - Geolocation services</li>
          <li><strong>device.*</strong> - Hardware integration (camera, sensors)</li>
        </ul>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Error Handling</h2>

      <p className="text-gray-300 mb-4">
        All tool calls may throw standard errors. Always handle these in your agent:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`try {
  await tools.messages.send({ to: "user@example.com", subject: "Hello" });
} catch (error) {
  if (error.code === "CAPABILITY_DENIED") {
    return { type: "error", title: "Permission denied" };
  }
  if (error.code === "APPROVAL_REQUIRED") {
    return { type: "error", title: "Please approve this action first" };
  }
}`}</code></pre>
      </div>

      <a href="/resources/developers/errors" className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors">
        View Complete Error Reference →
      </a>
    </div>
  );
}
