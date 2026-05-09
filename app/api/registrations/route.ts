import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import StudentRegistration from '@/models/StudentRegistration'
import { successResponse, errorResponse, validateRequired } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const required = ['fullName', 'email', 'phone', 'grade', 'schoolName', 'city', 'programId', 'planType']
    const validation = validateRequired(body, required)

    if (validation) {
      return errorResponse(validation, 400)
    }

    // Connect to database
    await connectDB()

    // Check if student already registered
    const existing = await StudentRegistration.findOne({ email: body.email })
    if (existing) {
      return errorResponse('Email already registered', 409, 'Conflict')
    }

    // Create new registration
    const registration = await StudentRegistration.create(body)

    return successResponse(registration, 'Student registered successfully', 201)
  } catch (error) {
    console.error('Error:', error)
    return errorResponse('Internal server error', 500)
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const registrations = await StudentRegistration.find().limit(50)
    return successResponse(registrations, 'Registrations retrieved successfully')
  } catch (error) {
    console.error('Error:', error)
    return errorResponse('Internal server error', 500)
  }
}
