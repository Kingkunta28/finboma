import { Link } from 'react-router-dom'

export default function Error404() {
  return <div className="grid min-h-screen place-items-center bg-slate-950 text-center text-slate-200"><div><h1 className="text-5xl font-bold">404</h1><p>Page not found.</p><Link to="/" className="text-cyan-300">Go home</Link></div></div>
}