import React from 'react'

export const Card = ({ children, className = '', ...rest }) => {
  return (
    <div className={`rounded-lg bg-card p-4 border ${className}`} {...rest}>
      {children}
    </div>
  )
}

export default Card
