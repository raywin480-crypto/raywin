'use client'

import { X } from 'lucide-react'
import { formatPrice, useMarket } from '@/lib/market'
import { useTrade, type Position } from '@/lib/trade'

function pnlOf(pos: Position, price: number) {
  return pos.side === 'buy'
    ? (price - pos.entry) * pos.size
    : (pos.entry - price) * pos.size
}

export function PositionsTable({ onSelect }: { onSelect: (symbol: string) => void }) {
  const { positions, closePosition } = useTrade()
  const { instruments } = useMarket()

  return (
    <section className="flex flex-col rounded-lg border border-border bg-card">
      <div className="flex items-center gap-4 border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-foreground">Open Positions</h2>
        <span className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
          {positions.length}
        </span>
      </div>

      {positions.length === 0 ? (
        <div className="px-4 py-10 text-center text-sm text-muted-foreground">
          No open positions. Place an order to get started.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">Market</th>
                <th className="px-4 py-2 font-medium">Side</th>
                <th className="px-4 py-2 text-right font-medium">Size</th>
                <th className="px-4 py-2 text-right font-medium">Entry</th>
                <th className="px-4 py-2 text-right font-medium">Mark</th>
                <th className="px-4 py-2 text-right font-medium">PnL</th>
                <th className="px-4 py-2 text-right font-medium">Close</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos) => {
                const ins = instruments[pos.symbol]
                const price = ins?.price ?? pos.entry
                const pnl = pnlOf(pos, price)
                const up = pnl >= 0
                const pnlPct = ((price - pos.entry) / pos.entry) * 100 * (pos.side === 'buy' ? 1 : -1)
                return (
                  <tr key={pos.id} className="border-t border-border/60 hover:bg-secondary/20">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => onSelect(pos.symbol)}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {pos.symbol}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-1.5 py-0.5 text-xs font-medium uppercase ${
                          pos.side === 'buy'
                            ? 'bg-positive/15 text-positive'
                            : 'bg-negative/15 text-negative'
                        }`}
                      >
                        {pos.side === 'buy' ? 'Long' : 'Short'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-foreground">
                      {pos.size}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-muted-foreground">
                      {formatPrice(pos.entry, pos.decimals)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-foreground">
                      {formatPrice(price, pos.decimals)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-mono tabular-nums ${
                        up ? 'text-positive' : 'text-negative'
                      }`}
                    >
                      {up ? '+' : ''}
                      {pnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      <span className="ml-1 text-xs opacity-80">
                        ({up ? '+' : ''}
                        {pnlPct.toFixed(2)}%)
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => closePosition(pos.id, price)}
                        aria-label={`Close ${pos.symbol} position`}
                        className="inline-flex size-6 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:border-negative/60 hover:text-negative"
                      >
                        <X className="size-3.5" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
