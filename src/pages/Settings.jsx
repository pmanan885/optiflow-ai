import React, { useState } from 'react'
import { useStore } from '../store'
import Card from '../components/Card'

const Toggle = ({ value, onChange, label, description }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #1e2d4550' }}>
    <div>
      <div style={{ fontSize: '14px', color: '#e8f4f8', fontWeight: 500 }}>{label}</div>
      {description && <div style={{ fontSize: '12px', color: '#8baabf', marginTop: '2px' }}>{description}</div>}
    </div>
    <button
      onClick={() => onChange(!value)}
      style={{
        width: '44px', height: '24px', borderRadius: '12px', border: 'none', cursor: 'pointer',
        background: value ? '#00d4ff' : '#1e2d45',
        position: 'relative', transition: 'background 0.2s',
        boxShadow: value ? '0 0 12px rgba(0,212,255,0.4)' : 'none'
      }}
    >
      <div style={{
        position: 'absolute', top: '3px',
        left: value ? '23px' : '3px',
        width: '18px', height: '18px', borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s'
      }} />
    </button>
  </div>
)

export default function Settings() {
  const { settings, updateSettings } = useStore()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const SliderInput = ({ label, value, min, max, onChange, unit = '' }) => (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontSize: '13px', color: '#8baabf' }}>{label}</span>
        <span style={{ fontFamily: 'Space Mono', fontSize: '13px', color: '#00d4ff' }}>{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: '#00d4ff', cursor: 'pointer', height: '4px' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ fontSize: '10px', color: '#4a6580' }}>{min}{unit}</span>
        <span style={{ fontSize: '10px', color: '#4a6580' }}>{max}{unit}</span>
      </div>
    </div>
  )

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: '#00d4ff', letterSpacing: '0.15em', marginBottom: '6px' }}>
          SYSTEM CONFIGURATION
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#e8f4f8' }}>Settings</h1>
        <p style={{ color: '#8baabf', marginTop: '4px', fontSize: '14px' }}>Configure OptiFlow AI optimization parameters and preferences</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* AI Config */}
        <Card>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#e8f4f8', marginBottom: '4px' }}>AI Engine</h2>
          <p style={{ fontSize: '12px', color: '#4a6580', marginBottom: '20px' }}>Configure intelligent optimization behavior</p>

          <Toggle
            value={settings.autoOptimize}
            onChange={v => updateSettings({ autoOptimize: v })}
            label="Auto-Optimization"
            description="Automatically apply low-risk recommendations"
          />

          <div style={{ paddingTop: '16px' }}>
            <div style={{ fontSize: '13px', color: '#8baabf', marginBottom: '12px' }}>Optimization Aggressiveness</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['conservative', 'balanced', 'aggressive'].map(mode => (
                <button
                  key={mode}
                  onClick={() => updateSettings({ aggressiveness: mode })}
                  style={{
                    flex: 1, padding: '9px', borderRadius: '8px', fontSize: '12px',
                    textTransform: 'capitalize', cursor: 'pointer',
                    background: settings.aggressiveness === mode ? 'rgba(0,212,255,0.15)' : '#0d1422',
                    border: settings.aggressiveness === mode ? '1px solid rgba(0,212,255,0.4)' : '1px solid #1e2d45',
                    color: settings.aggressiveness === mode ? '#00d4ff' : '#8baabf',
                    transition: 'all 0.15s'
                  }}
                >{mode}</button>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: '20px' }}>
            <div style={{ fontSize: '13px', color: '#8baabf', marginBottom: '12px' }}>Reporting Interval</div>
            <select
              value={settings.reportingInterval}
              onChange={e => updateSettings({ reportingInterval: e.target.value })}
              style={{
                width: '100%', padding: '9px 12px', background: '#0d1422',
                border: '1px solid #1e2d45', borderRadius: '8px',
                color: '#e8f4f8', fontSize: '13px', outline: 'none', cursor: 'pointer'
              }}
            >
              {['5m', '15m', '30m', '1h', '6h', '24h'].map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
        </Card>

        {/* Alert Thresholds */}
        <Card>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#e8f4f8', marginBottom: '4px' }}>Alert Thresholds</h2>
          <p style={{ fontSize: '12px', color: '#4a6580', marginBottom: '20px' }}>Configure when to trigger resource alerts</p>

          <SliderInput
            label="CPU Alert Threshold"
            value={settings.alertThresholds.cpu}
            min={50} max={99}
            onChange={v => updateSettings({ alertThresholds: { ...settings.alertThresholds, cpu: v } })}
            unit="%"
          />
          <SliderInput
            label="Memory Alert Threshold"
            value={settings.alertThresholds.memory}
            min={60} max={99}
            onChange={v => updateSettings({ alertThresholds: { ...settings.alertThresholds, memory: v } })}
            unit="%"
          />
          <SliderInput
            label="Storage Alert Threshold"
            value={settings.alertThresholds.storage}
            min={50} max={95}
            onChange={v => updateSettings({ alertThresholds: { ...settings.alertThresholds, storage: v } })}
            unit="%"
          />
        </Card>

        {/* Budget */}
        <Card>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#e8f4f8', marginBottom: '4px' }}>Cost Management</h2>
          <p style={{ fontSize: '12px', color: '#4a6580', marginBottom: '20px' }}>Set budget limits and cost optimization goals</p>

          <SliderInput
            label="Monthly Budget Limit"
            value={settings.costBudget}
            min={1000} max={20000}
            onChange={v => updateSettings({ costBudget: v })}
            unit="$"
          />

          <div style={{
            marginTop: '16px', padding: '14px', borderRadius: '10px',
            background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)'
          }}>
            <div style={{ fontSize: '12px', color: '#8baabf', marginBottom: '4px' }}>Current monthly spend</div>
            <div style={{ fontFamily: 'Space Mono', fontSize: '20px', color: '#00ff88', fontWeight: 700 }}>$3,160</div>
            <div style={{ fontSize: '12px', color: '#4a6580', marginTop: '2px' }}>
              {Math.round((3160 / settings.costBudget) * 100)}% of ${settings.costBudget.toLocaleString()} budget
            </div>
            <div style={{ marginTop: '8px', height: '5px', background: '#1e2d45', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: '3px',
                width: `${Math.min((3160 / settings.costBudget) * 100, 100)}%`,
                background: (3160 / settings.costBudget) > 0.85 ? '#ff6b35' : '#00ff88',
                transition: 'all 0.5s'
              }} />
            </div>
          </div>
        </Card>

        {/* Regions */}
        <Card>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#e8f4f8', marginBottom: '4px' }}>Deployment Regions</h2>
          <p style={{ fontSize: '12px', color: '#4a6580', marginBottom: '20px' }}>Active monitoring regions</p>

          {['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1', 'ap-northeast-1'].map(region => {
            const active = settings.regions.includes(region)
            return (
              <div key={region} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 0', borderBottom: '1px solid #1e2d4540'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: active ? '#00ff88' : '#4a6580', boxShadow: active ? '0 0 8px #00ff88' : 'none' }} />
                  <span style={{ fontFamily: 'Space Mono', fontSize: '13px', color: active ? '#e8f4f8' : '#4a6580' }}>{region}</span>
                </div>
                <button
                  onClick={() => {
                    const updated = active ? settings.regions.filter(r => r !== region) : [...settings.regions, region]
                    updateSettings({ regions: updated })
                  }}
                  style={{
                    padding: '4px 12px', borderRadius: '6px', fontSize: '11px',
                    background: active ? 'rgba(255,107,53,0.1)' : 'rgba(0,255,136,0.1)',
                    border: active ? '1px solid rgba(255,107,53,0.3)' : '1px solid rgba(0,255,136,0.3)',
                    color: active ? '#ff6b35' : '#00ff88', cursor: 'pointer'
                  }}
                >{active ? 'Disable' : 'Enable'}</button>
              </div>
            )
          })}
        </Card>
      </div>

      {/* Save Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
        <button
          onClick={handleSave}
          style={{
            padding: '12px 32px', borderRadius: '10px', fontSize: '14px', fontWeight: 600,
            background: saved ? 'rgba(0,255,136,0.2)' : 'linear-gradient(135deg, #00d4ffcc, #00d4ff)',
            border: saved ? '1px solid rgba(0,255,136,0.4)' : 'none',
            color: saved ? '#00ff88' : '#070b14',
            cursor: 'pointer', transition: 'all 0.3s',
            boxShadow: saved ? '0 0 20px rgba(0,255,136,0.2)' : '0 4px 20px rgba(0,212,255,0.3)'
          }}
        >
          {saved ? '✓ Settings Saved' : 'Save Configuration'}
        </button>
      </div>
    </div>
  )
}
