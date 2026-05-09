import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import SchoolPartnership from '@/models/SchoolPartnership'
import { successResponse, errorResponse, validateRequired } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const required = ['schoolName', 'principalName', 'email', 'phone', 'city', 'studentCount', 'preferredDate']
    const validation = validateRequired(body, required)
    if (validation) return errorResponse(validation, 400)

    await connectDB()

    const partnership = await SchoolPartnership.create(body)

    return successResponse(partnership, 'Partnership inquiry submitted', 201)
  } catch (error) {
    console.error(error)
    return errorResponse('Internal server error', 500)
  }
}
