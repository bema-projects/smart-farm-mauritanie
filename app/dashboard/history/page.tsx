import Link from 'next/link'

export default function HistoryPage() {
  // Données fictives — remplacées par MongoDB au Jour 3
  const fakeData = [
    { time: '14:00', humidity: 67, temp: 34 },
    { time: '13:00', humidity: 61, temp: 35 },
    { time: '12:00', humidity: 55, temp: 37 },
    { time: '11:00', humidity: 48, temp: 38 },
    { time: '10:00', humidity: 40, temp: 36 },
    { time: '09:00', humidity: 35, temp: 34 },
    { time: '08:00', humidity: 28, temp: 32 },
  ]

  return (
    <div className="max-w-3xl mx-auto px-8 py-12">

      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard"
          className="text-green-700 hover:text-green-500 transition text-sm"
        >
          ← Retour au dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">
          Historique — Zone A
        </h1>
      </div>

      {/* Tableau des données */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="px-6 py-4 text-left">Heure</th>
              <th className="px-6 py-4 text-left">Humidité</th>
              <th className="px-6 py-4 text-left">Température</th>
              <th className="px-6 py-4 text-left">Statut</th>
            </tr>
          </thead>
          <tbody>
            {fakeData.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 font-medium text-gray-700">{row.time}</td>
                <td className="px-6 py-4 font-bold text-green-700">{row.humidity}%</td>
                <td className="px-6 py-4 text-orange-600">{row.temp}°C</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    row.humidity < 20 ? 'bg-red-100 text-red-700' :
                    row.humidity < 40 ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {row.humidity < 20 ? 'Critique' :
                     row.humidity < 40 ? 'Alerte' : 'Optimal'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center text-gray-400 text-xs mt-6">
        Données fictives — connexion MongoDB au Jour 3
      </p>

    </div>
  )
}