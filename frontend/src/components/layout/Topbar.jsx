import { Bell, Search } from 'lucide-react'
import Input from '../ui/Input'
import ThemeToggle from '../ui/ThemeToggle'

export default function Topbar() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="w-full max-w-md">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 text-[var(--muted)]" size={16} />
          <Input placeholder="Search accounts, transactions..." className="pl-9" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <button className="rounded-xl border border-[var(--chip-border)] bg-[var(--chip-bg)] p-2 text-[var(--text)] transition-all duration-300"><Bell size={16} /></button>
        <div className="rounded-xl border border-[var(--chip-border)] bg-[var(--chip-bg)] px-3 py-2 text-sm text-[var(--text)] transition-all duration-300">Ada CFO</div>
      </div>
    </header>
  )
}