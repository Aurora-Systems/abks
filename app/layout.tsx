import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Aurora Books — AI Guides by Aurora Systems',
    template: '%s | Aurora Books',
  },
  description:
    'Practical AI guides from Aurora Systems. Learn how artificial intelligence can improve your life — written for everyone from beginners to professionals.',
  keywords: ['AI books', 'artificial intelligence guide', 'Aurora Systems', 'technology books'],
  openGraph: {
    siteName: 'Aurora Books',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="relative min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
