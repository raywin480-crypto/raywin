'use client'

import { useState } from 'react'
import { MarketProvider } from '@/lib/market'
import { TradeProvider } from '@/lib/trade'
import { TerminalHeader } from '@/components/terminal-header'
import { MarketTicker } from '@/components/market-ticker'
import { Watchlist } from '@/components/watchlist'
import { ChartPanel } from '@/components/chart-panel'
import { OrderPanel } from '@/components/order-panel'
import { PositionsTable } from '@/components/positions-table'
import { PortfolioSummary } from '@/components/portfolio-summary'

function Terminal() {
  const [symbol, setSymbol] = useState('BTC/USD')

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TerminalHeader />
      <MarketTicker />

      <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-[280px_1fr_320px] lg:p-6">
        <aside className="order-2 rounded-lg border border-border bg-card lg:order-1 lg:h-[calc(100vh-8rem)] lg:sticky lg:top-24">
          <Watchlist selected={symbol} onSelect={setSymbol} />
        </aside>

        <main className="order-1 flex flex-col gap-4 lg:order-2">
          <PortfolioSummary />
          <div className="h-[440px]">
            <ChartPanel symbol={symbol} />
          </div>
          <PositionsTable onSelect={setSymbol} />
        </main>

        <aside className="order-3">
          <div className="lg:sticky lg:top-24">
            <OrderPanel symbol={symbol} />
          </div>
        </aside>
      </div>

      <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground">
        Raywin.binary — simulated market data for demonstration. Trading involves risk.
      </footer>
    </div>
  )
}

export default function Page() {
  return (
    <MarketProvider>
      <TradeProvider>
        <Terminal />
      </TradeProvider>
    </MarketProvider>
  )
}
