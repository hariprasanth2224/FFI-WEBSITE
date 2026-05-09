import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import ContactInquiry from '@/models/ContactInquiry'
import { successResponse, errorResponse, validateRequired } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateRequired(body, ['name', 'email', 'message'])
    if (validation) return errorResponse(validation, 400)

    await connectDB()

    const inquiry = await ContactInquiry.create(body)

    return successResponse(inquiry, 'Contact inquiry submitted', 201)
  } catch (error) {
    console.error(error)
    return errorResponse('Internal server error', 500)
  }
}
