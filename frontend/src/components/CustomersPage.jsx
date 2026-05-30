import React, { useEffect, useState } from 'react'
import { Plus, Users, Search, Edit, Trash2, Phone, MapPin } from 'lucide-react'

import { Table } from './ui'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const API_BASE = 'http://localhost:5000'

export default function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [form, setForm] = useState({ customerNumber: '', firstName: '', lastName: '', telephone: '', address: '' })
  const [search, setSearch] = useState('')

  const load = () => {
    const token = localStorage.getItem('token')
    return fetch(`${API_BASE}/api/customers`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setCustomers)
  }

  useEffect(() => {
    const controller = new AbortController()
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem('token')
        const r = await fetch(`${API_BASE}/api/customers`, { signal: controller.signal, headers: { Authorization: `Bearer ${token}` } })
        const data = await r.json()
        setCustomers(data)
      } catch (e) {
        if (e?.name !== 'AbortError') console.error(e)
      }
    }
    fetchCustomers()
    return () => controller.abort()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login again')
      return
    }

    const method = editingCustomer ? 'PUT' : 'POST'
    const url = editingCustomer ? `${API_BASE}/api/customers/${editingCustomer._id}` : `${API_BASE}/api/customers`

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      })

      if (!response.ok) {
        const error = await response.json()
        alert(error.error || 'Failed to save customer')
        return
      }

      setForm({ customerNumber: '', firstName: '', lastName: '', telephone: '', address: '' })
      setEditingCustomer(null)
      setShowForm(false)
      load()
    } catch (err) {
      alert('Network error: ' + err.message)
    }
  }

  const handleEdit = (customer) => {
    setEditingCustomer(customer)
    setForm({
      customerNumber: customer.customerNumber || '',
      firstName: customer.firstName || '',
      lastName: customer.lastName || '',
      telephone: customer.telephone || '',
      address: customer.address || ''
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this customer?')) return
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/api/customers/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    load()
  }

  const filtered = customers.filter(c =>
    c.firstName?.toLowerCase().includes(search.toLowerCase()) ||
    c.lastName?.toLowerCase().includes(search.toLowerCase()) ||
    c.customerNumber?.toLowerCase().includes(search.toLowerCase()) ||
    c.telephone?.toLowerCase().includes(search.toLowerCase()) ||
    c.address?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'customerNumber', label: 'Customer #', render: row => <span className="font-mono text-amber-300">{row.customerNumber}</span> },
    { key: 'name', label: 'Customer', render: row => <span className="font-medium text-cyan-300">{row.firstName} {row.lastName}</span>, sortable: true },
    { key: 'telephone', label: 'Phone', render: row => <span className="flex items-center gap-2 text-slate-200"><Phone className="h-3 w-3 text-slate-400" />{row.telephone || '-'}</span> },
    { key: 'address', label: 'Address', render: row => <span className="flex items-center gap-2 text-slate-200"><MapPin className="h-3 w-3 text-slate-400" />{row.address || '-'}</span> },
    { key: 'actions', label: 'Actions', align: 'right', render: row => (
      <div className="flex justify-end gap-2">
        <button onClick={() => handleEdit(row)} className="rounded-lg p-1.5 text-amber-400 hover:bg-amber-500/20"><Edit className="h-4 w-4" /></button>
        <button onClick={() => handleDelete(row._id)} className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/20"><Trash2 className="h-4 w-4" /></button>
      </div>
    )},
  ]

  return (
    <div className="space-y-6">
      <Card title="Customers" icon={Users}>
        <div className="mb-4 flex items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input w-full pl-10 text-slate-100"
            />
          </div>
          <Button variant="success" onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Customer
          </Button>
        </div>
        <Table columns={columns} data={filtered} />
      </Card>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <Card className="w-full max-w-md" title={editingCustomer ? 'Edit Customer' : 'Add Customer'} icon={Users}>
            <form onSubmit={submit} className="space-y-4">
              <Input label="Customer Number" value={form.customerNumber} onChange={e => setForm({...form, customerNumber: e.target.value})} required />
              <Input label="First Name" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} required />
              <Input label="Last Name" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} required />
              <Input label="Phone" value={form.telephone} onChange={e => setForm({...form, telephone: e.target.value})} />
              <Input label="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
              <div className="flex gap-3 pt-2">
                <Button variant="secondary" onClick={() => { setShowForm(false); setEditingCustomer(null) }}>Cancel</Button>
                <Button variant="primary">{editingCustomer ? 'Update' : 'Save'}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}