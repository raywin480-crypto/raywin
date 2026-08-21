'use client'

import { useState } from 'react'

type Transaction = {
  id: number
  type: 'Deposit' | 'Withdrawal' | 'Buy' | 'Sell'
  asset: string
  amount: string
  date: string
  status: 'Completed' | 'Pending'
}

const initialTransactions: Transaction[] = [
  {
    id: 1,
    type: 'Deposit',
    asset: 'USD',
    amount: '+$1,000.00',
    date: 'Today',
    status: 'Completed',
  },
  {
    id: 2,
    type: 'Buy',
    asset: 'BTC/USD',
    amount: '+0.010 BTC',
    date: 'Yesterday',
    status: 'Completed',
  },
  {
    id: 3,
    type: 'Sell',
    asset: 'ETH/USD',
    amount: '-0.50 ETH',
    date: '2 days ago',
    status: 'Completed',
  },
  {
    id: 4,
    type: 'Withdrawal',
    asset: 'USD',
    amount: '-$250.00',
    date: '3 days ago',
    status: 'Pending',
  },
]

export default function TransactionsPage() {
  const [transactions] = useState(initialTransactions)
  const [filter, setFilter] = useState('All')

  const filteredTransactions =
    filter === 'All'
      ? transactions
      : transactions.filter((transaction) => transaction.type === filter)

  return (
    <main className="min-h-screen bg-background text-foreground p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Transaction History</h1>
          <p className="mt-1 text-muted-foreground">
            View your deposits, withdrawals, buys and sells.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Deposit', 'Withdrawal', 'Buy', 'Sell'].map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                filter === option
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-card'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="hidden grid-cols-5 gap-4 border-b border-border p-4 text-sm font-semibold md:grid">
            <span>Type</span>
            <span>Asset</span>
            <span>Amount</span>
            <span>Date</span>
            <span>Status</span>
          </div>

          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="grid gap-3 border-b border-border p-4 last:border-b-0 md:grid-cols-5 md:gap-4"
            >
              <div>
                <span className="text-xs text-muted-foreground md:hidden">
                  Type
                </span>
                <p className="font-medium">{transaction.type}</p>
              </div>

              <div>
                <span className="text-xs text-muted-foreground md:hidden">
                  Asset
                </span>
                <p>{transaction.asset}</p>
              </div>

              <div>
                <span className="text-xs text-muted-foreground md:hidden">
                  Amount
                </span>
                <p className="font-medium">{transaction.amount}</p>
              </div>

              <div>
                <span className="text-xs text-muted-foreground md:hidden">
                  Date
                </span>
                <p>{transaction.date}</p>
              </div>

              <div>
                <span className="text-xs text-muted-foreground md:hidden">
                  Status
                </span>
                <p
                  className={
                    transaction.status === 'Completed'
                      ? 'font-medium text-green-500'
                      : 'font-medium text-yellow-500'
                  }
                >
                  {transaction.status}
                </p>
              </div>
            </div>
          ))}

          {filteredTransactions.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              No transactions found.
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
