import { useEffect, useRef, useState, type HTMLAttributes, type PropsWithChildren } from 'react'

type ScrollRevealProps = PropsWithChildren<HTMLAttributes<HTMLElement>>

function ScrollReveal({ children, className = '', ...props }: ScrollRevealProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.15 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      {...props}
    >
      {children}
    </section>
  )
}

export default ScrollReveal