import React from 'react'

export default function GaugeChart({ value, max = 100, label, unit = '%', color = '#00d4ff', size = 120 }) {
  const pct = Math.min(value / max, 1)
  const r = (size / 2) - 12
  const circ = 2 * Math.PI * r
  const arcLen = circ * 0.75
  const offset = arcLen * (1 - pct)

  const statusColor = pct > 0.85 ? '#ff6b35' : pct > 0.65 ? '#fbbf24' : color

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(135deg)' }}>
          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke="#1e2d45" strokeWidth="8"
            strokeDasharray={`${arcLen} ${circ - arcLen}`}
            strokeLinecap="round"
          />
          {/* Fill */}
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={statusColor} strokeWidth="8"
            strokeDasharray={`${arcLen - offset} ${circ - (arcLen - offset)}`}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 6px ${statusColor})`,
              transition: 'stroke-dasharray 0.8s ease, stroke 0.3s ease'
            }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex',
          flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          paddingTop: '8px'
        }}>
          <span style={{ fontFamily: 'Space Mono', fontSize: size > 100 ? '20px' : '14px', fontWeight: 700, color: statusColor }}>
            {typeof value === 'number' ? value.toFixed(value < 10 ? 1 : 0) : value}
          </span>
          <span style={{ fontSize: '10px', color: '#8baabf', marginTop: '-2px' }}>{unit}</span>
        </div>
      </div>
      <span style={{ fontSize: '11px', color: '#8baabf', textAlign: 'center' }}>{label}</span>
    </div>
  )
}
