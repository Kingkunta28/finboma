import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../theme/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={toggleTheme}
      className="group relative inline-flex h-10 w-20 items-center rounded-full border border-[var(--chip-border)] bg-[var(--chip-bg)] p-1 shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/70"
    >
      <span
        className={`absolute h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg transition-all duration-300 ${isDark ? 'translate-x-10' : 'translate-x-0'}`}
      />
      <span className="relative z-10 flex w-full items-center justify-between px-1.5 text-[var(--muted)]">
        <Sun size={14} className={!isDark ? 'text-white' : ''} />
        <Moon size={14} className={isDark ? 'text-white' : ''} />
      </span>
    </button>
  )
}