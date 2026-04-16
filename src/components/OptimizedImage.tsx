import Image, { ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad'> {
  containerClassName?: string
  showSkeleton?: boolean
}

export function OptimizedImage({
  containerClassName,
  showSkeleton = true,
  className,
  alt,
  ...props
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden', containerClassName)}>
      {showSkeleton && !loaded && (
        <div className="absolute inset-0 animate-pulse bg-muted" />
      )}
      <Image
        className={cn(
          'transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        alt={alt}
        onLoad={() => setLoaded(true)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        {...props}
      />
    </div>
  )
}
