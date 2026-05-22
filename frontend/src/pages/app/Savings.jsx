import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/States'

export default function Savings() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Savings Goals</h2>
      <EmptyState title="No savings goals yet" description="Create your first goal to start tracking savings progress." />
      <div className="grid gap-4 xl:grid-cols-2"><Card><h3 className="mb-3 font-semibold">Auto-Save Setup</h3><div className="space-y-3 text-sm"><p>Automate transfers into savings wallets as your account grows.</p><Button>Enable Auto-Save</Button></div></Card><Card><h3 className="mb-3 font-semibold">Savings Analytics</h3><EmptyState title="No savings analytics" description="Analytics will appear after savings activity begins." /></Card></div>
    </div>
  )
}