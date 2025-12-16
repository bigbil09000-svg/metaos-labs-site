import "./ globals.css";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'METAOS LABS - AI-First Operating System',
    template: '%s | METAOS LABS'
  },
  description: 'Building the AI-first operating system where conversation replaces apps, and intelligence lives at the core of the system — private, fast, and human-centered.',
  keywords: ['AI', 'operating system', 'mobile computing', 'AI-first OS', 'Meta-OS', 'conversational interface', 'agent store'],
  authors: [{ name: 'METAOS LABS' }],
  creator: 'METAOS LABS',
  publisher: 'METAOS LABS',
  metadataBase: new URL('https://metaoslabs.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://metaoslabs.com',
    title: 'METAOS LABS - AI-First Operating System',
    description: 'Building the AI-first operating system where conversation replaces apps, and intelligence lives at the core of the system.',
    siteName: 'METAOS LABS',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'METAOS LABS - The next era of mobile computing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'METAOS LABS - AI-First Operating System',
    description: 'Building the AI-first operating system where conversation replaces apps.',
    images: ['/og-image.png'],
    creator: '@metaoslabs',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-grid">{children}</body>
    </html>
  )
}
