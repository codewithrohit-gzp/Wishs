import { useEffect, useRef } from 'react'

const rand = (a, b) => a + Math.random() * (b - a)

function useCanvas(setup, deps) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, frame, last = performance.now()
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * d; canvas.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const draw = setup()
    const loop = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t
      ctx.clearRect(0, 0, w, h)
      draw(ctx, w, h, dt, t / 1000)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, deps)
  return ref
}

function heart(ctx, s) {
  ctx.beginPath()
  ctx.moveTo(0, s * 0.35)
  ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.45, -s, 0, -s * 0.4)
  ctx.bezierCurveTo(s * 0.45, -s, s, -s * 0.3, 0, s * 0.35)
  ctx.fill()
}

/** Twinkling stars, rising hearts and falling rose petals. */
export function Ambient() {
  const ref = useCanvas(() => {
    const n = window.innerWidth < 640 ? 0.55 : 1
    const make = (count, fn) => Array.from({ length: Math.round(count * n) }, fn)
    const stars = make(110, () => ({ x: Math.random(), y: Math.random(), r: rand(0.4, 1.6), p: rand(0, 6) }))
    const hearts = make(18, () => ({ x: Math.random(), y: Math.random(), s: rand(6, 14), v: rand(0.015, 0.045), p: rand(0, 6) }))
    const petals = make(16, () => ({ x: Math.random(), y: Math.random(), s: rand(5, 11), v: rand(0.03, 0.07), p: rand(0, 6) }))
    return (ctx, w, h, dt, t) => {
      ctx.fillStyle = '#fff'
      for (const s of stars) {
        ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t * 0.8 + s.p))
        ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 0.45
      for (const q of hearts) {
        q.y -= q.v * dt; if (q.y < -0.05) { q.y = 1.05; q.x = Math.random() }
        ctx.save(); ctx.translate(q.x * w + Math.sin(t + q.p) * 18, q.y * h)
        ctx.fillStyle = '#ff6f9f'; heart(ctx, q.s); ctx.restore()
      }
      ctx.globalAlpha = 0.6
      for (const q of petals) {
        q.y += q.v * dt; if (q.y > 1.05) { q.y = -0.05; q.x = Math.random() }
        ctx.save(); ctx.translate(q.x * w + Math.sin(t * 0.7 + q.p) * 40, q.y * h); ctx.rotate(t * 0.6 + q.p)
        ctx.fillStyle = '#c92a5b'
        ctx.beginPath(); ctx.ellipse(0, 0, q.s, q.s * 0.55 * Math.abs(Math.cos(t + q.p)) + 1, 0, 0, 7); ctx.fill(); ctx.restore()
      }
      ctx.globalAlpha = 1
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none" />
}

const COLORS = ['#ff6f9f', '#f4cf85', '#b98cff', '#fff1f6', '#ff9e7a']

/** Fireworks, plus a confetti shower each time `burst` changes. */
export function Celebration({ burst, intense }) {
  const burstRef = useRef(burst)
  burstRef.current = burst
  const intenseRef = useRef(intense)
  intenseRef.current = intense
  const ref = useCanvas(() => {
    let sparks = [], confetti = [], next = 0.4, seen = 0
    return (ctx, w, h, dt, t) => {
      if (t > next) {
        next = t + (intenseRef.current ? rand(0.25, 0.6) : rand(1.6, 3.2))
        const x = rand(w * 0.1, w * 0.9), y = rand(h * 0.1, h * 0.45), color = COLORS[(Math.random() * 5) | 0]
        for (let i = 0; i < 46; i++) {
          const a = (i / 46) * Math.PI * 2, v = rand(50, 170)
          sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rand(0.9, 1.5), color })
        }
      }
      if (burstRef.current !== seen) {
        seen = burstRef.current
        for (let i = 0; i < 150; i++) confetti.push({ x: rand(0, w), y: rand(-h * 0.6, 0), v: rand(120, 280), a: rand(0, 6), color: COLORS[(Math.random() * 5) | 0] })
      }
      sparks = sparks.filter((p) => (p.life -= dt) > 0)
      for (const p of sparks) {
        p.vy += 55 * dt; p.vx *= 0.985; p.vy *= 0.985
        p.x += p.vx * dt; p.y += p.vy * dt
        ctx.globalAlpha = Math.min(1, p.life); ctx.fillStyle = p.color
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 1
      confetti = confetti.filter((c) => c.y < h + 20)
      for (const c of confetti) {
        c.y += c.v * dt; c.x += Math.sin(t * 3 + c.a) * 40 * dt
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(t * 4 + c.a); ctx.fillStyle = c.color
        ctx.fillRect(-4, -2.5, 8, 5); ctx.restore()
      }
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-30" />
}
