import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../src/index.css'
import ErrorBoundary from '../src/components/ErrorBoundary'

export const metadata: Metadata = {
  title: 'Mission KS - Kaksya Sastra',
  description: 'Space Exploration Escape Room Challenge - Interactive learning experience by Kaksya Sastra',
  generator: 'Mission KS',
  keywords: 'space, education, interactive, escape room, ISRO, space missions, learning',
  authors: [{ name: 'Kaksya Sastra' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Mission KS - Kaksya Sastra',
    description: 'Space Exploration Escape Room Challenge',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/ks-logo.png" />
        <link rel="apple-touch-icon" href="/ks-logo.png" />
        <style suppressHydrationWarning>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body suppressHydrationWarning>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  )
}
