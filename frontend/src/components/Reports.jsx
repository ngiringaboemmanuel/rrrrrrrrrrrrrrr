import React, { useState } from 'react'

const API_BASE = 'http://localhost:5000'

export default function Reports(){
  const [daily, setDaily] = useState(null)
  const [weekly, setWeekly] = useState(null)
  const [monthly, setMonthly] = useState(null)

  const fetchDaily = async () => {
    const token = localStorage.getItem('token')
    const r = await fetch(`${API_BASE}/api/reports/daily`, { headers: { Authorization: `Bearer ${token}` } })
    setDaily(await r.json())
  }

  const fetchWeekly = async () => {
    const token = localStorage.getItem('token')
    const r = await fetch(`${API_BASE}/api/reports/weekly`, { headers: { Authorization: `Bearer ${token}` } })
    setWeekly(await r.json())
  }

  const fetchMonthly = async () => {
    const token = localStorage.getItem('token')
    const r = await fetch(`${API_BASE}/api/reports/monthly`, { headers: { Authorization: `Bearer ${token}` } })
    setMonthly(await r.json())
  }

  return (
    <div className="space-y-4 rounded-3xl border border-slate-300/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-2xl shadow-slate-950/40">
      <div className="rounded-2xl bg-slate-800/90 p-4 text-slate-100 shadow-inner shadow-slate-900/40">
        <h2 className="text-xl font-semibold">Reports</h2>
        <p className="text-sm text-slate-400">Run fast daily, weekly and monthly summaries with a click.</p>
      </div>


      {/* Left-side vertical arrangement */}
      <div className="mt-4">
        <div className="w-full max-w-3xl">
          <div className="flex flex-wrap gap-3">
            <button className="btn bg-cyan-500 hover:bg-cyan-600 text-white" onClick={fetchDaily}>Daily</button>
            <button className="btn bg-lime-500 hover:bg-lime-600 text-white" onClick={fetchWeekly}>Weekly</button>
            <button className="btn bg-rose-500 hover:bg-rose-600 text-white" onClick={fetchMonthly}>Monthly</button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3">
            <div className="rounded-2xl bg-white p-4 text-slate-800 shadow-inner shadow-slate-200/60">
              <div className="text-sm text-slate-500">Daily Total</div>
              <div className="mt-1 text-lg font-semibold text-cyan-700">{daily ? `$${daily.total?.toFixed(2)}` : '-'}</div>
              <div className="mt-1 text-xs text-slate-500">Count: {daily?.count ?? 0}</div>
            </div>

            <div className="rounded-2xl bg-white p-4 text-slate-800 shadow-inner shadow-slate-200/60">
              <div className="text-sm text-slate-500">Weekly Total</div>
              <div className="mt-1 text-lg font-semibold text-lime-700">{weekly ? `$${weekly.total?.toFixed(2)}` : '-'}</div>
              <div className="mt-1 text-xs text-slate-500">Count: {weekly?.count ?? 0}</div>
            </div>

            <div className="rounded-2xl bg-white p-4 text-slate-800 shadow-inner shadow-slate-200/60">
              <div className="text-sm text-slate-500">Monthly Total</div>
              <div className="mt-1 text-lg font-semibold text-rose-700">{monthly ? `$${monthly.total?.toFixed(2)}` : '-'}</div>
              <div className="mt-1 text-xs text-slate-500">Count: {monthly?.count ?? 0}</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}


