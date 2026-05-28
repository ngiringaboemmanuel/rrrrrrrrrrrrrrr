import React, { useEffect, useState } from 'react'
import CustomerForm from './CustomerForm'

const API_BASE = 'http://localhost:5000'

export default function CustomersPage(){
  const [customers, setCustomers] = useState([])
  const load = ()=> {
    const token = localStorage.getItem('token')
    return fetch(`${API_BASE}/api/customers`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r=>r.json()).then(setCustomers)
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
        // ignore abort; optionally log other errors
        if (e?.name !== 'AbortError') console.error(e)
      }
    }

    fetchCustomers()
    return () => controller.abort()
  }, [])

  return (
    <div className="space-y-6">
      <CustomerForm onSaved={load} />
      <div className="rounded-3xl border border-slate-300/10 bg-slate-950/80 p-5">
        <h2 className="text-lg font-semibold text-slate-100 mb-3">Customers</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-slate-200">
            <thead className="text-slate-400">
              <tr>
                <th className="px-3 py-2 text-left">Customer No</th>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Telephone</th>
                <th className="px-3 py-2 text-left">Address</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c=> (
                <tr key={c._id} className="odd:bg-slate-900/60">
                  <td className="px-3 py-2">{c.customerNumber}</td>
                  <td className="px-3 py-2">{c.firstName} {c.lastName}</td>
                  <td className="px-3 py-2">{c.telephone}</td>
                  <td className="px-3 py-2">{c.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
