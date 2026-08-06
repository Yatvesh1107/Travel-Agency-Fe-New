import { useEffect, useState } from 'react'
import RegionDropdown from '../components/RegionDropdown.jsx'
import PriceRangeDropdown from '../components/PriceRangeDropdown.jsx'
import PackageCard from '../components/PackageCard.jsx'
import { loadInternationalIndex, loadInternationalCountry } from '../utils/data.js'

export default function International() {
  const [index, setIndex] = useState(null)
  const [indexError, setIndexError] = useState('')
  const [countryId, setCountryId] = useState('')
  const [country, setCountry] = useState(null)
  const [countryLoading, setCountryLoading] = useState(false)
  const [regionId, setRegionId] = useState('')
  const [rangeKey, setRangeKey] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    loadInternationalIndex()
      .then((d) => alive && setIndex(d))
      .catch(() => alive && setIndexError('Could not load countries. Please refresh.'))
    return () => { alive = false }
  }, [])

  const selectCountry = async (id) => {
    setCountryId(id)
    setRegionId('')
    setRangeKey('')
    setCountry(null)
    setError('')
    if (!id) return
    setCountryLoading(true)
    try {
      const c = await loadInternationalCountry(id)
      setCountry(c)
    } catch {
      setError('Could not load packages for this country.')
    } finally {
      setCountryLoading(false)
    }
  }

  const hasRegions = (country?.regions || []).length > 0

  const visiblePackages = (() => {
    const range = country?.priceRanges?.[rangeKey]
    if (!range) return []
    if (!hasRegions) return range.packages || []
    return (range.packages || []).filter((p) => (p.regions || []).includes(regionId))
  })()

  const activeRange = country?.priceRanges?.[rangeKey]

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-slate-950 py-20 text-white">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80"
          alt="Dubai skyline"
          className="absolute inset-0 -z-20 h-full w-full animate-zoom-slow object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/70 via-slate-950/40 to-slate-950/85" />
        <div className="pointer-events-none absolute -right-24 top-10 -z-10 h-64 w-64 animate-float rounded-full bg-amber-400/20 blur-3xl" />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="animate-fade-in-up text-sm font-semibold uppercase tracking-widest text-teal-200">International</p>
          <h1 className="mt-2 animate-fade-in-up font-display text-4xl font-extrabold sm:text-5xl" style={{ animationDelay: '120ms' }}>
            Choose your destination
          </h1>
          <p className="mt-3 max-w-2xl animate-fade-in-up text-teal-100" style={{ animationDelay: '240ms' }}>
            ₹1000 consultation fee for an international package. Country → region → budget, then browse the itineraries.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {indexError && <p className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{indexError}</p>}

      <div className="grid gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-3">
        <RegionDropdown
          label="Country"
          placeholder="Select a country"
          options={index?.countries || []}
          value={countryId}
          onChange={selectCountry}
          disabled={!index}
        />
        <RegionDropdown
          label="Region"
          placeholder={hasRegions ? 'Select a region' : 'No regions for this country'}
          options={country?.regions || []}
          value={regionId}
          onChange={(id) => { setRegionId(id); setRangeKey('') }}
          disabled={!hasRegions}
          loading={countryLoading}
        />
        <PriceRangeDropdown
          options={country?.priceRanges || {}}
          value={rangeKey}
          onChange={setRangeKey}
          disabled={!country || (hasRegions && !regionId)}
          loading={countryLoading}
        />
      </div>

      {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      {hasRegions && regionId && activeRange && (
        <p className="mt-4 text-sm text-slate-500">
          Showing packages in <span className="font-semibold text-brand">{country.regions.find((r) => r.id === regionId)?.name}</span>
          {' '}for <span className="font-semibold text-brand">{activeRange.label}</span>
        </p>
      )}

      {activeRange && (
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {country.name} · {activeRange.label}
            </h2>
            <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand">
              {visiblePackages.length} package{visiblePackages.length !== 1 ? 's' : ''}
            </span>
          </div>
          {visiblePackages.length === 0 ? (
            <p className="rounded-xl bg-white p-6 text-sm text-slate-500 ring-1 ring-slate-200">
              {hasRegions && !regionId
                ? 'Pick a region to see packages.'
                : 'No packages in this range yet — try a different budget.'}
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  rangeLabel={activeRange.label}
                  detailPath={`/international/${countryId}/${pkg.id}`}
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