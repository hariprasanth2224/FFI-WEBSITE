import mongoose, { Schema, Document } from 'mongoose'

export interface ISchoolPartnership extends Document {
  schoolName: string
  principalName: string
  email: string
  phone: string
  city: string
  studentCount: number
  preferredDate: Date
  message: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  submittedAt: Date
}

const SchoolPartnershipSchema = new Schema<ISchoolPartnership>(
  {
    schoolName: {
      type: String,
      required: [true, 'School name is required'],
    },
    principalName: {
      type: String,
      required: [true, 'Principal name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
    },
    studentCount: {
      type: Number,
      required: [true, 'Student count is required'],
      min: 1,
    },
    preferredDate: {
      type: Date,
      required: [true, 'Preferred date is required'],
    },
    message: {
      type: String,
      required: false,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'completed'],
      default: 'pending',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.models.SchoolPartnership ||
  mongoose.model<ISchoolPartnership>(
    'SchoolPartnership',
    SchoolPartnershipSchema
  )
