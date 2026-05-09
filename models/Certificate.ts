import mongoose, { Schema, Document } from 'mongoose'

export interface ICertificate extends Document {
  studentName: string
  certificateId: string
  workshopTitle: string
  completionDate: Date
  qrCode: string
  verified: boolean
  issuedAt: Date
}

const CertificateSchema = new Schema<ICertificate>(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
    },
    certificateId: {
      type: String,
      required: [true, 'Certificate ID is required'],
      unique: true,
      uppercase: true,
    },
    workshopTitle: {
      type: String,
      required: [true, 'Workshop title is required'],
    },
    completionDate: {
      type: Date,
      required: [true, 'Completion date is required'],
    },
    qrCode: {
      type: String,
      required: [true, 'QR code is required'],
    },
    verified: {
      type: Boolean,
      default: true,
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.models.Certificate ||
  mongoose.model<ICertificate>('Certificate', CertificateSchema)
