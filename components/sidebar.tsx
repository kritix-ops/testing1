'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, ArrowLeftRight, PieChart, Users, FileText, TrendingUp, Settings, CreditCard, Bot, ChevronLeft, ChevronRight, Zap } from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: ArrowLeftRight, label: 'Transactions' },
  { icon: PieChart, label: 'Analytics' },
  { icon: CreditCard, label: 'Invoices' },
  { icon: Users, label: 'Clients' },
  { icon: FileText, label: 'Reports' },
  { icon: TrendingUp, label: 'Forecasting' },
  { icon: Bot, label: 'AI Advisor' },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4 }}
      className={clsx('fixed left-0 top-0 h-screen z-40 flex flex-col border-r border-fin-border transition-all duration-300 ease-in-out bg-fin-bg/80 backdrop-blur-xl', collapsed ? 'w-[72px]' : 'w-[240px]')}
    >
      <div className="flex items-center h-16 px-4 border-b border-fin-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-teal flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-fin-bg" strokeWidth={2.5} />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden whitespace-nowrap">
                <span className="text-lg font-bold text-gradient-teal">FinPulse</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button key={item.label} className={clsx('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative', item.active ? 'bg-fin-teal/10 text-fin-teal' : 'text-fin-text-muted hover:text-fin-text-primary hover:bg-white/[0.03]')}>
            {item.active && <motion.div layoutId="activeNav" className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[60%] rounded-r-full bg-gradient-to-b from-fin-teal to-fin-cyan" />}
            <item.icon className={clsx('w-5 h-5 flex-shrink-0', item.active && 'drop-shadow-[0_0_6px_rgba(6,214,160,0.5)]')} />
            <AnimatePresence>
              {!collapsed && <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden whitespace-nowrap">{item.label}</motion.span>}
            </AnimatePresence>
          </button>
        ))}
      </nav>
      <div className="py-4 px-3 border-t border-fin-border space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-fin-text-muted hover:text-fin-text-primary hover:bg-white/[0.03] transition-all duration-200">
          <Settings className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence>{!collapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-hidden whitespace-nowrap">Settings</motion.span>}</AnimatePresence>
        </button>
        <button onClick={() => setCollapsed(!collapsed)} className="w-full flex items-center justify-center py-2 text-fin-text-muted hover:text-fin-text-primary transition-colors">
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </motion.aside>
  )
}
