import Card from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/States'

export default function Analytics() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Analytics</h2>
      <div className="grid gap-4 xl:grid-cols-2"><Card><h3 className="mb-3 font-semibold">Monthly Report</h3><EmptyState title="No monthly report yet" description="Reports will be generated after enough account activity." /></Card><Card><h3 className="mb-3 font-semibold">Income vs Expenses</h3><EmptyState title="No chart data" description="Income and expenses graphs appear when transactions exist." /></Card></div>
      <div className="grid gap-4 md:grid-cols-3"><Card><h4 className="font-semibold">Insight: Cashflow</h4><p className="text-sm text-slate-300">No insights yet.</p></Card><Card><h4 className="font-semibold">Insight: Efficiency</h4><p className="text-sm text-slate-300">No insights yet.</p></Card><Card><h4 className="font-semibold">AI Recommendation</h4><p className="text-sm text-slate-300">No recommendations yet.</p></Card></div>
    </div>
  )
}