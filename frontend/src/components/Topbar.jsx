export default function Topbar({ title }) {
  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between p-4 bg-white/80 backdrop-blur rounded-xl shadow-sm mb-6">
      <div>
        <p className="text-slate-500 text-sm">Welcome back</p>
        <h1 className="text-2xl font-semibold">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700">
          Theme
        </button>
      </div>
    </header>
  )
}
