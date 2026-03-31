'use client'

type Props = {
  humidity: number
  size?: 'sm' | 'md' | 'lg'
}

export default function HumidityGauge({ humidity, size = 'md' }: Props) {

  const color =
    humidity < 20 ? '#EF4444' :
    humidity < 40 ? '#F97316' : '#22C55E'

  const dimensions = {
    sm: { width: 80,  height: 80,  stroke: 6,  fontSize: 14 },
    md: { width: 120, height: 120, stroke: 8,  fontSize: 20 },
    lg: { width: 160, height: 160, stroke: 10, fontSize: 28 },
  }

  const { width, height, stroke, fontSize } = dimensions[size]
  const radius      = (width / 2) - stroke
  const circumference = 2 * Math.PI * radius
  const progress    = ((100 - humidity) / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={width} height={height} className="rotate-[-90deg]">
        {/* Cercle de fond */}
        <circle
          cx={width / 2}
          cy={height / 2}
          r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={stroke}
        />
        {/* Cercle de progression animé */}
        <circle
          cx={width / 2}
          cy={height / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease, stroke 0.5s ease' }}
        />
      </svg>

      {/* Valeur au centre */}
      <div className="relative" style={{ marginTop: -(height / 2 + 16) }}>
        <span style={{ fontSize, color, fontWeight: 'bold' }}>
          {humidity}%
        </span>
      </div>

      {/* Label */}
      <span className="text-gray-400 text-xs mt-1">Humidité</span>
    </div>
  )
}