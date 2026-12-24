import { useEffect, useRef, useState } from 'react'

/**
 * Original generative piece: a "signal field" — layered interference waves
 * that drift and interfere, rendered as fine acid-green strokes on ink.
 */
export default function SignalField() {
  const canvasRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  pausedRef.current = paused

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { clientWidth, clientHeight } = canvas
      canvas.width = clientWidth * dpr
      canvas.height = clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const LINES = 46

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)
      // Follow the active theme's accent color.
      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-rgb')
        .trim() || '200, 240, 75'

      for (let i = 0; i < LINES; i++) {
        const p = i / (LINES - 1)
        const baseY = h * (0.18 + p * 0.64)
        ctx.beginPath()
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w
          const y =
            baseY +
            Math.sin(nx * 6 + t + i * 0.35) * 14 * Math.sin(p * Math.PI) +
            Math.sin(nx * 13 - t * 1.4 + i * 0.12) * 7 +
            Math.sin(nx * 3 + t * 0.6) * 10 * Math.sin(p * Math.PI)
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        const alpha = 0.16 + 0.5 * Math.sin(p * Math.PI)
        ctx.strokeStyle = `rgba(${accent}, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      if (!pausedRef.current) t += 0.012
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <figure>
      <canvas
        ref={canvasRef}
        aria-label="An animated field of interfering acid-green wave lines on a dark background"
        className="block w-full"
        style={{ aspectRatio: '1.15' }}
      />
      <figcaption className="mt-3 flex items-center justify-between">
        <span>Fig. 01 / Signal field — generative, canvas</span>
        <button
          onClick={() => setPaused((p) => !p)}
          className="fig hover:text-[--color-acid] cursor-pointer"
        >
          {paused ? 'Play ▶' : 'Pause Ⅱ'}
        </button>
      </figcaption>
    </figure>
  )
}