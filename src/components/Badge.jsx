import React from 'react'

const STATUS_CONFIG = {
  running:  { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', label: 'Running' },
  scaling:  { color: '#00d4ff', bg: 'rgba(0,212,255,0.1)', label: 'Scaling' },
  idle:     { color: '#8baabf', bg: 'rgba(139,170,191,0.1)', label: 'Idle' },
  stopped:  { color: '#ff6b35', bg: 'rgba(255,107,53,0.1)', label: 'Stopped' },
  warning:  { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', label: 'Warning' },
  critical: { color: '#ff6b35', bg: 'rgba(255,107,53,0.1)', label: 'Critical' },
  info:     { color: '#00d4ff', bg: 'rgba(0,212,255,0.1)', label: 'Info' },
  success:  { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', label: 'Success' },
  applied:  { color: '#00ff88', bg: 'rgba(0,255,136,0.1)', label: 'Applied' },
  pending:  { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', label: 'Pending' },
  high:     { color: '#ff6b35', bg: 'rgba(255,107,53,0.1)', label: 'High' },
  medium:   { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', label: 'Medium' },
  low:      { color: '#8baabf', bg: 'rgba(139,170,191,0.1)', label: 'Low' },
}

export default function Badge({ status, label }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.info
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      padding: '3px 10px', borderRadius: '20px',
      background: cfg.bg, color: cfg.color,
      fontSize: '11px', fontWeight: 600,
      border: `1px solid ${cfg.color}30`
    }}>
      <span style={{
        width: '5px', height: '5px', borderRadius: '50%',
        background: cfg.color, boxShadow: `0 0 6px ${cfg.color}`,
        flexShrink: 0
      }} />
      {label || cfg.label}
    </span>
  )
}
