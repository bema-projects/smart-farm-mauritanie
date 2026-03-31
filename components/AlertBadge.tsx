'use client'

type Props = {
  humidity: number
}

export default function AlertBadge({ humidity }: Props) {

  if (humidity < 20) {
    return (
      <div className="flex flex-col items-center gap-2">
        <span className="bg-red-100 border-2 border-red-400 text-red-800 px-6 py-3 rounded-full font-bold text-xl animate-pulse">
          🔴 CRITIQUE
        </span>
        <span className="text-red-600 font-semibold text-2xl">{humidity}%</span>
        <span className="text-red-500 text-sm">Allumez la pompe immédiatement !</span>
      </div>
    )
  }

  if (humidity < 40) {
    return (
      <div className="flex flex-col items-center gap-2">
        <span className="bg-orange-100 border-2 border-orange-400 text-orange-800 px-6 py-3 rounded-full font-bold text-xl">
          🟠 ALERTE
        </span>
        <span className="text-orange-600 font-semibold text-2xl">{humidity}%</span>
        <span className="text-orange-500 text-sm">Planifiez un arrosage aujourd'hui</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="bg-green-100 border-2 border-green-400 text-green-800 px-6 py-3 rounded-full font-bold text-xl">
        🟢 OPTIMAL
      </span>
      <span className="text-green-600 font-semibold text-2xl">{humidity}%</span>
      <span className="text-green-500 text-sm">Sol bien hydraté</span>
    </div>
  )
}