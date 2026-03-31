import { connectDB } from '@/lib/mongodb'
import SensorData from '@/models/SensorData'

export async function POST(req: Request) {
  try {
    await connectDB()
    const body = await req.json()

    if (!body.sensorId || body.humidity === undefined || body.temperature === undefined) {
      return Response.json(
        { error: 'Champs requis : sensorId, humidity, temperature' },
        { status: 400 }
      )
    }

    const interpretation =
      body.humidity < 20 ? 'CRITIQUE' :
      body.humidity < 40 ? 'ALERTE' : 'OPTIMAL'

    const newData = await SensorData.create({
      sensorId:    body.sensorId,
      humidity:    Number(body.humidity),
      temperature: Number(body.temperature),
      battery:     Number(body.battery ?? 100),
      interpretation,
    })

    console.log(`📡 ${newData.sensorId} : ${newData.humidity}% — ${interpretation}`)

    return Response.json({ success: true, data: newData }, { status: 201 })

  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function GET() {
  try {
    await connectDB()
    const total = await SensorData.countDocuments()
    const data  = await SensorData.find().sort({ timestamp: -1 }).limit(10).lean()
    return Response.json({ total, data })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
