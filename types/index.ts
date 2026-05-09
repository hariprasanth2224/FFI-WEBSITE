// Student Registration
export interface StudentRegistration {
  _id?: string
  fullName: string
  email: string
  phone: string
  grade: string
  schoolName: string
  city: string
  programId: string
  planType: 'basic' | 'premium' | 'advanced'
  paymentStatus: 'pending' | 'completed' | 'failed'
  registeredAt?: Date
  certificateId?: string
}

// School Partnership
export interface SchoolPartnership {
  _id?: string
  schoolName: string
  principalName: string
  email: string
  phone: string
  city: string
  studentCount: number
  preferredDate: Date
  message: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  submittedAt?: Date
}

// Certificate
export interface Certificate {
  _id?: string
  studentName: string
  certificateId: string
  workshopTitle: string
  completionDate: Date
  qrCode: string
  verified: boolean
  issuedAt?: Date
}

// Program/Workshop
export interface Workshop {
  _id?: string
  title: string
  description: string
  duration: number
  modules: string[]
  price: {
    basic: number
    premium: number
    advanced: number
  }
  facilitator: string
  maxStudents: number
  status: 'draft' | 'active' | 'completed'
}

// Mentor
export interface Mentor {
  _id?: string
  name: string
  role: string
  company: string
  bio: string
  image: string
  linkedIn?: string
  twitter?: string
  expertise: string[]
}

// Blog Post
export interface BlogPost {
  _id?: string
  title: string
  slug: string
  content: string
  excerpt: string
  image: string
  author: string
  category: string
  tags: string[]
  published: boolean
  createdAt?: Date
  updatedAt?: Date
}

// Contact Inquiry
export interface ContactInquiry {
  _id?: string
  name: string
  email: string
  grade?: string
  school?: string
  message: string
  inquiryType: 'general' | 'school' | 'student'
  submittedAt?: Date
}

// Payment
export interface Payment {
  _id?: string
  orderId: string
  studentId: string
  amount: number
  currency: string
  status: 'pending' | 'success' | 'failed'
  method: string
  razorpayPaymentId?: string
  razorpayOrderId?: string
  createdAt?: Date
}

// API Response
export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
  error?: string
}
