import React from 'react'

export const Button = ({ children, onClick, variant = 'default', size = 'md', className = '', disabled = false }) => {
  const base = 'inline-flex items-center justify-center rounded-md transition-colors focus:outline-none'
  const sizeClass = size === 'lg' ? 'px-6 py-3 text-lg' : size === 'icon' ? 'p-2' : 'px-4 py-2 text-sm'
  const variantClass =
    variant === 'ghost'
      ? 'bg-transparent text-inherit'
      : variant === 'outline'
      ? 'border bg-transparent'
      : variant === 'destructive'
      ? 'bg-red-600 text-white'
      : 'bg-blue-600 text-white'

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sizeClass} ${variantClass} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
