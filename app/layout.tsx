import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PayFailover — Instant Payment Processor Backup',
  description: 'Automatically switch to backup payment processors when your primary gets suspended or blocked. Never lose a sale again.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0241bbaf-543d-4930-b4ca-f9183fe2eefa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
