import React from 'react'
import classNames from 'classnames'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block font-montserrat text-sm font-semibold text-slate-300">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={classNames(
            'ffi-input w-full rounded-xl px-4 py-2.5 font-opensans',
            error
              ? 'border-red-500/50 focus:ring-red-500/30'
              : 'border-ffi-border hover:border-slate-500',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        {helperText && !error && (
          <p className="mt-1 text-xs text-slate-500">{helperText}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
