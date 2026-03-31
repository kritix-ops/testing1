'use client'
import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  decimals?: number
  className?: string
}

export function AnimatedCounter({ value, prefix = '', suffix = '', duration = 1500, decimals = 0, className = '' }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const startTime = useRef<number | null>(null)
  const frameRef = useRef<number>(0)
  const hasAnimated = useRef(false)
  const elementRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          startTime.current = null
          const animate = (timestamp: number) => {
            if (!startTime.current) startTime.current = timestamp
            const elapsed = timestamp - startTime.current
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 4)
            setDisplayValue(eased * value)
            if (progress < 1) { frameRef.current = requestAnimationFrame(animate) }
            else { setDisplayValue(value) }
          }
          frameRef.current = requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )
    if (elementRef.current) observer.observe(elementRef.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frameRef.current) }
  }, [value, duration])

  const formatted = displayValue.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return <span ref={elementRef} className={`tabular-nums ${className}`}>{prefix}{formatted}{suffix}</span>
}
