import { create } from 'zustand'

// Simulated real-time resource data
const generateResourceData = () => ({
  cpu: { usage: Math.floor(40 + Math.random() * 50), cores: 16, temp: Math.floor(55 + Math.random() * 20) },
  memory: { used: +(4.2 + Math.random() * 3).toFixed(1), total: 16, swap: +(0.5 + Math.random() * 1).toFixed(1) },
  network: { in: +(10 + Math.random() * 40).toFixed(1), out: +(5 + Math.random() * 20).toFixed(1), latency: Math.floor(8 + Math.random() * 15) },
  storage: { used: 342, total: 500, iops: Math.floor(800 + Math.random() * 400) },
  energy: { watts: Math.floor(180 + Math.random() * 60), efficiency: +(88 + Math.random() * 10).toFixed(1) },
  cost: { hourly: +(2.4 + Math.random() * 0.8).toFixed(2), daily: 0, monthly: 0 }
})

const generateHistoryPoint = (time) => ({
  time,
  cpu: Math.floor(35 + Math.random() * 55),
  memory: Math.floor(45 + Math.random() * 40),
  network: Math.floor(20 + Math.random() * 60),
  energy: Math.floor(170 + Math.random() * 70),
  cost: +(2.1 + Math.random() * 1.2).toFixed(2)
})

const generateAlerts = () => [
  { id: 1, type: 'warning', message: 'CPU usage spike detected on Worker-03', time: '2 min ago', resolved: false },
  { id: 2, type: 'info', message: 'AI optimizer reduced memory allocation by 18%', time: '5 min ago', resolved: true },
  { id: 3, type: 'critical', message: 'Storage threshold approaching 80% on Node-Alpha', time: '12 min ago', resolved: false },
  { id: 4, type: 'success', message: 'Auto-scaling completed: 3 new instances deployed', time: '18 min ago', resolved: true },
  { id: 5, type: 'warning', message: 'Network latency elevated in EU-West zone', time: '25 min ago', resolved: false },
]

const HOURS = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`)
const initialHistory = HOURS.map(h => generateHistoryPoint(h))

export const useStore = create((set, get) => ({
  // Active page
  activePage: 'dashboard',
  setActivePage: (page) => set({ activePage: page }),

  // Resources
  resources: generateResourceData(),
  history: initialHistory,
  alerts: generateAlerts(),

  // AI Recommendations
  recommendations: [
    {
      id: 1,
      priority: 'high',
      category: 'Cost',
      title: 'Right-size Worker-03 instance',
      description: 'Worker-03 averages only 22% CPU over 7 days. Downgrade from c5.2xlarge to c5.xlarge.',
      savings: '$847/month',
      effort: 'Low',
      impact: 94,
      status: 'pending'
    },
    {
      id: 2,
      priority: 'high',
      category: 'Performance',
      title: 'Enable memory compression on DB cluster',
      description: 'Transparent huge pages disabled. Enabling reduces memory footprint by ~15%.',
      savings: '2.4 GB RAM',
      effort: 'Medium',
      impact: 88,
      status: 'pending'
    },
    {
      id: 3,
      priority: 'medium',
      category: 'Energy',
      title: 'Schedule batch jobs during off-peak hours',
      description: 'Move 6 batch jobs to 02:00-04:00 window to reduce peak energy consumption.',
      savings: '12% energy reduction',
      effort: 'Low',
      impact: 76,
      status: 'applied'
    },
    {
      id: 4,
      priority: 'medium',
      category: 'Network',
      title: 'Enable CDN caching for static assets',
      description: '73% of network traffic is static assets served from origin. CDN would cut bandwidth by 60%.',
      savings: '$320/month',
      effort: 'Low',
      impact: 82,
      status: 'pending'
    },
    {
      id: 5,
      priority: 'low',
      category: 'Storage',
      title: 'Archive cold storage to S3 Glacier',
      description: '180 GB of data not accessed in 90+ days. Move to glacier tier.',
      savings: '$54/month',
      effort: 'Low',
      impact: 65,
      status: 'pending'
    }
  ],

  // Workloads
  workloads: [
    { id: 'wl-001', name: 'API Gateway', type: 'Web', status: 'running', cpu: 34, memory: 28, replicas: 3, node: 'Node-Alpha' },
    { id: 'wl-002', name: 'ML Training Pipeline', type: 'Batch', status: 'running', cpu: 87, memory: 72, replicas: 1, node: 'Worker-03' },
    { id: 'wl-003', name: 'PostgreSQL Cluster', type: 'Database', status: 'running', cpu: 42, memory: 68, replicas: 2, node: 'Node-Beta' },
    { id: 'wl-004', name: 'Redis Cache', type: 'Cache', status: 'running', cpu: 12, memory: 45, replicas: 3, node: 'Node-Alpha' },
    { id: 'wl-005', name: 'Event Processor', type: 'Stream', status: 'scaling', cpu: 67, memory: 51, replicas: 5, node: 'Worker-01' },
    { id: 'wl-006', name: 'Analytics Engine', type: 'Batch', status: 'idle', cpu: 3, memory: 18, replicas: 0, node: 'Worker-02' },
    { id: 'wl-007', name: 'Notification Service', type: 'Web', status: 'running', cpu: 19, memory: 22, replicas: 2, node: 'Node-Beta' },
  ],

  // Optimization settings
  settings: {
    autoOptimize: true,
    aggressiveness: 'balanced',
    alertThresholds: { cpu: 85, memory: 90, storage: 80 },
    reportingInterval: '1h',
    costBudget: 5000,
    regions: ['us-east-1', 'eu-west-1']
  },
  updateSettings: (patch) => set(s => ({ settings: { ...s.settings, ...patch } })),

  // Total savings
  totalSavings: { monthly: 1221, annual: 14652, energyReduction: 18.4, efficiencyGain: 32.7 },

  // Tick update
  tick: () => {
    const current = get()
    const newRes = generateResourceData()
    const newPoint = generateHistoryPoint(new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }))
    set({
      resources: newRes,
      history: [...current.history.slice(-47), newPoint]
    })
  },

  applyRecommendation: (id) => set(s => ({
    recommendations: s.recommendations.map(r => r.id === id ? { ...r, status: 'applied' } : r)
  })),

  dismissAlert: (id) => set(s => ({
    alerts: s.alerts.filter(a => a.id !== id)
  }))
}))
