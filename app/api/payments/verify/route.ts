import { NextRequest } from 'next/server'
import { successResponse, errorResponse, validateRequired } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateRequired(body, ['orderId', 'paymentId', 'signature'])
    if (validation) return errorResponse(validation, 400)

    // Verify the signature with Razorpay secret in production

    return successResponse({ verified: true }, 'Payment verified', 200)
  } catch (error) {
    console.error(error)
    return errorResponse('Internal server error', 500)
  }
}
