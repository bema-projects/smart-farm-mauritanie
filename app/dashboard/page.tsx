import Link from 'next/link'
import AlertBadge from '@/components/AlertBadge'

export default async function DashboardPage() {

  const baseUrl = process.env.NEXTAUTH_URL ?? 'http://localhost:3000'
  const res     = await fetch(`${baseUrl}/api/sensors`, {
    cache: 'no-store'
  })
  const payload = await res.json()
  const { sensors, summary } = payload

  return (
    <div className="max-w-5xl mx-auto px-8 py-12">

      {/* En-tête */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {summary.total} capteurs actifs
          </p>
        </div>
        <Link
          href="/dashboard/history"
          className="bg-green-700 hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium transition"
        >
          Historique →
        </Link>
      </div>

      {/* Résumé global */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Critiques', count: summary.critiques, style: 'bg-red-50 text-red-700 border-2 border-red-200' },
          { label: 'Alertes',   count: summary.alertes,   style: 'bg-orange-50 text-orange-700 border-2 border-orange-200' },
          { label: 'Optimaux',  count: summary.optimaux,  style: 'bg-green-50 text-green-700 border-2 border-green-200' },
        ].map(item => (
          <div key={item.label} className={`rounded-2xl p-5 text-center ${item.style}`}>
            <div className="text-3xl font-bold">{item.count}</div>
            <div className="text-sm font-medium mt-1">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Bannière critique */}
      {summary.critiques > 0 && (
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 mb-8 flex items-center gap-3">
          <span className="text-2xl">🚨</span>
          <p className="text-red-700 font-semibold">
            {summary.critiques} capteur{summary.critiques > 1 ? 's' : ''} en état critique — intervention requise
          </p>
        </div>
      )}

      {/* Grille capteurs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sensors.map((sensor: any) => (
          <div key={sensor.id} className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">

            <div className="text-center">
              <h3 className="font-semibold text-gray-700">{sensor.name}</h3>
              <p className="text-gray-400 text-xs mt-1">{sensor.farmName}</p>
            </div>

            <div className="flex justify-center">
              <AlertBadge humidity={sensor.humidity} />
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-orange-50 rounded-xl p-3">
                <div className="text-orange-600 font-bold text-lg">
                  {sensor.temperature}°C
                </div>
                <div className="text-gray-400 text-xs">Température</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <div className="text-blue-600 font-bold text-lg">
                  {sensor.battery}%
                </div>
                <div className="text-gray-400 text-xs">Batterie</div>
              </div>
            </div>

            <p className="text-center text-gray-400 text-xs">
              Vu à {new Date(sensor.lastSeen).toLocaleTimeString('fr-FR', {
                hour: '2-digit', minute: '2-digit'
              })}
            </p>

          </div>
        ))}
      </div>

    </div>
  )
}
