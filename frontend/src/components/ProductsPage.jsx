import React, { useEffect, useState } from 'react'
import ProductForm from './ProductForm'

const API_BASE = 'http://localhost:5000'

export default function ProductsPage(){
  const [products, setProducts] = useState([])
  const load = ()=> {
    const token = localStorage.getItem('token')
    return fetch(`${API_BASE}/api/products`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r=>r.json()).then(setProducts)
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

  return (
    <div className="space-y-6">
      <ProductForm onSaved={load} />
      <div className="rounded-3xl border border-slate-300/10 bg-slate-950/80 p-5">
        <h2 className="text-lg font-semibold text-slate-100 mb-3">Products</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-slate-200">
            <thead className="text-slate-400">
              <tr>
                <th className="px-3 py-2 text-left">Code</th>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-right">Unit Price</th>
                <th className="px-3 py-2 text-right">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p=> (
                <tr key={p._id} className="odd:bg-slate-900/60">
                  <td className="px-3 py-2">{p.productCode}</td>
                  <td className="px-3 py-2">{p.productName}</td>
                  <td className="px-3 py-2 text-right">${p.unitPrice?.toFixed(2)}</td>
                  <td className="px-3 py-2 text-right">{p.stockQuantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
