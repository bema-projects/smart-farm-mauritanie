import mongoose, { Schema, Model } from 'mongoose'

export interface ISensor {
  _id:        string
  sensorId:   string
  name:       string
  farmId:     string
  userId:     string
  type:       'humidity' | 'npk' | 'weather'
  active:     boolean
  createdAt:  Date
}

const SensorSchema = new Schema<ISensor>({
  sensorId:  { type: String, required: true, unique: true },
  name:      { type: String, required: true },
  farmId:    { type: String, required: true },
  userId:    { type: String, required: true },
  type:      { type: String, enum: ['humidity', 'npk', 'weather'], default: 'humidity' },
  active:    { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
})

const Sensor: Model<ISensor> =
  mongoose.models.Sensor ||
  mongoose.model<ISensor>('Sensor', SensorSchema)

export default Sensor