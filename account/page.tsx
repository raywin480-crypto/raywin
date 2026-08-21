'use client'

import { useState } from 'react'

export default function AccountPage() {
  const [name, setName] = useState('Trader')
  const [email, setEmail] = useState('trader@example.com')
  const [saved, setSaved] = useState(false)

  function saveProfile() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background text-foreground p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Account</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your profile and account settings.
          </p>
        </div>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Profile</h2>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 outline-none"
                placeholder="you@example.com"
              />
            </div>

            <button
              onClick={saveProfile}
              className="rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground"
            >
              Save changes
            </button>

            {saved && (
              <p className="text-sm text-green-500">
                Profile updated successfully.
              </p>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Account Security</h2>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="font-medium">Password</p>
                <p className="text-sm text-muted-foreground">
                  Keep your account password secure.
                </p>
              </div>
              <button className="rounded-lg border border-border px-4 py-2 text-sm">
                Change
              </button>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="font-medium">Two-factor authentication</p>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of account protection.
                </p>
              </div>
              <button className="rounded-lg border border-border px-4 py-2 text-sm">
                Set up
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Account Status</h2>

          <div className="mt-4 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span>Account active</span>
          </div>
        </section>
      </div>
    </main>
  )
}
