import { connectDB } from '@/lib/mongodb'
import SensorData from '@/models/SensorData'

export async function GET(req: Request) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const sensorId = searchParams.get('sensorId')
    const limit    = Number(searchParams.get('limit') ?? 24)
    const since    = new Date(Date.now() - 24 * 60 * 60 * 1000) // 24h glissantes

    const query: any = { timestamp: { $gte: since } }
    if (sensorId) query.sensorId = sensorId

    const data = await SensorData
      .find(query)
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean()

    return Response.json({
      total:    data.length,
      sensorId: sensorId ?? 'tous',
      data,
    })

  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
