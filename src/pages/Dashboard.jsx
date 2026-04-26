import React, { useState, useEffect } from 'react'
import { useStore } from '../store'
import Card from '../components/Card'
import GaugeChart from '../components/GaugeChart'
import Badge from '../components/Badge'
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#0d1422', border: '1px solid #2a3f5f',
      borderRadius: '8px', padding: '10px 14px', fontFamily: 'Space Mono', fontSize: '12px'
    }}>
      <div style={{ color: '#8baabf', marginBottom: '6px' }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: '2px' }}>
          {p.name}: {p.value}{p.name === 'cost' ? '$' : '%'}
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { resources, history, alerts, dismissAlert, totalSavings, recommendations } = useStore()
  const [animIn, setAnimIn] = useState(false)

  useEffect(() => { setTimeout(() => setAnimIn(true), 50) }, [])

  const recentHistory = history.slice(-20)
  const pendingRecs = recommendations.filter(r => r.status === 'pending').length

  const style = (delay = 0) => ({
    opacity: animIn ? 1 : 0,
    transform: animIn ? 'translateY(0)' : 'translateY(16px)',
    transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`
  })

  return (
    <div>
      {/* Header */}
      <div style={{ ...style(0), marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: '#00d4ff', letterSpacing: '0.15em', marginBottom: '6px' }}>
            SMART RESOURCE ALLOCATION · DASHBOARD
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#e8f4f8', lineHeight: 1.2 }}>
            System Overview
          </h1>
          <p style={{ color: '#8baabf', marginTop: '4px', fontSize: '14px' }}>
            Real-time monitoring · {new Date().toLocaleDateString('en', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{
            padding: '8px 16px', background: 'rgba(0,255,136,0.08)',
            border: '1px solid rgba(0,255,136,0.25)', borderRadius: '8px',
            fontFamily: 'Space Mono', fontSize: '12px', color: '#00ff88'
          }}>
            ◉ All Systems Nominal
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ ...style(80), display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Monthly Savings', value: `$${totalSavings.monthly.toLocaleString()}`, sub: 'AI optimized', color: '#00ff88', icon: '↓' },
          { label: 'Efficiency Gain', value: `+${totalSavings.efficiencyGain}%`, sub: 'vs last month', color: '#00d4ff', icon: '⬡' },
          { label: 'Energy Reduced', value: `${totalSavings.energyReduction}%`, sub: 'carbon footprint ↓', color: '#fbbf24', icon: '⚡' },
          { label: 'Active Workloads', value: '7', sub: `${pendingRecs} optimizations pending`, color: '#7c3aed', icon: '◈' },
        ].map((kpi, i) => (
          <Card key={i} glowColor={kpi.color}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#8baabf', marginBottom: '8px' }}>{kpi.label}</div>
                <div style={{ fontFamily: 'Space Mono', fontSize: '26px', fontWeight: 700, color: kpi.color }}>{kpi.value}</div>
                <div style={{ fontSize: '11px', color: '#4a6580', marginTop: '4px' }}>{kpi.sub}</div>
              </div>
              <span style={{ fontSize: '24px', opacity: 0.4 }}>{kpi.icon}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Gauges + Chart Row */}
      <div style={{ ...style(160), display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px', marginBottom: '24px' }}>
        {/* Gauges */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', marginBottom: '20px', letterSpacing: '0.1em' }}>
            LIVE RESOURCE UTILIZATION
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', justifyItems: 'center' }}>
            <GaugeChart value={resources.cpu.usage} label="CPU Usage" color="#00d4ff" size={110} />
            <GaugeChart value={resources.memory.used} max={resources.memory.total} label="Memory (GB)" unit="GB" color="#00ff88" size={110} />
            <GaugeChart value={resources.network.in} max={100} label="Network In" unit="MB/s" color="#7c3aed" size={110} />
            <GaugeChart value={resources.energy.efficiency} max={100} label="Energy Eff." color="#fbbf24" size={110} />
          </div>
        </Card>

        {/* Area Chart */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em' }}>RESOURCE TRENDS (24H)</div>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[['#00d4ff', 'CPU'], ['#00ff88', 'Memory'], ['#7c3aed', 'Network']].map(([c, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#8baabf' }}>
                  <div style={{ width: '8px', height: '2px', background: c, borderRadius: '1px' }} />
                  {l}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={recentHistory}>
              <defs>
                <linearGradient id="gCpu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gMem" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gNet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
              <XAxis dataKey="time" tick={{ fill: '#4a6580', fontSize: 10, fontFamily: 'Space Mono' }} interval={3} />
              <YAxis tick={{ fill: '#4a6580', fontSize: 10, fontFamily: 'Space Mono' }} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="cpu" stroke="#00d4ff" fill="url(#gCpu)" strokeWidth={2} dot={false} name="cpu" />
              <Area type="monotone" dataKey="memory" stroke="#00ff88" fill="url(#gMem)" strokeWidth={2} dot={false} name="memory" />
              <Area type="monotone" dataKey="network" stroke="#7c3aed" fill="url(#gNet)" strokeWidth={2} dot={false} name="network" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Bottom Row */}
      <div style={{ ...style(240), display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '16px' }}>
        {/* Alerts */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '16px' }}>
            SYSTEM ALERTS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {alerts.slice(0, 4).map(alert => (
              <div key={alert.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: '12px',
                padding: '12px', borderRadius: '10px',
                background: alert.resolved ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${alert.resolved ? '#1e2d45' : alert.type === 'critical' ? '#ff6b3530' : '#2a3f5f'}`
              }}>
                <Badge status={alert.type} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', color: alert.resolved ? '#4a6580' : '#e8f4f8' }}>{alert.message}</div>
                  <div style={{ fontSize: '11px', color: '#4a6580', marginTop: '2px', fontFamily: 'Space Mono' }}>{alert.time}</div>
                </div>
                {!alert.resolved && (
                  <button onClick={() => dismissAlert(alert.id)} style={{
                    background: 'none', border: '1px solid #2a3f5f', color: '#8baabf',
                    borderRadius: '6px', padding: '4px 10px', fontSize: '11px', cursor: 'pointer'
                  }}>Dismiss</button>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Cost Breakdown */}
        <Card>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8baabf', letterSpacing: '0.1em', marginBottom: '16px' }}>
            COST BREAKDOWN
          </div>
          {[
            { label: 'Compute', value: 1840, pct: 58, color: '#00d4ff' },
            { label: 'Storage', value: 620, pct: 20, color: '#7c3aed' },
            { label: 'Network', value: 480, pct: 15, color: '#00ff88' },
            { label: 'Services', value: 220, pct: 7, color: '#fbbf24' },
          ].map(item => (
            <div key={item.label} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', color: '#e8f4f8' }}>{item.label}</span>
                <span style={{ fontFamily: 'Space Mono', fontSize: '12px', color: item.color }}>${item.value.toLocaleString()}</span>
              </div>
              <div style={{ height: '6px', background: '#1e2d45', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${item.pct}%`,
                  background: `linear-gradient(90deg, ${item.color}cc, ${item.color})`,
                  borderRadius: '3px',
                  boxShadow: `0 0 8px ${item.color}60`,
                  transition: 'width 1s ease'
                }} />
              </div>
              <div style={{ fontSize: '10px', color: '#4a6580', marginTop: '3px', fontFamily: 'Space Mono' }}>{item.pct}% of total</div>
            </div>
          ))}
          <div style={{
            marginTop: '8px', paddingTop: '12px', borderTop: '1px solid #1e2d45',
            display: 'flex', justifyContent: 'space-between'
          }}>
            <span style={{ color: '#8baabf', fontSize: '13px' }}>Total / month</span>
            <span style={{ fontFamily: 'Space Mono', fontSize: '16px', fontWeight: 700, color: '#e8f4f8' }}>$3,160</span>
          </div>
        </Card>
      </div>
    </div>
  )
}
