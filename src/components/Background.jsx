import React, { useEffect, useRef } from 'react'

export default function Background() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let w, h

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Grid lines
    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.04)'
      ctx.lineWidth = 1
      const spacing = 60
      for (let x = 0; x < w; x += spacing) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke()
      }
      for (let y = 0; y < h; y += spacing) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke()
      }
    }

    // Nodes
    const nodes = Array.from({ length: 18 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: 2 + Math.random() * 3
    }))

    let t = 0
    const animate = () => {
      ctx.clearRect(0, 0, w, h)
      drawGrid()

      // Move + draw nodes
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0,212,255,0.25)'
        ctx.fill()
      })

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 200) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 200)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Subtle glow orbs
      const orb1x = w * 0.15 + Math.sin(t * 0.001) * 50
      const orb1y = h * 0.3 + Math.cos(t * 0.0008) * 40
      const g1 = ctx.createRadialGradient(orb1x, orb1y, 0, orb1x, orb1y, 250)
      g1.addColorStop(0, 'rgba(0,212,255,0.06)')
      g1.addColorStop(1, 'transparent')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, w, h)

      const orb2x = w * 0.8 + Math.sin(t * 0.0012) * 60
      const orb2y = h * 0.7 + Math.cos(t * 0.001) * 50
      const g2 = ctx.createRadialGradient(orb2x, orb2y, 0, orb2x, orb2y, 300)
      g2.addColorStop(0, 'rgba(0,255,136,0.05)')
      g2.addColorStop(1, 'transparent')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, w, h)

      t++
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 0,
        pointerEvents: 'none', width: '100%', height: '100%'
      }}
    />
  )
}
