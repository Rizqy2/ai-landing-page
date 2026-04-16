import { NextResponse } from 'next/server'


export async function GET() {
  const startTime = Date.now()
  
  const checks: Record<string, unknown> = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version || '1.0.0',
    environment: process.env.NODE_ENV,
  }

  

  checks.responseTime = `${Date.now() - startTime}ms`
  
  const statusCode = checks.status === 'ok' ? 200 : 503
  return NextResponse.json(checks, { status: statusCode })
}
