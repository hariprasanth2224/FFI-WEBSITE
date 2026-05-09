import mongoose, { Schema, Document } from 'mongoose'

export interface IPayment extends Document {
  orderId: string
  studentId: string
  amount: number
  currency: string
  status: 'pending' | 'success' | 'failed'
  method: string
  razorpayPaymentId?: string
  razorpayOrderId?: string
  createdAt: Date
}

const PaymentSchema = new Schema<IPayment>(
  {
    orderId: {
      type: String,
      required: [true, 'Order ID is required'],
      unique: true,
    },
    studentId: {
      type: String,
      required: [true, 'Student ID is required'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
    },
    currency: {
      type: String,
      default: 'INR',
    },
    status: {
      type: String,
      enum: ['pending', 'success', 'failed'],
      default: 'pending',
    },
    method: {
      type: String,
      required: [true, 'Payment method is required'],
    },
    razorpayPaymentId: String,
    razorpayOrderId: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.models.Payment ||
  mongoose.model<IPayment>('Payment', PaymentSchema)

  