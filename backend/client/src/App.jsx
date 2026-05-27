import React, { useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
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


  const logout = ()=>{ localStorage.removeItem('token'); setToken(null) }

  const authToken = useMemo(()=> token, [token])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-cyan-300">Sales Record Management</h1>
              <p className="mt-2 text-slate-300">Manage customers, products, invoices, and reports.</p>
            </div>
            <nav className="space-x-3">
              {authToken ? (
                <>
                  <Link to="/customers" className="text-cyan-200 hover:underline">Customers</Link>
                  <Link to="/products" className="text-cyan-200 hover:underline">Products</Link>
                  <Link to="/sales" className="text-cyan-200 hover:underline">Sales</Link>
                  <Link to="/reports" className="text-cyan-200 hover:underline">Reports</Link>
                  <button onClick={logout} className="ml-4 btn bg-red-600">Logout</button>
                </>
              ) : (
                <Link to="/login" className="ml-4 btn bg-emerald-600">Login / Register</Link>
              )}
            </nav>

          </div>

          <Routes>
            <Route path="/" element={<Navigate to={authToken ? '/customers' : '/login'} replace />} />
            <Route
              path="/login"
              element={
                authToken ? <Navigate to="/customers" replace /> : <AuthForm onAuth={(t)=>{ localStorage.setItem('token', t); setToken(t) }} />
              }
            />
            <Route path="/customers" element={<RequireAuth token={authToken}><CustomersPage /></RequireAuth>} />
            <Route path="/products" element={<RequireAuth token={authToken}><ProductsPage /></RequireAuth>} />
            <Route path="/sales" element={<RequireAuth token={authToken}><SalesPage /></RequireAuth>} />
            <Route path="/reports" element={<RequireAuth token={authToken}><Reports /></RequireAuth>} />
          </Routes>


        </div>
      </div>
    </BrowserRouter>
  )
}

