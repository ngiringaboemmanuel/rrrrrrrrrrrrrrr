import React, { useEffect, useState } from 'react'

const API_BASE = 'http://localhost:5000'

export default function RecordsTable(){
  const [sales, setSales] = useState([])
  useEffect(()=>{ 
    const token = localStorage.getItem('token')
    fetch(`${API_BASE}/api/sales`, { headers: { Authorization: `Bearer ${token}` } }).then(r=>r.json()).then(setSales)
  },[])

  return (
    <div className="rounded-3xl border border-slate-300/10 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/40">
      <div className="mb-4 flex items-center justify-between rounded-2xl bg-slate-900/95 px-4 py-3 text-slate-100 shadow-inner shadow-slate-900/30">
        <h2 className="text-xl font-semibold">Recent Sales</h2>
        <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-sm text-cyan-200">{sales.length} records</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-700 text-sm text-slate-200">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-3 py-2 text-left">Invoice</th>
              <th className="px-3 py-2 text-left">Date</th>
              <th className="px-3 py-2 text-left">Customer</th>
              <th className="px-3 py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {sales.map(s=> (
              <tr key={s._id} className="transition hover:bg-slate-900/70 hover:text-white">
                <td className="px-3 py-2">{s.invoiceNumber}</td>
                <td className="px-3 py-2">{new Date(s.salesDate).toLocaleString()}</td>
                <td className="px-3 py-2">{s.customer ? (s.customer.firstName + ' ' + s.customer.lastName) : ''}</td>
                <td className="px-3 py-2 text-right font-semibold">${s.totalAmount?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
