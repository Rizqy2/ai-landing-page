import type { Metric } from 'web-vitals'

export function reportWebVitals(metric: Metric) {
  const { name, value, rating, id } = metric

  // Log di development
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Web Vitals] ${name}: ${Math.round(value)}ms (${rating})`)
  }

  // Kirim ke analytics di production
  if (process.env.NODE_ENV === 'production') {
    // Bisa dikirim ke Google Analytics, Vercel Analytics, dsb.
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as unknown as { gtag: Function }).gtag('event', name, {
        value: Math.round(name === 'CLS' ? value * 1000 : value),
        event_category: 'Web Vitals',
        event_label: id,
        non_interaction: true,
      })
    }
  }
}

// Threshold berdasarkan Google guidelines
export const WEB_VITALS_THRESHOLDS = {
  LCP: { good: 2500, needsImprovement: 4000 },   // Largest Contentful Paint
  INP: { good: 200,  needsImprovement: 500 },    // Interaction to Next Paint
  CLS: { good: 0.1,  needsImprovement: 0.25 },  // Cumulative Layout Shift
  FCP: { good: 1800, needsImprovement: 3000 },   // First Contentful Paint
  TTFB: { good: 800, needsImprovement: 1800 },   // Time to First Byte
} as const
