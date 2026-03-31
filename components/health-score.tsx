'use client'
import { motion } from 'framer-motion'
import { Shield, Check } from 'lucide-react'
import { GlassCard } from './glass-card'

const metrics = [
  { label: 'Liquidity Ratio', value: 92 },
  { label: 'Debt-to-Equity', value: 78 },
  { label: 'Profit Margin', value: 45.8 },
  { label: 'Burn Rate', value: 85 },
]

export function HealthScore() {
  const score = 87
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (score / 100) * circumference
  return (
    <GlassCard delay={0.5} tilt glow="teal" className="p-5">
      <div className="flex items-center gap-2 mb-5"><Shield className="w-4 h-4 text-fin-teal" /><h3 className="text-base font-semibold text-fin-text-primary">Financial Health</h3></div>
      <div className="flex items-center justify-center mb-5">
        <div className="relative w-[130px] h-[130px]">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="6" />
            <motion.circle cx="50" cy="50" r="45" fill="none" stroke="url(#healthGradient)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }}
              transition={{ delay: 0.7, duration: 1.5, ease: [0.4, 0, 0.2, 1] }} />
            <defs><linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#06D6A0" /><stop offset="100%" stopColor="#4CC9F0" /></linearGradient></defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.4 }} className="text-3xl font-bold text-gradient-teal">{score}</motion.span>
            <span className="text-[10px] text-fin-text-muted font-medium">out of 100</span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {metrics.map((metric, i) => (
          <motion.div key={metric.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.08 }} className="flex items-center justify-between">
            <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-fin-teal" /><span className="text-xs text-fin-text-secondary">{metric.label}</span></div>
            <span className="text-xs font-semibold text-fin-text-primary tabular-nums">{metric.value > 10 ? `${metric.value}%` : metric.value}</span>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
