'use client'

import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { CandleChart } from '@/components/candle-chart'
import { changePct, formatCompact, formatPrice, useInstrument } from '@/lib/market'

const TIMEFRAMES = ['1m', '5m', '15m', '1H', '4H', '1D']

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'up' | 'down' }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</span>
      <span
        className={`font-mono text-sm tabular-nums ${
          tone === 'up' ? 'text-positive' : tone === 'down' ? 'text-negative' : 'text-foreground'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export function ChartPanel({ symbol }: { symbol: string }) {
  const ins = useInstrument(symbol)
  const [tf, setTf] = useState('15m')
  if (!ins) return null

  const pct = changePct(ins)
  const up = pct >= 0

  return (
    <section className="flex h-full flex-col rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border p-4">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-foreground">{ins.symbol}</h1>
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium uppercase text-muted-foreground">
                {ins.category}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">{ins.name}</div>
          </div>
          <div className="flex items-baseline gap-2 pl-2">
            <span
              className={`font-mono text-2xl font-semibold tabular-nums ${
                up ? 'text-positive' : 'text-negative'
              }`}
            >
              {formatPrice(ins.price, ins.decimals)}
            </span>
            <span
              className={`flex items-center font-mono text-sm tabular-nums ${
                up ? 'text-positive' : 'text-negative'
              }`}
            >
              {up ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />}
              {up ? '+' : ''}
              {pct.toFixed(2)}%
            </span>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-5">
          <Stat label="24h High" value={formatPrice(ins.high24h, ins.decimals)} />
          <Stat label="24h Low" value={formatPrice(ins.low24h, ins.decimals)} />
          <Stat label="24h Volume" value={`$${formatCompact(ins.volume)}`} />
        </div>
      </div>

      <div className="flex items-center gap-1 border-b border-border px-3 py-2">
        {TIMEFRAMES.map((t) => (
          <button
            key={t}
            onClick={() => setTf(t)}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              tf === t
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="min-h-[300px] flex-1 p-2">
        <CandleChart candles={ins.candles} decimals={ins.decimals} />
      </div>
    </section>
  )
}
