import type { ComponentProps } from 'react'
import sizes from '@/data/image-sizes.json'

type Props = ComponentProps<'img'> & {
  src: string
  alt: string
  /** Set for images visible on first paint; everything else loads lazily. */
  priority?: boolean
}

/** <img> with intrinsic dimensions filled in, so lazy images don't shift layout. */
export function Img({ src, alt, priority = false, ...props }: Props) {
  const size = (sizes as Record<string, number[]>)[src]
  return (
    <img
      src={src}
      alt={alt}
      width={size?.[0]}
      height={size?.[1]}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      {...props}
    />
  )
}
