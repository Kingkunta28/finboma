import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../../lib/api'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import { EmptyState } from '../../components/ui/States'

export default function Wallets() {
  const [open, setOpen] = useState(false)
  const [wallets, setWallets] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const currencies = ['TZS','USD', 'EUR', 'GBP', 'KES', 'NGN']

  const [createForm, setCreateForm] = useState({ name: '', currency: 'USD', daily_limit: '' })
  const [transferForm, setTransferForm] = useState({ from_wallet_id: '', to_wallet_id: '', amount: '' })
  const [cashForm, setCashForm] = useState({ wallet_id: '', amount: '' })

  const walletOptions = useMemo(() => wallets.map((wallet) => ({ id: wallet.id, name: wallet.name })), [wallets])

  const loadWallets = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/v1/wallets/')
      const list = Array.isArray(data) ? data : (data.results || [])
      setWallets(list)
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to load wallets.')
      setWallets([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadWallets()
  }, [])

  const createWallet = async () => {
    if (!createForm.name || !createForm.daily_limit || !createForm.currency) {
      toast.error('Wallet name, currency, and daily limit are required.')
      return
    }
    try {
      setBusy(true)
      await api.post('/api/v1/wallets/', {
        name: createForm.name,
        currency: createForm.currency,
        daily_limit: createForm.daily_limit,
      })
      toast.success('Wallet created.')
      setCreateForm({ name: '', currency: 'USD', daily_limit: '' })
      setOpen(false)
      await loadWallets()
    } catch (err) {
      const data = err?.response?.data
      const message = data?.detail
        || (data && typeof data === 'object' && Object.entries(data).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join(' | '))
        || 'Failed to create wallet.'
      toast.error(message)
    } finally {
      setBusy(false)
    }
  }

  const transferMoney = async () => {
    if (!transferForm.from_wallet_id || !transferForm.to_wallet_id || !transferForm.amount) {
      toast.error('Select both wallets and enter amount.')
      return
    }
    try {
      setBusy(true)
      const { data } = await api.post('/api/v1/wallets/transfer/', transferForm)
      setWallets((prev) => prev.map((wallet) => {
        if (wallet.id === data?.from_wallet?.id) return data.from_wallet
        if (wallet.id === data?.to_wallet?.id) return data.to_wallet
        return wallet
      }))
      toast.success('Transfer completed.')
      setTransferForm({ from_wallet_id: '', to_wallet_id: '', amount: '' })
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Transfer failed.')
    } finally {
      setBusy(false)
    }
  }

  const applyCashAction = async (actionType) => {
    if (!cashForm.wallet_id || !cashForm.amount) {
      toast.error('Select wallet and enter amount.')
      return
    }
    try {
      setBusy(true)
      const { data } = await api.post(`/api/v1/wallets/${cashForm.wallet_id}/${actionType}/`, { amount: cashForm.amount })
      setWallets((prev) => prev.map((wallet) => wallet.id === data?.id ? data : wallet))
      toast.success(`${actionType === 'deposit' ? 'Deposit' : 'Withdraw'} successful.`)
      setCashForm({ wallet_id: '', amount: '' })
    } catch (err) {
      toast.error(err?.response?.data?.detail || `${actionType} failed.`)
    } finally {
      setBusy(false)
    }
  }

  const deleteWallet = async (walletId, walletName) => {
    const confirmed = window.confirm(`Delete "${walletName}" wallet? This action cannot be undone.`)
    if (!confirmed) return
    try {
      setBusy(true)
      await api.delete(`/api/v1/wallets/${walletId}/`)
      setWallets((prev) => prev.filter((wallet) => wallet.id !== walletId))
      toast.success('Wallet deleted.')
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to delete wallet.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between"><h2 className="text-xl font-semibold">Wallet Management</h2><Button onClick={() => setOpen(true)}>Create Wallet</Button></div>

      {loading ? <Card><p className="text-sm text-slate-300">Loading wallets...</p></Card> : null}

      {!loading && wallets.length === 0 ? <EmptyState title="No wallets yet" description="Create your first wallet to start transfers." /> : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {wallets.map((wallet) => (
          <Card key={wallet.id}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold">{wallet.name} Wallet</h3>
              <Button variant="ghost" className="px-2 py-1 text-xs" onClick={() => deleteWallet(wallet.id, wallet.name)}>
                Delete
              </Button>
            </div>
            <p className="mt-1 text-2xl font-bold">{wallet.currency} {wallet.balance}</p>
            <p className="text-sm text-slate-300">Daily limit: {wallet.currency} {wallet.daily_limit}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <h3 className="mb-3 font-semibold">Transfer Money</h3>
          <div className="space-y-3">
            <select value={transferForm.from_wallet_id} onChange={(e) => setTransferForm((prev) => ({ ...prev, from_wallet_id: e.target.value }))} className="themed-select w-full rounded-xl border px-3 py-2 text-sm font-medium focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25">
              <option value="">Select source wallet</option>
              {walletOptions.map((wallet) => <option key={`from-${wallet.id}`} value={wallet.id}>{wallet.name} Wallet</option>)}
            </select>
            <select value={transferForm.to_wallet_id} onChange={(e) => setTransferForm((prev) => ({ ...prev, to_wallet_id: e.target.value }))} className="themed-select w-full rounded-xl border px-3 py-2 text-sm font-medium focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25">
              <option value="">Select destination wallet</option>
              {walletOptions.map((wallet) => <option key={`to-${wallet.id}`} value={wallet.id}>{wallet.name} Wallet</option>)}
            </select>
            <Input placeholder="Amount" type="number" min="0" step="0.01" value={transferForm.amount} onChange={(e) => setTransferForm((prev) => ({ ...prev, amount: e.target.value }))} />
            <Button onClick={transferMoney} disabled={busy}>Submit transfer</Button>
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 font-semibold">Deposit / Withdraw</h3>
          <div className="space-y-3">
            <select value={cashForm.wallet_id} onChange={(e) => setCashForm((prev) => ({ ...prev, wallet_id: e.target.value }))} className="themed-select w-full rounded-xl border px-3 py-2 text-sm font-medium focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25">
              <option value="">Select wallet</option>
              {walletOptions.map((wallet) => <option key={`cash-${wallet.id}`} value={wallet.id}>{wallet.name} Wallet</option>)}
            </select>
            <Input placeholder="Amount" type="number" min="0" step="0.01" value={cashForm.amount} onChange={(e) => setCashForm((prev) => ({ ...prev, amount: e.target.value }))} />
            <div className="flex gap-2">
              <Button onClick={() => applyCashAction('deposit')} disabled={busy}>Deposit</Button>
              <Button variant="ghost" onClick={() => applyCashAction('withdraw')} disabled={busy}>Withdraw</Button>
            </div>
            <Input placeholder="Transaction PIN (optional UI)" />
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="mb-3 font-semibold">Wallet Activity Timeline</h3>
        <ol className="space-y-2 text-sm text-slate-300">
          <li>Transfers, deposits, and withdrawals will appear here once backend activity feed is connected.</li>
        </ol>
      </Card>

      <Modal open={open} title="Create Wallet" onClose={() => setOpen(false)}>
        <div className="space-y-3">
          <Input placeholder="Wallet name" value={createForm.name} onChange={(e) => setCreateForm((prev) => ({ ...prev, name: e.target.value }))} />
          <select value={createForm.currency} onChange={(e) => setCreateForm((prev) => ({ ...prev, currency: e.target.value }))} className="themed-select w-full rounded-xl border px-3 py-2 text-sm font-medium focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25">
            {currencies.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
          </select>
          <Input placeholder="Daily limit" type="number" min="0" step="0.01" value={createForm.daily_limit} onChange={(e) => setCreateForm((prev) => ({ ...prev, daily_limit: e.target.value }))} />
          <Button className="w-full" onClick={createWallet} disabled={busy}>Create</Button>
        </div>
      </Modal>
    </div>
  )
}
