'use client'
import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { StatsCards } from '@/components/stats-cards'
import { RevenueChart } from '@/components/revenue-chart'
import { TransactionsTable } from '@/components/transactions-table'
import { AIInsights } from '@/components/ai-insights'
import { HealthScore } from '@/components/health-score'
import { BudgetChart } from '@/components/budget-chart'
import { CashFlowChart } from '@/components/cash-flow-chart'
import { TopClients } from '@/components/top-clients'
import { UpcomingPayments } from '@/components/upcoming-payments'
import { QuickActions } from '@/components/quick-actions'

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-fin-bg">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb orb-teal w-[500px] h-[500px] -top-48 -left-48" />
        <div className="orb orb-violet w-[400px] h-[400px] top-1/3 -right-32" />
        <div className="orb orb-coral w-[300px] h-[300px] -bottom-24 left-1/3" />
      </div>
      <Sidebar />
      <div className="flex-1 ml-[240px] transition-all duration-300">
        <Topbar />
        <main className="p-6 mesh-bg min-h-[calc(100vh-64px)]">
          <section className="mb-6"><StatsCards /></section>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 xl:col-span-8"><RevenueChart /></div>
            <div className="col-span-12 md:col-span-6 xl:col-span-4"><HealthScore /></div>
            <div className="col-span-12 xl:col-span-8"><AIInsights /></div>
            <div className="col-span-12 md:col-span-6 xl:col-span-4"><QuickActions /></div>
            <div className="col-span-12 lg:col-span-6"><CashFlowChart /></div>
            <div className="col-span-12 lg:col-span-6"><BudgetChart /></div>
            <div className="col-span-12 xl:col-span-8"><TransactionsTable /></div>
            <div className="col-span-12 xl:col-span-4 space-y-4"><TopClients /><UpcomingPayments /></div>
          </div>
          <div className="h-8" />
        </main>
      </div>
    </div>
  )
}
