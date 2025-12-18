export default function CalendarAPIPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Calendar API</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Read and create calendar events.
      </p>

      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-8">
        <p className="text-sm text-yellow-200">
          <strong>⚠️ Approval Required:</strong> calendar.createEvent() requires user approval.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">calendar.listEvents()</h2>

      <p className="text-gray-300 mb-4">
        Retrieve calendar events within a date range.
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
              <td className="p-3"><code>start</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">ISO date, start of range</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>end</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">ISO date, end of range</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>calendar</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">Calendar ID (default: primary)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`const events = await tools.calendar.listEvents({
  start: "2024-03-01T00:00:00Z",
  end: "2024-03-31T23:59:59Z"
});

// Returns:
[
  {
    id: "evt_abc123",
    title: "Team Standup",
    start: "2024-03-15T09:00:00Z",
    end: "2024-03-15T09:30:00Z",
    location: "Conference Room A",
    attendees: [
      { email: "alice@company.com", status: "accepted" },
      { email: "bob@company.com", status: "pending" }
    ],
    description: "Daily standup meeting"
  },
  // ...
]`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">calendar.createEvent()</h2>

      <p className="text-gray-300 mb-4">
        Create a new calendar event. <strong>Requires approval.</strong>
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
              <td className="p-3"><code>title</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Event title</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>start</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">ISO date, event start time</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>end</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">ISO date, event end time</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>attendees</code></td>
              <td className="p-3">string[]</td>
              <td className="p-3">No</td>
              <td className="p-3">Attendee email addresses</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>location</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">Event location</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>description</code></td>
              <td className="p-3">string</td>
              <td className="p-3">No</td>
              <td className="p-3">Event description/notes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example with Approval Flow</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`export async function handleIntent({ intent, context, tools }) {
  if (intent.action === "schedule_meeting") {
    // Step 1: Find available time slots
    const events = await tools.calendar.listEvents({
      start: context.now,
      end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });

    // Step 2: Request approval
    const approval = await tools.approval.request({
      action: "create_calendar_event",
      title: "Schedule Team Meeting",
      description: "Create meeting for Friday at 2pm",
      details: {
        title: "Product Roadmap Discussion",
        start: "2024-03-22T14:00:00Z",
        end: "2024-03-22T15:00:00Z",
        attendees: ["team@company.com"]
      }
    });

    if (!approval.approved) {
      return {
        type: "error",
        title: "Meeting not scheduled",
        description: "You declined to create the event."
      };
    }

    // Step 3: Create event
    try {
      const event = await tools.calendar.createEvent({
        title: "Product Roadmap Discussion",
        start: "2024-03-22T14:00:00Z",
        end: "2024-03-22T15:00:00Z",
        attendees: ["team@company.com"],
        location: "Conference Room B"
      });

      return {
        type: "result",
        title: "✅ Meeting scheduled",
        description: \`Created "\${event.title}" for Friday at 2pm\`
      };
    } catch (error) {
      return {
        type: "error",
        title: "Failed to create event",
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
    "calendar.read",   // for calendar.listEvents()
    "calendar.write"   // for calendar.createEvent()
  ]
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Error Codes</h2>

      <div className="space-y-3">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">CAPABILITY_DENIED</code>
          <p className="text-sm text-gray-300 mt-2">
            User has not granted calendar.read or calendar.write capability.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">APPROVAL_REQUIRED</code>
          <p className="text-sm text-gray-300 mt-2">
            Must call approval.request() before calendar.createEvent().
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">INVALID_DATE_RANGE</code>
          <p className="text-sm text-gray-300 mt-2">
            Start time must be before end time.
          </p>
        </div>
      </div>
    </div>
  );
}
