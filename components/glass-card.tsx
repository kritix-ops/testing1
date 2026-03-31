'use client'
import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface GlassCardProps {
  children: ReactNode
  className?: string
  tilt?: boolean
  glow?: 'teal' | 'violet' | 'coral' | 'none'
  delay?: number
  animatedBorder?: boolean
}

export function GlassCard({ children, className = '', tilt = false, glow = 'none', delay = 0, animatedBorder = false }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('')

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tilt || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -4
    const rotateY = ((x - centerX) / centerX) * 4
    setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`)
  }

  const handleMouseLeave = () => {
    if (!tilt) return
    setTransform('perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  }

  const glowClasses = { teal: 'hover:shadow-glow-teal', violet: 'hover:shadow-glow-violet', coral: 'hover:shadow-glow-coral', none: '' }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      style={{ transform: tilt ? transform : undefined, transition: tilt ? 'transform 0.15s ease-out' : undefined }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={clsx('glass-card', animatedBorder && 'animated-border', glowClasses[glow], className)}
    >
      {children}
    </motion.div>
  )
}
