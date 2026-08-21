"use client"

import { useState } from "react"

type Transaction = {
  id: number
  type: "Deposit" | "Withdrawal"
  amount: number
  date: string
  status: "Completed"
}

export default function WalletPage() {
  const [balance, setBalance] = useState(0)
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")
  const [transactions, setTransactions] = useState<Transaction[]>([])

  const handleDeposit = () => {
    const value = Number(amount)

    if (!value || value <= 0) {
      setMessage("Enter a valid deposit amount.")
      return
    }

    setBalance((current) => current + value)

    setTransactions((current) => [
      {
        id: Date.now(),
        type: "Deposit",
        amount: value,
        date: new Date().toLocaleString(),
        status: "Completed",
      },
      ...current,
    ])

    setMessage(`Deposit of $${value.toFixed(2)} completed.`)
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

    setTransactions((current) => [
      {
        id: Date.now(),
        type: "Withdrawal",
        amount: value,
        date: new Date().toLocaleString(),
        status: "Completed",
      },
      ...current,
    ])

    setMessage(`Withdrawal of $${value.toFixed(2)} completed.`)
    setAmount("")
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-3xl font-bold mb-2">
          Wallet
        </h1>

        <p className="text-slate-400 mb-8">
          Manage your funds and view your transactions.
        </p>

        {/* Balance */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 mb-6">
          <p className="text-sm text-slate-400">
            Available Balance
          </p>

          <h2 className="text-4xl font-bold mt-2">
            ${balance.toFixed(2)}
          </h2>
        </section>

        {/* Deposit / Withdrawal */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Deposit & Withdrawal
          </h2>

          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">

            <button
              onClick={handleDeposit}
              className="rounded-lg bg-green-600 px-5 py-3 font-semibold hover:bg-green-700"
            >
              Deposit
            </button>

            <button
              onClick={handleWithdrawal}
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-700"
            >
              Withdraw
            </button>

          </div>

          {message && (
            <p className="mt-4 text-sm text-slate-300">
              {message}
            </p>
          )}
        </section>

        {/* Transaction History */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="text-xl font-semibold mb-4">
            Transaction History
          </h2>

          {transactions.length === 0 ? (
            <p className="text-slate-400">
              No transactions yet.
            </p>
          ) : (
            <div className="space-y-3">

              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl bg-slate-800 p-4"
                >

                  <div>
                    <p className="font-semibold">
                      {transaction.type}
                    </p>

                    <p className="text-sm text-slate-400">
                      {transaction.date}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">

                    <p
                      className={
                        transaction.type === "Deposit"
                          ? "font-semibold text-green-400"
                          : "font-semibold text-red-400"
                      }
                    >
                      {transaction.type === "Deposit" ? "+" : "-"}
                      ${transaction.amount.toFixed(2)}
                    </p>

                    <p className="text-xs text-green-400">
                      {transaction.status}
                    </p>

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </div>
    </main>
  )
              }
