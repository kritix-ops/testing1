'use client'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { GlassCard } from './glass-card'
import { budgetData } from '@/lib/mock-data'

export function BudgetChart() {
  const total = budgetData.reduce((sum, d) => sum + d.amount, 0)
  return (
    <GlassCard delay={0.55} className="p-5">
      <div className="mb-5"><h3 className="text-base font-semibold text-fin-text-primary">Budget Allocation</h3><p className="text-xs text-fin-text-muted mt-0.5">Monthly spend breakdown</p></div>
      <div className="flex items-center gap-6">
        <div className="w-[140px] h-[140px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart><Pie data={budgetData} cx="50%" cy="50%" innerRadius={42} outerRadius={65} paddingAngle={3} dataKey="value" stroke="none" animationBegin={600} animationDuration={1200}>
              {budgetData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie></PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2.5">
          {budgetData.map((item, i) => (
            <motion.div key={item.name} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.06 }} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-2.5"><div className="w-2.5 h-2.5 rounded-full transition-transform group-hover:scale-125" style={{ background: item.color }} /><span className="text-xs text-fin-text-secondary group-hover:text-fin-text-primary transition-colors">{item.name}</span></div>
              <div className="flex items-center gap-3"><span className="text-xs font-semibold text-fin-text-primary tabular-nums">${item.amount.toLocaleString()}</span><span className="text-[10px] text-fin-text-muted tabular-nums w-8 text-right">{item.value}%</span></div>
            </motion.div>
          ))}
          <div className="pt-2 mt-2 border-t border-fin-border"><div className="flex items-center justify-between"><span className="text-xs font-medium text-fin-text-muted">Total</span><span className="text-sm font-bold text-fin-text-primary tabular-nums">${total.toLocaleString()}</span></div></div>
        </div>
      </div>
    </GlassCard>
  )
}
