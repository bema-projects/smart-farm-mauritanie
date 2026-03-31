import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import SessionProvider from '@/components/SessionProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Smart Farm Mauritanie',
  description: 'Plateforme IoT de surveillance agricole',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <SessionProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="bg-green-900 text-green-300 text-center py-4 text-sm mt-8">
            Smart Farm Mauritanie © 2025 — Surveillance IoT Agricole
          </footer>
        </SessionProvider>
      </body>
    </html>
  )
}