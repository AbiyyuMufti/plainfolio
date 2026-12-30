import { useEffect, useRef, useState } from 'react'

/*
 * A small formation-control demo. Each robot only knows its two ring
 * neighbours and corrects its position relative to them (a consensus law).
 * Robot 0 is the leader: it is the only one that knows where the target is.
 */

type Vec = { x: number; y: number }
type Shape = 'Circle' | 'Wedge' | 'Line'

const COUNT = 8
const SHAPES: Shape[] = ['Circle', 'Wedge', 'Line']
const NEIGHBOUR_GAIN = 5
const LEADER_GAIN = 6
const MAX_SPEED = 420

function offsets(shape: Shape, size: number): Vec[] {
  return Array.from({ length: COUNT }, (_, i) => {
    if (shape === 'Circle') {
      const a = (i / COUNT) * Math.PI * 2 - Math.PI / 2
      return { x: Math.cos(a) * size, y: Math.sin(a) * size }
    }
    const slot = i - (COUNT - 1) / 2
    if (shape === 'Line') return { x: slot * size * 0.36, y: 0 }
    return { x: slot * size * 0.34, y: Math.abs(slot) * size * 0.4 - size * 0.7 }
  })
}

export default function Formation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [shape, setShape] = useState<Shape>('Circle')
  const shapeRef = useRef<Shape>(shape)
  const wakeRef = useRef<() => void>(() => {})

  useEffect(() => {
    shapeRef.current = shape
    wakeRef.current()
  }, [shape])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let visible = true
    let target: Vec = { x: 0.5, y: 0.5 } // fraction of the canvas
    let robots: Vec[] = []

    const size = () => Math.min(width, height) * 0.29
    // Keep the whole formation on the canvas, wherever the target is placed.
    const goal = () => {
      const d = offsets(shapeRef.current, size())
      const fit = (value: number, along: number[], length: number) =>
        Math.min(length - 20 - Math.max(...along), Math.max(20 - Math.min(...along), value))
      return {
        x: fit(target.x * width, d.map((o) => o.x), width),
        y: fit(target.y * height, d.map((o) => o.y), height),
      }
    }

    const step = (dt: number) => {
      const d = offsets(shapeRef.current, size())
      const g = goal()
      robots = robots.map((p, i) => {
        let vx = 0
        let vy = 0
        for (const j of [(i + 1) % COUNT, (i + COUNT - 1) % COUNT]) {
          vx += NEIGHBOUR_GAIN * (robots[j].x - d[j].x - (p.x - d[i].x))
          vy += NEIGHBOUR_GAIN * (robots[j].y - d[j].y - (p.y - d[i].y))
        }
        if (i === 0) {
          vx += LEADER_GAIN * (g.x + d[0].x - p.x)
          vy += LEADER_GAIN * (g.y + d[0].y - p.y)
        }
        const speed = Math.hypot(vx, vy)
        const limit = speed > MAX_SPEED ? MAX_SPEED / speed : 1
        return { x: p.x + vx * limit * dt, y: p.y + vy * limit * dt }
      })
      return Math.max(...robots.map((p, i) => Math.hypot(g.x + d[i].x - p.x, g.y + d[i].y - p.y)))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const g = goal()
      ctx.strokeStyle = '#8fb0e0'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(g.x - 7, g.y)
      ctx.lineTo(g.x + 7, g.y)
      ctx.moveTo(g.x, g.y - 7)
      ctx.lineTo(g.x, g.y + 7)
      ctx.stroke()

      ctx.strokeStyle = 'rgba(143, 176, 224, 0.55)'
      ctx.beginPath()
      robots.forEach((p, i) => {
        const q = robots[(i + 1) % COUNT]
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(q.x, q.y)
      })
      ctx.stroke()

      robots.forEach((p, i) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, i === 0 ? 11 : 8, 0, Math.PI * 2)
        ctx.fillStyle = i === 0 ? '#ffc42e' : '#ffffff'
        ctx.fill()
      })
    }

    const settle = () => {
      for (let i = 0; i < 3000 && step(1 / 60) > 0.3; i++);
      draw()
    }

    const tick = (now: number) => {
      frame = 0
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      const error = step(dt)
      draw()
      if (visible && error > 0.3) frame = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!width) return
      if (reduced.matches) return settle()
      if (!frame && visible) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    wakeRef.current = wake

    const resize = new ResizeObserver(() => {
      const first = width === 0
      const oldWidth = width
      const oldHeight = height
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = window.devicePixelRatio || 1
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      robots = first
        ? Array.from({ length: COUNT }, (_, i) => ({
            x: width * (0.12 + 0.76 * ((i * 0.618) % 1)),
            y: height * (0.12 + 0.76 * ((i * 0.383 + 0.2) % 1)),
          }))
        : robots.map((p) => ({ x: (p.x / oldWidth) * width, y: (p.y / oldHeight) * height }))
      draw()
      wake()
    })
    resize.observe(canvas)

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    })
    observer.observe(canvas)

    const place = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      target = {
        x: (event.clientX - box.left) / box.width,
        y: (event.clientY - box.top) / box.height,
      }
      wake()
    }
    canvas.addEventListener('pointerdown', place)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      canvas.removeEventListener('pointerdown', place)
      wakeRef.current = () => {}
    }
  }, [])

  return (
    <figure className="formation">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Eight simulated robots, linked in a ring, moving into a ${shape.toLowerCase()} formation`}
      />
      <div className="formation-controls" role="group" aria-label="Formation">
        {SHAPES.map((s) => (
          <button key={s} type="button" aria-pressed={s === shape} onClick={() => setShape(s)}>
            {s}
          </button>
        ))}
      </div>
      <figcaption>
        Tap anywhere to move the target. Only the yellow robot knows where it is; the others follow by watching their two neighbours.
      </figcaption>
    </figure>
  )
}
