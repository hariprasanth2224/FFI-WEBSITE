import { NextRequest } from 'next/server'
import { generateOrderId } from '@/utils/helpers'
import { successResponse, errorResponse, validateRequired } from '@/utils/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateRequired(body, ['studentId', 'amount', 'currency'])
    if (validation) return errorResponse(validation, 400)

    // In production integrate with Razorpay here to create an order.
    // This is a skeleton that returns a mock order id.

    const orderId = generateOrderId()

    return successResponse({ orderId }, 'Order created', 201)
  } catch (error) {
    console.error(error)
    return errorResponse('Internal server error', 500)
  }
}
