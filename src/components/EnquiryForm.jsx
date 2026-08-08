import { useEffect, useState } from 'react'
import { sendTransportEnquiry } from '../utils/mailer.js'
import {
  loadDomesticIndex,
  loadDomesticState,
  loadInternationalIndex,
  loadInternationalCountry
} from '../utils/data.js'
import RegionDropdown from './RegionDropdown.jsx'
import PriceRangeDropdown from './PriceRangeDropdown.jsx'

/**
 * Full transport enquiry form: clusters the same cascading
 * Domestic/International package selection with the travel details fields.
 */
export default function EnquiryForm({ onSuccess }) {
  const [mode, setMode] = useState('') // '' | domestic | international
  const [index, setIndex] = useState(null)
  const [level1, setLevel1] = useState('') // state (domestic) or country (intl)
  const [level1Name, setLevel1Name] = useState('') // display label
  const [file, setFile] = useState(null) // loaded state/country file
  const [fileLoading, setFileLoading] = useState(false)
  const [regionId, setRegionId] = useState('')
  const [rangeKey, setRangeKey] = useState('')
  const [packageId, setPackageId] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    dates: '',
    travelers: '',
    message: ''
  })

  useEffect(() => {
    const load = mode === 'international' ? loadInternationalIndex : loadDomesticIndex
    load().then(setIndex).catch(() => {})
  }, [mode])

  const selectMode = (m) => {
    setMode(m)
    setIndex(null)
    setLevel1('')
    setLevel1Name('')
    setFile(null)
    setRegionId('')
    setRangeKey('')
    setPackageId('')
  }

  const selectLevel1 = async (id) => {
    setLevel1(id)
    setLevel1Name((index?.states || index?.countries || []).find((x) => x.id === id)?.name || '')
    setRegionId('')
    setRangeKey('')
    setPackageId('')
    setFile(null)
    setError('')
    if (!id) return
    setFileLoading(true)
    try {
      const f = mode === 'international' ? await loadInternationalCountry(id) : await loadDomesticState(id)
      setFile(f)
    } catch {
      setError('Could not load options for this selection.')
    } finally {
      setFileLoading(false)
    }
  }

  const hasRegions = (file?.regions || []).length > 0

  const visiblePackages = (() => {
    const range = file?.priceRanges?.[rangeKey]
    if (!range) return []
    if (!hasRegions) return range.packages || []
    return (range.packages || []).filter((p) => (p.regions || []).includes(regionId))
  })()

  function onChange(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  const packageRequired = mode && file && rangeKey

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!mode || !level1 || !rangeKey || !packageId) {
      setError('Please complete all the package selection steps above.')
      return
    }
    const required = { name: 'name', phone: 'phone', email: 'email' }
    for (const [k, label] of Object.entries(required)) {
      if (!form[k]?.trim()) return setError(`${label} is required.`)
    }

    setSubmitting(true)
    try {
      const pkg = visiblePackages.find((p) => p.id === packageId)
      await sendTransportEnquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        dates: form.dates,
        travelers: form.travelers,
        message: form.message,
        travelType: mode === 'international' ? 'International' : 'Domestic',
        region: level1Name,
        package: packageId,
        packageName: pkg?.name || ''
      })
      onSuccess()
    } catch (err) {
      setError('Could not send your enquiry. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <span className="label">I'm enquiring about</span>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => selectMode('domestic')}
            className={`rounded-xl border-2 px-4 py-3 text-left transition ${
              mode === 'domestic' ? 'border-brand bg-brand-tint' : 'border-slate-200 bg-white hover:border-brand/40'
            }`}
          >
            <p className="font-display font-bold text-slate-900">Domestic</p>
            <p className="text-xs text-slate-500">Transport within India</p>
          </button>
          <button
            type="button"
            onClick={() => selectMode('international')}
            className={`rounded-xl border-2 px-4 py-3 text-left transition ${
              mode === 'international' ? 'border-brand bg-brand-tint' : 'border-slate-200 bg-white hover:border-brand/40'
            }`}
          >
            <p className="font-display font-bold text-slate-900">International</p>
            <p className="text-xs text-slate-500">Transport abroad</p>
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RegionDropdown
          label={mode === 'international' ? 'Country' : 'State'}
          placeholder={mode === 'international' ? 'Select a country' : 'Select a state'}
          options={index?.states || index?.countries || []}
          value={level1}
          onChange={selectLevel1}
          disabled={!mode || !index}
          loading={!index && !!mode}
        />
        {mode === 'international' && (
          <RegionDropdown
            label="Region"
            placeholder={hasRegions ? 'Select a region' : 'No regions'}
            options={file?.regions || []}
            value={regionId}
            onChange={(id) => { setRegionId(id); setRangeKey(''); setPackageId('') }}
            disabled={!hasRegions}
            loading={fileLoading}
          />
        )}
        <PriceRangeDropdown
          options={file?.priceRanges || {}}
          value={rangeKey}
          onChange={(k) => { setRangeKey(k); setPackageId('') }}
          disabled={!file || (hasRegions && !regionId)}
          loading={fileLoading}
        />
      </div>

      <div className="w-full sm:max-w-sm">
        <label className="label" htmlFor="enq-package">Package</label>
        <select
          id="enq-package"
          className="select-field"
          value={packageId}
          onChange={(e) => setPackageId(e.target.value)}
          disabled={!packageRequired}
        >
          <option value="" disabled>
            {packageRequired ? 'Select a package' : 'Complete the options above'}
          </option>
          {visiblePackages.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="enq-name">Full name *</label>
          <input id="enq-name" className="input-field" value={form.name} onChange={onChange('name')} placeholder="Your name" />
        </div>
        <div>
          <label className="label" htmlFor="enq-phone">Phone *</label>
          <input id="enq-phone" className="input-field" value={form.phone} onChange={onChange('phone')} placeholder="+91 98XXXXXXXX" inputMode="tel" />
        </div>
        <div>
          <label className="label" htmlFor="enq-email">Email *</label>
          <input id="enq-email" type="email" className="input-field" value={form.email} onChange={onChange('email')} placeholder="you@example.com" />
        </div>
        <div>
          <label className="label" htmlFor="enq-dates">Preferred dates</label>
          <input id="enq-dates" className="input-field" value={form.dates} onChange={onChange('dates')} placeholder="e.g. 12–15 Aug" />
        </div>
        <div>
          <label className="label" htmlFor="enq-travelers">Number of travelers</label>
          <input id="enq-travelers" type="number" min="1" className="input-field" value={form.travelers} onChange={onChange('travelers')} placeholder="e.g. 2" />
        </div>
        <div>
          <label className="label" htmlFor="enq-message">Message</label>
          <input id="enq-message" className="input-field" value={form.message} onChange={onChange('message')} placeholder="Any specific requirements" />
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <button type="submit" disabled={submitting} className="btn-primary w-full justify-center sm:w-auto">
        {submitting ? 'Sending…' : 'Send Transport Enquiry'}
      </button>
      <p className="text-xs text-slate-400">No payment needed — we'll contact you shortly to arrange transport.</p>
    </form>
  )
}