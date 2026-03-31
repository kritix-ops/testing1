'use client'
import { motion } from 'framer-motion'
import { Search, Bell, Command, Calendar, ChevronDown } from 'lucide-react'

export function Topbar() {
  return (
    <motion.header initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4, delay: 0.1 }}
      className="sticky top-0 z-30 h-16 flex items-center justify-between px-6 border-b border-fin-border bg-fin-bg/60 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-semibold text-fin-text-primary">Financial Overview</h1>
          <p className="text-xs text-fin-text-muted">March 2026 — Real-time data</p>
        </div>
        <div className="flex items-center gap-1.5 ml-4 px-2.5 py-1 rounded-full bg-fin-teal/10 border border-fin-teal/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fin-teal opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-fin-teal"></span>
          </span>
          <span className="text-[11px] font-medium text-fin-teal">Live</span>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-fin-border hover:border-fin-border-hover transition-colors cursor-pointer group w-[320px]">
        <Search className="w-4 h-4 text-fin-text-muted group-hover:text-fin-text-secondary transition-colors" />
        <span className="text-sm text-fin-text-muted flex-1">Search transactions, clients...</span>
        <div className="flex items-center gap-1 text-[10px] text-fin-text-muted bg-white/[0.05] px-1.5 py-0.5 rounded-md">
          <Command className="w-3 h-3" /><span>K</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-fin-border hover:border-fin-border-hover transition-colors text-sm text-fin-text-secondary">
          <Calendar className="w-4 h-4" /><span>Mar 2026</span><ChevronDown className="w-3.5 h-3.5" />
        </button>
        <button className="relative p-2.5 rounded-xl bg-white/[0.03] border border-fin-border hover:border-fin-border-hover transition-colors group">
          <Bell className="w-4 h-4 text-fin-text-muted group-hover:text-fin-text-primary transition-colors" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-fin-coral text-[9px] font-bold text-white">3</span>
        </button>
        <div className="flex items-center gap-3 pl-3 border-l border-fin-border">
          <div className="w-9 h-9 rounded-xl bg-gradient-violet flex items-center justify-center text-sm font-bold text-white">YM</div>
        </div>
      </div>
    </motion.header>
  )
}
