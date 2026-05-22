import { Link, useLocation } from 'react-router-dom'
import { BarChart3, CreditCard, Home, PiggyBank, Settings, ShieldCheck, Wallet } from 'lucide-react'
import clsx from 'clsx'

const items = [
  { to: '/app', label: 'Dashboard', icon: Home },
  { to: '/app/wallets', label: 'Wallets', icon: Wallet },
  { to: '/app/savings', label: 'Savings', icon: PiggyBank },
  { to: '/app/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/settings', label: 'Settings', icon: Settings },
  { to: '/app/admin', label: 'Admin', icon: ShieldCheck },
]

export default function Sidebar() {
  const { pathname } = useLocation()
  return (
    <aside className="sticky top-0 h-screen w-full max-w-[260px] border-r border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] p-4 backdrop-blur-xl">
      <Link to="/" className="mb-8 block text-xl font-bold text-[var(--text)]">FinBoma</Link>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon
          const active = pathname === item.to
          return (
            <Link key={item.to} to={item.to} className={clsx('flex items-center gap-3 rounded-xl px-3 py-2 text-sm', active ? 'bg-cyan-500/20 text-cyan-300' : 'text-[var(--muted)] hover:bg-white/10')}>
              <Icon size={16} />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}