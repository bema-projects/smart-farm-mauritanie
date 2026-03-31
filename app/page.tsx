import Link from 'next/link'
import DashboardClient from '@/components/DashboardClient'

export default async function DashboardPage() {

  const res     = await fetch('http://localhost:3000/api/sensors', {
    cache: 'no-store'
  })
  const payload = await res.json()

  return (
    <div className="max-w-5xl mx-auto px-8 py-12">

      {/* En-tête */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Surveillance en temps réel
          </p>
        </div>
        <Link
          href="/dashboard/history"
          className="bg-green-700 hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium transition"
        >
          Historique →
        </Link>
      </div>

      {/* Composant Client — jauges + auto-refresh */}
      <DashboardClient
        initialSensors={payload.sensors}
        initialSummary={payload.summary}
      />

    </div>
  )
}