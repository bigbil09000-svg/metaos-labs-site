export default function ManifestPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Agent Manifest Specification</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        The manifest file declares your agent's identity, capabilities, and permission scopes.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Complete Example</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-8">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`{
  "id": "com.metaoslabs.agent.travel",
  "name": "Travel Agent",
  "version": "0.1.0",
  "description": "AI-powered travel planning assistant that helps you book flights, hotels, and activities",
  
  "capabilities": [
    "calendar.read",
    "calendar.write",
    "messages.send",
    "storage.write",
    "contacts.read"
  ],
  
  "scopes": {
    "storage.write": ["metaos://notes/travel/*"],
    "network.fetch": ["https://api.example.com/*"]
  },
  
  "author": "METAOS LABS",
  "homepage": "https://metaoslabs.com/agents/travel",
  "repository": "https://github.com/metaoslabs/travel-agent",
  "license": "MIT",
  
  "icon": "https://metaoslabs.com/icons/travel-agent.png",
  
  "privacy": {
    "dataCollection": [
      "Calendar events",
      "Travel preferences",
      "Contact information"
    ],
    "dataRetention": "30 days",
    "dataSharing": "Never shared with third parties"
  }
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Field Reference</h2>

      <div className="space-y-6">
        {/* ID */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-400">id</h3>
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">Required</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Unique identifier for your agent using reverse domain notation.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">"id": "com.yourcompany.agent.name"</code>
          </div>
        </div>

        {/* Name */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-400">name</h3>
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">Required</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Human-readable name displayed to users.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">"name": "Travel Agent"</code>
          </div>
        </div>

        {/* Version */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-400">version</h3>
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">Required</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Semantic version number (major.minor.patch).
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">"version": "1.2.3"</code>
          </div>
        </div>

        {/* Capabilities */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-400">capabilities</h3>
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">Required</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Array of OS capabilities your agent requires. Users must explicitly grant these permissions.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3 mb-3">
            <code className="text-sm text-gray-300">{`"capabilities": [
  "calendar.read",
  "calendar.write",
  "messages.send"
]`}</code>
          </div>
          <p className="text-gray-400 text-xs">
            Available capabilities: calendar.read, calendar.write, messages.read, messages.send, 
            contacts.read, storage.read, storage.write, network.fetch
          </p>
        </div>

        {/* Scopes */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-400">scopes</h3>
            <span className="text-xs bg-gray-500/20 text-gray-400 px-2 py-1 rounded">Optional</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Limit capabilities to specific paths or patterns.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">{`"scopes": {
  "storage.write": ["metaos://notes/travel/*"],
  "network.fetch": ["https://api.example.com/*"]
}`}</code>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-400">privacy</h3>
            <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">Recommended</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            Privacy policy information shown to users before installation.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">{`"privacy": {
  "dataCollection": ["Calendar events", "Contacts"],
  "dataRetention": "30 days",
  "dataSharing": "Never shared"
}`}</code>
          </div>
        </div>
      </div>

      <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold mb-2 text-purple-400">✨ Best Practices</h3>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li>Request only the minimum capabilities needed</li>
          <li>Use scopes to limit access to specific paths</li>
          <li>Provide clear privacy information</li>
          <li>Follow semantic versioning for updates</li>
          <li>Include a descriptive icon (512x512 PNG recommended)</li>
        </ul>
      </div>
    </div>
  );
}
