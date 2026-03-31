import mongoose, { Schema, Model } from 'mongoose'

export interface IFarm {
  _id:        string
  name:       string
  location:   string
  country:    string
  userId:     string
  sensors:    string[]
  createdAt:  Date
}

const FarmSchema = new Schema<IFarm>({
  name:      { type: String, required: true },
  location:  { type: String, required: true },
  country:   { type: String, default: 'MR' },
  userId:    { type: String, required: true },
  sensors:   [{ type: String }],
  createdAt: { type: Date, default: Date.now },
})

const Farm: Model<IFarm> =
  mongoose.models.Farm ||
  mongoose.model<IFarm>('Farm', FarmSchema)

export default Farm