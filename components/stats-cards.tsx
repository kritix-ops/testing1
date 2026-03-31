'use client'
import { TrendingUp, TrendingDown, DollarSign, ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'
import { GlassCard } from './glass-card'
import { AnimatedCounter } from './animated-counter'
import { sparklineData } from '@/lib/mock-data'

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data); const min = Math.min(...data); const range = max - min || 1
  const h = 32; const w = 80
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ')
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="opacity-60">
      <defs><linearGradient id={`spark-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.3" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <polyline fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
      <polygon fill={`url(#spark-${color.replace('#','')})`} points={`0,${h} ${points} ${w},${h}`} />
    </svg>
  )
}

const stats = [
  { label: 'Total Revenue', value: 72000, prefix: '$', change: 14.3, changeLabel: 'vs last month', icon: DollarSign, color: '#06D6A0', glow: 'teal' as const, sparkline: sparklineData.revenue },
  { label: 'Expenses', value: 39000, prefix: '$', change: 8.1, changeLabel: 'vs last month', icon: ArrowDownLeft, color: '#FF6B6B', glow: 'coral' as const, sparkline: sparklineData.expenses },
  { label: 'Net Profit', value: 33000, prefix: '$', change: 22.2, changeLabel: 'vs last month', icon: ArrowUpRight, color: '#7B61FF', glow: 'violet' as const, sparkline: sparklineData.profit },
  { label: 'Cash Flow', value: 128400, prefix: '$', change: -2.4, changeLabel: 'net position', icon: Wallet, color: '#4CC9F0', glow: 'teal' as const, sparkline: sparklineData.cashFlow },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <GlassCard key={stat.label} tilt glow={stat.glow} delay={i * 0.08} className="p-5">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <MiniSparkline data={stat.sparkline} color={stat.color} />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-fin-text-muted font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-fin-text-primary tracking-tight"><AnimatedCounter value={stat.value} prefix={stat.prefix} /></p>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: stat.change >= 0 ? '#06D6A0' : '#FF6B6B', background: stat.change >= 0 ? 'rgba(6,214,160,0.1)' : 'rgba(255,107,107,0.1)' }}>
              {stat.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {stat.change >= 0 ? '+' : ''}{stat.change}%
            </span>
            <span className="text-[11px] text-fin-text-muted">{stat.changeLabel}</span>
          </div>
        </GlassCard>
      ))}
    </div>
  )
}
