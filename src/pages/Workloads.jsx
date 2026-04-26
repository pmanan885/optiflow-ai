import React, { useState } from 'react'
import { useStore } from '../store'
import Card from '../components/Card'
import Badge from '../components/Badge'

export default function Workloads() {
  const { workloads } = useStore()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const types = ['all', 'Web', 'Batch', 'Database', 'Cache', 'Stream']
  const filtered = workloads.filter(w => {
    const typeMatch = filter === 'all' || w.type === filter
    const searchMatch = !search || w.name.toLowerCase().includes(search.toLowerCase())
    return typeMatch && searchMatch
  })

  const MiniBar = ({ value, color }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ flex: 1, height: '6px', background: '#1e2d45', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${value}%`,
          background: value > 80 ? '#ff6b35' : value > 60 ? '#fbbf24' : color,
          borderRadius: '3px', transition: 'width 0.6s ease'
        }} />
      </div>
      <span style={{ fontFamily: 'Space Mono', fontSize: '11px', color: '#8baabf', minWidth: '28px' }}>{value}%</span>
    </div>
  )

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: '#00d4ff', letterSpacing: '0.15em', marginBottom: '6px' }}>
          RESOURCE MANAGEMENT
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#e8f4f8' }}>Active Workloads</h1>
        <p style={{ color: '#8baabf', marginTop: '4px', fontSize: '14px' }}>Monitor and manage all running processes and services</p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '24px' }}>
        {[
          { label: 'Total Workloads', value: workloads.length, color: '#00d4ff' },
          { label: 'Running', value: workloads.filter(w => w.status === 'running').length, color: '#00ff88' },
          { label: 'Scaling', value: workloads.filter(w => w.status === 'scaling').length, color: '#fbbf24' },
          { label: 'Idle', value: workloads.filter(w => w.status === 'idle').length, color: '#8baabf' },
        ].map((s, i) => (
          <Card key={i} style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: '11px', color: '#4a6580', marginBottom: '6px' }}>{s.label}</div>
            <div style={{ fontFamily: 'Space Mono', fontSize: '28px', fontWeight: 700, color: s.color }}>{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search workloads..."
          style={{
            padding: '8px 14px', background: '#111827', border: '1px solid #1e2d45',
            borderRadius: '8px', color: '#e8f4f8', fontSize: '13px', outline: 'none',
            width: '220px'
          }}
        />
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              style={{
                padding: '7px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 500,
                background: filter === t ? 'rgba(0,212,255,0.15)' : '#111827',
                border: filter === t ? '1px solid rgba(0,212,255,0.4)' : '1px solid #1e2d45',
                color: filter === t ? '#00d4ff' : '#8baabf',
                cursor: 'pointer', transition: 'all 0.15s'
              }}
            >{t}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Card style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e2d45' }}>
              {['Workload', 'Type', 'Status', 'CPU', 'Memory', 'Replicas', 'Node', 'Actions'].map(h => (
                <th key={h} style={{
                  padding: '14px 20px', textAlign: 'left',
                  fontFamily: 'Space Mono', fontSize: '10px', color: '#4a6580',
                  letterSpacing: '0.1em', fontWeight: 400, background: '#0d1422'
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((w, i) => (
              <tr
                key={w.id}
                style={{
                  borderBottom: i < filtered.length - 1 ? '1px solid #1e2d4530' : 'none',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '16px 20px' }}>
                  <div style={{ fontWeight: 600, color: '#e8f4f8', fontSize: '14px' }}>{w.name}</div>
                  <div style={{ fontFamily: 'Space Mono', fontSize: '10px', color: '#4a6580', marginTop: '2px' }}>{w.id}</div>
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: '6px',
                    background: '#1e2d45', color: '#8baabf', fontSize: '12px'
                  }}>{w.type}</span>
                </td>
                <td style={{ padding: '16px 20px' }}><Badge status={w.status} /></td>
                <td style={{ padding: '16px 20px', minWidth: '120px' }}><MiniBar value={w.cpu} color="#00d4ff" /></td>
                <td style={{ padding: '16px 20px', minWidth: '120px' }}><MiniBar value={w.memory} color="#00ff88" /></td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{ fontFamily: 'Space Mono', fontSize: '14px', color: '#e8f4f8' }}>{w.replicas}</span>
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{ fontSize: '12px', color: '#8baabf' }}>{w.node}</span>
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {['Scale', 'Restart'].map(action => (
                      <button
                        key={action}
                        style={{
                          padding: '5px 10px', background: 'none',
                          border: '1px solid #2a3f5f', borderRadius: '6px',
                          color: '#8baabf', fontSize: '11px', cursor: 'pointer',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.color = '#00d4ff' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a3f5f'; e.currentTarget.style.color = '#8baabf' }}
                      >{action}</button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
