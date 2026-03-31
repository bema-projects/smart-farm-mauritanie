'use client'

import { useState, useEffect } from 'react'
import AlertBadge from './AlertBadge'
import HumidityGauge from './HumidityGauge'

type Sensor = {
  id:             string
  name:           string
  farmName:       string
  humidity:       number
  temperature:    number
  battery:        number
  interpretation: string
  lastSeen:       string
}

type Summary = {
  critiques: number
  alertes:   number
  optimaux:  number
  total:     number
}

type Props = {
  initialSensors: Sensor[]
  initialSummary: Summary
}

export default function DashboardClient({ initialSensors, initialSummary }: Props) {
  const [sensors,   setSensors]   = useState<Sensor[]>(initialSensors)
  const [summary,   setSummary]   = useState<Summary>(initialSummary)
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [countdown,  setCountdown]  = useState(60)

  // Auto-refresh toutes les 60 secondes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res  = await fetch('/api/sensors', { cache: 'no-store' })
        const data = await res.json()
        setSensors(data.sensors)
        setSummary(data.summary)
        setLastUpdate(new Date())
        setCountdown(60)
      } catch (err) {
        console.error('Erreur refresh:', err)
      }
    }

    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  // Compte à rebours visuel
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(c => c > 0 ? c - 1 : 60)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div>

      {/* Barre de statut */}
      <div className="flex items-center justify-between mb-8 bg-white rounded-2xl shadow px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-gray-600">
            Mis à jour à {lastUpdate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <span className="text-sm text-gray-400">
          Prochain refresh dans <span className="font-bold text-green-600">{countdown}s</span>
        </span>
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
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 mb-8 flex items-center gap-3 animate-pulse">
          <span className="text-2xl">🚨</span>
          <p className="text-red-700 font-semibold">
            {summary.critiques} capteur{summary.critiques > 1 ? 's' : ''} critique{summary.critiques > 1 ? 's' : ''} — intervention requise
          </p>
        </div>
      )}

      {/* Grille capteurs avec jauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sensors.map((sensor) => (
          <div
            key={sensor.id}
            className={`bg-white rounded-2xl shadow p-6 flex flex-col gap-4 ${
              sensor.interpretation === 'CRITIQUE' ? 'ring-2 ring-red-400' :
              sensor.interpretation === 'ALERTE'   ? 'ring-2 ring-orange-400' : ''
            }`}
          >
            <div className="text-center">
              <h3 className="font-semibold text-gray-700">{sensor.name}</h3>
              <p className="text-gray-400 text-xs mt-1">{sensor.farmName}</p>
            </div>

            {/* Jauge SVG animée */}
            <div className="flex justify-center">
              <HumidityGauge humidity={sensor.humidity} size="lg" />
            </div>

            {/* Badge alerte */}
            <div className="flex justify-center">
              <AlertBadge humidity={sensor.humidity} />
            </div>

            {/* Température + Batterie */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-orange-50 rounded-xl p-3">
                <div className="text-orange-600 font-bold text-lg">
                  {sensor.temperature}°C
                </div>
                <div className="text-gray-400 text-xs">Température</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <div className={`font-bold text-lg ${
                  sensor.battery < 30 ? 'text-red-500' :
                  sensor.battery < 60 ? 'text-orange-500' : 'text-blue-600'
                }`}>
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