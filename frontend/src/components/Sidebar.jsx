import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/wallets', label: 'Wallets' },
  { to: '/savings', label: 'Savings' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/settings', label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-72 flex-col gap-4 p-4 bg-slate-900 text-slate-100 rounded-xl shadow-xl">
      <div className="text-2xl font-semibold mb-6">FinBoma</div>
      <nav className="space-y-2">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3 transition ${isActive ? 'bg-slate-700' : 'hover:bg-slate-800'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
