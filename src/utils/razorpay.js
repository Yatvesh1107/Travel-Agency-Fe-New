const CONFIG = {
  razorpayKeyId: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
}

/**
 * Create a Razorpay order on the server and return the order id.
 * @returns {Promise<{orderId: string}>}
 */
export async function createRazorpayOrder() {
  const res = await fetch(`${CONFIG.apiBaseUrl}/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: 1000 }) // ₹10 in paise
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.orderId) {
    throw new Error(data.error || `Failed to create payment order (${res.status})`)
  }
  return data
}

/**
 * Verify a Razorpay payment signature on the server.
 * @param {{orderId: string, paymentId: string, signature: string}} payload
 * @returns {Promise<{verified: boolean}>}
 */
export async function verifyRazorpayPayment({ orderId, paymentId, signature }) {
  const res = await fetch(`${CONFIG.apiBaseUrl}/verify-payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId, paymentId, signature })
  })
  if (!res.ok) throw new Error('Verification request failed')
  return res.json()
}

/**
 * Open the Razorpay Checkout popup for ₹10.
 * Loads the checkout script on demand, then opens the modal.
 * @param {{orderId: string}} opts
 * @returns {Promise<{orderId: string, paymentId: string, signature: string}>}
 */
export async function openRazorpayCheckout({ orderId }) {
  if (!CONFIG.razorpayKeyId) throw new Error('Razorpay key not configured')

  await loadRazorpayScript()

  return new Promise((resolve, reject) => {
    const options = {
      key: CONFIG.razorpayKeyId,
      amount: 1000, // ₹10 in paise
      currency: 'INR',
      name: 'WanderWings Travel',
      description: 'Package detail PDF unlock (₹10)',
      order_id: orderId,
      handler: (response) => {
        resolve({
          orderId: response.razorpay_order_id,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature
        })
      },
      modal: {
        ondismiss: () => reject(new Error('Payment window dismissed'))
      },
      prefill: {
        contact: '',
        email: ''
      },
      theme: { color: '#0f766e' }
    }

    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (resp) => {
      reject(new Error(resp.error && resp.error.description ? resp.error.description : 'Payment failed'))
    })
    rzp.open()
  })
}

function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve()
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Could not load Razorpay checkout'))
    document.body.appendChild(script)
  })
}
