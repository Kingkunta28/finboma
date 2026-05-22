import clsx from 'clsx'

const styles = {
  primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:opacity-95',
  ghost: 'bg-[var(--chip-bg)] text-[var(--text)] ring-1 ring-[var(--chip-border)] hover:opacity-90',
  light: 'bg-white text-slate-900 hover:bg-slate-100',
}

export default function Button({ children, className, variant = 'primary', ...props }) {
  return (
    <button
      className={clsx('rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 disabled:opacity-60', styles[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}