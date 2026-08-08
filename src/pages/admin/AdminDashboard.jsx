import { useEffect, useState } from 'react'
import { adminApi } from '../../utils/api.js'

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    setError('')
    adminApi.dashboard()
      .then(setData)
      .catch((e) => setError(e.message || 'Could not load dashboard'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  if (loading) return <div className="py-16 text-center text-slate-500">Loading dashboard…</div>
  if (error) return <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>
  if (!data) return null

  const cards = [
    { label: 'Total enquiries', value: data.enquiries.total },
    { label: 'New enquiries', value: data.enquiries.new },
    { label: "Today's enquiries", value: data.enquiries.today },
    { label: 'Total PDF unlocks', value: data.leads.total },
    { label: 'New unlocks', value: data.leads.new },
    { label: "Today's unlocks", value: data.leads.today },
    { label: 'Unlock revenue', value: `₹${(data.revenuePaise / 100).toLocaleString('en-IN')}` }
  ]

  const maxCount = Math.max(1, ...data.topPackages.map((p) => p.count))

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold text-slate-900">Dashboard</h1>
        <button onClick={load} className="btn-secondary px-4 py-2 text-sm">Refresh</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">{c.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-brand-dark">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="font-display text-lg font-bold text-slate-900">Top packages</h2>
          {data.topPackages.length === 0 ? (
            <p className="mt-3 text-sm text-slate-400">No enquiries yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.topPackages.map((p) => (
                <li key={p.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{p.name}</span>
                    <span className="text-slate-500">{p.count}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-brand" style={{ width: `${(p.count / maxCount) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="font-display text-lg font-bold text-slate-900">Top regions</h2>
          {data.topRegions.length === 0 ? (
            <p className="mt-3 text-sm text-slate-400">No enquiries yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.topRegions.map((r) => (
                <li key={r.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{r.name}</span>
                    <span className="text-slate-500">{r.count}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-teal-500" style={{ width: `${(r.count / maxCount) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
