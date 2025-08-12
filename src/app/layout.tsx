import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aasaan Nikah',
  description: 'Your Journey to a Blessed Nikah – Made Aasaan',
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