export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-xl bg-white/10 ${className}`} />
}

export function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/20 p-8 text-center text-slate-300">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm">{description}</p>
    </div>
  )
}

export function ErrorState({ title, description }) {
  return (
    <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-5 text-rose-200">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  )
}