import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Critique Community Edition',
  description: 'Self-hosted GitHub pull request review from Critique.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
