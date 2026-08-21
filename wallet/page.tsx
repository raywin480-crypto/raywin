"use client"

import { useState } from "react"

export default function WalletPage() {
  const [balance, setBalance] = useState(0)
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")

  const handleDeposit = () => {
    const value = Number(amount)

    if (!value || value <= 0) {
      setMessage("Enter a valid deposit amount.")
      return
    }

    setBalance((current) => current + value)
    setMessage(`Deposit of $${value.toFixed(2)} added.`)
    setAmount("")
  }

  const handleWithdrawal = () => {
    const value = Number(amount)

    if (!value || value <= 0) {
      setMessage("Enter a valid withdrawal amount.")
      return
    }

    if (value > balance) {
      setMessage("Insufficient wallet balance.")
      return
    }

    setBalance((current) => current - value)
    setMessage(`Withdrawal of $${value.toFixed(2)} requested.`)
    setAmount("")
  }

  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Wallet</h1>
          <p className="text-muted-foreground">
            Manage your trading funds
          </p>
        </div>

        <section className="rounded-xl border p-6">
          <p className="text-sm text-muted-foreground">Available Balance</p>
          <h2 className="mt-2 text-4xl font-bold">
            ${balance.toFixed(2)}
          </h2>
        </section>

        <section className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">Deposit / Withdrawal</h2>

          <input
            type="number"
            min="0"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-4 w-full rounded-lg border bg-transparent p-3"
          />

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              onClick={handleDeposit}
              className="rounded-lg bg-green-600 p-3 font-semibold text-white"
            >
              Deposit
            </button>

            <button
              onClick={handleWithdrawal}
              className="rounded-lg bg-red-600 p-3 font-semibold text-white"
            >
              Withdraw
            </button>
          </div>

          {message && (
            <p className="mt-4 text-sm text-muted-foreground">
              {message}
            </p>
          )}
        </section>

        <section className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">Transaction History</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            No transactions yet.
          </p>
        </section>
      </div>
    </main>
  )
}
