// Route de seed — à appeler UNE SEULE FOIS pour initialiser la base de données
// GET http://localhost:3000/api/seed

import { connectDB } from '@/lib/mongodb'
import Farm from '@/models/Farm'
import Sensor from '@/models/Sensor'
import SensorData from '@/models/SensorData'

// Génère 24 points de mesure (1 par heure, remontant 24h en arrière)
function generateHistory(sensorId: string, baseHumidity: number) {
  const now = Date.now()
  return Array.from({ length: 24 }, (_, i) => {
    const humidity       = Math.max(10, Math.round(baseHumidity - i * 1.5 + Math.random() * 5))
    const temperature    = Number((33 + Math.random() * 6).toFixed(1))
    const battery        = Math.max(20, 90 - i)
    const interpretation = humidity < 20 ? 'CRITIQUE' : humidity < 40 ? 'ALERTE' : 'OPTIMAL'
    return { sensorId, humidity, temperature, battery, interpretation, timestamp: new Date(now - i * 3600_000) }
  })
}

export async function GET() {
  try {
    await connectDB()

    // ── 1. Fermes ────────────────────────────────────────────────────────────
    const farm1 = await Farm.findOneAndUpdate(
      { name: 'Ferme Rosso' },
      { name: 'Ferme Rosso', location: 'Rosso, Trarza', country: 'MR', userId: '1', sensors: [] },
      { upsert: true, new: true }
    )
    const farm2 = await Farm.findOneAndUpdate(
      { name: 'Ferme Boghé' },
      { name: 'Ferme Boghé', location: 'Boghé, Brakna', country: 'MR', userId: '2', sensors: [] },
      { upsert: true, new: true }
    )

    // ── 2. Capteurs ──────────────────────────────────────────────────────────
    await Sensor.findOneAndUpdate(
      { sensorId: 'SN-TEST-001' },
      { sensorId: 'SN-TEST-001', name: 'Zone A — Maïs',        farmId: farm1._id.toString(), userId: '1', type: 'humidity', active: true },
      { upsert: true, new: true }
    )
    await Sensor.findOneAndUpdate(
      { sensorId: 'SN-TEST-002' },
      { sensorId: 'SN-TEST-002', name: 'Zone B — Riz',         farmId: farm1._id.toString(), userId: '1', type: 'humidity', active: true },
      { upsert: true, new: true }
    )
    await Sensor.findOneAndUpdate(
      { sensorId: 'SN-TEST-003' },
      { sensorId: 'SN-TEST-003', name: 'Zone C — Maraîchage',  farmId: farm2._id.toString(), userId: '2', type: 'humidity', active: true },
      { upsert: true, new: true }
    )

    // Mettre à jour les listes de capteurs dans chaque ferme
    await Farm.findByIdAndUpdate(farm1._id, { sensors: ['SN-TEST-001', 'SN-TEST-002'] })
    await Farm.findByIdAndUpdate(farm2._id, { sensors: ['SN-TEST-003'] })

    // ── 3. Historique (seulement si la collection est vide) ──────────────────
    const existingCount = await SensorData.countDocuments()
    let insertedHistory = 0

    if (existingCount === 0) {
      const history = [
        ...generateHistory('SN-TEST-001', 67),
        ...generateHistory('SN-TEST-002', 55),
        ...generateHistory('SN-TEST-003', 30),
      ]
      await SensorData.insertMany(history)
      insertedHistory = history.length
    }

    return Response.json({
      success:          true,
      message:          'Base de données initialisée avec succès',
      fermes:           2,
      capteurs:         3,
      historiqueInséré: insertedHistory,
      historiqueNote:   existingCount > 0 ? `${existingCount} mesures existantes préservées` : undefined,
    })

  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
