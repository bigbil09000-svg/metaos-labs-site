import "./ globals.css";
import type { Metadata } from 'next';
import { AuthProvider } from '@/lib/auth-context';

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
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'MetaOS',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: 'cover',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#3b82f6' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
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
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="bg-grid">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
