import React, { useState } from 'react'
import { Mail, Lock, User, LogIn, UserPlus } from 'lucide-react'
import Card from './ui/Card'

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
    <div className="flex min-h-[80vh] items-center justify-center">
      <Card className="w-full max-w-md" title={mode === 'login' ? 'Welcome Back' : 'Create Account'} icon={mode === 'login' ? LogIn : UserPlus}>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <input
                className="input w-full pl-10 text-slate-100"
                placeholder="Full name"
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            <input
              className="input w-full pl-10 text-slate-100"
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            <input
              className="input w-full pl-10 text-slate-100"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
            />
          </div>
          {error && <div className="rounded-lg bg-red-500/20 p-3 text-sm text-red-300">{error}</div>}
          <button className="btn w-full bg-gradient-to-r from-cyan-600 to-blue-600 py-3 text-white hover:from-cyan-700 hover:to-blue-700">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          className="mt-4 w-full text-center text-sm text-slate-400 hover:text-cyan-300"
        >
          {mode === 'login' ? "Don't have an account? Register" : 'Already have an account? Login'}
        </button>
      </Card>
    </div>
  )
}
