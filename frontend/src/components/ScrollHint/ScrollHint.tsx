import { useEffect, useState } from 'react'
import './ScrollHint.css'

function ScrollHint() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY < 24)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <div className="scroll-hint" aria-hidden="true">
      <span>Scroll to explore</span>
      <span className="scroll-hint-arrow">↓</span>
    </div>
  )
}

export default ScrollHint
