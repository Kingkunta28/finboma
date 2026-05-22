import clsx from 'clsx'

export default function Card({ children, className, ...props }) {
  return (
    <section
      className={clsx(
        'rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 backdrop-blur-xl text-[var(--text)]',
        '[&_.text-white]:text-[var(--text)] [&_.text-slate-300]:text-[var(--muted)] [&_.text-slate-400]:text-[var(--muted)]',
        className
      )}
      style={{ boxShadow: 'var(--card-shadow)' }}
      {...props}
    >
      {children}
    </section>
  )
}
