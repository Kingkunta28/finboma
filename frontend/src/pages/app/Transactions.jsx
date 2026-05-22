import { useState } from 'react'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { EmptyState } from '../../components/ui/States'

export default function Transactions() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-semibold">Transactions</h2><div className="flex gap-2"><Input placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} /><Button variant="ghost">Export CSV</Button></div></div>
      <EmptyState title="No transactions yet" description="Once you send or receive money, transaction records will appear here." />
      <Modal open={!!selected} title="Transaction Detail" onClose={() => setSelected(null)}><div className="space-y-2 text-sm">No transaction selected.</div></Modal>
    </Card>
  )
}