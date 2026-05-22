import clsx from 'clsx'

export default function Input({ className, ...props }) {
  return (
    <input
      className={clsx('w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-cyan-400 focus:outline-none', className)}
      {...props}
    />
  )
}