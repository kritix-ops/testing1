'use client'
import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { GlassCard } from './glass-card'
import { revenueData } from '@/lib/mock-data'
import clsx from 'clsx'

const tabs = ['Revenue', 'Expenses', 'Profit']

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card p-3 !rounded-xl text-xs min-w-[140px]">
      <p className="text-fin-text-muted mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 py-0.5">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-fin-text-secondary capitalize">{entry.name}</span>
          </div>
          <span className="font-semibold text-fin-text-primary tabular-nums">${entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

export function RevenueChart() {
  const [activeTab, setActiveTab] = useState('Revenue')
  return (
    <GlassCard delay={0.3} className="p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-fin-text-primary">Revenue & Profitability</h3>
          <p className="text-xs text-fin-text-muted mt-0.5">9-month trend analysis</p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-fin-border">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={clsx('px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200', activeTab === tab ? 'bg-fin-teal/15 text-fin-teal' : 'text-fin-text-muted hover:text-fin-text-secondary')}>{tab}</button>
          ))}
        </div>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#06D6A0" stopOpacity={0.25} /><stop offset="95%" stopColor="#06D6A0" stopOpacity={0} /></linearGradient>
              <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF6B6B" stopOpacity={0.2} /><stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} /></linearGradient>
              <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7B61FF" stopOpacity={0.2} /><stop offset="95%" stopColor="#7B61FF" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 11 }} tickFormatter={(v: number) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            {(activeTab === 'Revenue' || activeTab === 'Profit') && <Area type="monotone" dataKey="revenue" stroke="#06D6A0" strokeWidth={2} fill="url(#gradRevenue)" dot={false} activeDot={{ r: 4, fill: '#06D6A0', stroke: '#050A18', strokeWidth: 2 }} />}
            {(activeTab === 'Expenses' || activeTab === 'Profit') && <Area type="monotone" dataKey="expenses" stroke="#FF6B6B" strokeWidth={2} fill="url(#gradExpenses)" dot={false} activeDot={{ r: 4, fill: '#FF6B6B', stroke: '#050A18', strokeWidth: 2 }} />}
            {activeTab === 'Profit' && <Area type="monotone" dataKey="profit" stroke="#7B61FF" strokeWidth={2} fill="url(#gradProfit)" dot={false} activeDot={{ r: 4, fill: '#7B61FF', stroke: '#050A18', strokeWidth: 2 }} />}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
