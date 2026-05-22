export const kpis = [
  { title: 'Total Balance', value: '$128,450.22', delta: '+8.2%', tone: 'success' },
  { title: 'Monthly Spending', value: '$12,840.10', delta: '-2.1%', tone: 'warning' },
  { title: 'Savings Growth', value: '$24,300.00', delta: '+14.9%', tone: 'success' },
  { title: 'Investments', value: '$61,800.55', delta: '+5.4%', tone: 'info' },
]

export const monthlySpending = [
  { name: 'Jan', income: 9000, expenses: 6500 },
  { name: 'Feb', income: 9400, expenses: 6800 },
  { name: 'Mar', income: 9800, expenses: 7200 },
  { name: 'Apr', income: 9200, expenses: 6900 },
  { name: 'May', income: 10100, expenses: 7100 },
  { name: 'Jun', income: 10800, expenses: 7350 },
]

export const spendingBreakdown = [
  { name: 'Housing', value: 34 },
  { name: 'Food', value: 18 },
  { name: 'Transport', value: 14 },
  { name: 'Utilities', value: 10 },
  { name: 'Savings', value: 24 },
]

export const transactions = Array.from({ length: 18 }, (_, i) => ({
  id: `TX-${1000 + i}`,
  date: `2026-05-${String((i % 28) + 1).padStart(2, '0')}`,
  type: i % 2 ? 'Transfer' : 'Card Payment',
  party: i % 2 ? 'FinBoma Vault' : 'Stripe Atlas',
  amount: `${i % 2 ? '+' : '-'}$${(180 + i * 21).toFixed(2)}`,
  status: i % 4 === 0 ? 'Pending' : i % 5 === 0 ? 'Failed' : 'Completed',
}))

export const savingsGoals = [
  { name: 'Emergency Fund', target: 15000, current: 11000 },
  { name: 'Property Down Payment', target: 50000, current: 23500 },
  { name: 'Travel 2027', target: 8000, current: 4600 },
]

export const notifications = [
  'Salary payment received from FinBoma Payroll.',
  'Card limit update requires OTP verification.',
  'Savings auto-transfer succeeded for May.',
]

export const users = Array.from({ length: 10 }, (_, i) => ({
  id: `USR-${300 + i}`,
  name: `Customer ${i + 1}`,
  email: `customer${i + 1}@finboma.com`,
  risk: i % 3 === 0 ? 'High' : i % 2 ? 'Medium' : 'Low',
  status: i % 4 === 0 ? 'Suspended' : 'Active',
}))