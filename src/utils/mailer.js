const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

async function post(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}

/**
 * Log a "PDF unlock" lead to the agency inbox.
 * The server only emails after verifying the Razorpay signature,
 * so this must be called with the payment ids + signature.
 * @param {{orderId:string, paymentId:string, signature:string, name:string, phone:string, email:string, packageName:string}} data
 */
export function sendUnlockLead({ orderId, paymentId, signature, name, phone, email, packageName }) {
  return post('/send-unlock-lead', { orderId, paymentId, signature, name, phone, email, packageName })
}

/**
 * Send a transport enquiry to the agency inbox.
 * @param {Record<string, string|number>} data  all enquiry form fields
 */
export function sendTransportEnquiry(data) {
  return post('/send-enquiry', data)
}
