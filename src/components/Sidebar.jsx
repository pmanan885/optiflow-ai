import React from 'react'
import { useStore } from '../store'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '⬡' },
  { id: 'workloads', label: 'Workloads', icon: '◈' },
  { id: 'optimizer', label: 'AI Optimizer', icon: '◎' },
  { id: 'analytics', label: 'Analytics', icon: '◇' },
  { id: 'settings', label: 'Settings', icon: '◉' },
]

export default function Sidebar() {
  const { activePage, setActivePage, alerts, totalSavings } = useStore()
  const unresolved = alerts.filter(a => !a.resolved).length

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0, width: '260px',
      background: 'linear-gradient(180deg, #0d1422 0%, #070b14 100%)',
      borderRight: '1px solid #1e2d45',
      display: 'flex', flexDirection: 'column',
      zIndex: 100, padding: '0'
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid #1e2d45' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #00d4ff22, #00ff8822)',
            border: '1px solid #00d4ff44',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>⬡</div>
          <div>
            <div style={{ fontFamily: 'Space Mono', fontSize: '13px', fontWeight: 700, color: '#00d4ff', letterSpacing: '0.1em' }}>OPTIFLOW</div>
            <div style={{ fontFamily: 'Space Mono', fontSize: '9px', color: '#4a6580', letterSpacing: '0.15em' }}>AI RESOURCE SYSTEM</div>
          </div>
        </div>

        {/* Live indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
          <div style={{
            width: '7px', height: '7px', borderRadius: '50%', background: '#00ff88',
            boxShadow: '0 0 8px #00ff88',
            animation: 'pulse-glow 2s infinite'
          }} />
          <span style={{ fontFamily: 'Space Mono', fontSize: '10px', color: '#8baabf' }}>LIVE · Monitoring Active</span>
        </div>
      </div>

      {/* Savings Banner */}
      <div style={{
        margin: '16px', padding: '14px',
        background: 'linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,212,255,0.05))',
        borderRadius: '10px', border: '1px solid rgba(0,255,136,0.2)'
      }}>
        <div style={{ fontSize: '10px', color: '#8baabf', letterSpacing: '0.1em', marginBottom: '4px' }}>AI SAVINGS THIS MONTH</div>
        <div style={{ fontFamily: 'Space Mono', fontSize: '20px', color: '#00ff88', fontWeight: 700 }}>
          ${totalSavings.monthly.toLocaleString()}
        </div>
        <div style={{ fontSize: '11px', color: '#4a6580', marginTop: '2px' }}>+{totalSavings.efficiencyGain}% efficiency gain</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px 12px' }}>
        {navItems.map(item => {
          const isActive = activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 14px', borderRadius: '10px', marginBottom: '4px',
                background: isActive ? 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(0,212,255,0.05))' : 'transparent',
                border: isActive ? '1px solid rgba(0,212,255,0.25)' : '1px solid transparent',
                color: isActive ? '#00d4ff' : '#8baabf',
                fontSize: '14px', fontWeight: isActive ? 600 : 400,
                transition: 'all 0.2s ease',
                cursor: 'pointer', textAlign: 'left',
                position: 'relative'
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#e8f4f8' } }}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8baabf' } }}
            >
              <span style={{ fontSize: '16px', opacity: isActive ? 1 : 0.6 }}>{item.icon}</span>
              <span>{item.label}</span>
              {item.id === 'dashboard' && unresolved > 0 && (
                <span style={{
                  marginLeft: 'auto', background: '#ff6b35', color: '#fff',
                  borderRadius: '10px', padding: '1px 7px', fontSize: '10px', fontWeight: 700
                }}>{unresolved}</span>
              )}
              {item.id === 'optimizer' && (
                <span style={{
                  marginLeft: 'auto', background: 'rgba(0,212,255,0.2)', color: '#00d4ff',
                  borderRadius: '10px', padding: '1px 7px', fontSize: '9px', fontFamily: 'Space Mono'
                }}>AI</span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid #1e2d45' }}>
        <div style={{ fontSize: '10px', color: '#4a6580', fontFamily: 'Space Mono' }}>v1.0.0 · Open Innovation</div>
        <div style={{ fontSize: '10px', color: '#4a6580', marginTop: '2px' }}>Smart Resource Allocation Theme</div>
      </div>
    </aside>
  )
}
