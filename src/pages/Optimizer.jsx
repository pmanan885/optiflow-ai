import React, { useState } from 'react'
import { useStore } from '../store'
import Card from '../components/Card'
import Badge from '../components/Badge'

export default function Optimizer() {
  const { recommendations, applyRecommendation } = useStore()
  const [applying, setApplying] = useState(null)

  const handleApply = async (id) => {
    setApplying(id)
    await new Promise(r => setTimeout(r, 1800))
    applyRecommendation(id)
    setApplying(null)
  }

  const pending = recommendations.filter(r => r.status === 'pending')
  const applied = recommendations.filter(r => r.status === 'applied')
  const totalMonthlySavings = pending.reduce((acc, r) => {
    const m = r.savings.match(/\$(\d+)/)
    return m ? acc + parseInt(m[1]) : acc
  }, 0)

  const categoryColors = {
    Cost: '#00ff88', Performance: '#00d4ff', Energy: '#fbbf24',
    Network: '#7c3aed', Storage: '#ff6b35'
  }

  return (
    <div>
      <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: '#00d4ff', letterSpacing: '0.15em', marginBottom: '6px' }}>
            ARTIFICIAL INTELLIGENCE
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#e8f4f8' }}>AI Optimizer</h1>
          <p style={{ color: '#8baabf', marginTop: '4px', fontSize: '14px' }}>
            Intelligent recommendations powered by machine learning analysis
          </p>
        </div>
        <div style={{
          padding: '12px 20px',
          background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(0,255,136,0.05))',
          border: '1px solid rgba(0,212,255,0.2)', borderRadius: '12px'
        }}>
          <div style={{ fontSize: '11px', color: '#8baabf', marginBottom: '4px' }}>Potential Monthly Savings</div>
          <div style={{ fontFamily: 'Space Mono', fontSize: '22px', fontWeight: 700, color: '#00ff88' }}>
            ${totalMonthlySavings.toLocaleString()}
          </div>
        </div>
      </div>

      {/* AI Engine Status */}
      <Card style={{ marginBottom: '24px', background: 'linear-gradient(135deg, #0d1422, #111827)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #00d4ff22, #00ff8822)',
            border: '2px solid #00d4ff44',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', animation: 'spin-slow 8s linear infinite'
          }}>◎</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, color: '#e8f4f8', marginBottom: '4px' }}>OptiFlow AI Engine · Active</div>
            <div style={{ fontSize: '13px', color: '#8baabf' }}>
              Analyzing 7 workloads · Last scan: 3 minutes ago · Confidence threshold: 85%
            </div>
          </div>
          {[
            { label: 'Model Accuracy', value: '96.4%', color: '#00ff88' },
            { label: 'Data Points', value: '2.4M', color: '#00d4ff' },
            { label: 'Scan Interval', value: '5 min', color: '#fbbf24' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Space Mono', fontSize: '18px', fontWeight: 700, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '11px', color: '#4a6580', marginTop: '2px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommendations */}
      <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#e8f4f8' }}>
          Pending Recommendations <span style={{ color: '#8baabf', fontWeight: 400, fontSize: '14px' }}>({pending.length})</span>
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
        {pending.map(rec => {
          const catColor = categoryColors[rec.category] || '#00d4ff'
          const isApplying = applying === rec.id
          return (
            <Card key={rec.id} style={{
              borderLeft: `3px solid ${catColor}`,
              background: `linear-gradient(135deg, ${catColor}06, #111827)`
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <Badge status={rec.priority} label={rec.priority.toUpperCase()} />
                    <span style={{
                      padding: '2px 10px', borderRadius: '6px', fontSize: '11px',
                      background: `${catColor}18`, color: catColor, border: `1px solid ${catColor}30`
                    }}>{rec.category}</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#e8f4f8' }}>{rec.title}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#8baabf', lineHeight: 1.6, marginBottom: '12px' }}>
                    {rec.description}
                  </p>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontSize: '10px', color: '#4a6580', marginBottom: '2px' }}>SAVINGS</div>
                      <div style={{ fontFamily: 'Space Mono', fontSize: '14px', color: '#00ff88', fontWeight: 700 }}>{rec.savings}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: '#4a6580', marginBottom: '2px' }}>EFFORT</div>
                      <div style={{ fontSize: '13px', color: '#e8f4f8' }}>{rec.effort}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: '#4a6580', marginBottom: '4px' }}>IMPACT SCORE</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '80px', height: '5px', background: '#1e2d45', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', width: `${rec.impact}%`,
                            background: catColor, borderRadius: '3px'
                          }} />
                        </div>
                        <span style={{ fontFamily: 'Space Mono', fontSize: '12px', color: catColor }}>{rec.impact}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '100px' }}>
                  <button
                    onClick={() => handleApply(rec.id)}
                    disabled={isApplying}
                    style={{
                      padding: '10px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 600,
                      background: isApplying ? '#1e2d45' : `linear-gradient(135deg, ${catColor}cc, ${catColor})`,
                      color: isApplying ? '#8baabf' : '#070b14',
                      border: 'none', cursor: isApplying ? 'wait' : 'pointer',
                      transition: 'all 0.2s', textAlign: 'center'
                    }}
                  >
                    {isApplying ? '⟳ Applying...' : 'Apply'}
                  </button>
                  <button style={{
                    padding: '8px 16px', borderRadius: '8px', fontSize: '12px',
                    background: 'none', border: '1px solid #1e2d45',
                    color: '#8baabf', cursor: 'pointer'
                  }}>Dismiss</button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Applied */}
      {applied.length > 0 && (
        <>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#8baabf', marginBottom: '12px' }}>
            Applied ✓ <span style={{ fontWeight: 400, fontSize: '14px' }}>({applied.length})</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {applied.map(rec => (
              <Card key={rec.id} style={{ opacity: 0.6, padding: '14px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '13px', color: '#e8f4f8', marginRight: '10px' }}>{rec.title}</span>
                    <Badge status="applied" />
                  </div>
                  <div style={{ fontFamily: 'Space Mono', fontSize: '12px', color: '#00ff88' }}>{rec.savings}</div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
