import { useEffect, useRef } from 'react'

interface Node {
  id: string
  kind: 'router' | 'switch' | 'host'
  x: number
  y: number
  z: number
}

interface Link {
  a: number
  b: number
}

const NODES: Node[] = [
  { id: 'CORE', kind: 'router', x: 0.50, y: 0.42, z: 0.9 },
  { id: 'R1', kind: 'router', x: 0.28, y: 0.30, z: 0.55 },
  { id: 'R2', kind: 'router', x: 0.74, y: 0.28, z: 0.62 },
  { id: 'SW1', kind: 'switch', x: 0.22, y: 0.62, z: 0.4 },
  { id: 'SW2', kind: 'switch', x: 0.50, y: 0.70, z: 0.48 },
  { id: 'SW3', kind: 'switch', x: 0.78, y: 0.60, z: 0.36 },
  { id: 'PC1', kind: 'host', x: 0.12, y: 0.78, z: 0.22 },
  { id: 'PC2', kind: 'host', x: 0.38, y: 0.84, z: 0.28 },
  { id: 'SRV', kind: 'host', x: 0.66, y: 0.82, z: 0.3 },
  { id: 'AP', kind: 'switch', x: 0.88, y: 0.42, z: 0.34 },
  { id: 'FW', kind: 'router', x: 0.50, y: 0.18, z: 0.7 },
]

const LINKS: Link[] = [
  { a: 10, b: 0 }, { a: 0, b: 1 }, { a: 0, b: 2 }, { a: 1, b: 3 }, { a: 0, b: 4 },
  { a: 2, b: 5 }, { a: 2, b: 9 }, { a: 3, b: 6 }, { a: 4, b: 7 }, { a: 5, b: 8 }, { a: 3, b: 4 }, { a: 4, b: 5 },
]

export default function NetworkScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0.5, y: 0.5 }
    let frame = 0
    let running = true
    const packets = LINKS.map((link, index) => ({ link, t: (index * 0.17) % 1, speed: 0.0018 + (index % 4) * 0.0005 }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const project = (node: Node, width: number, height: number) => {
      const parallaxX = (pointer.x - 0.5) * 28 * node.z
      const parallaxY = (pointer.y - 0.5) * 18 * node.z
      return {
        x: node.x * width + parallaxX,
        y: node.y * height + parallaxY,
        r: 7 + node.z * 10,
      }
    }

    const draw = (time: number) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const light = document.documentElement.dataset.theme === 'light'
      ctx.clearRect(0, 0, width, height)

      const glow = ctx.createRadialGradient(width * 0.5, height * 0.42, 20, width * 0.5, height * 0.5, width * 0.55)
      glow.addColorStop(0, light ? 'rgba(56, 189, 248, 0.16)' : 'rgba(56, 189, 248, 0.16)')
      glow.addColorStop(0.45, light ? 'rgba(124, 92, 255, 0.08)' : 'rgba(124, 92, 255, 0.12)')
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      const points = NODES.map((node) => project(node, width, height))

      for (const link of LINKS) {
        const a = points[link.a]
        const b = points[link.b]
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = light ? 'rgba(14, 116, 144, 0.35)' : 'rgba(94, 234, 212, 0.28)'
        ctx.lineWidth = 1.2
        ctx.stroke()
      }

      if (!reduced) {
        for (const packet of packets) {
          packet.t = (packet.t + packet.speed) % 1
          const a = points[packet.link.a]
          const b = points[packet.link.b]
          const x = a.x + (b.x - a.x) * packet.t
          const y = a.y + (b.y - a.y) * packet.t
          ctx.beginPath()
          ctx.fillStyle = packet.link.a % 2 ? '#67e8f9' : '#a78bfa'
          ctx.shadowColor = ctx.fillStyle
          ctx.shadowBlur = 12
          ctx.arc(x, y, 2.4, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      NODES.forEach((node, index) => {
        const point = points[index]
        const pulse = reduced ? 0 : Math.sin(time / 500 + index) * 1.4
        ctx.beginPath()
        ctx.fillStyle = node.kind === 'router' ? 'rgba(103, 232, 249, 0.16)' : node.kind === 'switch' ? 'rgba(167, 139, 250, 0.16)' : 'rgba(125, 211, 252, 0.12)'
        ctx.arc(point.x, point.y, point.r + 8 + pulse, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.fillStyle = light ? '#f8fbff' : '#07111f'
        ctx.strokeStyle = node.kind === 'host' ? '#7dd3fc' : node.kind === 'switch' ? '#a78bfa' : '#67e8f9'
        ctx.lineWidth = 1.6
        ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = light ? '#0f172a' : '#e6f6ff'
        ctx.font = '600 10px Inter, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(node.id, point.x, point.y + point.r + 14)
      })
    }

    const loop = (time: number) => {
      if (!running) return
      draw(time)
      if (!reduced) frame = window.requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = (event.clientX - rect.left) / rect.width
      pointer.y = (event.clientY - rect.top) / rect.height
      if (reduced) draw(0)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        window.cancelAnimationFrame(frame)
      } else if (!reduced) {
        running = true
        frame = window.requestAnimationFrame(loop)
      }
    }

    resize()
    draw(0)
    if (!reduced) frame = window.requestAnimationFrame(loop)
    const observer = new ResizeObserver(() => {
      resize()
      draw(performance.now())
    })
    observer.observe(canvas)
    canvas.addEventListener('pointermove', onPointer)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />
}
