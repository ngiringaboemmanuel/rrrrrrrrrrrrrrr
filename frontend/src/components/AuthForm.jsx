import React, { useState } from 'react'

const API_BASE = 'http://localhost:5000'

export default function AuthForm({ onAuth } = {}){
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [error, setError] = useState('')

  const submit = async e => {
    e.preventDefault()
    setError('')
    const path = mode === 'login' ? 'login' : 'register'
    const res = await fetch(`${API_BASE}/api/auth/${path}`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) })
    const data = await res.json()
    if (!res.ok) return setError(data.error || 'Auth failed')
    if (onAuth && data.token) onAuth(data.token)
    if (data.token) localStorage.setItem('token', data.token)
  }

  return (
    <div className="max-w-md mx-auto mt-40">
      <form onSubmit={submit} className="space-y-9 rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2x ">
        {/* <h2 className="text-xl font-semibold text-cyan-200">{mode === 'login' ? 'Login' : 'Register'}</h2> */}
        {mode === 'register' && (
          <input className="input text-slate-900" placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        )}
        <input className="input text-slate-900" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input type="password" className="input text-slate-900" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        {error && <div className="text-red-400">{error}</div>}
        <div className="flex items-center justify-between">
          <button className="btn bg-emerald-600" type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
          <button type="button" onClick={()=>setMode(mode==='login'? 'register' : 'login')} className="text-sm text-slate-300 underline">{mode==='login' ? 'Create account' : 'Have an account? Login'}</button>
        </div>
      </form>
    </div>
  )
}
