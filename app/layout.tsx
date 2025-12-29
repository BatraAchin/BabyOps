import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BabyOps',
  description: 'Help two parents stay aligned on Tasks, Unknowns, and Decisions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

