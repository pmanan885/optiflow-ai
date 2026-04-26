# OptiFlow AI – System Architecture

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     OptiFlow AI Platform                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Dashboard  │    │   Workloads  │    │  AI Optimizer│  │
│  │  Real-time   │    │  Management  │    │  ML Engine   │  │
│  │  Monitoring  │    │  & Control   │    │  Insights    │  │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘  │
│         │                   │                    │           │
│  ┌──────┴───────────────────┴────────────────────┴───────┐  │
│  │                  Zustand Global State Store            │  │
│  │  resources | workloads | recommendations | alerts      │  │
│  └───────────────────────────┬───────────────────────────┘  │
│                               │                              │
│  ┌────────────────────────────┴──────────────────────────┐  │
│  │               React Component Layer                    │  │
│  │   Sidebar | Cards | Gauges | Charts | Badges | Forms  │  │
│  └────────────────────────────┬──────────────────────────┘  │
│                               │                              │
│  ┌────────────────────────────┴──────────────────────────┐  │
│  │         Vite Build System + CSS Design System          │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

```
User Action → React Component → Zustand Store Action
     ↓                                  ↓
UI Re-render ←──── State Update ←── Store Mutation
```

## Real-Time Simulation

The store runs a `tick()` function every 3 seconds to simulate live metrics:
- CPU, Memory, Network fluctuate within realistic ranges
- History array is updated with new data points
- Charts re-render automatically via React/Recharts subscription

## Color System

```
--accent-cyan:   #00d4ff  (primary action, CPU metrics)
--accent-green:  #00ff88  (success, savings, memory)
--accent-orange: #ff6b35  (critical alerts, high CPU)
--accent-purple: #7c3aed  (network, secondary data)
--accent-yellow: #fbbf24  (warnings, energy)
--bg-primary:    #070b14  (app background)
--bg-secondary:  #0d1422  (sidebar, secondary panels)
--bg-card:       #111827  (card backgrounds)
```
