import Link from 'next/link'
import { STATIC_FARMS, STATIC_SENSORS } from '@/lib/staticData'

export default function FarmsPage() {

  return (
    <div className="max-w-4xl mx-auto px-8 py-12">

      {/* En-tête */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Mes Fermes
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {STATIC_FARMS.length} fermes enregistrées
          </p>
        </div>
        <button className="bg-green-700 hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium transition">
          + Ajouter une ferme
        </button>
      </div>

      {/* Liste des fermes */}
      <div className="flex flex-col gap-6">
        {STATIC_FARMS.map(farm => {

          // Capteurs de cette ferme
          const sensors = STATIC_SENSORS.filter(s => s.farmId === farm._id)
          const critiques = sensors.filter(s => s.interpretation === 'CRITIQUE').length
          const alertes   = sensors.filter(s => s.interpretation === 'ALERTE').length

          return (
            <div key={farm._id} className="bg-white rounded-2xl shadow p-6">

              {/* En-tête ferme */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    🌾 {farm.name}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    📍 {farm.location}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    {sensors.length} capteur{sensors.length > 1 ? 's' : ''} actif{sensors.length > 1 ? 's' : ''}
                  </p>
                </div>

                {/* Badges statut */}
                <div className="flex gap-2">
                  {critiques > 0 && (
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium">
                      🔴 {critiques} critique{critiques > 1 ? 's' : ''}
                    </span>
                  )}
                  {alertes > 0 && (
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium">
                      🟠 {alertes} alerte{alertes > 1 ? 's' : ''}
                    </span>
                  )}
                  {critiques === 0 && alertes === 0 && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                      ✅ Tout optimal
                    </span>
                  )}
                </div>
              </div>

              {/* Capteurs de la ferme */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sensors.map(sensor => (
                  <div
                    key={sensor.sensorId}
                    className={`rounded-xl p-4 border-2 ${
                      sensor.interpretation === 'CRITIQUE'
                        ? 'border-red-200 bg-red-50'
                        : sensor.interpretation === 'ALERTE'
                        ? 'border-orange-200 bg-orange-50'
                        : 'border-green-200 bg-green-50'
                    }`}
                  >
                    <p className="font-medium text-gray-700 text-sm">
                      {sensor.name}
                    </p>
                    <p className={`text-2xl font-bold mt-2 ${
                      sensor.interpretation === 'CRITIQUE' ? 'text-red-600' :
                      sensor.interpretation === 'ALERTE'   ? 'text-orange-600' :
                      'text-green-600'
                    }`}>
                      {sensor.humidity}%
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      {sensor.temperature}°C · {sensor.battery}% batterie
                    </p>
                    <p className="text-xs mt-2 font-medium">
                      {sensor.interpretation === 'CRITIQUE' ? '🔴 CRITIQUE' :
                       sensor.interpretation === 'ALERTE'   ? '🟠 ALERTE' :
                       '🟢 OPTIMAL'}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          )
        })}
      </div>

    </div>
  )
}