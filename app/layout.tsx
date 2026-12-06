import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://setalstudio.pages.dev'),
  title: 'SETAL Studio — Independent design for ambitious brands',
  description: 'An independent studio of seven designers, engineers, and strategists building distinctive identities, websites, and interactive experiences from Lagos, Nigeria.',
  openGraph: {
    title: 'SETAL Studio — Independent design for ambitious brands',
    description: 'Distinctive identities, websites, and interactive experiences for brands that refuse to look like everyone else.',
    siteName: 'SETAL Studio',
    locale: 'en_NG',
    type: 'website',
    images: ['/setal/studio-hero-identity.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SETAL Studio — Independent design for ambitious brands',
    description: 'Distinctive identities, websites, and interactive experiences from Lagos, Nigeria.',
    images: ['/setal/studio-hero-identity.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#3049ed',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
