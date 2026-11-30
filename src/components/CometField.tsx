
import { useEffect, useRef } from 'react'
import './comet-field.css'

type Point = {
  x: number
  y: number
}

type Comet = {
  id: number
  color: string
  start: Point
  end: Point
  control1?: Point
  control2?: Point
  type: 'line' | 'quadratic' | 'cubic'
  duration: number
  cycle: number
  offset: number
  trailLife: number
  trailWidth: number
  headSize: number
}

type TrailPoint = {
  x: number
  y: number
  time: number
}

type CometState = {
  trail: TrailPoint[]
  cycleId: number
}

const comets: Comet[] = [
  {
    id: 1,
    color: '#38bdf8',
    start: { x: -0.05, y: 0.12 },
    end: { x: 1.05, y: 0.48 },
    control1: { x: 0.35, y: 0.02 },
    control2: { x: 0.68, y: 0.62 },
    type: 'cubic',
    duration: 9000,
    cycle: 17000,
    offset: 0,
    trailLife: 1100,
    trailWidth: 2.2,
    headSize: 3.8,
  },
  {
    id: 2,
    color: '#60a5fa',
    start: { x: 1.05, y: 0.72 },
    end: { x: -0.05, y: 0.35 },
    control1: { x: 0.65, y: 0.85 },
    type: 'quadratic',
    duration: 11000,
    cycle: 21000,
    offset: 4300,
    trailLife: 750,
    trailWidth: 1.5,
    headSize: 1.8,
  },
  {
    id: 3,
    color: '#a78bfa',
    start: { x: -0.05, y: 0.43 },
    end: { x: 1.05, y: 0.2 },
    control1: { x: 0.4, y: 0.72 },
    control2: { x: 0.65, y: 0.05 },
    type: 'cubic',
    duration: 12000,
    cycle: 23000,
    offset: 8200,
    trailLife: 1500,
    trailWidth: 2.5,
    headSize: 4.5,
  },
  {
    id: 4,
    color: '#c084fc',
    start: { x: 0.75, y: 1.05 },
    end: { x: 0.25, y: -0.05 },
    control1: { x: 0.95, y: 0.6 },
    type: 'quadratic',
    duration: 10000,
    cycle: 19000,
    offset: 2500,
    trailLife: 650,
    trailWidth: 1.5,
    headSize: 2.2,
  },
  {
    id: 5,
    color: '#f472b6',
    start: { x: 1.05, y: 0.15 },
    end: { x: -0.05, y: 0.55 },
    control1: { x: 0.55, y: 0.05 },
    control2: { x: 0.48, y: 0.75 },
    type: 'cubic',
    duration: 10500,
    cycle: 20000,
    offset: 11500,
    trailLife: 1000,
    trailWidth: 2,
    headSize: 3.2,
  },
  {
    id: 6,
    color: '#fb7185',
    start: { x: 0.25, y: 1.05 },
    end: { x: 0.7, y: -0.05 },
    control1: { x: 0.05, y: 0.65 },
    type: 'quadratic',
    duration: 12500,
    cycle: 24000,
    offset: 6500,
    trailLife: 850,
    trailWidth: 1.6,
    headSize: 1.6,
  },
  {
    id: 7,
    color: '#fbbf24',
    start: { x: 0.55, y: -0.05 },
    end: { x: 0.35, y: 1.05 },
    control1: { x: 0.85, y: 0.3 },
    control2: { x: 0.1, y: 0.65 },
    type: 'cubic',
    duration: 11000,
    cycle: 22000,
    offset: 14500,
    trailLife: 1300,
    trailWidth: 2.4,
    headSize: 4.0,
  },
  {
    id: 8,
    color: '#f59e0b',
    start: { x: -0.05, y: 0.85 },
    end: { x: 1.05, y: 0.1 },
    type: 'line',
    duration: 9500,
    cycle: 19000,
    offset: 9500,
    trailLife: 950,
    trailWidth: 2,
    headSize: 2.5,
  },
  {
    id: 9,
    color: '#2dd4bf',
    start: { x: 1.05, y: 0.5 },
    end: { x: -0.05, y: 0.25 },
    control1: { x: 0.65, y: 0.25 },
    type: 'quadratic',
    duration: 12000,
    cycle: 24000,
    offset: 17500,
    trailLife: 700,
    trailWidth: 1.5,
    headSize: 1.9,
  },
  {
    id: 10,
    color: '#5eead4',
    start: { x: 0.3, y: -0.05 },
    end: { x: 0.7, y: 1.05 },
    control1: { x: 0.05, y: 0.35 },
    control2: { x: 0.9, y: 0.65 },
    type: 'cubic',
    duration: 13000,
    cycle: 25000,
    offset: 12500,
    trailLife: 1200,
    trailWidth: 2,
    headSize: 3.5,
  },
  {
    id: 11,
    color: '#22d3ee',
    start: { x: 0.65, y: 1.05 },
    end: { x: 0.5, y: -0.05 },
    type: 'line',
    duration: 10500,
    cycle: 21000,
    offset: 19500,
    trailLife: 800,
    trailWidth: 1.5,
    headSize: 2.0,
  },
  {
    id: 12,
    color: '#67e8f9',
    start: { x: -0.05, y: 0.1 },
    end: { x: 1.05, y: 0.8 },
    control1: { x: 0.3, y: 0.45 },
    control2: { x: 0.75, y: 0.2 },
    type: 'cubic',
    duration: 14000,
    cycle: 27000,
    offset: 22000,
    trailLife: 1600,
    trailWidth: 2.5,
    headSize: 4.8,
  },
  {
    id: 13,
    color: '#818cf8',
    start: { x: 1.05, y: 0.9 },
    end: { x: 0.15, y: -0.05 },
    control1: { x: 0.65, y: 0.75 },
    type: 'quadratic',
    duration: 12500,
    cycle: 26000,
    offset: 15500,
    trailLife: 650,
    trailWidth: 1.4,
    headSize: 1.7,
  },
  {
    id: 14,
    color: '#fb923c',
    start: { x: 0.8, y: -0.05 },
    end: { x: 0.4, y: 1.05 },
    control1: { x: 1.05, y: 0.3 },
    control2: { x: 0.15, y: 0.7 },
    type: 'cubic',
    duration: 11500,
    cycle: 23000,
    offset: 26500,
    trailLife: 1050,
    trailWidth: 2,
    headSize: 3.0,
  },
]

const getPoint = (comet: Comet, t: number): Point => {
  const { start, end, control1, control2, type } = comet

  if (type === 'line') {
    return {
      x: start.x + (end.x - start.x) * t,
      y: start.y + (end.y - start.y) * t,
    }
  }

  if (type === 'quadratic' && control1) {
    const inverse = 1 - t

    return {
      x:
        inverse * inverse * start.x +
        2 * inverse * t * control1.x +
        t * t * end.x,
      y:
        inverse * inverse * start.y +
        2 * inverse * t * control1.y +
        t * t * end.y,
    }
  }

  if (type === 'cubic' && control1 && control2) {
    const inverse = 1 - t

    return {
      x:
        inverse ** 3 * start.x +
        3 * inverse ** 2 * t * control1.x +
        3 * inverse * t ** 2 * control2.x +
        t ** 3 * end.x,
      y:
        inverse ** 3 * start.y +
        3 * inverse ** 2 * t * control1.y +
        3 * inverse * t ** 2 * control2.y +
        t ** 3 * end.y,
    }
  }

  return start
}

const CometField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    if (reducedMotion.matches) return

    let width = 0
    let height = 0
    let frameId = 0

    const states: CometState[] = comets.map(() => ({
      trail: [],
      cycleId: -1,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawTrail = (
      comet: Comet,
      state: CometState,
      now: number,
    ) => {
      for (let i = 1; i < state.trail.length; i++) {
        const previous = state.trail[i - 1]
        const current = state.trail[i]

        const age = now - current.time
        const opacity = Math.max(
          0,
          1 - age / comet.trailLife,
        )

        const progress = i / state.trail.length

        context.beginPath()
        context.moveTo(previous.x, previous.y)
        context.lineTo(current.x, current.y)

        context.globalAlpha =
          opacity * (0.15 + progress * 0.85)

        context.strokeStyle = comet.color
        context.lineWidth =
          comet.trailWidth * (0.35 + progress * 0.65)

        context.lineCap = 'round'
        context.shadowColor = comet.color
        context.shadowBlur = 12

        context.stroke()
      }
    }

    const drawHead = (
      comet: Comet,
      x: number,
      y: number,
      opacity: number,
    ) => {
      context.globalAlpha = opacity
      context.shadowColor = comet.color
      context.shadowBlur = comet.headSize * 5

      context.beginPath()
      context.arc(x, y, comet.headSize, 0, Math.PI * 2)
      context.fillStyle = '#ffffff'
      context.fill()

      context.beginPath()
      context.arc(
        x,
        y,
        comet.headSize * 2.5,
        0,
        Math.PI * 2,
      )
      context.fillStyle = comet.color
      context.globalAlpha = opacity * 0.3
      context.fill()
    }

    const drawComet = (
      comet: Comet,
      state: CometState,
      now: number,
      elapsed: number,
    ) => {
      const phase = (elapsed + comet.offset) % comet.cycle

      const cycleId = Math.floor(
        (elapsed + comet.offset) / comet.cycle,
      )

      const isFlying = phase < comet.duration

      if (cycleId !== state.cycleId) {
        state.trail = []
        state.cycleId = cycleId
      }

      if (isFlying) {
        const progress = phase / comet.duration
        const position = getPoint(comet, progress)

        const x = position.x * width
        const y = position.y * height

        // Store the actual positions visited by the comet.
        state.trail.push({
          x,
          y,
          time: now,
        })

        const trailStart = now - comet.trailLife

        state.trail = state.trail.filter(
          (point) => point.time >= trailStart,
        )

        // Draw the trail behind the moving head.
        drawTrail(comet, state, now)

        // Fade the head at the beginning and end of its flight.
        const fadeIn = Math.min(progress / 0.045, 1)
        const fadeOut = Math.min((1 - progress) / 0.12, 1)

        const headOpacity = Math.max(
          0,
          Math.min(fadeIn, fadeOut),
        )

        drawHead(comet, x, y, headOpacity)
      } else {
        // The head has disappeared; only its trail fades away.
        state.trail = state.trail.filter(
          (point) => now - point.time < comet.trailLife,
        )

        drawTrail(comet, state, now)
      }
    }

    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime

      context.clearRect(0, 0, width, height)

      context.globalAlpha = 1
      context.shadowBlur = 0

      comets.forEach((comet, index) => {
        drawComet(comet, states[index], now, elapsed)
      })

      context.globalAlpha = 1
      context.shadowBlur = 0

      frameId = window.requestAnimationFrame(animate)
    }

    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(document.documentElement)

    window.addEventListener('resize', resize)

    frameId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="comet-field"
      aria-hidden="true"
    />
  )
}

export default CometField
