import clsx from 'clsx'

const map = {
  success: 'bg-emerald-500/20 text-emerald-300',
  warning: 'bg-amber-500/20 text-amber-300',
  danger: 'bg-rose-500/20 text-rose-300',
  info: 'bg-cyan-500/20 text-cyan-300',
  neutral: 'bg-slate-500/20 text-slate-300',
}

export default function Badge({ children, tone = 'neutral' }) {
  return <span className={clsx('rounded-full px-2.5 py-1 text-xs font-medium', map[tone])}>{children}</span>
}