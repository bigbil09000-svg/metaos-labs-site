export default function DevelopersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <nav className="sticky top-8 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Getting Started
                </h3>
                <ul className="space-y-1">
                  <li>
                    <a href="/resources/developers" className="text-gray-300 hover:text-purple-400 text-sm">
                      Overview
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/quickstart" className="text-gray-300 hover:text-purple-400 text-sm">
                      Quickstart
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/examples" className="text-gray-300 hover:text-purple-400 text-sm">
                      Example Agents
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  SDK Reference
                </h3>
                <ul className="space-y-1">
                  <li>
                    <a href="/resources/developers/sdk" className="text-gray-300 hover:text-purple-400 text-sm">
                      SDK Overview
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/manifest" className="text-gray-300 hover:text-purple-400 text-sm">
                      Agent Manifest
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/cards" className="text-gray-300 hover:text-purple-400 text-sm">
                      UI Cards
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  API Reference
                </h3>
                <ul className="space-y-1">
                  <li>
                    <a href="/resources/developers/api" className="text-gray-300 hover:text-purple-400 text-sm">
                      API Overview
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/api/messages" className="text-gray-300 hover:text-purple-400 text-sm">
                      Messages
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/api/calendar" className="text-gray-300 hover:text-purple-400 text-sm">
                      Calendar
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/api/contacts" className="text-gray-300 hover:text-purple-400 text-sm">
                      Contacts
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/api/storage" className="text-gray-300 hover:text-purple-400 text-sm">
                      Storage
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/api/approval" className="text-gray-300 hover:text-purple-400 text-sm">
                      Approval
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Publishing
                </h3>
                <ul className="space-y-1">
                  <li>
                    <a href="/resources/developers/publishing" className="text-gray-300 hover:text-purple-400 text-sm">
                      Publishing Guide
                    </a>
                  </li>
                  <li>
                    <a href="/resources/developers/errors" className="text-gray-300 hover:text-purple-400 text-sm">
                      Error Reference
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </aside>

          {/* Content */}
          <main className="md:col-span-3">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
