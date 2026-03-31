import { connectDB } from '@/lib/mongodb'
import Sensor from '@/models/Sensor'
import SensorData from '@/models/SensorData'
import Farm from '@/models/Farm'

export async function GET(req: Request) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const userId = searchParams.get('userId')

    // Récupérer les capteurs actifs (filtrés par userId si fourni)
    const query: any = { active: true }
    if (userId) query.userId = userId

    const sensors = await Sensor.find(query).lean()

    if (sensors.length === 0) {
      return Response.json({
        summary:  { total: 0, critiques: 0, alertes: 0, optimaux: 0 },
        sensors:  [],
      })
    }

    // Récupérer les fermes associées
    const farmIds = [...new Set(sensors.map(s => s.farmId))]
    const farms   = await Farm.find({ _id: { $in: farmIds } }).lean()
    const farmMap: Record<string, string> = {}
    farms.forEach(f => { farmMap[f._id.toString()] = f.name })

    // Récupérer la dernière mesure de chaque capteur (agrégation)
    const sensorIds  = sensors.map(s => s.sensorId)
    const latestData = await SensorData.aggregate([
      { $match: { sensorId: { $in: sensorIds } } },
      { $sort:  { timestamp: -1 } },
      { $group: { _id: '$sensorId', latest: { $first: '$$ROOT' } } },
    ])

    const dataMap: Record<string, any> = {}
    latestData.forEach(item => { dataMap[item._id] = item.latest })

    // Construire la réponse combinée
    const result = sensors.map(s => {
      const latest = dataMap[s.sensorId]
      return {
        id:             s.sensorId,
        sensorId:       s.sensorId,
        name:           s.name,
        farmId:         s.farmId,
        farmName:       farmMap[s.farmId] ?? 'Ferme inconnue',
        userId:         s.userId,
        humidity:       latest?.humidity    ?? 0,
        temperature:    latest?.temperature ?? 0,
        battery:        latest?.battery     ?? 0,
        interpretation: latest?.interpretation ?? 'CRITIQUE',
        lastSeen:       latest?.timestamp   ?? new Date(),
      }
    })

    const summary = {
      total:     result.length,
      critiques: result.filter(s => s.interpretation === 'CRITIQUE').length,
      alertes:   result.filter(s => s.interpretation === 'ALERTE').length,
      optimaux:  result.filter(s => s.interpretation === 'OPTIMAL').length,
    }

    return Response.json({ summary, sensors: result })

  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
