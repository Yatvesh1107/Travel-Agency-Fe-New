import { useState } from 'react'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function TransportEnquiry() {
  const [sent, setSent] = useState(false)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">Ground Support</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">Transport Enquiry</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Tell us about the trip and we'll arrange cabs, pickups and transfers. This form sends straight
          to our team — no payment involved.
        </p>
      </div>

      {sent ? (
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">🚖</div>
          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Thank you!</h2>
          <p className="mx-auto mt-2 max-w-md text-slate-600">
            Your transport enquiry has been sent. We'll contact you shortly with options based on your trip.
          </p>
          <button onClick={() => setSent(false)} className="btn-secondary mt-6">
            Send another enquiry
          </button>
        </div>
      ) : (
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <EnquiryForm onSuccess={() => setSent(true)} />
        </div>
      )}
    </div>
  )
}