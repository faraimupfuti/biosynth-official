import { useEffect, useRef, useState } from 'react'

interface GraphNode {
  id: string
  label: string
  kind: 'drug' | 'disease'
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

interface GraphEdge {
  a: string
  b: string
  score: number
}

const NODE_DATA: { id: string; label: string; kind: 'drug' | 'disease' }[] = [
  { id: 'iver', label: 'Ivermectin', kind: 'drug' },
  { id: 'mil', label: 'Miltefosine', kind: 'drug' },
  { id: 'ben', label: 'Benznidazole', kind: 'drug' },
  { id: 'flu', label: 'Fluconazole', kind: 'drug' },
  { id: 'nif', label: 'Nifurtimox', kind: 'drug' },
  { id: 'sch', label: 'Schistosomiasis', kind: 'disease' },
  { id: 'lei', label: 'Leishmaniasis', kind: 'disease' },
  { id: 'cha', label: 'Chagas disease', kind: 'disease' },
  { id: 'hat', label: 'Sleeping sickness', kind: 'disease' },
  { id: 'rare', label: 'Rare metabolic disorder', kind: 'disease' },
]

const EDGE_DATA: GraphEdge[] = [
  { a: 'iver', b: 'sch', score: 0.74 },
  { a: 'mil', b: 'lei', score: 0.91 },
  { a: 'mil', b: 'rare', score: 0.52 },
  { a: 'ben', b: 'cha', score: 0.88 },
  { a: 'nif', b: 'cha', score: 0.81 },
  { a: 'nif', b: 'hat', score: 0.63 },
  { a: 'flu', b: 'lei', score: 0.58 },
  { a: 'flu', b: 'rare', score: 0.44 },
  { a: 'iver', b: 'hat', score: 0.39 },
]

export default function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<GraphNode[]>([])
  const [hovered, setHovered] = useState<GraphNode | null>(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = canvas.clientWidth
    let height = canvas.clientHeight

    function resize() {
      if (!canvas) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    if (nodesRef.current.length === 0) {
      nodesRef.current = NODE_DATA.map((n) => ({
        ...n,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: n.kind === 'disease' ? 7 : 5.5,
      }))
    }

    let raf = 0
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function step() {
      const nodes = nodesRef.current
      if (!reduceMotion) {
        for (const n of nodes) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 40 || n.x > width - 40) n.vx *= -1
          if (n.y < 40 || n.y > height - 40) n.vy *= -1
          n.x = Math.max(30, Math.min(width - 30, n.x))
          n.y = Math.max(30, Math.min(height - 30, n.y))
        }
      }

      ctx!.clearRect(0, 0, width, height)

      // edges
      for (const e of EDGE_DATA) {
        const a = nodes.find((n) => n.id === e.a)
        const b = nodes.find((n) => n.id === e.b)
        if (!a || !b) continue
        ctx!.beginPath()
        ctx!.moveTo(a.x, a.y)
        ctx!.lineTo(b.x, b.y)
        ctx!.strokeStyle = `rgba(21, 56, 38, ${0.08 + e.score * 0.22})`
        ctx!.lineWidth = 0.75 + e.score * 1.5
        ctx!.stroke()
      }

      // nodes
      for (const n of nodes) {
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx!.fillStyle = n.kind === 'disease' ? '#153826' : '#C6F135'
        ctx!.fill()
        if (n.kind === 'drug') {
          ctx!.strokeStyle = '#8FCB1F'
          ctx!.lineWidth = 1
          ctx!.stroke()
        }
      }

      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)

    function handleMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const found = nodesRef.current.find((n) => Math.hypot(n.x - mx, n.y - my) < n.r + 6)
      setHovered(found ?? null)
      setTooltipPos({ x: mx, y: my })
    }
    canvas.addEventListener('mousemove', handleMove)
    canvas.addEventListener('mouseleave', () => setHovered(null))

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMove)
    }
  }, [])

  return (
    <div className="relative h-[340px] w-full sm:h-[420px]">
      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-crosshair rounded-2xl border border-forest/10 bg-mist"
        aria-label="Interactive graph of drug repurposing candidates connecting existing drugs to neglected and rare diseases"
      />
      {hovered && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border border-forest/15 bg-ink px-3 py-2 font-mono text-xs text-lime shadow-lg"
          style={{ left: Math.min(tooltipPos.x + 14, 300), top: Math.max(tooltipPos.y - 10, 0) }}
        >
          <div className="font-semibold">{hovered.label}</div>
          <div className="text-lime/70">{hovered.kind === 'drug' ? 'approved compound' : 'target disease'}</div>
        </div>
      )}
      <div className="absolute bottom-3 left-3 flex gap-4 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-mono text-slate backdrop-blur">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-lime ring-1 ring-lime-deep" /> drug
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-forest" /> disease
        </span>
      </div>
    </div>
  )
}
