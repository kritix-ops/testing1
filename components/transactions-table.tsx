'use client'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownLeft, MoreHorizontal, ExternalLink } from 'lucide-react'
import { GlassCard } from './glass-card'
import { transactions } from '@/lib/mock-data'
import clsx from 'clsx'

export function TransactionsTable() {
  return (
    <GlassCard delay={0.4} className="p-5">
      <div className="flex items-center justify-between mb-5">
        <div><h3 className="text-base font-semibold text-fin-text-primary">Recent Transactions</h3><p className="text-xs text-fin-text-muted mt-0.5">Latest activity across all accounts</p></div>
        <button className="flex items-center gap-1.5 text-xs text-fin-teal hover:text-fin-cyan transition-colors font-medium">View all <ExternalLink className="w-3 h-3" /></button>
      </div>
      <div className="space-y-1">
        {transactions.map((tx, i) => (
          <motion.div key={tx.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.06, duration: 0.3 }}
            className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-white/[0.02] transition-colors group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center', tx.type === 'income' ? 'bg-fin-teal-dim' : 'bg-fin-coral-dim')}>
                {tx.type === 'income' ? <ArrowUpRight className="w-4 h-4 text-fin-teal" /> : <ArrowDownLeft className="w-4 h-4 text-fin-coral" />}
              </div>
              <div>
                <p className="text-sm font-medium text-fin-text-primary">{tx.client}</p>
                <div className="flex items-center gap-2 mt-0.5"><span className="text-[11px] text-fin-text-muted">{tx.category}</span><span className="text-fin-text-muted text-[11px]">&middot;</span><span className="text-[11px] text-fin-text-muted">{tx.id}</span></div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className={clsx('text-sm font-semibold tabular-nums', tx.type === 'income' ? 'text-fin-teal' : 'text-fin-coral')}>
                  {tx.type === 'income' ? '+' : ''}{tx.amount < 0 ? '-' : ''}${Math.abs(tx.amount).toLocaleString()}
                </p>
                <p className="text-[11px] text-fin-text-muted">{tx.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={clsx('text-[10px] font-medium px-2 py-0.5 rounded-full capitalize', tx.status === 'completed' ? 'bg-fin-teal/10 text-fin-teal' : 'bg-fin-amber/10 text-fin-amber')}>{tx.status}</span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-white/[0.05]"><MoreHorizontal className="w-4 h-4 text-fin-text-muted" /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
