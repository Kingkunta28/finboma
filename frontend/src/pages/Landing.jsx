import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ShieldCheck, Zap, Wallet } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { monthlySpending, spendingBreakdown } from '../data/mockData'

export default function Landing() {
  const [faq, setFaq] = useState(0)
  const faqs = useMemo(() => [
    { q: 'Is FinBoma secure?', a: 'Yes. We use enterprise-grade encryption, layered authentication, and continuous monitoring.' },
    { q: 'Can I manage multiple wallets?', a: 'Yes. Create sub-accounts for operations, savings, payroll, and budgeting.' },
    { q: 'Do you support teams?', a: 'Yes. Add role-based access controls and approval workflows for your finance team.' },
  ], [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <div className="text-xl font-bold">FinBoma</div>
        <nav className="hidden gap-6 text-sm md:flex"><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav>
        <div className="flex gap-2"><Link to="/login"><Button variant="ghost">Login</Button></Link><Link to="/register"><Button>Get Started</Button></Link></div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 pt-8 md:grid-cols-2">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">Smart account management built for modern finance teams.</h1>
          <p className="mt-4 text-slate-300">Automate operations, track spending, and unlock growth with a premium fintech experience.</p>
          <div className="mt-6 flex gap-3"><Link to="/register"><Button>Start Free Trial</Button></Link><Link to="/app"><Button variant="ghost">View Demo</Button></Link></div>
        </motion.div>
        <Card>
          <div className="h-72"><ResponsiveContainer><AreaChart data={monthlySpending}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22d3ee" stopOpacity={0.6}/><stop offset="95%" stopColor="#22d3ee" stopOpacity={0.05}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#1e293b" /><XAxis dataKey="name" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip /><Area dataKey="expenses" stroke="#22d3ee" fill="url(#g)" /></AreaChart></ResponsiveContainer></div>
        </Card>
      </section>

      <section id="features" className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 md:grid-cols-3">
        {[{t:'Secure Infrastructure',i:ShieldCheck},{t:'Real-Time Transfers',i:Zap},{t:'Smart Wallet System',i:Wallet}].map((f)=>{const I=f.i;return <Card key={f.t}><I className="text-cyan-300" /><h3 className="mt-3 text-lg font-semibold">{f.t}</h3><p className="text-sm text-slate-300">Engineered for enterprise-grade operations.</p></Card>})}
      </section>

      <section id="pricing" className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 md:grid-cols-3">
        {['Starter','Growth','Enterprise'].map((p,i)=><Card key={p} className={i===1?'ring-2 ring-cyan-400':''}><h3 className="text-lg font-semibold">{p}</h3><p className="my-3 text-3xl font-bold">${[29,99,299][i]}</p><Button className="w-full">Choose Plan</Button></Card>)}
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 md:grid-cols-3">
        {['“Best finance UI we tested.”','“Excellent automation and controls.”','“Fast onboarding and clear analytics.”'].map((q)=><Card key={q}><p className="text-slate-200">{q}</p></Card>)}
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 pb-16">
        {faqs.map((item,i)=><Card key={item.q} className="mb-3 cursor-pointer" onClick={() => setFaq(i)}><h4 className="font-semibold">{item.q}</h4>{faq===i && <p className="mt-2 text-sm text-slate-300">{item.a}</p>}</Card>)}
      </section>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">© 2026 FinBoma Smart Account Management System</footer>
    </div>
  )
}