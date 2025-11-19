import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Forgive Yourself',
  description: 'A gentle reminder about self-forgiveness and growth',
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
