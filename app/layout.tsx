import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { AppInit } from './_app-init'

export const metadata: Metadata = {
  title: '???? ??????? - Agentic',
  description: '???? ??????? ??????? ?? ???????? ??????? ????',
  manifest: '/manifest.json',
  icons: [{ rel: 'icon', url: '/favicon.ico' }]
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div id="portal-root" />
        <AppInit />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  )
}
