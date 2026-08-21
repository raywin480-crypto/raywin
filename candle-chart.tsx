'use client'

import { useEffect, useRef } from 'react'
import type { Candle } from '@/lib/market'

function cssVar(name: string) {
  if (typeof window === 'undefined') return '#888'
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'
}

export function CandleChart({
  candles,
  decimals,
}: {
  candles: Candle[]
  decimals: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const positive = cssVar('--positive')
    const negative = cssVar('--negative')
    const grid = cssVar('--border')
    const muted = cssVar('--muted-foreground')
    const primary = cssVar('--primary')

    const draw = () => {
      const dpr = window.devicePixelRatio || 1
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const padRight = 64
      const padBottom = 22
      const padTop = 10
      const plotW = w - padRight
      const plotH = h - padBottom - padTop

      const highs = candles.map((c) => c.h)
      const lows = candles.map((c) => c.l)
      let max = Math.max(...highs)
      let min = Math.min(...lows)
      const range = max - min || max * 0.01
      max += range * 0.08
      min -= range * 0.08
      const span = max - min

      const yFor = (p: number) => padTop + (1 - (p - min) / span) * plotH

      // grid + axis labels
      ctx.font = '10px var(--font-geist-mono, monospace)'
      ctx.textBaseline = 'middle'
      const lines = 5
      for (let i = 0; i <= lines; i++) {
        const y = padTop + (plotH / lines) * i
        ctx.strokeStyle = grid
        ctx.globalAlpha = 0.5
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(plotW, y)
        ctx.stroke()
        ctx.globalAlpha = 1
        const price = max - (span / lines) * i
        ctx.fillStyle = muted
        ctx.textAlign = 'left'
        ctx.fillText(
          price.toLocaleString('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }),
          plotW + 6,
          y,
        )
      }

      const n = candles.length
      const slot = plotW / n
      const bodyW = Math.max(1.5, Math.min(slot * 0.6, 10))

      candles.forEach((c, i) => {
        const x = i * slot + slot / 2
        const up = c.c >= c.o
        const color = up ? positive : negative
        ctx.strokeStyle = color
        ctx.fillStyle = color
        // wick
        ctx.beginPath()
        ctx.moveTo(x, yFor(c.h))
        ctx.lineTo(x, yFor(c.l))
        ctx.stroke()
        // body
        const yo = yFor(c.o)
        const yc = yFor(c.c)
        const top = Math.min(yo, yc)
        const bh = Math.max(1, Math.abs(yc - yo))
        ctx.fillRect(x - bodyW / 2, top, bodyW, bh)
      })

      // last price line
      const last = candles[n - 1]
      const ly = yFor(last.c)
      ctx.strokeStyle = primary
      ctx.globalAlpha = 0.9
      ctx.setLineDash([4, 4])
      ctx.beginPath()
      ctx.moveTo(0, ly)
      ctx.lineTo(plotW, ly)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.globalAlpha = 1

      // last price tag
      const label = last.c.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
      ctx.fillStyle = primary
      ctx.fillRect(plotW, ly - 9, padRight, 18)
      ctx.fillStyle = cssVar('--primary-foreground')
      ctx.textAlign = 'left'
      ctx.fillText(label, plotW + 6, ly)
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [candles, decimals])

  return (
    <div ref={wrapRef} className="h-full w-full">
      <canvas ref={canvasRef} />
    </div>
  )
}
