'use client'

import { Activity, TrendingUp, Wallet2, Layers } from 'lucide-react'
import { useMarket } from '@/lib/market'
import { useTrade, type Position } from '@/lib/trade'

function pnlOf(pos: Position, price: number) {
  return pos.side === 'buy'
    ? (price - pos.entry) * pos.size
    : (pos.entry - price) * pos.size
}

export function PortfolioSummary() {
  const { balance, positions } = useTrade()
  const { instruments } = useMarket()

  let unrealized = 0
  let exposure = 0
  for (const pos of positions) {
    const price = instruments[pos.symbol]?.price ?? pos.entry
    unrealized += pnlOf(pos, price)
    exposure += pos.size * price
  }
  const equity = balance + unrealized
  const up = unrealized >= 0

  const cards = [
    {
      icon: Wallet2,
      label: 'Total Equity',
      value: `$${equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      tone: 'text-foreground',
    },
    {
      icon: TrendingUp,
      label: 'Unrealized PnL',
      value: `${up ? '+' : ''}$${unrealized.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      tone: up ? 'text-positive' : 'text-negative',
    },
    {
      icon: Layers,
      label: 'Position Exposure',
      value: `$${exposure.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      tone: 'text-foreground',
    },
    {
      icon: Activity,
      label: 'Open Positions',
      value: `${positions.length}`,
      tone: 'text-foreground',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-lg border border-border bg-card p-3.5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <c.icon className="size-4" />
            <span className="text-[11px] uppercase tracking-wide">{c.label}</span>
          </div>
          <div className={`mt-2 font-mono text-lg font-semibold tabular-nums ${c.tone}`}>
            {c.value}
          </div>
        </div>
      ))}
    </div>
  )
}
