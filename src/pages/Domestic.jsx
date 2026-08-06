import { useEffect, useState } from 'react'
import RegionDropdown from '../components/RegionDropdown.jsx'
import PriceRangeDropdown from '../components/PriceRangeDropdown.jsx'
import PackageCard from '../components/PackageCard.jsx'
import { loadDomesticIndex, loadDomesticState } from '../utils/data.js'

export default function Domestic() {
  const [index, setIndex] = useState(null)
  const [indexError, setIndexError] = useState('')
  const [stateId, setStateId] = useState('')
  const [state, setState] = useState(null)
  const [stateLoading, setStateLoading] = useState(false)
  const [rangeKey, setRangeKey] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    loadDomesticIndex()
      .then((d) => alive && setIndex(d))
      .catch(() => alive && setIndexError('Could not load states. Please refresh.'))
    return () => { alive = false }
  }, [])

  const selectState = async (id) => {
    setStateId(id)
    setRangeKey('')
    setState(null)
    setError('')
    if (!id) return
    setStateLoading(true)
    try {
      const s = await loadDomesticState(id)
      setState(s)
    } catch {
      setError('Could not load packages for this state.')
    } finally {
      setStateLoading(false)
    }
  }

  const activeRange = state?.priceRanges?.[rangeKey]
  const packages = activeRange?.packages || []

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-slate-950 py-20 text-white">
        <img
          src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80"
          alt="Taj Mahal, India"
          className="absolute inset-0 -z-20 h-full w-full animate-zoom-slow object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/70 via-slate-950/40 to-slate-950/85" />
        <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 animate-float rounded-full bg-brand-light/25 blur-3xl" />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="animate-fade-in-up text-sm font-semibold uppercase tracking-widest text-teal-200">Domestic</p>
          <h1 className="mt-2 animate-fade-in-up font-display text-4xl font-extrabold sm:text-5xl" style={{ animationDelay: '120ms' }}>
            Choose your state
          </h1>
          <p className="mt-3 max-w-2xl animate-fade-in-up text-teal-100" style={{ animationDelay: '240ms' }}>
            ₹500 consultation fee for a domestic package. Pick a state, then a budget, and browse the itineraries.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {indexError && <p className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{indexError}</p>}

      <div className="grid gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2">
        <RegionDropdown
          label="State"
          placeholder="Select a state"
          options={index?.states || []}
          value={stateId}
          onChange={selectState}
          disabled={!index}
        />
        <PriceRangeDropdown
          options={state?.priceRanges || {}}
          value={rangeKey}
          onChange={setRangeKey}
          disabled={!state}
          loading={stateLoading}
        />
      </div>

      {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      {activeRange && (
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {state.name} · {activeRange.label}
            </h2>
            <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand">
              {packages.length} package{packages.length !== 1 ? 's' : ''}
            </span>
          </div>
          {packages.length === 0 ? (
            <p className="rounded-xl bg-white p-6 text-sm text-slate-500 ring-1 ring-slate-200">
              No packages in this range yet — try a different budget.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  rangeLabel={activeRange.label}
                  detailPath={`/domestic/${stateId}/${pkg.id}`}
                />
              ))}
            </div>
          )}
        </section>
      )}
      </div>
    </div>
  )
}