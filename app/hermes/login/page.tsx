'use client'
import { useEffect, useState } from 'react'
export default function OwnerLogin() {
  const [method, setMethod] = useState('totp'),
    [email, setEmail] = useState(''),
    [credential, setCredential] = useState(''),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('error') === 'google') {
      setError('Google sign-in failed or this account is not authorized. Try again or use another login method.')
      window.history.replaceState(null, '', '/coneale/login')
    }
  }, [])
  return (
    <main className="min-h-dvh w-full bg-black px-4 py-10 text-[#999999] sm:px-6 sm:py-16" style={{ fontFamily: 'Inter, Geist, system-ui, sans-serif', colorScheme: 'dark' }}>
      <div className="mx-auto w-full max-w-[472px]">
      <div className="mb-8 flex items-center gap-3 text-xl font-medium text-white"><span aria-hidden="true" className="grid size-8 place-items-center rounded-[10px] border border-[#e5e7eb]/15 text-lg">C</span> Coneale</div>
      <p className="mb-3 text-xs uppercase tracking-wider">Private identity</p>
      <h1 className="mb-4 text-[40px] leading-[1.15] font-bold tracking-[-1.9px] text-white">Sign in to Coneale<span className="block text-[#999999]">Your private identity.</span></h1>
      <p className="mb-6 text-sm">Private owner access</p>
      <div className="rounded-[16px] border border-[#e5e7eb]/15 bg-[#212121] p-5">
      <a
        className="mb-4 block rounded-[7px] border border-[#e5e7eb]/15 bg-[#292929] p-3 text-center text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-[#0075ff]"
        href="/api/hermes/google"
      >
        Continue with Google
      </a>
      <div className="mb-4 grid grid-cols-2 gap-2">
        <button
          className={`min-h-11 rounded-[7px] border border-[#e5e7eb]/15 p-2 text-sm font-medium text-white ${method === 'totp' ? 'bg-[#333333]' : 'bg-[#292929]'}`} aria-pressed={method === 'totp'}
          onClick={() => {
            setMethod('totp')
            setCredential('')
          }}
        >
          Authenticator code
        </button>
        <button
          className={`min-h-11 rounded-[7px] border border-[#e5e7eb]/15 p-2 text-sm font-medium text-white ${method === 'password' ? 'bg-[#333333]' : 'bg-[#292929]'}`} aria-pressed={method === 'password'}
          onClick={() => {
            setMethod('password')
            setCredential('')
          }}
        >
          Email and password
        </button>
      </div>
      <form
        className="flex flex-col gap-4"
        onSubmit={async e => {
          e.preventDefault()
          setBusy(true)
          setError('')
          try {
            const r = await fetch('/api/hermes/auth', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ method, email, credential })
            })
            if (!r.ok) {
              const result = await r.json()
              throw new Error(result.error || 'Sign in failed')
            }
            window.location.replace('/coneale')
          } catch (e) {
            setError(e instanceof Error ? e.message : 'Sign in failed')
          } finally {
            setBusy(false)
          }
        }}
      >
        {method === 'password' && (
          <input
            className="min-h-12 w-full rounded-[7px] border border-[#e5e7eb]/15 bg-[#292929] p-3 text-base text-white placeholder:text-[#999999] focus-visible:outline-2 focus-visible:outline-[#0075ff]"
            aria-label="Email"
            placeholder="Owner email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        )}
        <input
          className="min-h-12 w-full rounded-[7px] border border-[#e5e7eb]/15 bg-[#292929] p-3 text-base text-white placeholder:text-[#999999] focus-visible:outline-2 focus-visible:outline-[#0075ff]"
          aria-label={method === 'totp' ? 'Authenticator code' : 'Password'}
          type={method === 'totp' ? 'text' : 'password'}
          inputMode={method === 'totp' ? 'numeric' : undefined}
          autoComplete={
            method === 'totp' ? 'one-time-code' : 'current-password'
          }
          placeholder={method === 'totp' ? '6-digit code' : 'Password'}
          value={credential}
          maxLength={method === 'totp' ? 6 : 1024}
          pattern={method === 'totp' ? '[0-9]{6}' : undefined}
          onChange={e => setCredential(method === 'totp' ? e.target.value.replace(/[^0-9]/g, '') : e.target.value)}
          required
        />
        {error && (
          <p role="alert" className="rounded-[10px] border border-[#e5e7eb]/15 bg-[#292929] p-3 text-sm text-white">
            {error}
          </p>
        )}
        <button
          className="min-h-11 rounded-[7px] bg-[#0075ff] p-3 text-sm font-medium text-white disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#0075ff]"
          disabled={busy}
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      </div>
      <p className="mt-6 text-xs">Private owner access · Credentials stay with Coneale.</p>
      </div>
    </main>
  )
}
