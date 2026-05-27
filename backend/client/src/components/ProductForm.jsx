import React, { useState } from 'react'

const API_BASE = 'http://localhost:5000'

export default function ProductForm({ onSaved } = {}){
  const [form, setForm] = useState({ productCode: '', productName: '', unitPrice: 0, stockQuantity: 0 })

  const submit = async e => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/api/products`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) })
    setForm({ productCode: '', productName: '', unitPrice: 0, stockQuantity: 0 })
    if (onSaved) onSaved()
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-sky-300/20 bg-white/95 p-5 shadow-xl shadow-sky-500/10 backdrop-blur-sm">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-sky-900">Add Product</h2>
        <p className="text-sm text-slate-600">Create products with pricing and inventory level information.</p>
      </div>
      <input className="input text-slate-900" placeholder="Product Code" value={form.productCode} onChange={e=>setForm({...form, productCode:e.target.value})} />
      <input className="input text-slate-900" placeholder="Product Name" value={form.productName} onChange={e=>setForm({...form, productName:e.target.value})} />
      <input type="number" className="input text-slate-900" placeholder="Unit Price" value={form.unitPrice} onChange={e=>setForm({...form, unitPrice:parseFloat(e.target.value)})} />
      <input type="number" className="input text-slate-900" placeholder="Stock Quantity" value={form.stockQuantity} onChange={e=>setForm({...form, stockQuantity:parseInt(e.target.value||0)})} />
      <button className="btn bg-sky-600 hover:bg-sky-700" type="submit">Save Product</button>
    </form>
  )
}
