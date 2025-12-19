export default function PublishingPage() {
  return (
    <div className="prose prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Publishing Agents</h1>
      
      <p className="text-xl text-gray-300 mb-8">
        Learn how to package, test, and publish your agent to the METAOS marketplace.
      </p>

      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-6 mb-8">
        <div className="flex gap-3">
          <span className="text-xl shrink-0">⚠️</span>
          <div>
            <div className="font-semibold mb-1 text-yellow-400">Coming Soon</div>
            <div className="text-gray-300 text-sm">
              Agent publishing is under active development. This guide describes the planned workflow. 
              Follow along with current CLI implementation in the <a href="/resources/developers/quickstart" className="text-blue-400 hover:text-blue-300">quickstart guide</a>.
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Publishing Workflow (Planned)</h2>

      <div className="space-y-6 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">1</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Build Your Agent</h3>
              <p className="text-gray-300 text-sm mb-3">
                Create your agent using the CLI and test it locally:
              </p>
              <div className="bg-gray-950 border border-gray-700 rounded p-3 text-sm">
                <code className="text-gray-300">{`metaos init
metaos agent run myagent --intent test "Hello"`}</code>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">2</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Create Manifest</h3>
              <p className="text-gray-300 text-sm mb-3">
                Define your agent's metadata and required capabilities:
              </p>
              <div className="bg-gray-950 border border-gray-700 rounded p-3 text-sm">
                <code className="text-gray-300">{`{
  "id": "com.example.myagent",
  "name": "My Agent",
  "version": "1.0.0",
  "description": "Does amazing things",
  "capabilities": ["storage.write", "web.search"]
}`}</code>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">3</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Run Tests</h3>
              <p className="text-gray-300 text-sm mb-3">
                Validate your agent passes all requirements:
              </p>
              <div className="bg-gray-950 border border-gray-700 rounded p-3 text-sm">
                <code className="text-gray-300">{`metaos test
# Will check:
# - Manifest validity
# - Required capabilities
# - Response formats
# - Error handling`}</code>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">4</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Build Package</h3>
              <p className="text-gray-300 text-sm mb-3">
                Create a signed, distributable package:
              </p>
              <div className="bg-gray-950 border border-gray-700 rounded p-3 text-sm">
                <code className="text-gray-300">{`metaos build
# Creates: myagent-1.0.0.meta
# - Minified code
# - Signed manifest
# - Asset bundle`}</code>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">5</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Publish to Registry</h3>
              <p className="text-gray-300 text-sm mb-3">
                Submit your agent for review:
              </p>
              <div className="bg-gray-950 border border-gray-700 rounded p-3 text-sm">
                <code className="text-gray-300">{`metaos publish
# Uploads to METAOS registry
# Triggers automated security scan
# Queues for human review`}</code>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">6</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Review Process</h3>
              <p className="text-gray-300 text-sm mb-3">
                METAOS reviews your agent for:
              </p>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                <li>Privacy compliance (no data exfiltration)</li>
                <li>Permission correctness (declared capabilities match usage)</li>
                <li>Content policy (no harmful functionality)</li>
                <li>Code quality (error handling, edge cases)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 shrink-0">
              <span className="font-bold text-purple-400">7</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Go Live</h3>
              <p className="text-gray-300 text-sm">
                Once approved, your agent appears in the marketplace and users can install it!
              </p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Publishing Requirements</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2 text-purple-400">✅ Valid Manifest</h3>
          <p className="text-gray-300 text-sm">
            Must include id, name, version, description, and capabilities array
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2 text-purple-400">✅ Capability Declarations</h3>
          <p className="text-gray-300 text-sm">
            All tools used in code must be declared in manifest capabilities
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2 text-purple-400">✅ Error Handling</h3>
          <p className="text-gray-300 text-sm">
            Must gracefully handle API failures and return user-friendly error messages
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2 text-purple-400">✅ Privacy Policy</h3>
          <p className="text-gray-300 text-sm">
            If your agent processes user data, you must provide a privacy policy URL
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2 text-purple-400">✅ Tests</h3>
          <p className="text-gray-300 text-sm">
            Include test cases demonstrating key functionality
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Versioning & Updates</h2>

      <p className="text-gray-300 mb-4">
        Use semantic versioning (semver) for your agent versions:
      </p>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 mb-6">
        <div className="text-sm text-gray-300 space-y-2">
          <div><code className="text-purple-400">1.0.0</code> → <code className="text-purple-400">1.0.1</code> - Bug fixes (auto-update)</div>
          <div><code className="text-purple-400">1.0.0</code> → <code className="text-purple-400">1.1.0</code> - New features (user prompted)</div>
          <div><code className="text-purple-400">1.0.0</code> → <code className="text-purple-400">2.0.0</code> - Breaking changes (requires review)</div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Monetization (Future)</h2>

      <p className="text-gray-300 mb-4">
        Planned pricing models for published agents:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2">Free</h3>
          <p className="text-gray-300 text-sm">Open source or ad-supported agents</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2">One-time</h3>
          <p className="text-gray-300 text-sm">Single purchase (e.g., $4.99)</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h3 className="font-semibold mb-2">Subscription</h3>
          <p className="text-gray-300 text-sm">Recurring monthly/yearly fee</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Current Status</h2>

      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-2 text-blue-400">🚧 In Development</h3>
        <p className="text-gray-300 text-sm mb-4">
          The publishing workflow is being built. Current priorities:
        </p>
        <ol className="list-decimal list-inside text-gray-300 text-sm space-y-2">
          <li>Complete Tool Gateway implementation (more tools beyond storage.write)</li>
          <li>Build Agent Registry backend (publish, list, install endpoints)</li>
          <li>Create CLI publish command</li>
          <li>Implement review system</li>
          <li>Launch marketplace frontend</li>
        </ol>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Get Started Today</h2>

      <div className="grid grid-cols-1 gap-4">
        <a href="/resources/developers/quickstart" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">🚀 Build & Test Locally</h3>
          <p className="text-gray-400 text-sm">Install the CLI and start building your agent today</p>
        </a>
        <a href="/resources/developers/examples" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">💡 View Examples</h3>
          <p className="text-gray-400 text-sm">See complete agent implementations</p>
        </a>
        <a href="https://github.com/BilBillions/metaos-labs-site" className="bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-lg p-4 block">
          <h3 className="font-semibold mb-1">📢 Follow Development</h3>
          <p className="text-gray-400 text-sm">Watch the GitHub repo for updates on publishing features</p>
        </a>
      </div>
    </div>
  );
}
