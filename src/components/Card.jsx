import React from 'react'

export default function Card({ children, style = {}, glowColor = null, onClick }) {
  const glowStyle = glowColor ? { boxShadow: `0 0 30px ${glowColor}15, inset 0 1px 0 ${glowColor}10` } : {}

  return (
    <div
      onClick={onClick}
      style={{
        background: '#111827',
        border: '1px solid #1e2d45',
        borderRadius: '16px',
        padding: '24px',
        transition: 'all 0.2s ease',
        cursor: onClick ? 'pointer' : 'default',
        ...glowStyle,
        ...style
      }}
      onMouseEnter={e => { if (onClick) e.currentTarget.style.borderColor = '#2a3f5f' }}
      onMouseLeave={e => { if (onClick) e.currentTarget.style.borderColor = '#1e2d45' }}
    >
      {children}
    </div>
  )
}
