'use client'

import { useMemo, useState } from 'react'
import { formatPrice, useInstrument } from '@/lib/market'
import { useTrade, type Side } from '@/lib/trade'

const PERCENTS = [25, 50, 75, 100]

export function OrderPanel({ symbol }: { symbol: string }) {
  const ins = useInstrument(symbol)
  const { balance, openPosition } = useTrade()
  const [side, setSide] = useState<Side>('buy')
  const [type, setType] = useState<'market' | 'limit'>('market')
  const [amount, setAmount] = useState('')
  const [limitPrice, setLimitPrice] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  const price = ins?.price ?? 0
  const effectivePrice = type === 'limit' && limitPrice ? Number(limitPrice) : price
  const total = useMemo(() => {
    const a = Number(amount)
    return Number.isFinite(a) ? a * effectivePrice : 0
  }, [amount, effectivePrice])

  if (!ins) return null

  const setByPercent = (p: number) => {
    const budget = (balance * p) / 100
    const size = budget / effectivePrice
    setAmount(size.toFixed(ins.decimals > 2 ? 2 : 4))
  }

  const submit = () => {
    const size = Number(amount)
    if (!Number.isFinite(size) || size <= 0) {
      setToast('Enter a valid amount')
      setTimeout(() => setToast(null), 2000)
      return
    }
    openPosition({
      symbol: ins.symbol,
      side,
      size,
      entry: effectivePrice,
      decimals: ins.decimals,
    })
    setToast(`${side === 'buy' ? 'Bought' : 'Sold'} ${size} ${ins.symbol.split('/')[0]}`)
    setAmount('')
    setTimeout(() => setToast(null), 2500)
  }

  const buy = side === 'buy'

  return (
    <section className="flex h-full flex-col rounded-lg border border-border bg-card">
      <div className="grid grid-cols-2 gap-1 p-1">
        <button
          onClick={() => setSide('buy')}
          className={`rounded-md py-2 text-sm font-semibold transition-colors ${
            buy ? 'bg-positive text-positive-foreground' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Buy / Long
        </button>
        <button
          onClick={() => setSide('sell')}
          className={`rounded-md py-2 text-sm font-semibold transition-colors ${
            !buy ? 'bg-negative text-negative-foreground' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Sell / Short
        </button>
      </div>

      <div className="flex flex-col gap-4 p-4">
        <div className="flex gap-4 border-b border-border">
          {(['market', 'limit'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`-mb-px border-b-2 pb-2 text-sm font-medium capitalize transition-colors ${
                type === t
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Available</span>
          <span className="font-mono text-foreground tabular-nums">
            ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        {type === 'limit' && (
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Limit Price</span>
            <div className="flex items-center rounded-md border border-border bg-secondary/50 px-3">
              <input
                inputMode="decimal"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                placeholder={formatPrice(price, ins.decimals)}
                className="h-10 w-full bg-transparent font-mono text-sm text-foreground outline-none tabular-nums placeholder:text-muted-foreground"
              />
              <span className="text-xs text-muted-foreground">USD</span>
            </div>
          </label>
        )}

        <label className="block">
          <span className="mb-1 block text-xs text-muted-foreground">
            Amount ({ins.symbol.split('/')[0]})
          </span>
          <div className="flex items-center rounded-md border border-border bg-secondary/50 px-3">
            <input
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="h-10 w-full bg-transparent font-mono text-sm text-foreground outline-none tabular-nums placeholder:text-muted-foreground"
            />
            <span className="text-xs text-muted-foreground">{ins.symbol.split('/')[0]}</span>
          </div>
        </label>

        <div className="grid grid-cols-4 gap-1.5">
          {PERCENTS.map((p) => (
            <button
              key={p}
              onClick={() => setByPercent(p)}
              className="rounded-md border border-border py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {p}%
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
          <span className="text-muted-foreground">Order Value</span>
          <span className="font-mono font-semibold text-foreground tabular-nums">
            ${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        <button
          onClick={submit}
          className={`h-11 rounded-md text-sm font-semibold transition-opacity hover:opacity-90 ${
            buy ? 'bg-positive text-positive-foreground' : 'bg-negative text-negative-foreground'
          }`}
        >
          {buy ? 'Buy' : 'Sell'} {ins.symbol.split('/')[0]}
        </button>

        {toast && (
          <div className="rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-center text-xs text-primary">
            {toast}
          </div>
        )}
      </div>
    </section>
  )
}
