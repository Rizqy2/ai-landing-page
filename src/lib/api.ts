import { NextResponse } from 'next/server'

export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

export function errorResponse(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status })
}

export function notFound(resource = 'Resource') {
  return errorResponse(`${resource} not found`, 404)
}

export function unauthorized() {
  return errorResponse('Unauthorized', 401)
}

export function serverError(err: unknown) {
  console.error('Server error:', err)
  const message = err instanceof Error ? err.message : 'Internal server error'
  return errorResponse(message, 500)
}
