import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DurationTabs from '../components/DurationTabs.jsx'
import ItineraryDay from '../components/ItineraryDay.jsx'
import HotelList from '../components/HotelList.jsx'
import PdfUnlockModal from '../components/PdfUnlockModal.jsx'
import { loadDomesticState, loadInternationalCountry, findPackage } from '../utils/data.js'

/**
 * Package detail page — works for both domestic and international.
 * The `region` prop ("domestic" | "international") is set in the route.
 */
export default function PackageDetail({ region }) {
  const { stateId, countryId, packageId } = useParams()
  const regionId = region === 'international' ? countryId : stateId

  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [durationKey, setDurationKey] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    setFile(null)
    setDurationKey('')
    const load = region === 'international'
      ? () => loadInternationalCountry(regionId)
      : () => loadDomesticState(regionId)

    load()
      .then((f) => {
        if (!alive) return
        const found = findPackage(f, packageId)
        if (!found) {
          setError('Package not found.')
          return
        }
        setFile({ regionFile: f, ...found })
        setDurationKey(Object.keys(found.package.durations || {})[0] || '')
      })
      .catch(() => alive && setError('Could not load this package.'))
      .finally(() => alive && setLoading(false))

    return () => { alive = false }
  }, [region, regionId, packageId])

  if (loading) {
    return <div className="mx-auto max-w-4xl px-4 py-16 text-center text-slate-500">Loading package…</div>
  }

  if (error || !file) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-red-600">{error || 'Something went wrong.'}</p>
        <Link to={`/${region}`} className="btn-secondary mt-6">← Back to {region === 'international' ? 'International' : 'Domestic'}</Link>
      </div>
    )
  }

  const { regionFile, package: pkg, rangeLabel } = file
  const duration = pkg.durations[durationKey]
  const pdfUrl = `/pdfs/${region}/${pkg.pdfFile}`

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link to={`/${region}`} className="hover:text-brand">{region === 'international' ? 'International' : 'Domestic'}</Link>
        <span>/</span>
        <span className="font-medium text-slate-700">{regionFile.name}</span>
        <span>/</span>
        <span className="text-brand">{pkg.name}</span>
      </nav>

      <div className="rounded-3xl bg-gradient-to-br from-brand to-teal-800 p-8 text-white">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{rangeLabel}</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{pkg.name}</h1>
        <p className="mt-3 max-w-2xl text-teal-100">{pkg.summary}</p>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Choose a duration</h2>
        <DurationTabs
          tabs={Object.entries(pkg.durations || {}).map(([key, d]) => ({ key, label: d.label }))}
          active={durationKey}
          onChange={setDurationKey}
        />
      </div>

      {duration && (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Day-by-day itinerary</h2>
            <ul className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              {duration.itinerary.map((day, i) => (
                <ItineraryDay key={day.day} day={day} last={i === duration.itinerary.length - 1} />
              ))}
            </ul>
          </div>
          <aside className="space-y-5">
            <HotelList hotels={duration.hotels} />
            <div className="rounded-2xl border-2 border-dashed border-brand/40 bg-brand-tint p-6">
              <h3 className="font-display text-base font-bold text-brand-dark">Want the full details?</h3>
              <p className="mt-2 text-sm text-slate-600">
                The complete PDF includes pricing, inclusions, exclusions, travel notes and booking steps.
              </p>
              <p className="mt-3 text-sm font-semibold text-slate-800">
                Unlock for <span className="text-lg font-extrabold text-brand">₹10</span>
              </p>
              <button onClick={() => setModalOpen(true)} className="btn-primary mt-4 w-full">
                Download Full Details PDF — ₹10
              </button>
            </div>
          </aside>
        </div>
      )}

      {modalOpen && (
        <PdfUnlockModal
          onClose={() => setModalOpen(false)}
          packageName={pkg.name}
          durationLabel={duration?.label}
          pdfUrl={pdfUrl}
          pdfFile={pkg.pdfFile}
        />
      )}
    </div>
  )
}