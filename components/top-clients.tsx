'use client'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Crown } from 'lucide-react'
import { GlassCard } from './glass-card'
import { topClients } from '@/lib/mock-data'
import clsx from 'clsx'

export function TopClients() {
  const maxRevenue = topClients[0].revenue
  return (
    <GlassCard delay={0.6} className="p-5">
      <div className="flex items-center justify-between mb-5"><div className="flex items-center gap-2"><Crown className="w-4 h-4 text-fin-amber" /><h3 className="text-base font-semibold text-fin-text-primary">Top Clients</h3></div><span className="text-[11px] text-fin-text-muted">By revenue</span></div>
      <div className="space-y-3">
        {topClients.map((client, i) => (
          <motion.div key={client.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.07 }} className="group cursor-pointer">
            <div className="flex items-center gap-3 mb-1.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold flex-shrink-0" style={{ background: `${client.color}25`, color: client.color }}>{client.avatar}</div>
              <div className="flex-1 min-w-0"><div className="flex items-center justify-between"><span className="text-sm font-medium text-fin-text-primary truncate">{client.name}</span><span className="text-sm font-semibold text-fin-text-primary tabular-nums ml-2">${(client.revenue / 1000).toFixed(0)}k</span></div></div>
            </div>
            <div className="flex items-center gap-3 pl-11">
              <div className="flex-1 h-1.5 rounded-full bg-white/[0.04] overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${(client.revenue / maxRevenue) * 100}%` }} transition={{ delay: 0.9 + i * 0.07, duration: 0.8, ease: 'easeOut' }} className="h-full rounded-full" style={{ background: client.color }} /></div>
              <span className={clsx('text-[11px] font-semibold tabular-nums flex items-center gap-0.5 w-12 justify-end', client.growth >= 0 ? 'text-fin-teal' : 'text-fin-coral')}>
                {client.growth >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{client.growth >= 0 ? '+' : ''}{client.growth}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
