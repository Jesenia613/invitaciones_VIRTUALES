import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Invitaciones Virtuales de Graduación',
  description: 'Invitaciones digitales personalizadas para graduaciones',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
