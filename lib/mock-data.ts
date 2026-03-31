export const revenueData = [
  { month: 'Jul', revenue: 42000, expenses: 28000, profit: 14000 },
  { month: 'Aug', revenue: 48000, expenses: 31000, profit: 17000 },
  { month: 'Sep', revenue: 45000, expenses: 29000, profit: 16000 },
  { month: 'Oct', revenue: 55000, expenses: 33000, profit: 22000 },
  { month: 'Nov', revenue: 52000, expenses: 35000, profit: 17000 },
  { month: 'Dec', revenue: 61000, expenses: 37000, profit: 24000 },
  { month: 'Jan', revenue: 58000, expenses: 34000, profit: 24000 },
  { month: 'Feb', revenue: 63000, expenses: 36000, profit: 27000 },
  { month: 'Mar', revenue: 72000, expenses: 39000, profit: 33000 },
]

export const cashFlowData = [
  { week: 'W1', inflow: 18500, outflow: 12300 },
  { week: 'W2', inflow: 22100, outflow: 15800 },
  { week: 'W3', inflow: 16700, outflow: 11200 },
  { week: 'W4', inflow: 24300, outflow: 14600 },
  { week: 'W5', inflow: 19800, outflow: 13100 },
  { week: 'W6', inflow: 27500, outflow: 16200 },
  { week: 'W7', inflow: 21900, outflow: 12800 },
  { week: 'W8', inflow: 25600, outflow: 15400 },
]

export const budgetData = [
  { name: 'Operations', value: 32, color: '#06D6A0', amount: 39200 },
  { name: 'Marketing', value: 22, color: '#4CC9F0', amount: 26950 },
  { name: 'Salaries', value: 28, color: '#7B61FF', amount: 34300 },
  { name: 'R&D', value: 12, color: '#FFD166', amount: 14700 },
  { name: 'Other', value: 6, color: '#FF6B6B', amount: 7350 },
]

export const transactions = [
  { id: 'TXN-4821', client: 'Apex Technologies', amount: 12500, type: 'income' as const, category: 'Consulting', date: '2026-03-30', status: 'completed' as const },
  { id: 'TXN-4820', client: 'Cloud Infrastructure', amount: -3200, type: 'expense' as const, category: 'Infrastructure', date: '2026-03-29', status: 'completed' as const },
  { id: 'TXN-4819', client: 'Nova Design Co', amount: 8750, type: 'income' as const, category: 'Design', date: '2026-03-28', status: 'completed' as const },
  { id: 'TXN-4818', client: 'Marketing Suite Pro', amount: -1890, type: 'expense' as const, category: 'Marketing', date: '2026-03-28', status: 'pending' as const },
  { id: 'TXN-4817', client: 'Zenith Labs', amount: 15300, type: 'income' as const, category: 'Development', date: '2026-03-27', status: 'completed' as const },
  { id: 'TXN-4816', client: 'Office Supplies Ltd', amount: -420, type: 'expense' as const, category: 'Operations', date: '2026-03-27', status: 'completed' as const },
  { id: 'TXN-4815', client: 'DataFlow Inc', amount: 9200, type: 'income' as const, category: 'Analytics', date: '2026-03-26', status: 'completed' as const },
]

export const topClients = [
  { name: 'Apex Technologies', revenue: 145000, growth: 23, avatar: 'AT', color: '#06D6A0' },
  { name: 'Zenith Labs', revenue: 128500, growth: 18, avatar: 'ZL', color: '#7B61FF' },
  { name: 'Nova Design Co', revenue: 96200, growth: 31, avatar: 'ND', color: '#4CC9F0' },
  { name: 'DataFlow Inc', revenue: 87300, growth: -5, avatar: 'DF', color: '#FFD166' },
  { name: 'Quantum Systems', revenue: 72100, growth: 12, avatar: 'QS', color: '#FF6B6B' },
]

export const upcomingPayments = [
  { client: 'Apex Technologies', amount: 18500, dueDate: '2026-04-03', daysLeft: 3, risk: 'low' as const },
  { client: 'Nova Design Co', amount: 6200, dueDate: '2026-04-05', daysLeft: 5, risk: 'low' as const },
  { client: 'Quantum Systems', amount: 11800, dueDate: '2026-04-07', daysLeft: 7, risk: 'medium' as const },
  { client: 'DataFlow Inc', amount: 4500, dueDate: '2026-04-12', daysLeft: 12, risk: 'high' as const },
]

export const aiInsights = [
  { type: 'opportunity' as const, title: 'Revenue Acceleration Detected', message: "Based on Q1 trajectory, you're on track to exceed annual revenue target by 18%. Consider reinvesting 12% into R&D to sustain momentum.", confidence: 94 },
  { type: 'warning' as const, title: 'Cash Flow Tightening in April', message: 'Three major invoices ($36,500 total) are due within the same 5-day window. Recommend staggering payment terms for new contracts.', confidence: 87 },
  { type: 'insight' as const, title: 'Client Concentration Risk', message: 'Top 2 clients account for 41% of revenue. Diversification score improved from 0.32 to 0.38 this quarter but remains below optimal 0.50.', confidence: 91 },
]

export const sparklineData = {
  revenue: [42, 48, 45, 55, 52, 61, 58, 63, 72],
  expenses: [28, 31, 29, 33, 35, 37, 34, 36, 39],
  profit: [14, 17, 16, 22, 17, 24, 24, 27, 33],
  cashFlow: [14, 6, 5, 10, 7, 11, 9, 10],
}
