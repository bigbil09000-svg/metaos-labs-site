import type { Metadata } from 'next';

// Admin pages are for the METAOS LABS team only: keep them out of search engines.
export const metadata: Metadata = {
  title: "Members' Ideas",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
