'use client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { GlassCard } from './glass-card'
import { cashFlowData } from '@/lib/mock-data'

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card p-3 !rounded-xl text-xs">
      <p className="text-fin-text-muted mb-1.5 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 py-0.5"><span className="text-fin-text-secondary capitalize">{entry.name}</span><span className="font-semibold text-fin-text-primary tabular-nums">${entry.value.toLocaleString()}</span></div>
      ))}
    </div>
  )
}

export function CashFlowChart() {
  return (
    <GlassCard delay={0.5} className="p-5">
      <div className="flex items-center justify-between mb-5">
        <div><h3 className="text-base font-semibold text-fin-text-primary">Cash Flow</h3><p className="text-xs text-fin-text-muted mt-0.5">Weekly inflow vs outflow</p></div>
        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-fin-teal" /><span className="text-fin-text-muted">Inflow</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-fin-violet" /><span className="text-fin-text-muted">Outflow</span></div>
        </div>
      </div>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={cashFlowData} barGap={4} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 11 }} tickFormatter={(v: number) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(148,163,184,0.03)' }} />
            <Bar dataKey="inflow" radius={[4, 4, 0, 0]} maxBarSize={24} animationDuration={1200} animationBegin={500}>{cashFlowData.map((_, i) => <Cell key={i} fill="#06D6A0" fillOpacity={0.7 + (i / cashFlowData.length) * 0.3} />)}</Bar>
            <Bar dataKey="outflow" radius={[4, 4, 0, 0]} maxBarSize={24} animationDuration={1200} animationBegin={700}>{cashFlowData.map((_, i) => <Cell key={i} fill="#7B61FF" fillOpacity={0.5 + (i / cashFlowData.length) * 0.3} />)}</Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
