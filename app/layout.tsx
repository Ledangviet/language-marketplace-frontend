// app/layout.tsx

import './globals.css'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Language Marketplace',
  description: 'Language Marketplace Platform',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}