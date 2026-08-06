import { useState } from 'react'
import RazorpayButton from './RazorpayButton.jsx'

/**
 * Modal for unlocking the detail PDF.
 * Step 1: lead form (Name, Phone, Email) → Step 2: Razorpay ₹10 →
 * Step 3: success with auto-download + manual link.
 */
export default function PdfUnlockModal({ onClose, packageName, durationLabel, pdfUrl, pdfFile }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '' })
  const [errors, setErrors] = useState({})
  const [unlocked, setUnlocked] = useState(false)
  const [payReady, setPayReady] = useState(false)

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setPayReady(false)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^[0-9+()\-\s]{10,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-slate-900">
            {unlocked ? 'PDF unlocked!' : 'Unlock full details'}
          </h2>
          <button onClick={onClose} className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Close">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {!unlocked ? (
          <>
            <div className="rounded-xl bg-brand-tint p-4">
              <p className="text-sm text-slate-700">
                <span className="font-bold text-brand-dark">{packageName}</span>
                {durationLabel ? ` · ${durationLabel}` : ''}
              </p>
              <p className="mt-2 text-2xl font-extrabold text-brand">₹10</p>
              <p className="mt-1 text-xs text-slate-500">
                One-time payment. You get the complete itinerary, hotels, pricing, inclusions & exclusions as a PDF.
              </p>
            </div>

            <form className="mt-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="label" htmlFor="unlock-name">Full name</label>
                <input id="unlock-name" className="input-field" value={form.name} onChange={set('name')} placeholder="e.g. Aditi Sharma" />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="unlock-phone">Phone</label>
                <input id="unlock-phone" className="input-field" value={form.phone} onChange={set('phone')} placeholder="+91 98XXXXXXXX" inputMode="tel" />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <label className="label" htmlFor="unlock-email">Email</label>
                <input id="unlock-email" type="email" className="input-field" value={form.email} onChange={set('email')} placeholder="you@example.com" />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              {payReady ? (
                <RazorpayButton
                  lead={form}
                  packageName={packageName}
                  pdfUrl={pdfUrl}
                  pdfFile={pdfFile}
                  onSuccess={() => setUnlocked(true)}
                />
              ) : (
                <button type="button" className="btn-primary w-full justify-center" onClick={() => setPayReady(validate())}>
                  Pay ₹10 & Unlock PDF
                </button>
              )}
              <p className="text-center text-xs text-slate-400">Secured by Razorpay · UPI, cards & netbanking</p>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl">✅</div>
            <p className="mt-3 font-semibold text-slate-800">Thank you, {form.name.split(' ')[0] || 'traveller'}!</p>
            <p className="mt-1 text-sm text-slate-600">
              Your download has started. You'll also receive a confirmation email with the PDF link.
            </p>
            <a href={pdfUrl} download className="btn-primary mt-5 w-full justify-center">
              Download PDF again
            </a>
            <button onClick={onClose} className="mt-3 w-full text-sm font-semibold text-slate-500 hover:text-slate-700">
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}