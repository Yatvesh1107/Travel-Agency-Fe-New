import { Fragment, useEffect, useState } from 'react'
import { adminApi, formatDate } from '../../utils/api.js'
import StatusSelect from '../../components/admin/StatusSelect.jsx'

const inputCls = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

export default function AdminEnquiries() {
  const [filters, setFilters] = useState({ q: '', status: '', type: '', from: '', to: '' })
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const [notesDraft, setNotesDraft] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [exporting, setExporting] = useState(false)

  const load = (pg = 1) => {
    setLoading(true)
    setError('')
    adminApi.enquiries({ ...filters, page: pg, limit: 20 })
      .then((d) => {
        setData(d)
        setPage(d.page)
      })
      .catch((e) => setError(e.message || 'Could not load enquiries'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load(1) }, [])

  const set = (k) => (e) => setFilters((f) => ({ ...f, [k]: e.target.value }))

  const applyFilters = (e) => {
    e.preventDefault()
    load(1)
  }

  const clearFilters = () => {
    setFilters({ q: '', status: '', type: '', from: '', to: '' })
    load(1)
  }

  const toggle = (item) => {
    if (expanded === item._id) {
      setExpanded(null)
      return
    }
    setExpanded(item._id)
    setNotesDraft(item.notes || '')
  }

  const changeStatus = async (id, status) => {
    setMessage('')
    setError('')
    try {
      await adminApi.updateEnquiry(id, { status })
      setMessage('Status updated')
      load(page)
    } catch (e) {
      setError(e.message)
    }
  }

  const saveNotes = async (id) => {
    setSaving(true)
    setMessage('')
    setError('')
    try {
      await adminApi.updateEnquiry(id, { notes: notesDraft })
      setMessage('Notes saved')
      setExpanded(null)
      load(page)
    } catch (e) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  const exportCsv = async () => {
    setExporting(true)
    setError('')
    try {
      await adminApi.exportEnquiries(filters)
    } catch (e) {
      setError(e.message)
    } finally {
      setExporting(false)
    }
  }

  const hasFilters = Object.values(filters).some((v) => v !== '')

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Enquiries</h1>
          <p className="text-sm text-slate-500">Transport enquiries from the site</p>
        </div>
        <button onClick={exportCsv} disabled={exporting} className="btn-secondary px-4 py-2 text-sm">
          {exporting ? 'Exporting…' : 'Export CSV'}
        </button>
      </div>

      <form onSubmit={applyFilters} className="mb-4 grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-6">
        <input className={`${inputCls} lg:col-span-2`} placeholder="Search name, phone, email, region…" value={filters.q} onChange={set('q')} />
        <select className={inputCls} value={filters.status} onChange={set('status')}>
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </select>
        <select className={inputCls} value={filters.type} onChange={set('type')}>
          <option value="">All types</option>
          <option value="Domestic">Domestic</option>
          <option value="International">International</option>
        </select>
        <input type="date" className={inputCls} value={filters.from} onChange={set('from')} title="From date" />
        <input type="date" className={inputCls} value={filters.to} onChange={set('to')} title="To date" />
        <div className="flex gap-2 sm:col-span-2 lg:col-span-6">
          <button type="submit" className="btn-primary px-4 py-2 text-sm">Apply</button>
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-700">
              Clear
            </button>
          )}
          <span className="ml-auto self-center text-xs text-slate-400">{data ? `${data.total} result${data.total === 1 ? '' : 's'}` : ''}</span>
        </div>
      </form>

      {message && <p className="mb-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
      {error && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <div className="py-10 text-center text-sm text-slate-500">Loading…</div>}

      {!loading && data && (
        <>
          {data.items.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center text-sm text-slate-400 ring-1 ring-slate-200">
              No enquiries match your filters.
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
                      <th className="px-4 py-3 font-semibold">Received</th>
                      <th className="px-4 py-3 font-semibold">Name</th>
                      <th className="px-4 py-3 font-semibold">Phone</th>
                      <th className="px-4 py-3 font-semibold">Email</th>
                      <th className="px-4 py-3 font-semibold">Type</th>
                      <th className="px-4 py-3 font-semibold">Region</th>
                      <th className="px-4 py-3 font-semibold">Package</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.items.map((item) => (
                      <Fragment key={item._id}>
                        <tr className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">{formatDate(item.createdAt)}</td>
                          <td className="px-4 py-3 font-semibold text-slate-800">{item.name}</td>
                          <td className="whitespace-nowrap px-4 py-3">{item.phone || '—'}</td>
                          <td className="px-4 py-3 text-slate-600">{item.email}</td>
                          <td className="px-4 py-3">{item.travelType || '—'}</td>
                          <td className="px-4 py-3">{item.region || '—'}</td>
                          <td className="px-4 py-3 text-slate-700">{item.packageName || item.packageId || '—'}</td>
                          <td className="px-4 py-3">
                            <StatusSelect value={item.status} onChange={(s) => changeStatus(item._id, s)} />
                          </td>
                          <td className="px-4 py-3">
                            <button onClick={() => toggle(item)} className="rounded-lg px-2 py-1 text-xs font-semibold text-brand hover:bg-brand-tint">
                              {expanded === item._id ? 'Hide' : 'Details'}
                            </button>
                          </td>
                        </tr>
                        {expanded === item._id && (
                          <tr className="border-b border-slate-100 bg-slate-50/60">
                            <td colSpan="9" className="px-6 py-4">
                              <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                                <div>
                                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Preferred dates</dt>
                                  <dd className="mt-1 text-slate-700">{item.dates || '—'}</dd>
                                </div>
                                <div>
                                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Travelers</dt>
                                  <dd className="mt-1 text-slate-700">{item.travelers ?? '—'}</dd>
                                </div>
                                <div>
                                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Package ID</dt>
                                  <dd className="mt-1 text-slate-700">{item.packageId || '—'}</dd>
                                </div>
                                <div className="sm:col-span-2 lg:col-span-2">
                                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Message</dt>
                                  <dd className="mt-1 whitespace-pre-wrap text-slate-700">{item.message || '—'}</dd>
                                </div>
                              </dl>
                              <div className="mt-4">
                                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Internal notes</label>
                                <textarea
                                  rows="2"
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
                                  value={notesDraft}
                                  onChange={(e) => setNotesDraft(e.target.value)}
                                  placeholder="Add a note for your team…"
                                />
                                <button onClick={() => saveNotes(item._id)} disabled={saving} className="btn-primary mt-2 px-4 py-2 text-sm">
                                  {saving ? 'Saving…' : 'Save notes'}
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between text-sm">
            <button
              onClick={() => load(page - 1)}
              disabled={page <= 1}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-slate-500">
              Page {data.page} of {Math.max(1, data.pages)}
            </span>
            <button
              onClick={() => load(page + 1)}
              disabled={page >= data.pages}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}
