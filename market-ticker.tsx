'use client'

import { changePct, formatPrice, useMarket } from '@/lib/market'

export function MarketTicker() {
  const { list } = useMarket()
  const items = [...list, ...list]

  return (
    <div className="relative overflow-hidden border-b border-border bg-card/40">
      <div className="ticker-track flex w-max gap-8 py-2">
        {items.map((ins, i) => {
          const pct = changePct(ins)
          const up = pct >= 0
          return (
            <div key={`${ins.symbol}-${i}`} className="flex items-center gap-2 whitespace-nowrap px-1">
              <span className="text-xs font-medium text-muted-foreground">{ins.symbol}</span>
              <span className="font-mono text-xs font-semibold text-foreground tabular-nums">
                {formatPrice(ins.price, ins.decimals)}
              </span>
              <span
                className={`font-mono text-xs tabular-nums ${up ? 'text-positive' : 'text-negative'}`}
              >
                {up ? '+' : ''}
                {pct.toFixed(2)}%
              </span>
            </div>
          )
        })}
      </div>
      <style>{`
        .ticker-track {
          animation: ticker-scroll 40s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
