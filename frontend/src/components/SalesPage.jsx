import React, { useEffect, useState } from 'react'
import { Plus, Receipt, Search, Edit, Trash2, DollarSign, User, Calendar, CreditCard } from 'lucide-react'
import Table from './ui/Table'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const API_BASE = 'http://localhost:5000'

export default function SalesPage() {
  const [sales, setSales] = useState([])
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingSale, setEditingSale] = useState(null)
  const [form, setForm] = useState({ invoiceNumber: '', salesDate: '', paymentMethod: 'Cash', customer: '', items: [] })
  const [search, setSearch] = useState('')

  const load = () => {
    const token = localStorage.getItem('token')
    return fetch(`${API_BASE}/api/sales`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setSales)
  }

  useEffect(() => {
    const token = localStorage.getItem('token')
    fetch(`${API_BASE}/api/customers`, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(setCustomers)
    fetch(`${API_BASE}/api/products`, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()).then(setProducts)
    load()
  }, [])

  const addItem = () => setForm({...form, items: [...form.items, { product: '', productCode: '', productName: '', quantity: 1, unitPrice: 0 }]})

  const submit = async e => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    const method = editingSale ? 'PUT' : 'POST'
    const url = editingSale ? `${API_BASE}/api/sales/${editingSale._id}` : `${API_BASE}/api/sales`
    await fetch(url, { method, headers: {'Content-Type':'application/json', Authorization: `Bearer ${token}`}, body: JSON.stringify(form) })
    setForm({ invoiceNumber: '', salesDate: '', paymentMethod: 'Cash', customer: '', items: [] })
    setEditingSale(null)
    setShowForm(false)
    load()
  }

  const updateItem = (idx, data) => {
    const items = [...form.items]
    items[idx] = { ...items[idx], ...data }
    setForm({...form, items})
  }

  const handleEdit = sale => {
    setEditingSale(sale)
    setForm({ invoiceNumber: sale.invoiceNumber, salesDate: sale.salesDate?.split('T')[0], paymentMethod: sale.paymentMethod, customer: sale.customer?._id || sale.customer, items: sale.items || [] })
    setShowForm(true)
  }

  const handleDelete = async id => {
    if (!confirm('Delete this sale?')) return
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/api/sales/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    load()
  }

  const filtered = sales.filter(s => 
    s.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
    s.customer?.firstName?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice', render: row => <span className="font-mono font-medium text-cyan-300">#{row.invoiceNumber}</span> },
    { key: 'salesDate', label: 'Date', render: row => (
      <span className="flex items-center gap-1 text-slate-300">
        <Calendar className="h-3 w-3" />{new Date(row.salesDate).toLocaleDateString()}
      </span>
    )},
    { key: 'customer', label: 'Customer', render: row => (
      <span className="flex items-center gap-1 text-slate-300">
        <User className="h-3 w-3" />{row.customer ? `${row.customer.firstName} ${row.customer.lastName}` : '-'}
      </span>
    )},
    { key: 'paymentMethod', label: 'Payment', render: row => (
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
        row.paymentMethod === 'Cash' ? 'bg-emerald-500/20 text-emerald-300' :
        row.paymentMethod === 'Card' ? 'bg-amber-500/20 text-amber-300' :
        'bg-cyan-500/20 text-cyan-300'
      }`}>
        <CreditCard className="h-3 w-3" />{row.paymentMethod}
      </span>
    )},
    { key: 'totalAmount', label: 'Total', align: 'right', render: row => (
      <span className="flex items-center justify-end gap-1 font-semibold text-emerald-400">
        <DollarSign className="h-3 w-3" />{row.totalAmount?.toFixed(2)}
      </span>
    )},
    { key: 'actions', label: 'Actions', align: 'right', render: row => (
      <div className="flex justify-end gap-2">
        <button onClick={() => handleEdit(row)} className="rounded-lg p-1.5 text-amber-400 hover:bg-amber-500/20"><Edit className="h-4 w-4" /></button>
        <button onClick={() => handleDelete(row._id)} className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/20"><Trash2 className="h-4 w-4" /></button>
      </div>
    )},
  ]

  return (
    <div className="space-y-6">
      <Card title="Sales" icon={Receipt}>
        <div className="mb-4 flex items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search sales..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input w-full pl-10 text-slate-100"
            />
          </div>
          <Button variant="success" onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" /> Record Sale
          </Button>
        </div>
        <Table columns={columns} data={filtered} />
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <Card className="max-h-[90vh] w-full max-w-2xl overflow-y-auto" title={editingSale ? 'Edit Sale' : 'Record Sale'} icon={Receipt}>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Invoice No" value={form.invoiceNumber} onChange={e => setForm({...form, invoiceNumber: e.target.value})} required />
                <Input type="date" label="Date" value={form.salesDate} onChange={e => setForm({...form, salesDate: e.target.value})} required />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-300">Payment Method</label>
                  <select className="input mt-1 w-full text-slate-100" value={form.paymentMethod} onChange={e => setForm({...form, paymentMethod: e.target.value})}>
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="Mobile">Mobile</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300">Customer</label>
                  <select className="input mt-1 w-full text-slate-100" value={form.customer} onChange={e => setForm({...form, customer: e.target.value})}>
                    <option value="">Select Customer</option>
                    {customers.map(c => <option key={c._id} value={c._id}>{c.firstName} {c.lastName}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-slate-200">Items</h3>
                  <Button type="button" variant="secondary" onClick={addItem}>
                    <Plus className="mr-1 h-3 w-3" /> Add Item
                  </Button>
                </div>
                {form.items.map((it, i) => (
                  <div key={i} className="grid gap-2 rounded-xl bg-slate-800/50 p-3 sm:grid-cols-[2fr_1fr_1fr]">
                    <select className="input text-slate-100" value={it.product} onChange={e => {
                      const p = products.find(x => x._id === e.target.value)
                      updateItem(i, { product: e.target.value, productCode: p?.productCode || '', productName: p?.productName || '', unitPrice: p?.unitPrice || 0 })
                    }}>
                      <option value="">Select Product</option>
                      {products.map(p => <option key={p._id} value={p._id}>{p.productName}</option>)}
                    </select>
                    <Input type="number" placeholder="Qty" value={it.quantity} onChange={e => updateItem(i, { quantity: parseInt(e.target.value||0) })} />
                    <Input type="number" placeholder="Price" value={it.unitPrice} onChange={e => updateItem(i, { unitPrice: parseFloat(e.target.value||0) })} />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="secondary" onClick={() => { setShowForm(false); setEditingSale(null) }}>Cancel</Button>
                <Button variant="primary">{editingSale ? 'Update' : 'Save'}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}
