'use client'
import { motion } from 'framer-motion'
import { Bot, Sparkles, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react'
import { GlassCard } from './glass-card'
import { aiInsights } from '@/lib/mock-data'
import clsx from 'clsx'

const iconMap = { opportunity: TrendingUp, warning: AlertTriangle, insight: Lightbulb }
const colorMap = {
  opportunity: { text: 'text-fin-teal', bg: 'bg-fin-teal-dim', border: 'border-fin-teal/20', accent: '#06D6A0' },
  warning: { text: 'text-fin-amber', bg: 'bg-fin-amber-dim', border: 'border-fin-amber/20', accent: '#FFD166' },
  insight: { text: 'text-fin-violet', bg: 'bg-fin-violet-dim', border: 'border-fin-violet/20', accent: '#7B61FF' },
}

export function AIInsights() {
  return (
    <GlassCard delay={0.45} animatedBorder className="p-5 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-fin-teal/5 blur-3xl pointer-events-none" />
      <div className="flex items-center gap-3 mb-5 relative">
        <div className="w-9 h-9 rounded-xl bg-gradient-teal flex items-center justify-center"><Bot className="w-5 h-5 text-fin-bg" /></div>
        <div className="flex-1">
          <div className="flex items-center gap-2"><h3 className="text-base font-semibold text-fin-text-primary">AI Financial Advisor</h3><Sparkles className="w-3.5 h-3.5 text-fin-teal animate-pulse-slow" /></div>
          <p className="text-[11px] text-fin-text-muted">Powered by predictive analytics</p>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-fin-teal/10 border border-fin-teal/20">
          <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fin-teal opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-fin-teal"></span></span>
          <span className="text-[10px] font-medium text-fin-teal">Analyzing</span>
        </div>
      </div>
      <div className="space-y-3 relative">
        {aiInsights.map((insight, i) => {
          const Icon = iconMap[insight.type]; const colors = colorMap[insight.type]
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
              className={clsx('p-3.5 rounded-xl border transition-all duration-200 hover:scale-[1.01] cursor-pointer bg-white/[0.02]', colors.border)}>
              <div className="flex items-start gap-3">
                <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5', colors.bg)}><Icon className={clsx('w-3.5 h-3.5', colors.text)} /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className={clsx('text-sm font-semibold', colors.text)}>{insight.title}</p>
                    <span className="text-[10px] text-fin-text-muted flex-shrink-0 tabular-nums">{insight.confidence}% conf.</span>
                  </div>
                  <p className="text-xs text-fin-text-secondary leading-relaxed">{insight.message}</p>
                </div>
              </div>
              <div className="mt-3 h-1 rounded-full bg-white/[0.05] overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${insight.confidence}%` }} transition={{ delay: 0.8 + i * 0.12, duration: 0.8, ease: 'easeOut' }} className="h-full rounded-full" style={{ background: colors.accent }} />
              </div>
            </motion.div>
          )
        })}
      </div>
    </GlassCard>
  )
}
