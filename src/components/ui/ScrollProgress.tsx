'use client'
import { useScrollProgress } from '@/hooks/useAnimation'

export function ScrollProgress() {
  const progress = useScrollProgress()
  return (
    <div
      className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-primary to-purple-500 transition-all duration-75"
      style={{ width: `${progress}%` }}
    />
  )
}
