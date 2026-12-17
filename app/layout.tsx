import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Critique Community Edition — Self-Hosted AI Code Review',
    template: '%s | Critique Community Edition',
  },
  description:
    'Self-hosted GitHub pull request review and verification from Critique AI. Inspect, configure, and deploy Critique Community Edition on your own infrastructure.',
  openGraph: {
    title: 'Critique Community Edition — Self-Hosted AI Code Review',
    description:
      'Self-hosted GitHub pull request review and verification from Critique AI.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
