import { NextResponse } from 'next/server'
import { ApiResponse } from '@/types'

/**
 * Send success response
 */
export function successResponse<T>(
  data: T,
  message: string = 'Success',
  statusCode: number = 200
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status: statusCode }
  )
}

/**
 * Send error response
 */
export function errorResponse(
  error: string,
  statusCode: number = 400,
  message: string = 'Error'
): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      message,
      error,
    },
    { status: statusCode }
  )
}

/**
 * Handle API errors
 */
export function handleApiError(error: unknown): NextResponse<ApiResponse<null>> {
  console.error('API Error:', error)

  if (error instanceof Error) {
    return errorResponse(error.message, 500, 'Internal Server Error')
  }

  return errorResponse(
    'An unexpected error occurred',
    500,
    'Internal Server Error'
  )
}

/**
 * Validate required fields
 */
export function validateRequired(
  data: Record<string, any>,
  requiredFields: string[]
): string | null {
  for (const field of requiredFields) {
    if (!data[field]) {
      return `${field} is required`
    }
  }
  return null
}

/**
 * Sanitize input
 */
export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}

/**
 * Rate limiting helper
 */
export function createRateLimiter(
  maxRequests: number = 10,
  windowMs: number = 60000
) {
  const requests = new Map<string, number[]>()

  return (key: string): boolean => {
    const now = Date.now()
    const timestamps = requests.get(key) || []

    // Remove old timestamps outside the window
    const validTimestamps = timestamps.filter((ts) => now - ts < windowMs)

    if (validTimestamps.length >= maxRequests) {
      return false // Rate limit exceeded
    }

    validTimestamps.push(now)
    requests.set(key, validTimestamps)

    return true
  }
}
