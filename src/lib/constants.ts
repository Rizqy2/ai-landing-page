// ═══════════════════════════════════════════
//  App Constants — Edit di sini untuk update
// ═══════════════════════════════════════════

export const APP = {
  name: 'ai-landing-page',
  description: 'Landing page for AI startup with pricing and waitlist',
  version: '1.0.0',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: process.env.CONTACT_EMAIL || 'hello@example.com',
} as const

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const

export const ROUTES = {
  HOME: '/',
} as const

export const API = {
  BASE: '/api',

} as const
