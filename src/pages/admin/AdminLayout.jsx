import { useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { getToken, setToken } from '../../utils/api.js'

const navItem = ({ isActive }) =>
  `block rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
    isActive ? 'bg-brand text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
  }`

export default function AdminLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    if (!getToken()) navigate('/admin/login', { replace: true })
  }, [navigate])

  const handleLogout = () => {
    setToken(null)
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-sand">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-slate-900">
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-teal-800 font-display text-lg font-bold text-white">
            W
          </div>
          <div>
            <p className="font-display text-sm font-bold text-white">WanderWings</p>
            <p className="text-xs text-slate-400">Admin panel</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          <NavLink to="/admin" end className={navItem}>Dashboard</NavLink>
          <NavLink to="/admin/enquiries" className={navItem}>Enquiries</NavLink>
          <NavLink to="/admin/leads" className={navItem}>PDF Unlock Leads</NavLink>
        </nav>
        <div className="border-t border-white/10 p-4">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="mb-2 block rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            View site
          </a>
          <button
            onClick={handleLogout}
            className="w-full rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-red-300 transition hover:bg-red-500/10"
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="ml-60 px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
