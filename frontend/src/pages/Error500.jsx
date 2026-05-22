import { Link } from 'react-router-dom'

export default function Error500() {
  return <div className="grid min-h-screen place-items-center bg-slate-950 text-center text-slate-200"><div><h1 className="text-5xl font-bold">500</h1><p>Something went wrong.</p><Link to="/app" className="text-cyan-300">Back to dashboard</Link></div></div>
}