import React from 'react'
import { forwardRef } from 'react'


export default forwardRef(function Button({ children, variant = 'primary', className = '', ...props }, ref) {
  const variants = {
    primary: 'bg-cyan-600 hover:bg-cyan-700 text-white',
    secondary: 'bg-slate-700 hover:bg-slate-600 text-slate-100',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    warning: 'bg-amber-600 hover:bg-amber-700 text-white',
  }

  return (
    <button
      ref={ref}
      className={`btn ${variants[variant]} transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
})