export default function ContactsAPIPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Contacts API</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Search and access user's contact information.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">contacts.search()</h2>

      <p className="text-gray-300 mb-4">
        Find contacts by name, email, or phone number.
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
              <td className="p-3"><code>query</code></td>
              <td className="p-3">string</td>
              <td className="p-3 text-red-400">Yes</td>
              <td className="p-3">Search query (name, email, phone)</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3"><code>limit</code></td>
              <td className="p-3">number</td>
              <td className="p-3">No</td>
              <td className="p-3">Max results (default: 10, max: 50)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-3">Example</h3>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`const contacts = await tools.contacts.search({
  query: "Alice",
  limit: 5
});

// Returns:
[
  {
    id: "contact_abc123",
    name: "Alice Johnson",
    emails: ["alice@company.com", "alice.j@personal.com"],
    phones: ["+1-555-0123"],
    organization: "ACME Corp",
    title: "Product Manager"
  },
  {
    id: "contact_xyz789",
    name: "Alice Smith",
    emails: ["asmith@example.com"],
    phones: [],
    organization: null,
    title: null
  }
]`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Use Cases</h2>

      <div className="space-y-4">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">Auto-complete Recipients</h3>
          <p className="text-gray-300 text-sm mb-3">
            Help users compose messages by suggesting contacts as they type.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">{`const suggestions = await tools.contacts.search({ query: "ali" });
// Show: Alice, Alicia, etc.`}</code>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">Meeting Attendees</h3>
          <p className="text-gray-300 text-sm mb-3">
            Find contact emails when scheduling calendar events.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">{`const results = await tools.contacts.search({ query: "team" });
const attendees = results.map(c => c.emails[0]);`}</code>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h3 className="font-semibold mb-2 text-purple-400">Smart Suggestions</h3>
          <p className="text-gray-300 text-sm mb-3">
            Context-aware contact suggestions based on user's relationships.
          </p>
          <div className="bg-gray-950 border border-gray-700 rounded p-3">
            <code className="text-sm text-gray-300">{`const frequent = await tools.contacts.search({ 
  query: "", 
  filter: "frequent" 
});`}</code>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Complete Example</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`export async function handleIntent({ intent, context, tools }) {
  if (intent.action === "send_to_contact") {
    const { name, message } = intent.parameters;

    // Step 1: Search contacts
    const contacts = await tools.contacts.search({ query: name });

    if (contacts.length === 0) {
      return {
        type: "error",
        title: "Contact not found",
        description: \`No contacts match "\${name}"\`
      };
    }

    // Step 2: Disambiguate if multiple matches
    if (contacts.length > 1) {
      return {
        type: "suggestion",
        title: "Which contact?",
        items: contacts.map(c => ({
          title: c.name,
          subtitle: c.emails[0],
          action: { type: "select_contact", contactId: c.id }
        }))
      };
    }

    // Step 3: Send message
    const contact = contacts[0];
    
    await tools.approval.request({
      action: "send_message",
      title: \`Send message to \${contact.name}\`,
      details: {
        to: contact.emails[0],
        message: message
      }
    });

    await tools.messages.send({
      to: [contact.emails[0]],
      subject: "Message from METAOS",
      body: message
    });

    return {
      type: "result",
      title: "✅ Message sent",
      description: \`Sent to \${contact.name}\`
    };
  }
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Required Capabilities</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`{
  "capabilities": [
    "contacts.read"   // for contacts.search()
  ]
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Error Codes</h2>

      <div className="space-y-3">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">CAPABILITY_DENIED</code>
          <p className="text-sm text-gray-300 mt-2">
            User has not granted contacts.read capability.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
          <code className="text-red-400">INVALID_PARAMETER</code>
          <p className="text-sm text-gray-300 mt-2">
            Query parameter is missing or empty.
          </p>
        </div>
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">🔒 Privacy Note</h3>
        <p className="text-gray-300 text-sm">
          Contact data is highly sensitive. Only request contacts.read if absolutely necessary for your agent's core functionality. Be transparent about how you use contact data in your privacy policy.
        </p>
      </div>
    </div>
  );
}
