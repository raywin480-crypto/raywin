"use client"

import { useState } from "react"

export function AuthPanel() {
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!email || !password || (mode === "signup" && !name)) {
      setMessage("Please fill in all required fields.")
      return
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.")
      return
    }

    if (mode === "signup") {
      setMessage(`Account created for ${name}.`)
    } else {
      setMessage("Login successful.")
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

          <h1 className="text-3xl font-bold text-center">
            Raywin
          </h1>

          <p className="text-center text-slate-400 mt-2 mb-6">
            {mode === "login"
              ? "Sign in to your account"
              : "Create your Raywin account"}
          </p>

          <div className="grid grid-cols-2 gap-2 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("login")
                setMessage("")
              }}
              className={`rounded-lg py-2 font-semibold ${
                mode === "login"
                  ? "bg-blue-600"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("signup")
                setMessage("")
              }}
              className={`rounded-lg py-2 font-semibold ${
                mode === "signup"
                  ? "bg-blue-600"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {mode === "signup" && (
              <div>
                <label className="block text-sm text-slate-400 mb-1">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
            >
              {mode === "login" ? "Login" : "Create Account"}
            </button>

          </form>

          {message && (
            <div className="mt-5 rounded-lg bg-slate-800 p-4 text-sm text-slate-300">
              {message}
            </div>
          )}

          <p className="text-center text-xs text-slate-500 mt-6">
            Secure account access
          </p>

        </div>

      </div>
    </main>
  )
}
