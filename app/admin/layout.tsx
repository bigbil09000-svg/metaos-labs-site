import type { Metadata } from 'next';
import AdminShell from '@/components/admin/AdminShell';

// Admin pages are for the METAOS LABS team only: keep them out of search engines.
export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
