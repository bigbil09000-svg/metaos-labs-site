export default function ApprovalAPIPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Approval API</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Request user confirmation before performing sensitive actions.
      </p>

      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-8">
        <p className="text-sm text-yellow-200">
          <strong>⚠️ Required for:</strong> messages.send(), calendar.createEvent(), and other write operations.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">approval.request()</h2>

      <p className="text-gray-300 mb-4">
        Request user approval for an action. Returns after user approves or denies.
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
              <td className="p-3"><code>action</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Action type (e.g., "send_message")</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>title</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Short approval title</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>description</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Detailed explanation of action</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>details</code></td>
              <td className="p-3">object</td>
              <td className="p-3">No</td>
              <td className="p-3">Additional context (recipients, etc.)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Returns</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`{
  approved: true,        // or false if denied
  approvalId: "appr_abc123",
  timestamp: "2024-03-15T14:30:00Z"
}`}</code></pre>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example: Message Approval</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`const approval = await tools.approval.request({
  action: "send_message",
  title: "Send quarterly report",
  description: "Send Q4 report to team@company.com",
  details: {
    to: ["team@company.com"],
    subject: "Q4 2024 Report",
    preview: "Attached is the quarterly report for review..."
  }
});

if (!approval.approved) {
  return {
    type: "error",
    title: "Message not sent",
    description: "You declined the approval."
  };
}

// Proceed with action
await tools.messages.send({ ... });`}</code></pre>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example: Calendar Event Approval</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`const approval = await tools.approval.request({
  action: "create_calendar_event",
  title: "Schedule team meeting",
  description: "Create recurring weekly standup meeting",
  details: {
    title: "Team Standup",
    start: "2024-03-20T09:00:00Z",
    end: "2024-03-20T09:30:00Z",
    attendees: ["team@company.com"],
    recurrence: "weekly"
  }
});

if (approval.approved) {
  await tools.calendar.createEvent({ ... });
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">User Interface</h2>

      <p className="text-gray-300 mb-4">
        When you call approval.request(), METAOS shows the user a modal with:
      </p>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">📋</span>
            <div>
              <p className="font-semibold text-purple-400">Title</p>
              <p className="text-sm text-gray-300">Your approval title</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">📝</span>
            <div>
              <p className="font-semibold text-purple-400">Description</p>
              <p className="text-sm text-gray-300">Detailed explanation of what will happen</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔍</span>
            <div>
              <p className="font-semibold text-purple-400">Details</p>
              <p className="text-sm text-gray-300">Formatted preview of action parameters</p>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="bg-green-600 text-white px-4 py-2 rounded text-sm">
              ✓ Approve
            </button>
            <button className="bg-gray-700 text-white px-4 py-2 rounded text-sm">
              ✗ Deny
            </button>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Best Practices</h2>

      <div className="space-y-4">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">✓ Be Specific</h3>
          <p className="text-gray-300 text-sm mb-3">
            Clearly describe what the action will do and who it will affect.
          </p>
          <div className="bg-red-900/20 border border-red-500/30 rounded p-3 mb-2">
            <code className="text-sm text-red-300">❌ "Send email"</code>
          </div>
          <div className="bg-green-900/20 border border-green-500/30 rounded p-3">
            <code className="text-sm text-green-300">✅ "Send Q4 report to 3 team members"</code>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">✓ Include Preview</h3>
          <p className="text-gray-300 text-sm mb-3">
            Show message content, event details, or file previews in details object.
          </p>
          <div className="bg-green-900/20 border border-green-500/30 rounded p-3">
            <code className="text-sm text-green-300">{`details: { 
  preview: "Message: Hey team, here's...",
  to: ["alice@company.com"]
}`}</code>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">✓ Handle Denials</h3>
          <p className="text-gray-300 text-sm mb-3">
            Always check approval.approved and return gracefully if false.
          </p>
          <div className="bg-green-900/20 border border-green-500/30 rounded p-3">
            <code className="text-sm text-green-300">{`if (!approval.approved) {
  return { type: "error", title: "Action cancelled" };
}`}</code>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">✓ One Approval Per Action</h3>
          <p className="text-gray-300 text-sm">
            Don't request approval for every individual step. Batch related actions into a single approval request.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Complete Example</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`export async function handleIntent({ intent, context, tools }) {
  if (intent.action === "schedule_and_notify") {
    // Step 1: Find available time
    const events = await tools.calendar.listEvents({
      start: context.now,
      end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });

    // Step 2: Request approval for BOTH actions
    const approval = await tools.approval.request({
      action: "schedule_and_notify",
      title: "Schedule meeting and notify team",
      description: "Create calendar event and send email to 3 attendees",
      details: {
        event: {
          title: "Product Review",
          start: "2024-03-22T14:00:00Z",
          attendees: ["alice@co.com", "bob@co.com", "carol@co.com"]
        },
        notification: {
          subject: "Product Review - Friday 2pm",
          body: "Please join us for the product review..."
        }
      }
    });

    if (!approval.approved) {
      return {
        type: "error",
        title: "Cancelled",
        description: "Meeting not created."
      };
    }

    // Step 3: Execute both actions
    try {
      await tools.calendar.createEvent({
        title: "Product Review",
        start: "2024-03-22T14:00:00Z",
        end: "2024-03-22T15:00:00Z",
        attendees: ["alice@co.com", "bob@co.com", "carol@co.com"]
      });

      await tools.messages.send({
        to: ["alice@co.com", "bob@co.com", "carol@co.com"],
        subject: "Product Review - Friday 2pm",
        body: "Please join us for the product review on Friday at 2pm."
      });

      return {
        type: "result",
        title: "✅ All done",
        description: "Meeting scheduled and team notified"
      };
    } catch (error) {
      return {
        type: "error",
        title: "Failed",
        description: error.message
      };
    }
  }
}`}</code></pre>
      </div>

      <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold mb-2 text-purple-400">🔐 Security Note</h3>
        <p className="text-gray-300 text-sm">
          Approval requests are logged and auditable. METAOS tracks which agent requested which approvals, and users can review their approval history in Settings → Privacy & Security.
        </p>
      </div>
    </div>
  );
}
