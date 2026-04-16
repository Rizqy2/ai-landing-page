import { z } from 'zod'

// Validasi environment variables saat startup
// Ini akan throw error yang jelas jika ada env yang missing

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  
  
  REVALIDATE_SECRET: z.string().optional(),
})

// Parse dan validasi
const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error('❌ Environment variables tidak valid:')
  console.error(parsed.error.flatten().fieldErrors)
  throw new Error('Invalid environment configuration')
}

export const env = parsed.data
