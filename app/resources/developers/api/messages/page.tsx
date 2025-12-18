export default function MessagesAPIPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Messages API</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Send and manage messages on behalf of the user.
      </p>

      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-8">
        <p className="text-sm text-yellow-200">
          <strong>⚠️ Approval Required:</strong> messages.send() always requires user approval before execution.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">messages.list()</h2>

      <p className="text-gray-300 mb-4">
        Retrieve recent messages matching optional filters.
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
              <td className="p-3"><code>filter</code></td>
              <td className="p-3">object</td>
              <td className="p-3">No</td>
              <td className="p-3">Filter criteria (from, after, limit)</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>filter.from</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">Filter by sender email</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>filter.after</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">ISO date, messages after this time</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>filter.limit</code></td>
              <td className="p-3">number</td>
              <td className="p-3">No</td>
              <td className="p-3">Max results (default: 20, max: 100)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`const messages = await tools.messages.list({
  from: "boss@company.com",
  after: "2024-01-01T00:00:00Z",
  limit: 10
});

// Returns:
[
  {
    id: "msg_abc123",
    from: "boss@company.com",
    to: ["you@company.com"],
    subject: "Q4 Report",
    body: "Can you send the quarterly report?",
    timestamp: "2024-03-15T14:30:00Z",
    unread: true
  },
  // ...
]`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">messages.send()</h2>

      <p className="text-gray-300 mb-4">
        Send a message on behalf of the user. <strong>Always requires approval.</strong>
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
              <td className="p-3"><code>to</code></td>
              <td className="p-3">string[]</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Recipient email addresses</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>subject</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Message subject line</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>body</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Message body (plain text or HTML)</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>cc</code></td>
              <td className="p-3">string[]</td>
              <td className="p-3">No</td>
              <td className="p-3">CC recipients</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>bcc</code></td>
              <td className="p-3">string[]</td>
              <td className="p-3">No</td>
              <td className="p-3">BCC recipients</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example with Approval Flow</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`export async function handleIntent({ intent, context, tools }) {
  if (intent.action === "send_report") {
    // Step 1: Request approval
    const approval = await tools.approval.request({
      action: "send_message",
      title: "Send Q4 Report",
      description: "Send quarterly report to team@company.com",
      details: {
        to: ["team@company.com"],
        subject: "Q4 2024 Report",
        preview: "Attached is the quarterly report..."
      }
    });

    // Step 2: Wait for user decision
    if (!approval.approved) {
      return {
        type: "error",
        title: "Message not sent",
        description: "You declined to send the message."
      };
    }

    // Step 3: Send message
    try {
      await tools.messages.send({
        to: ["team@company.com"],
        subject: "Q4 2024 Report",
        body: "Attached is the quarterly report for review."
      });

      return {
        type: "result",
        title: "✅ Message sent",
        description: "Report sent to team@company.com"
      };
    } catch (error) {
      return {
        type: "error",
        title: "Failed to send message",
        description: error.message
      };
    }
  }
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Required Capabilities</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`{
  "capabilities": [
    "messages.read",  // for messages.list()
    "messages.send"   // for messages.send()
  ]
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Error Codes</h2>

      <div className="space-y-3">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">CAPABILITY_DENIED</code>
          <p className="text-sm text-gray-300 mt-2">
            User has not granted messages.read or messages.send capability to this agent.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">APPROVAL_REQUIRED</code>
          <p className="text-sm text-gray-300 mt-2">
            Must call approval.request() before messages.send().
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">INVALID_RECIPIENT</code>
          <p className="text-sm text-gray-300 mt-2">
            One or more email addresses are invalid.
          </p>
        </div>
      </div>
    </div>
  );
}
