'use client'
import { motion } from 'framer-motion'
import { Clock, AlertCircle } from 'lucide-react'
import { GlassCard } from './glass-card'
import { upcomingPayments } from '@/lib/mock-data'
import clsx from 'clsx'

const riskColors = { low: { text: 'text-fin-teal', bg: 'bg-fin-teal/10', dot: 'bg-fin-teal' }, medium: { text: 'text-fin-amber', bg: 'bg-fin-amber/10', dot: 'bg-fin-amber' }, high: { text: 'text-fin-coral', bg: 'bg-fin-coral/10', dot: 'bg-fin-coral' } }

export function UpcomingPayments() {
  const totalExpected = upcomingPayments.reduce((sum, p) => sum + p.amount, 0)
  return (
    <GlassCard delay={0.65} className="p-5">
      <div className="flex items-center justify-between mb-5"><div className="flex items-center gap-2"><Clock className="w-4 h-4 text-fin-cyan" /><h3 className="text-base font-semibold text-fin-text-primary">Upcoming Payments</h3></div><span className="text-xs font-semibold text-fin-teal tabular-nums">${totalExpected.toLocaleString()}</span></div>
      <div className="space-y-2">
        {upcomingPayments.map((payment, i) => {
          const risk = riskColors[payment.risk]
          return (
            <motion.div key={payment.client} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75 + i * 0.06 }}
              className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
              <div className="flex items-center gap-3"><div className={clsx('w-2 h-2 rounded-full', risk.dot)} /><div><p className="text-sm font-medium text-fin-text-primary">{payment.client}</p><p className="text-[11px] text-fin-text-muted">Due {payment.dueDate}</p></div></div>
              <div className="flex items-center gap-3"><span className="text-sm font-semibold text-fin-text-primary tabular-nums">${payment.amount.toLocaleString()}</span><span className={clsx('text-[10px] font-medium px-2 py-0.5 rounded-full', risk.bg, risk.text)}>{payment.daysLeft}d</span></div>
            </motion.div>
          )
        })}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-fin-amber-dim border border-fin-amber/10">
        <AlertCircle className="w-3.5 h-3.5 text-fin-amber flex-shrink-0 mt-0.5" />
        <p className="text-[11px] text-fin-amber/80 leading-relaxed"><span className="font-semibold text-fin-amber">DataFlow Inc</span> has exceeded 10-day payment terms twice this quarter. Consider adjusting credit terms.</p>
      </motion.div>
    </GlassCard>
  )
}
