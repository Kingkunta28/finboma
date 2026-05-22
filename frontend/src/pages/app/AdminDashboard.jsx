import Card from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/States'

export default function AdminDashboard() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Admin Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3"><Card><p className="text-sm text-slate-300">Active Users</p><p className="text-3xl font-bold">0</p></Card><Card><p className="text-sm text-slate-300">Fraud Alerts</p><p className="text-3xl font-bold text-rose-300">0</p></Card><Card><p className="text-sm text-slate-300">System Uptime</p><p className="text-3xl font-bold">-</p></Card></div>
      <Card><h3 className="mb-3 font-semibold">User Management</h3><EmptyState title="No user records" description="User records will appear here when backend data is connected." /></Card>
      <Card><h3 className="mb-3 font-semibold">Transaction Monitoring</h3><EmptyState title="No transaction metrics" description="Monitoring charts appear after transaction data sync." /></Card>
    </div>
  )
}