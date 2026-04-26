import React, { useEffect } from 'react'
import { useStore } from './store'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Workloads from './pages/Workloads'
import Optimizer from './pages/Optimizer'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import Background from './components/Background'

export default function App() {
  const { activePage, tick } = useStore()

  useEffect(() => {
    const interval = setInterval(tick, 3000)
    return () => clearInterval(interval)
  }, [tick])

  const pages = {
    dashboard: <Dashboard />,
    workloads: <Workloads />,
    optimizer: <Optimizer />,
    analytics: <Analytics />,
    settings: <Settings />
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
      <Background />
      <Sidebar />
      <main style={{
        flex: 1,
        marginLeft: '260px',
        padding: '32px',
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        overflowX: 'hidden'
      }}>
        {pages[activePage] || <Dashboard />}
      </main>
    </div>
  )
}
