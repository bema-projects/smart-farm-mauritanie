import mongoose, { Schema, Model } from 'mongoose'

export interface ISensorData {
  sensorId:       string
  humidity:       number
  temperature:    number
  battery:        number
  interpretation: 'OPTIMAL' | 'ALERTE' | 'CRITIQUE'
  timestamp:      Date
}

const SensorDataSchema = new Schema<ISensorData>({
  sensorId:       { type: String, required: true },
  humidity:       { type: Number, required: true },
  temperature:    { type: Number, required: true },
  battery:        { type: Number, required: true },
  interpretation: {
    type: String,
    enum: ['OPTIMAL', 'ALERTE', 'CRITIQUE'],
    required: true
  },
  timestamp: { type: Date, default: Date.now },
})

const SensorData: Model<ISensorData> =
  mongoose.models.SensorData ||
  mongoose.model<ISensorData>('SensorData', SensorDataSchema)

export default SensorData
