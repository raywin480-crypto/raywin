"use client"

import { useState } from "react"

export default function AccountPage() {
  const [twoFactor, setTwoFactor] = useState(false)
  const [message, setMessage] = useState("")

  const handlePasswordChange = () => {
    setMessage("Password change option selected.")
  }

  const handleLogout = () => {
    setMessage("Logout selected.")
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-3xl">

        <h1 className="text-3xl font-bold mb-2">
          Account
        </h1>

        <p className="text-slate-400 mb-8">
          Manage your profile and account security.
        </p>

        {/* Profile */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 mb-6">
          <h2 className="text-xl font-semibold mb-5">
            Profile
          </h2>

          <div className="space-y-4">

            <div>
              <p className="text-sm text-slate-400">
                Account name
              </p>
              <p className="mt-1 font-medium">
                My Account
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Email
              </p>
              <p className="mt-1 font-medium">
                Account email
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Account status
              </p>
              <span className="inline-block mt-1 rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-400">
                Active
              </span>
            </div>

          </div>
        </section>

        {/* Security */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 mb-6">
          <h2 className="text-xl font-semibold mb-5">
            Security
          </h2>

          <div className="space-y-4">

            <button
              onClick={handlePasswordChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-left hover:bg-slate-700"
            >
              <span className="font-semibold">
                Change Password
              </span>
              <span className="block text-sm text-slate-400 mt-1">
                Update your account password.
              </span>
            </button>

            <div className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 p-4">

              <div>
                <p className="font-semibold">
                  Two-Factor Authentication
                </p>

                <p className="text-sm text-slate-400 mt-1">
                  Add an extra layer of account protection.
                </p>
              </div>

              <button
                onClick={() => {
                  setTwoFactor(!twoFactor)
                  setMessage(
                    !twoFactor
                      ? "Two-factor authentication enabled."
                      : "Two-factor authentication disabled."
                  )
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  twoFactor
                    ? "bg-green-600"
                    : "bg-slate-700"
                }`}
              >
                {twoFactor ? "ON" : "OFF"}
              </button>

            </div>

          </div>
        </section>

        {/* Account actions */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="text-xl font-semibold mb-5">
            Account Actions
          </h2>

          <button
            onClick={handleLogout}
            className="w-full rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-700"
          >
            Log Out
          </button>

          {message && (
            <p className="mt-4 text-sm text-slate-300">
              {message}
            </p>
          )}

        </section>

      </div>
    </main>
  )
}
