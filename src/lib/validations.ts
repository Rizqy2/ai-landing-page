import { z } from 'zod'

export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
})

export const idSchema = z.object({
  id: z.string().min(1),
})

export type PaginationParams = z.infer<typeof paginationSchema>
