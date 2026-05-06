import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blog Monetization Optimizer – Maximize Your Ad RPM',
  description: 'AI-powered analysis of your blog content to suggest optimal ad placements, content length, and topic angles that maximize RPM based on niche benchmarks.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0979ba91-6ca7-425f-ab23-75c4419b395d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
