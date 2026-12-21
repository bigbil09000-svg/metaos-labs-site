import "./globals.css";
import type { Metadata, Viewport } from 'next';
import { AuthProvider } from '@/lib/auth-context';
import AnnouncementBanner from '@/components/AnnouncementBanner';

export const metadata: Metadata = {
  title: {
    default: 'METAOS LABS - AI-First Operating System',
    template: '%s | METAOS LABS'
  },
  description: 'Building Meta-OS, the AI-first phone operating system with no app maze: say what you want, and it gets done across the apps you already use. Private, fast and human-centered.',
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
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'METAOS LABS - AI-First Operating System',
    description: 'Building the AI-first phone operating system with no app maze: say what you want, and it gets done across the apps you already use.',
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
    description: 'The AI-first phone operating system with no app maze. Just say what you want.',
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
  other: {
    'mobile-web-app-capable': 'yes',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#3b82f6' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-grid">
        <AuthProvider>
          <AnnouncementBanner />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
