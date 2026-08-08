const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
const TOKEN_KEY = 'admin_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

function qs(params) {
  const sp = new URLSearchParams()
  for (const [k, v] of Object.entries(params || {})) {
    if (v !== '' && v != null) sp.set(k, v)
  }
  const s = sp.toString()
  return s ? `?${s}` : ''
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && auth) setToken(null)
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}

async function downloadCsv(path, params) {
  const token = getToken()
  const res = await fetch(`${API_BASE}${path}${qs(params)}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  })
  if (!res.ok) throw new Error('Export failed')
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const cd = res.headers.get('Content-Disposition') || ''
  const m = cd.match(/filename="?([^"]+)"?/)
  a.href = url
  a.download = m ? m[1] : 'export.csv'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export function formatDate(value) {
  if (!value) return '—'
  const d = new Date(value)
  const date = d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })
  const time = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  return `${date}, ${time}`
}

export const adminApi = {
  login: (username, password) =>
    request('/admin/login', { method: 'POST', body: { username, password }, auth: false }),
  dashboard: () => request('/admin/dashboard'),
  enquiries: (params) => request(`/admin/enquiries${qs(params)}`),
  updateEnquiry: (id, patch) => request(`/admin/enquiries/${id}`, { method: 'PATCH', body: patch }),
  exportEnquiries: (params) => downloadCsv('/admin/enquiries/export', params),
  leads: (params) => request(`/admin/leads${qs(params)}`),
  updateLead: (id, patch) => request(`/admin/leads/${id}`, { method: 'PATCH', body: patch }),
  exportLeads: (params) => downloadCsv('/admin/leads/export', params)
}
