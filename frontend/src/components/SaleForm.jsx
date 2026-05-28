import React, { useState, useEffect } from 'react'

const API_BASE = 'http://localhost:5000'

export default function SaleForm({ onSaved } = {}){
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ invoiceNumber:'', salesDate:'', paymentMethod:'Cash', customer:'', items:[] })

  useEffect(()=>{ 
    const token = localStorage.getItem('token')
    fetch(`${API_BASE}/api/customers`, { headers: { Authorization: `Bearer ${token}` } }).then(r=>r.json()).then(setCustomers)
    fetch(`${API_BASE}/api/products`, { headers: { Authorization: `Bearer ${token}` } }).then(r=>r.json()).then(setProducts)
  },[])


  const addItem = () => setForm({...form, items: [...form.items, { product:'', productCode:'', productName:'', quantity:1, unitPrice:0 }]})

  const submit = async e => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/api/sales`, { method: 'POST', headers: {'Content-Type':'application/json', Authorization: `Bearer ${token}`}, body: JSON.stringify(form) })
    setForm({ invoiceNumber:'', salesDate:'', paymentMethod:'Cash', customer:'', items:[] })
    if (onSaved) onSaved()
  }

  const updateItem = (idx, data) => {
    const items = [...form.items];
    items[idx] = { ...items[idx], ...data };
    setForm({...form, items});
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-fuchsia-300/20 bg-white/95 p-5 shadow-xl shadow-fuchsia-500/10 backdrop-blur-sm">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-fuchsia-900">Record Sale</h2>
        <p className="text-sm text-slate-600">Create invoices and attach customer purchases with pricing details.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input text-slate-900" placeholder="Invoice No" value={form.invoiceNumber} onChange={e=>setForm({...form, invoiceNumber:e.target.value})} />
        <input type="date" className="input text-slate-900" value={form.salesDate} onChange={e=>setForm({...form, salesDate:e.target.value})} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <select className="input text-slate-900" value={form.paymentMethod} onChange={e=>setForm({...form, paymentMethod:e.target.value})}>
          <option>Cash</option>
          <option>Card</option>
          <option>Mobile</option>
        </select>
        <select className="input text-slate-900" value={form.customer} onChange={e=>setForm({...form, customer:e.target.value})}>
          <option value="">Select Customer</option>
          {customers.map(c=> <option key={c._id} value={c._id}>{c.firstName} {c.lastName}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3 text-slate-700">
          <span className="font-medium">Items</span>
          <button type="button" onClick={addItem} className="btn bg-indigo-600 hover:bg-indigo-700 text-white">Add Item</button>
        </div>
        {form.items.map((it, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-[1.6fr_1fr_1fr]">
            <select className="input text-slate-900" value={it.product} onChange={e=>{ const p = products.find(x=>x._id===e.target.value); updateItem(i, { product:e.target.value, productCode:p?.productCode||'', productName:p?.productName||'', unitPrice:p?.unitPrice||0 })}}>
              <option value="">Select Product</option>
              {products.map(p=> <option key={p._id} value={p._id}>{p.productName}</option>)}
            </select>
            <input type="number" className="input text-slate-900" value={it.quantity} onChange={e=>updateItem(i, { quantity: parseInt(e.target.value||0) })} />
            <input type="number" className="input text-slate-900" value={it.unitPrice} onChange={e=>updateItem(i, { unitPrice: parseFloat(e.target.value||0) })} />
          </div>
        ))}
      </div>
      <button className="btn bg-fuchsia-600 hover:bg-fuchsia-700" type="submit">Save Sale</button>
    </form>
  )
}
