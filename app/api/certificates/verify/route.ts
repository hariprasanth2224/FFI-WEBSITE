import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Certificate from '@/models/Certificate'
import { successResponse, errorResponse } from '@/utils/api'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const certificateId = searchParams.get('id')

    if (!certificateId) {
      return errorResponse('Certificate ID is required', 400)
    }

    await connectDB()

    const certificate = await Certificate.findOne({ 
      certificateId: certificateId.toUpperCase() 
    })

    if (!certificate) {
      return errorResponse('Certificate not found', 404, 'Not Found')
    }

    return successResponse(certificate, 'Certificate verified successfully')
  } catch (error) {
    console.error('Error:', error)
    return errorResponse('Internal server error', 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { certificateId } = body

    if (!certificateId) {
      return errorResponse('Certificate ID is required', 400)
    }

    await connectDB()

    const certificate = await Certificate.findOne({
      certificateId: certificateId.toUpperCase(),
    })

    if (!certificate) {
      return errorResponse('Certificate not found', 404, 'Not Found')
    }

    return successResponse(certificate, 'Certificate verified successfully')
  } catch (error) {
    console.error('Error:', error)
    return errorResponse('Internal server error', 500)
  }
}
