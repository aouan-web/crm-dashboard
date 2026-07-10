import { forwardRef } from 'react'

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && <label className="label">{label}</label>}
      <input ref={ref} className={`input ${error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20' : ''} ${className}`} {...props} />
      {error && <p className="mt-1.5 text-xs text-rose-500">{error}</p>}
    </div>
  )
})

Input.displayName = 'Input'
export default Input
