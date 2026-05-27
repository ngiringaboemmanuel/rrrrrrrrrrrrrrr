import React, { useState } from 'react'

const API_BASE = 'http://localhost:5000'

export default function CustomerForm({ onSaved } = {}) {
  const [form, setForm] = useState({ customerNumber: '', firstName: '', lastName: '', telephone: '', address: '' })

  const submit = async e => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/api/customers`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) })
    setForm({ customerNumber: '', firstName: '', lastName: '', telephone: '', address: '' })
    if (onSaved) onSaved()
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-emerald-300/20 bg-white/95 p-5 shadow-xl shadow-emerald-500/10 backdrop-blur-sm">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-emerald-900">Add Customer</h2>
        <p className="text-sm text-slate-600">Enter customer contact details and link sales invoices.</p>
      </div>
      <input className="input text-slate-900" placeholder="Customer No" value={form.customerNumber} onChange={e=>setForm({...form, customerNumber:e.target.value})} />
      <input className="input text-slate-900" placeholder="First name" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} />
      <input className="input text-slate-900" placeholder="Last name" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} />
      <input className="input text-slate-900" placeholder="Telephone" value={form.telephone} onChange={e=>setForm({...form, telephone:e.target.value})} />
      <input className="input text-slate-900" placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
      <button className="btn bg-emerald-600 hover:bg-emerald-700" type="submit">Save Customer</button>
    </form>
  )
}
