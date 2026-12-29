import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

export function BackToTop() {
  const path = useRef<SVGPathElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0
      // Written directly to the DOM so scrolling doesn't re-render.
      if (path.current) path.current.style.strokeDashoffset = String(1 - progress)
      setVisible(window.scrollY > 50)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`progress-wrap${visible ? ' active-progress' : ''}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Icon name="chevron-up" />
      <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102" aria-hidden="true">
        <path ref={path} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" pathLength={1} strokeDasharray={1} style={{ strokeDashoffset: 1 }} />
      </svg>
    </button>
  )
}
