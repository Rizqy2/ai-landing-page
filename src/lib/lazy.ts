import dynamic from 'next/dynamic'
import { Suspense, ComponentType } from 'react'

// Generic lazy loader dengan fallback skeleton
export function lazyLoad<T extends object>(
  importFn: () => Promise<{ default: ComponentType<T> }>,
  fallback?: React.ReactNode
) {
  return dynamic(importFn, {
    loading: () => (fallback as React.ReactElement) || <ComponentSkeleton />,
    ssr: false,
  })
}

// Skeleton placeholder
function ComponentSkeleton() {
  return (
    <div className="animate-pulse bg-muted rounded-lg h-32 w-full" />
  )
}

// Intersection Observer hook untuk lazy-load sections
export function useLazySection(threshold = 0.1) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() } },
      { threshold, rootMargin: '50px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isVisible }
}

// Dynamic imports untuk heavy libraries
export const DynamicChart = lazyLoad(() => import('@/components/Chart'))
export const DynamicMap    = lazyLoad(() => import('@/components/Map'))
export const DynamicEditor = lazyLoad(() => import('@/components/Editor'))
