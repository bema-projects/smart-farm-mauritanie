'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'

export default function Navbar() {
  const [lang, setLang]   = useState<'fr' | 'ar'>('fr')
  const { data: session } = useSession()

  return (
    <nav className="bg-green-800 text-white px-6 py-4 flex items-center justify-between shadow-lg">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
        <span className="text-2xl">🌾</span>
        <span className="font-bold text-lg">Smart Farm</span>
        <span className="text-green-300 text-sm hidden md:block">Mauritanie</span>
      </Link>

      {/* Navigation — visible seulement si connecté */}
      <div className="flex items-center gap-6">
        <Link href="/" className="hover:text-green-300 transition text-sm font-medium">
          Accueil
        </Link>
        {session && (
  <>
    <Link href="/dashboard" className="hover:text-green-300 transition text-sm font-medium">
      Dashboard
    </Link>
    <Link href="/dashboard/farms" className="hover:text-green-300 transition text-sm font-medium">
      Mes Fermes
    </Link>
    <Link href="/dashboard/history" className="hover:text-green-300 transition text-sm font-medium">
      Historique
    </Link>
  </>
)}
      </div>

      {/* Droite */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
          className="bg-green-700 hover:bg-green-600 px-3 py-1 rounded-full text-sm transition"
        >
          {lang === 'fr' ? '🇲🇷 العربية' : '🇫🇷 Français'}
        </button>

        {session ? (
          <div className="flex items-center gap-3">
            <span className="text-green-300 text-sm hidden md:block">
              👤 {session.user?.name?.split(' ')[0]}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-full text-sm font-semibold transition"
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="bg-white text-green-800 hover:bg-green-100 px-4 py-2 rounded-full text-sm font-semibold transition"
          >
            Connexion
          </Link>
        )}
      </div>

    </nav>
  )
}