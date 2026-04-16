import { unstable_cache } from 'next/cache'

// Wrapper untuk cache dengan revalidation
export function createCachedFetcher<T>(
  fetcher: (...args: unknown[]) => Promise<T>,
  keyParts: string[],
  options?: { revalidate?: number; tags?: string[] }
) {
  return unstable_cache(fetcher, keyParts, {
    revalidate: options?.revalidate ?? 3600, // default 1 jam
    tags: options?.tags ?? keyParts,
  })
}

// Cache tags untuk on-demand revalidation
export const CACHE_TAGS = {
  ALL: 'all',
  ,
} as const

// Helper untuk revalidate cache via API
export async function revalidateTag(tag: string) {
  const res = await fetch(`/api/revalidate?tag=${tag}&secret=${process.env.REVALIDATE_SECRET}`, {
    method: 'POST',
  })
  return res.json()
}
