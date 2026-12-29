import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Fades content in on scroll. It is only hidden after mount, and only when it
 * starts below the fold, so prerendered HTML is always readable without JS.
 */
export function Reveal({
  children,
  className = '',
  effect = 'up',
}: {
  children: ReactNode
  className?: string
  effect?: 'up' | 'zoom'
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    if (element.getBoundingClientRect().top < window.innerHeight) return

    element.classList.add('reveal-hidden')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        element.classList.remove('reveal-hidden')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -5% 0px' },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      element.classList.remove('reveal-hidden')
    }
  }, [])

  return (
    <div ref={ref} className={`reveal reveal-${effect} ${className}`}>
      {children}
    </div>
  )
}

/** Counts up once scrolled into view. Renders the final value on the server. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / 1500, 1)
        setShown(Math.round(value * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={ref}>{shown}</span>
}
