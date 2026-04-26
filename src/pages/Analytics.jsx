import React, { useState } from 'react'
import { useStore } from '../store'
import Card from '../components/Card'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#0d1422', border: '1px solid #2a3f5f',
      borderRadius: '8px', padding: '10px 14px', fontFamily: 'Space Mono', fontSize: '11px'
    }}>
      <div style={{ color: '#8baabf', marginBottom: '6px' }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: '2px' }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  )
}

const EFFICIENCY_DATA = [
  { week: 'Wk 1', before: 58, after: 72 },
  { week: 'Wk 2', before: 61, after: 76 },
  { week: 'Wk 3', before: 63, after: 79 },
  { week: 'Wk 4', before: 60, after: 81 },
  { week: 'Wk 5', before: 65, after: 84 },
  { week: 'Wk 6', before: 67, after: 87 },
  { week: 'Wk 7', before: 64, after: 88 },
  { week: 'Wk 8', before: 69, after: 91 },
]

const ENERGY_DATA = [
  { month: 'Nov', consumption: 4800, optimized: 4800 },
  { month: 'Dec', consumption: 5100, optimized: 4600 },
  { month: 'Jan', consumption: 4900, optimized: 4200 },
  { month: 'Feb', consumption: 5200, optimized: 4100 },
  { month: 'Mar', consumption: 5400, optimized: 4000 },
  { month: 'Apr', consumption: 5100, optimized: 3850 },
]

const CATEGORY_DATA = [
  { name: 'Compute', value: 58, color: '#00d4ff' },
  { name: 'Storage', value: 20, color: '#7c3aed' },
  { name: 'Network', value: 15, color: '#00ff88' },
  { name: 'Services', value: 7, color: '#fbbf24' },
]

export default function Analytics() {
  const { history } = useStore()
  const [range, setRange] = useState('24h')
  const displayHistory = range === '1h' ? history.slice(-12) : range === '6h' ? history.slice(-24) : history.slice(-48)

  return (
    <div>
      <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: '#00d4ff', letterSpacing: '0.15em', marginBottom: '6px' }}>
            PERFORMANCE INSIGHTS
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#e8f4f8' }}>Analytics</h1>
          <p style={{ color: '#8baabf', marginTop: '4px', fontSize: '14px' }}>Deep performance analysis and resource optimization trends</p>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['1h', '6h', '24h'].map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{
                padding: '7px 16px', borderRadius: '8px', fontSize: '12px', fontFamily: 'Space Mono',
                background: range === r ? 'rgba(0,212,255,0.15)' : '#111827',
                border: range === r ? '1px solid rgba(0,212,255,0.4)' : '1px solid #1e2d45',
                color: range === r ? '#00d4ff' : '#8baabf', cursor: 'pointer'
              }}
            >{r}</button>
          ))}
        </div>
      </div>

      {/* Top Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        {/* Resource Usage */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '20px' }}>
            RESOURCE UTILIZATION TREND
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={displayHistory.slice(-16)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="time" tick={{ fill: '#4a6580', fontSize: 9, fontFamily: 'Space Mono' }} interval={2} />
              <YAxis tick={{ fill: '#4a6580', fontSize: 9 }} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="cpu" stroke="#00d4ff" strokeWidth={2} dot={false} name="CPU %" />
              <Line type="monotone" dataKey="memory" stroke="#00ff88" strokeWidth={2} dot={false} name="Memory %" />
              <Line type="monotone" dataKey="energy" stroke="#fbbf24" strokeWidth={2} dot={false} name="Energy W" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Efficiency Before/After */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '20px' }}>
            EFFICIENCY: BEFORE vs AFTER AI
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={EFFICIENCY_DATA} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="week" tick={{ fill: '#4a6580', fontSize: 9, fontFamily: 'Space Mono' }} />
              <YAxis tick={{ fill: '#4a6580', fontSize: 9 }} domain={[40, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="before" name="Before AI %" fill="#4a6580" radius={[3, 3, 0, 0]} />
              <Bar dataKey="after" name="After AI %" fill="#00d4ff" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '16px' }}>
        {/* Energy Comparison */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '20px' }}>
            ENERGY CONSUMPTION REDUCTION (kWh)
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ENERGY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="month" tick={{ fill: '#4a6580', fontSize: 10, fontFamily: 'Space Mono' }} />
              <YAxis tick={{ fill: '#4a6580', fontSize: 9 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="consumption" name="Baseline kWh" fill="#ff6b3560" radius={[3, 3, 0, 0]} />
              <Bar dataKey="optimized" name="Optimized kWh" fill="#00ff88" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '20px' }}>
            COST DISTRIBUTION
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                dataKey="value" strokeWidth={0}>
                {CATEGORY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '8px' }}>
            {CATEGORY_DATA.map(c => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: c.color, flexShrink: 0 }} />
                <span style={{ fontSize: '11px', color: '#8baabf' }}>{c.name} {c.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Metrics Table */}
      <Card>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '16px' }}>
          PERFORMANCE BENCHMARKS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
          {[
            { label: 'Avg Response Time', value: '42ms', change: '-18%', good: true },
            { label: 'Throughput', value: '12.4K rps', change: '+34%', good: true },
            { label: 'Error Rate', value: '0.02%', change: '-76%', good: true },
            { label: 'P99 Latency', value: '198ms', change: '-22%', good: true },
            { label: 'Uptime (30d)', value: '99.97%', change: '+0.12%', good: true },
          ].map(m => (
            <div key={m.label} style={{
              padding: '16px', background: '#0d1422', borderRadius: '10px',
              border: '1px solid #1e2d45', textAlign: 'center'
            }}>
              <div style={{ fontSize: '10px', color: '#4a6580', marginBottom: '8px', letterSpacing: '0.1em' }}>{m.label}</div>
              <div style={{ fontFamily: 'Space Mono', fontSize: '18px', fontWeight: 700, color: '#e8f4f8', marginBottom: '4px' }}>{m.value}</div>
              <div style={{ fontSize: '12px', color: m.good ? '#00ff88' : '#ff6b35' }}>{m.change} vs baseline</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
