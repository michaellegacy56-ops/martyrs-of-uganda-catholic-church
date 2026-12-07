
import Image from 'next/image'
import type { Media } from '@/payload-types'

export function MediaImage({
  media,
  fallback,
  alt,
  className = 'object-cover',
}: {
  media?: string | number | Media | null
  fallback?: string
  alt?: string
  className?: string
}) {
  const document = media && typeof media === 'object' ? media : null
  const src = document?.url || (typeof media === 'string' ? media : fallback)

  if (!src) {
    return <div className="h-full w-full bg-current/10" aria-hidden="true" />
  }

  return (
    <Image
      src={src}
      alt={alt || document?.alt || ''}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className={className}
    />
  )
}
