import { forwardRef } from 'react'

export default function Form({ title, icon: Icon, onSubmit, children, submitLabel, className = '' }) {
  return (
    <form onSubmit={onSubmit} className={`space-y-5 rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/30 ${className}`}>
      {title && (
        <div className="mb-2 flex items-center gap-3">
          {Icon && <Icon className="h-6 w-6 text-cyan-400" />}
          <h2 className="text-xl font-semibold text-slate-100">{title}</h2>
        </div>
      )}
      {children}
      {submitLabel && (
        <button type="submit" className="btn w-full bg-cyan-600 py-3 text-white hover:bg-cyan-700">
          {submitLabel}
        </button>
      )}
    </form>
  )
}