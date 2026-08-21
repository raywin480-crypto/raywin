'use client'

import { Bell, Search, Wallet } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useTrade } from '@/lib/trade'
import { useMarket } from '@/lib/market'

const NAV = ['Terminal', 'Markets', 'Portfolio', 'Earn', 'Wallet']

export function TerminalHeader() {
  const { balance } = useTrade()
  const { list } = useMarket()
  const openCount = list.length

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="flex h-16 items-center gap-6 px-4 lg:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item, i) => (
            <button
              key={item}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                i === 0
                  ? 'bg-secondary text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search markets"
              className="h-9 w-44 rounded-md border border-border bg-secondary/60 pl-8 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/60 lg:w-56"
            />
          </div>

          <div className="hidden items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 sm:flex">
            <Wallet className="size-4 text-primary" />
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                Equity
              </div>
              <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                $
                {balance.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
            </div>
          </div>

          <button
            className="relative flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            aria-label={`Notifications, ${openCount} markets live`}
          >
            <Bell className="size-4" />
            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary" />
          </button>

          <button className="size-9 overflow-hidden rounded-full border border-border bg-secondary text-sm font-semibold text-foreground">
            RW
          </button>
        </div>
      </div>
    </header>
  )
}
