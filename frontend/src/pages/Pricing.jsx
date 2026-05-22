import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function Pricing() {
  return <div className="grid min-h-screen place-items-center bg-slate-950 text-slate-200"><div className="text-center"><h1 className="mb-3 text-4xl font-bold">Flexible plans for every stage</h1><Link to="/register"><Button>Start now</Button></Link></div></div>
}