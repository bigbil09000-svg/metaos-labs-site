export default function CardsPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">UI Cards Schema</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Standardized UI payloads returned by agents to display results.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Card Types</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <a href="#summary" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 transition-colors">
          <h3 className="font-semibold mb-1 text-purple-400">Summary</h3>
          <p className="text-gray-400 text-sm">Display list of items</p>
        </a>
        <a href="#suggestion" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 transition-colors">
          <h3 className="font-semibold mb-1 text-purple-400">Suggestion</h3>
          <p className="text-gray-400 text-sm">Offer actionable choices</p>
        </a>
        <a href="#approval" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 transition-colors">
          <h3 className="font-semibold mb-1 text-yellow-400">Approval</h3>
          <p className="text-gray-400 text-sm">Request user confirmation</p>
        </a>
        <a href="#progress" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 transition-colors">
          <h3 className="font-semibold mb-1 text-blue-400">Progress</h3>
          <p className="text-gray-400 text-sm">Show ongoing operation</p>
        </a>
        <a href="#result" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 transition-colors">
          <h3 className="font-semibold mb-1 text-green-400">Result</h3>
          <p className="text-gray-400 text-sm">Confirm completion</p>
        </a>
        <a href="#error" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 transition-colors">
          <h3 className="font-semibold mb-1 text-red-400">Error</h3>
          <p className="text-gray-400 text-sm">Display failure message</p>
        </a>
      </div>

      {/* SUMMARY CARD */}
      <h2 id="summary" className="text-2xl font-semibold mt-12 mb-4">Summary Card</h2>
      <p className="text-gray-300 mb-4">Display a list of items (messages, events, contacts, etc.)</p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`return {
  type: "summary",
  title: "Your Meetings This Week",
  items: [
    {
      title: "Team Standup",
      subtitle: "Today at 9:00 AM",
      metadata: "Conference Room A",
      icon: "📅"
    },
    {
      title: "Product Review",
      subtitle: "Friday at 2:00 PM",
      metadata: "3 attendees",
      icon: "📅"
    }
  ],
  footer: "2 events found"
};`}</code></pre>
      </div>

      <h3 className="text-xl font-semibold mb-3">Schema</h3>
      <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden mb-8">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="text-left p-3 text-purple-400">Field</th>
              <th className="text-left p-3 text-purple-400">Type</th>
              <th className="text-left p-3 text-purple-400">Required</th>
              <th className="text-left p-3 text-purple-400">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>type</code></td>
              <td className="p-3">"summary"</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Card type identifier</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>title</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Card heading</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>items</code></td>
              <td className="p-3">array</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">List items (title, subtitle, metadata, icon)</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>footer</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">Bottom text (e.g., result count)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SUGGESTION CARD */}
      <h2 id="suggestion" className="text-2xl font-semibold mt-12 mb-4">Suggestion Card</h2>
      <p className="text-gray-300 mb-4">Offer actionable suggestions or choices</p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`return {
  type: "suggestion",
  title: "Schedule meeting?",
  description: "I found an available slot on Friday at 2pm",
  actions: [
    {
      label: "Schedule it",
      action: "create_event",
      params: { start: "2024-03-22T14:00:00Z" }
    },
    {
      label: "Find another time",
      action: "search_availability"
    },
    {
      label: "Cancel",
      action: "cancel"
    }
  ]
};`}</code></pre>
      </div>

      {/* APPROVAL CARD */}
      <h2 id="approval" className="text-2xl font-semibold mt-12 mb-4">Approval Card</h2>
      <p className="text-gray-300 mb-4">Request user confirmation (rarely returned directly - use approval.request() instead)</p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`// Usually handled by approval.request() API
// But you can return manually:
return {
  type: "approval",
  title: "Send message to team@company.com?",
  description: "This will send the Q4 report to 3 recipients",
  details: {
    to: ["alice@co.com", "bob@co.com", "carol@co.com"],
    subject: "Q4 2024 Report",
    preview: "Attached is the quarterly report..."
  },
  approveLabel: "Send",
  denyLabel: "Cancel"
};`}</code></pre>
      </div>

      {/* PROGRESS CARD */}
      <h2 id="progress" className="text-2xl font-semibold mt-12 mb-4">Progress Card</h2>
      <p className="text-gray-300 mb-4">Show ongoing operation with progress indicator</p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`return {
  type: "progress",
  title: "Analyzing calendar...",
  description: "Finding available meeting times",
  progress: 45,  // 0-100
  status: "Processing 3 of 7 calendars"
};`}</code></pre>
      </div>

      {/* RESULT CARD */}
      <h2 id="result" className="text-2xl font-semibold mt-12 mb-4">Result Card</h2>
      <p className="text-gray-300 mb-4">Confirm successful completion</p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`return {
  type: "result",
  title: "✅ Meeting scheduled",
  description: "Created 'Product Review' for Friday at 2pm",
  details: {
    event: "Product Review",
    time: "Friday, March 22 at 2:00 PM",
    attendees: "3 people invited"
  },
  action: {
    label: "View in Calendar",
    url: "metaos://calendar/event/evt_abc123"
  }
};`}</code></pre>
      </div>

      {/* ERROR CARD */}
      <h2 id="error" className="text-2xl font-semibold mt-12 mb-4">Error Card</h2>
      <p className="text-gray-300 mb-4">Display error message with optional recovery action</p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`return {
  type: "error",
  title: "Permission denied",
  description: "This agent needs calendar access to schedule meetings",
  errorCode: "CAPABILITY_DENIED",
  action: {
    label: "Grant Permission",
    url: "metaos://settings/capabilities"
  }
};`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Deep Links</h2>

      <p className="text-gray-300 mb-4">
        Use <code>metaos://</code> URLs in action buttons to link to OS features:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden mb-8">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="text-left p-3 text-purple-400">URL Pattern</th>
              <th className="text-left p-3 text-purple-400">Opens</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://calendar</code></td>
              <td className="p-3">Calendar app</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://calendar/event/:id</code></td>
              <td className="p-3">Specific calendar event</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://messages</code></td>
              <td className="p-3">Messages app</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://messages/:id</code></td>
              <td className="p-3">Specific message thread</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://storage/:path</code></td>
              <td className="p-3">File viewer</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://settings/capabilities</code></td>
              <td className="p-3">Permission settings</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>metaos://agents/:id</code></td>
              <td className="p-3">Agent details page</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold mb-2 text-purple-400">✨ Design Guidelines</h3>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li>Keep titles concise (under 60 characters)</li>
          <li>Use emojis sparingly for visual cues (✅ ❌ 📅 📧)</li>
          <li>Provide clear action labels ("Schedule Meeting" not "OK")</li>
          <li>Include useful metadata (timestamps, counts, locations)</li>
          <li>Always offer a way forward (recovery action for errors)</li>
        </ul>
      </div>
    </div>
  );
}
