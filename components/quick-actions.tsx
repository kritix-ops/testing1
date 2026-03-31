'use client'
import { motion } from 'framer-motion'
import { Plus, FileText, Send, Download, Receipt, PiggyBank } from 'lucide-react'
import { GlassCard } from './glass-card'
import clsx from 'clsx'

const actions = [
  { icon: Plus, label: 'New Invoice', color: '#06D6A0', bg: 'bg-fin-teal-dim' },
  { icon: Send, label: 'Send Payment', color: '#7B61FF', bg: 'bg-fin-violet-dim' },
  { icon: FileText, label: 'Generate Report', color: '#4CC9F0', bg: 'bg-fin-cyan/10' },
  { icon: Receipt, label: 'Log Expense', color: '#FF6B6B', bg: 'bg-fin-coral-dim' },
  { icon: Download, label: 'Export Data', color: '#FFD166', bg: 'bg-fin-amber-dim' },
  { icon: PiggyBank, label: 'Budget Plan', color: '#06D6A0', bg: 'bg-fin-teal-dim' },
]

export function QuickActions() {
  return (
    <GlassCard delay={0.55} className="p-5">
      <h3 className="text-base font-semibold text-fin-text-primary mb-4">Quick Actions</h3>
      <div className="grid grid-cols-3 gap-2">
        {actions.map((action, i) => (
          <motion.button key={action.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.65 + i * 0.05 }} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
            className={clsx('flex flex-col items-center gap-2 p-3 rounded-xl border border-fin-border hover:border-fin-border-hover transition-all duration-200 cursor-pointer group')}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: `${action.color}12` }}><action.icon className="w-4 h-4" style={{ color: action.color }} /></div>
            <span className="text-[11px] font-medium text-fin-text-muted group-hover:text-fin-text-primary transition-colors text-center leading-tight">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </GlassCard>
  )
}
