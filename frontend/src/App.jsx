import React, { useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { Users, Package, Receipt, BarChart3, LogOut, Home } from 'lucide-react'
import CustomersPage from './components/CustomersPage'
import ProductsPage from './components/ProductsPage'
import SalesPage from './components/SalesPage'
import Reports from './components/Reports'
import AuthForm from './components/AuthForm'

function RequireAuth({ token, children }) {
  return token ? children : <Navigate to="/login" replace />
}

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'))
  const authToken = useMemo(()=> token, [token])
  const logout = ()=>{ localStorage.removeItem('token'); setToken(null) }

  const navLinkClass = "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-cyan-200 transition-all hover:bg-slate-800/60"

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6">
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Sales Record Management</h1>
                <p className="mt-1 text-slate-400">Manage customers, products, invoices, and reports.</p>
              </div>
              <nav className="flex flex-wrap gap-2">
                {authToken ? (
                  <>
                    <Link to="/customers" className={navLinkClass}><Users className="h-4 w-4" /> Customers</Link>
                    <Link to="/products" className={navLinkClass}><Package className="h-4 w-4" /> Products</Link>
                    <Link to="/sales" className={navLinkClass}><Receipt className="h-4 w-4" /> Sales</Link>
                    <Link to="/reports" className={navLinkClass}><BarChart3 className="h-4 w-4" /> Reports</Link>
                    <button onClick={logout} className="flex items-center gap-2 rounded-xl bg-red-600/20 px-4 py-2.5 text-sm font-medium text-red-300 transition-all hover:bg-red-600/30">
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </>
                ) : (
                  <Link to="/login" className={navLinkClass}><Home className="h-4 w-4" /> Login</Link>
                )}
              </nav>
            </div>
          </header>

          <main>
            <Routes>
              <Route path="/" element={<Navigate to={authToken ? '/customers' : '/login'} replace />} />
              <Route path="/login" element={authToken ? <Navigate to="/customers" replace /> : <AuthForm onAuth={(t)=>{ localStorage.setItem('token', t); setToken(t) }} />} />
              <Route path="/customers" element={<RequireAuth token={authToken}><CustomersPage /></RequireAuth>} />
              <Route path="/products" element={<RequireAuth token={authToken}><ProductsPage /></RequireAuth>} />
              <Route path="/sales" element={<RequireAuth token={authToken}><SalesPage /></RequireAuth>} />
              <Route path="/reports" element={<RequireAuth token={authToken}><Reports /></RequireAuth>} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
