import { connectDB } from '@/lib/mongodb'
import SensorData from '@/models/SensorData'

export async function GET() {
  try {
    await connectDB()

    const count = await SensorData.countDocuments()

    return Response.json({
      status: '✅ Connexion MongoDB réussie',
      base: 'SmartFarm_Learning',
      collection: 'SensorData',
      documents: count,
      message: count === 0 ? 'Base vide — prête pour /api/seed' : `${count} documents trouvés`
    })

  } catch (error: any) {
    return Response.json({
      status: '❌ Erreur',
      message: error.message,
    }, { status: 500 })
  }
}