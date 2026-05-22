import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function AppShell() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-6 xl:grid-cols-[300px_1fr]">
          <Sidebar />
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
