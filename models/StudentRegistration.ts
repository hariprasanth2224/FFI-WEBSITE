import mongoose, { Schema, Document } from 'mongoose'

export interface IStudentRegistration extends Document {
  fullName: string
  email: string
  phone: string
  grade: string
  schoolName: string
  city: string
  programId: string
  planType: 'basic' | 'premium' | 'advanced'
  paymentStatus: 'pending' | 'completed' | 'failed'
  registeredAt: Date
  certificateId?: string
}

const StudentRegistrationSchema = new Schema<IStudentRegistration>(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      unique: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    grade: {
      type: String,
      required: [true, 'Grade is required'],
      enum: ['10', '11', '12'],
    },
    schoolName: {
      type: String,
      required: [true, 'School name is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
    },
    programId: {
      type: String,
      required: [true, 'Program ID is required'],
    },
    planType: {
      type: String,
      required: true,
      enum: ['basic', 'premium', 'advanced'],
      default: 'premium',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    registeredAt: {
      type: Date,
      default: Date.now,
    },
    certificateId: String,
  },
  { timestamps: true }
)

export default mongoose.models.StudentRegistration ||
  mongoose.model<IStudentRegistration>(
    'StudentRegistration',
    StudentRegistrationSchema
  )
