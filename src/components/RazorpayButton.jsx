import { useState } from 'react'
import {
  createRazorpayOrder,
  openRazorpayCheckout,
  verifyRazorpayPayment
} from '../utils/razorpay.js'
import { sendUnlockLead } from '../utils/mailer.js'

/**
 * Button that runs the full ₹10 unlock flow:
 * create order → Razorpay popup → server verification → PDF download → lead email.
 *
 * @param {object} props
 * @param {object} props.lead         { name, phone, email }
 * @param {string} props.packageName
 * @param {string} props.pdfUrl       absolute path to the PDF in /public/pdfs
 * @param {string} props.pdfFile      filename used for the downloaded file
 * @param {(result:{verified:boolean})=>void} props.onSuccess
 */
export default function RazorpayButton({ lead, packageName, pdfUrl, pdfFile, onSuccess }) {
  const [status, setStatus] = useState('idle') // idle | busy | error
  const [error, setError] = useState('')

  const handlePay = async () => {
    setStatus('busy')
    setError('')
    try {
      const { orderId } = await createRazorpayOrder()
      const payment = await openRazorpayCheckout({ orderId })
      const result = await verifyRazorpayPayment(payment)

      if (!result.verified) {
        throw new Error('Payment could not be verified. Please contact support.')
      }

      triggerDownload(pdfUrl, pdfFile)
      sendUnlockLead({
        ...lead,
        packageName,
        orderId: payment.orderId,
        paymentId: payment.paymentId,
        signature: payment.signature
      }).catch(() => {})

      onSuccess({ verified: true })
    } catch (e) {
      setError(e.message || 'Payment failed. Please try again.')
      setStatus('idle')
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handlePay}
        disabled={status === 'busy'}
        className="btn-primary w-full justify-center"
      >
        {status === 'busy' ? 'Processing…' : 'Pay ₹10 & Unlock PDF'}
      </button>
      {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    </div>
  )
}

function triggerDownload(url, filename) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename || url.split('/').pop()
  document.body.appendChild(a)
  a.click()
  a.remove()
}