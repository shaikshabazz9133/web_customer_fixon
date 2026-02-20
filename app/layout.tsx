import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fixon - High Quality Service',
  description: 'Premium service booking platform for AC, Refrigerator, Washing Machine, and more',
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
