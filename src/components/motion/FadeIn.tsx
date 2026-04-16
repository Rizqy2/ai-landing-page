'use client'
import { useFadeIn } from '@/hooks/useAnimation'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface FadeInProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
}

export function FadeIn({ children, className, delay = 0, direction = 'up' }: FadeInProps) {
  const { ref, visible } = useFadeIn()

  const directionClass = {
    up:    'translate-y-8',
    down:  '-translate-y-8',
    left:  'translate-x-8',
    right: '-translate-x-8',
    none:  '',
  }[direction]

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn(
        'transition-all duration-700 ease-out',
        visible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${directionClass}`,
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
