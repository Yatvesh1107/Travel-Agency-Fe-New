import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminApi, setToken } from '../../utils/api.js'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await adminApi.login(username.trim(), password)
      setToken(res.token)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand to-teal-900 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-teal-800 font-display text-xl font-bold text-white">
          W
        </div>
        <h1 className="mt-4 text-center font-display text-2xl font-extrabold text-slate-900">Admin Panel</h1>
        <p className="mt-1 text-center text-sm text-slate-500">Sign in to manage enquiries</p>
        <div className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="adm-user">Username</label>
            <input
              id="adm-user"
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div>
            <label className="label" htmlFor="adm-pass">Password</label>
            <input
              id="adm-pass"
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full justify-center">
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </div>
      </form>
    </div>
  )
}
