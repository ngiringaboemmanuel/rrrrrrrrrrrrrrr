import React from 'react'

export default function Card({ title, icon: Icon, children, className = '' }) {

  return (
    <div className={`rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/30 backdrop-blur ${className}`}>
      {title && (
        <div className="mb-4 flex items-center gap-3 border-b border-slate-700/50 pb-3">
          {Icon && <Icon className="h-5 w-5 text-cyan-400" />}
          <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
        </div>
      )}
      {children}
    </div>
  )
}