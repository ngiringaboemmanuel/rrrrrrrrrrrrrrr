import React, { useState } from 'react'
import { BarChart3, Calendar, CalendarDays, CalendarRange, TrendingUp, DollarSign } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const API_BASE = 'http://localhost:5000'

export default function Reports(){
  const [daily, setDaily] = useState(null)
  const [weekly, setWeekly] = useState(null)
  const [monthly, setMonthly] = useState(null)
  const [loading, setLoading] = useState({ daily: false, weekly: false, monthly: false })

  const fetchReport = async (type, setter) => {
    setLoading({ ...loading, [type]: true })
    const token = localStorage.getItem('token')
    const r = await fetch(`${API_BASE}/api/reports/${type}`, { headers: { Authorization: `Bearer ${token}` } })
    setter(await r.json())
    setLoading({ ...loading, [type]: false })
  }

  return (
    <div className="space-y-6">
      <Card title="Sales Reports" icon={BarChart3}>
        <p className="mb-4 text-sm text-slate-400">Generate sales summaries for different time periods.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => fetchReport('daily', setDaily)} disabled={loading.daily}>
            <Calendar className="mr-2 h-4 w-4" /> Daily
          </Button>
          <Button variant="secondary" onClick={() => fetchReport('weekly', setWeekly)} disabled={loading.weekly}>
            <CalendarDays className="mr-2 h-4 w-4" /> Weekly
          </Button>
          <Button variant="warning" onClick={() => fetchReport('monthly', setMonthly)} disabled={loading.monthly}>
            <CalendarRange className="mr-2 h-4 w-4" /> Monthly
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-950 to-slate-900 p-5 shadow-lg shadow-cyan-950/20">
          <div className="flex items-center gap-3">
            <Calendar className="h-8 w-8 text-cyan-400" />
            <div>
              <p className="text-xs text-slate-400">Daily Total</p>
              <p className="text-2xl font-bold text-cyan-300">{daily ? `$${daily.total?.toFixed(2)}` : '-'}</p>
              <p className="text-xs text-slate-500">Count: {daily?.count ?? 0}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950 to-slate-900 p-5 shadow-lg shadow-emerald-950/20">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-emerald-400" />
            <div>
              <p className="text-xs text-slate-400">Weekly Total</p>
              <p className="text-2xl font-bold text-emerald-300">{weekly ? `$${weekly.total?.toFixed(2)}` : '-'}</p>
              <p className="text-xs text-slate-500">Count: {weekly?.count ?? 0}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-950 to-slate-900 p-5 shadow-lg shadow-amber-950/20">
          <div className="flex items-center gap-3">
            <DollarSign className="h-8 w-8 text-amber-400" />
            <div>
              <p className="text-xs text-slate-400">Monthly Total</p>
              <p className="text-2xl font-bold text-amber-300">{monthly ? `$${monthly.total?.toFixed(2)}` : '-'}</p>
              <p className="text-xs text-slate-500">Count: {monthly?.count ?? 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


