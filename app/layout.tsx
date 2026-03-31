import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FinPulse — Financial Intelligence Dashboard',
  description: 'Next-generation financial management dashboard with AI-powered insights',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-fin-bg antialiased">{children}</body>
    </html>
  )
}
