import React, { useEffect, useState } from 'react'
import { Plus, Package, Search, Edit, Trash2, DollarSign, Box } from 'lucide-react'
import Table from './ui/Table'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const API_BASE = 'http://localhost:5000'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [form, setForm] = useState({ productCode: '', productName: '', unitPrice: 0, stockQuantity: 0 })
  const [search, setSearch] = useState('')

  const load = () => {
    const token = localStorage.getItem('token')
    return fetch(`${API_BASE}/api/products`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setProducts)
  }

  useEffect(() => {
    const controller = new AbortController()
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem('token')
        const r = await fetch(`${API_BASE}/api/products`, { signal: controller.signal, headers: { Authorization: `Bearer ${token}` } })
        const data = await r.json()
        setProducts(data)
      } catch (e) {
        if (e?.name !== 'AbortError') console.error(e)
      }
    }
    fetchProducts()
    return () => controller.abort()
  }, [])

  const submit = async e => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    const method = editingProduct ? 'PUT' : 'POST'
    const url = editingProduct ? `${API_BASE}/api/products/${editingProduct._id}` : `${API_BASE}/api/products`
    await fetch(url, { method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) })
    setForm({ productCode: '', productName: '', unitPrice: 0, stockQuantity: 0 })
    setEditingProduct(null)
    setShowForm(false)
    load()
  }

  const handleEdit = product => {
    setEditingProduct(product)
    setForm({ productCode: product.productCode, productName: product.productName, unitPrice: product.unitPrice, stockQuantity: product.stockQuantity })
    setShowForm(true)
  }

  const handleDelete = async id => {
    if (!confirm('Delete this product?')) return
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/api/products/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    load()
  }

  const filtered = products.filter(p => 
    p.productName?.toLowerCase().includes(search.toLowerCase()) ||
    p.productCode?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'productCode', label: 'Code', render: row => <span className="font-mono text-amber-300">{row.productCode}</span> },
    { key: 'productName', label: 'Name', render: row => <span className="font-medium text-cyan-300">{row.productName}</span>, sortable: true },
    { key: 'unitPrice', label: 'Price', align: 'right', render: row => (
      <span className="flex items-center justify-end gap-1 font-semibold text-emerald-400">
        <DollarSign className="h-3 w-3" />{row.unitPrice?.toFixed(2)}
      </span>
    ) },
    { key: 'stockQuantity', label: 'Stock', align: 'right', render: row => {
      const stock = row.stockQuantity || 0
      const color = stock < 10 ? 'text-red-400' : stock < 50 ? 'text-amber-400' : 'text-emerald-400'
      return (
        <span className={`flex items-center justify-end gap-1 font-semibold ${color}`}>
          <Box className="h-3 w-3" />{stock}
        </span>
      )
    }},
    { key: 'actions', label: 'Actions', align: 'right', render: row => (
      <div className="flex justify-end gap-2">
        <button onClick={() => handleEdit(row)} className="rounded-lg p-1.5 text-amber-400 hover:bg-amber-500/20"><Edit className="h-4 w-4" /></button>
        <button onClick={() => handleDelete(row._id)} className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/20"><Trash2 className="h-4 w-4" /></button>
      </div>
    )},
  ]

  return (
    <div className="space-y-6">
      <Card title="Products" icon={Package}>
        <div className="mb-4 flex items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input w-full pl-10 text-slate-100"
            />
          </div>
          <Button variant="success" onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Product
          </Button>
        </div>
        <Table columns={columns} data={filtered} />
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <Card className="w-full max-w-md" title={editingProduct ? 'Edit Product' : 'Add Product'} icon={Package}>
            <form onSubmit={submit} className="space-y-4">
              <Input label="Product Code" value={form.productCode} onChange={e => setForm({...form, productCode: e.target.value})} required />
              <Input label="Product Name" value={form.productName} onChange={e => setForm({...form, productName: e.target.value})} required />
              <Input type="number" label="Unit Price" value={form.unitPrice} onChange={e => setForm({...form, unitPrice: parseFloat(e.target.value)})} required />
              <Input type="number" label="Stock Quantity" value={form.stockQuantity} onChange={e => setForm({...form, stockQuantity: parseInt(e.target.value||0)})} required />
              <div className="flex gap-3 pt-2">
                <Button variant="secondary" onClick={() => { setShowForm(false); setEditingProduct(null) }}>Cancel</Button>
                <Button variant="primary">{editingProduct ? 'Update' : 'Save'}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}