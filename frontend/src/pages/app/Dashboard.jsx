import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/States'

export default function Dashboard() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[{ title: 'Total Balance', value: '$0.00' }, { title: 'Monthly Spending', value: '$0.00' }, { title: 'Savings Growth', value: '$0.00' }, { title: 'Investments', value: '$0.00' }].map((k) => (
          <Card key={k.title}><p className="text-sm text-slate-300">{k.title}</p><p className="mt-1 text-2xl font-bold">{k.value}</p></Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2"><h3 className="mb-3 font-semibold">Income vs Expenses</h3><EmptyState title="No analytics yet" description="Your income and expense chart will appear after transactions are recorded." /></Card>
        <Card><h3 className="mb-3 font-semibold">Spending Mix</h3><EmptyState title="No spending categories" description="Spend data will be shown after wallet activity starts." /></Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2"><h3 className="mb-3 font-semibold">Recent Transactions</h3><EmptyState title="No transactions yet" description="Completed transactions will appear here." /></Card>
        <div className="space-y-4"><Card><h3 className="mb-2 font-semibold">Notifications</h3><EmptyState title="No notifications" description="System notifications will show up here." /></Card><Card><h3 className="mb-2 font-semibold">Savings Progress</h3><EmptyState title="No savings goals" description="Create a savings goal to track progress." /><Button className="mt-3 w-full">Create Goal</Button></Card></div>
      </div>
    </div>
  )
}