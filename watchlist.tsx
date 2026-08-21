'use client'

import { useState } from 'react'
import { changePct, formatPrice, useMarket, type Category, type Instrument } from '@/lib/market'

const TABS: { label: string; value: Category | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Crypto', value: 'crypto' },
  { label: 'Forex', value: 'forex' },
]

function PriceCell({ ins }: { ins: Instrument }) {
  const up = ins.price >= ins.prevPrice
  return (
    <span
      className={`font-mono text-sm tabular-nums transition-colors ${
        up ? 'text-positive' : 'text-negative'
      }`}
    >
      {formatPrice(ins.price, ins.decimals)}
    </span>
  )
}

export function Watchlist({
  selected,
  onSelect,
}: {
  selected: string
  onSelect: (symbol: string) => void
}) {
  const { list } = useMarket()
  const [tab, setTab] = useState<Category | 'all'>('all')
  const filtered = list.filter((i) => tab === 'all' || i.category === tab)

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-foreground">Watchlist</h2>
        <span className="font-mono text-xs text-muted-foreground">{filtered.length}</span>
      </div>

      <div className="flex gap-1 px-3 py-2">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`flex-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              tab === t.value
                ? 'bg-secondary text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {filtered.map((ins) => {
          const pct = changePct(ins)
          const up = pct >= 0
          const active = ins.symbol === selected
          return (
            <button
              key={ins.symbol}
              onClick={() => onSelect(ins.symbol)}
              className={`flex w-full items-center justify-between border-l-2 px-4 py-2.5 text-left transition-colors ${
                active
                  ? 'border-primary bg-secondary/60'
                  : 'border-transparent hover:bg-secondary/30'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground">{ins.symbol}</div>
                <div className="truncate text-xs text-muted-foreground">{ins.name}</div>
              </div>
              <div className="flex flex-col items-end">
                <PriceCell ins={ins} />
                <span
                  className={`font-mono text-xs tabular-nums ${
                    up ? 'text-positive' : 'text-negative'
                  }`}
                >
                  {up ? '+' : ''}
                  {pct.toFixed(2)}%
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
