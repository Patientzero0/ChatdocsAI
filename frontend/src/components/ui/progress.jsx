import React from 'react'

export const Progress = ({ value = 0, className = '', ...rest }) => {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className={`w-full bg-muted rounded ${className}`} {...rest}>
      <div
        style={{ width: `${pct}%` }}
        className="h-2 bg-blue-600 rounded"
        aria-valuenow={pct}
      />
    </div>
  )
}

export default Progress
