import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function AppLayout() {
  return (
    <div className="min-h-screen text-[var(--text)]">
      <div className="mx-auto flex max-w-[1440px]">
        <Sidebar />
        <main className="w-full p-4 md:p-8">
          <Topbar />
          <Outlet />
        </main>
      </div>
    </div>
  )
}