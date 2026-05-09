import mongoose, { Schema, Document } from 'mongoose'

export interface IContactInquiry extends Document {
  name: string
  email: string
  grade?: string
  school?: string
  message: string
  inquiryType: 'general' | 'school' | 'student'
  submittedAt: Date
}

const ContactInquirySchema = new Schema<IContactInquiry>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
    },
    grade: {
      type: String,
      enum: ['10', '11', '12'],
    },
    school: String,
    message: {
      type: String,
      required: [true, 'Message is required'],
    },
    inquiryType: {
      type: String,
      enum: ['general', 'school', 'student'],
      default: 'general',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.models.ContactInquiry ||
  mongoose.model<IContactInquiry>(
    'ContactInquiry',
    ContactInquirySchema
  )
