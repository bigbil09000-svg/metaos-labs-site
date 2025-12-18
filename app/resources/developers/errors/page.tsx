export default function ErrorsPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Error Reference</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Standard error codes returned by METAOS tools.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Error Handling Pattern</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-8">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`try {
  await tools.calendar.createEvent({ ... });
} catch (error) {
  // All errors include: code, message, details
  console.error(error.code);      // "CAPABILITY_DENIED"
  console.error(error.message);   // Human-readable description
  console.error(error.details);   // Additional context
  
  // Return error card to user
  return {
    type: "error",
    title: "Failed to create event",
    description: error.message
  };
}`}</code></pre>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Standard Error Codes</h2>

      <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden mb-8">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="text-left p-3 text-purple-400">Code</th>
              <th className="text-left p-3 text-purple-400">Description</th>
              <th className="text-left p-3 text-purple-400">Resolution</th>
            </tr>
          </thead>
          <tbody>
            {/* Permission Errors */}
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-red-400">CAPABILITY_DENIED</code></td>
              <td className="p-3 align-top">User has not granted required capability</td>
              <td className="p-3 align-top">Add capability to manifest, request user approval</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-red-400">SCOPE_VIOLATION</code></td>
              <td className="p-3 align-top">Attempting to access resource outside manifest scopes</td>
              <td className="p-3 align-top">Update manifest scopes or restrict access</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-red-400">APPROVAL_REQUIRED</code></td>
              <td className="p-3 align-top">Action requires user approval via approval.request()</td>
              <td className="p-3 align-top">Call approval.request() before the action</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-red-400">APPROVAL_DENIED</code></td>
              <td className="p-3 align-top">User declined approval request</td>
              <td className="p-3 align-top">Inform user and cancel action</td>
            </tr>

            {/* Validation Errors */}
            <tr className="border-t border-gray-700 bg-gray-900/30">
              <td className="p-3 align-top"><code className="text-yellow-400">INVALID_PARAMETER</code></td>
              <td className="p-3 align-top">Tool parameter is missing or invalid</td>
              <td className="p-3 align-top">Check parameter format and required fields</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-yellow-400">INVALID_DATE_RANGE</code></td>
              <td className="p-3 align-top">Start date is after end date</td>
              <td className="p-3 align-top">Validate date ordering before calling tool</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-yellow-400">INVALID_RECIPIENT</code></td>
              <td className="p-3 align-top">Email address is malformed</td>
              <td className="p-3 align-top">Validate email format</td>
            </tr>

            {/* Resource Errors */}
            <tr className="border-t border-gray-700 bg-gray-900/30">
              <td className="p-3 align-top"><code className="text-orange-400">FILE_NOT_FOUND</code></td>
              <td className="p-3 align-top">Storage path does not exist</td>
              <td className="p-3 align-top">Check path exists before reading</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-orange-400">RESOURCE_NOT_FOUND</code></td>
              <td className="p-3 align-top">Calendar event, message, or contact not found</td>
              <td className="p-3 align-top">Verify resource ID before accessing</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-orange-400">STORAGE_QUOTA_EXCEEDED</code></td>
              <td className="p-3 align-top">User's storage is full</td>
              <td className="p-3 align-top">Inform user to free up space</td>
            </tr>

            {/* Network Errors */}
            <tr className="border-t border-gray-700 bg-gray-900/30">
              <td className="p-3 align-top"><code className="text-blue-400">NETWORK_ERROR</code></td>
              <td className="p-3 align-top">External API call failed</td>
              <td className="p-3 align-top">Retry with exponential backoff</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-blue-400">RATE_LIMIT_EXCEEDED</code></td>
              <td className="p-3 align-top">Too many requests to tool API</td>
              <td className="p-3 align-top">Implement rate limiting, retry after delay</td>
            </tr>

            {/* System Errors */}
            <tr className="border-t border-gray-700 bg-gray-900/30">
              <td className="p-3 align-top"><code className="text-red-500">INTERNAL_ERROR</code></td>
              <td className="p-3 align-top">Unexpected OS error</td>
              <td className="p-3 align-top">Report to support, retry action</td>
            </tr>
            <tr className="border-t border-gray-800">
              <td className="p-3 align-top"><code className="text-red-500">TIMEOUT</code></td>
              <td className="p-3 align-top">Operation took too long</td>
              <td className="p-3 align-top">Retry with shorter timeout</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Error Recovery Examples</h2>

      <h3 className="text-xl font-semibold mb-3">Permission Denied</h3>
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`try {
  await tools.messages.send({ ... });
} catch (error) {
  if (error.code === "CAPABILITY_DENIED") {
    return {
      type: "error",
      title: "Permission Required",
      description: "Grant this agent 'messages.send' permission to send messages.",
      action: {
        label: "Grant Permission",
        url: "metaos://settings/capabilities"
      }
    };
  }
}`}</code></pre>
      </div>

      <h3 className="text-xl font-semibold mb-3">Retry on Network Error</h3>
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`async function withRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.code === "NETWORK_ERROR" && i < maxRetries - 1) {
        await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));
        continue;
      }
      throw error;
    }
  }
}

// Usage
const events = await withRetry(() => 
  tools.calendar.listEvents({ start, end })
);`}</code></pre>
      </div>

      <h3 className="text-xl font-semibold mb-3">Graceful Degradation</h3>
      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <pre className="text-sm text-gray-300 overflow-x-auto"><code>{`try {
  const contacts = await tools.contacts.search({ name: "Alice" });
  // Use contact data
} catch (error) {
  if (error.code === "CAPABILITY_DENIED") {
    // Fallback: ask user for email manually
    return {
      type: "suggestion",
      title: "Need contact access",
      description: "Grant contacts permission or enter email manually",
      actions: [
        { label: "Grant Permission", action: "grant_capability" },
        { label: "Enter Email", action: "manual_email" }
      ]
    };
  }
}`}</code></pre>
      </div>

      <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-6 mt-8">
        <h3 className="text-xl font-semibold mb-2 text-purple-400">✨ Best Practices</h3>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
          <li>Always handle CAPABILITY_DENIED and APPROVAL_REQUIRED errors</li>
          <li>Implement retry logic for NETWORK_ERROR and TIMEOUT</li>
          <li>Provide helpful user messaging for permission errors</li>
          <li>Log INTERNAL_ERROR to help with debugging</li>
          <li>Use try/catch around all tool calls</li>
        </ul>
      </div>
    </div>
  );
}
