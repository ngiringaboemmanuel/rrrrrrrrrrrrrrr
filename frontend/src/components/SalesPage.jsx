import React, { useEffect, useState } from 'react'
import SaleForm from './SaleForm'

const API_BASE = 'http://localhost:5000'

export default function SalesPage(){
  const [sales, setSales] = useState([])
  const load = ()=> {
    const token = localStorage.getItem('token')
    return fetch(`${API_BASE}/api/sales`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r=>r.json()).then(setSales)
  }
  useEffect(() => {
    const controller = new AbortController()

    const fetchSales = async () => {
      try {
        const token = localStorage.getItem('token')
        const r = await fetch(`${API_BASE}/api/sales`, { signal: controller.signal, headers: { Authorization: `Bearer ${token}` } })
        const data = await r.json()
        setSales(data)
      } catch (e) {
        if (e?.name !== 'AbortError') console.error(e)
      }
    }

    fetchSales()
    return () => controller.abort()
  }, [])

  return (
    <div className="space-y-6">
      <SaleForm onSaved={load} />
      <div className="rounded-3xl border border-slate-300/10 bg-slate-950/80 p-5">
        <h2 className="text-lg font-semibold text-slate-100 mb-3">Sales</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-slate-200">
            <thead className="text-slate-400">
              <tr>
                <th className="px-3 py-2 text-left">Invoice</th>
                <th className="px-3 py-2 text-left">Date</th>
                <th className="px-3 py-2 text-left">Customer</th>
                <th className="px-3 py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {sales.map(s=> (
                <tr key={s._id} className="odd:bg-slate-900/60">
                  <td className="px-3 py-2">{s.invoiceNumber}</td>
                  <td className="px-3 py-2">{new Date(s.salesDate).toLocaleString()}</td>
                  <td className="px-3 py-2">{s.customer ? (s.customer.firstName + ' ' + s.customer.lastName) : ''}</td>
                  <td className="px-3 py-2 text-right">${s.totalAmount?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
