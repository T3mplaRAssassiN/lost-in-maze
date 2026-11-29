'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

type Mode = 'sign-in' | 'sign-up'

const USERNAME_RE = /^[\p{L}\p{N}_.]{3,20}$/u

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const name = username.trim()

    if (!USERNAME_RE.test(name)) {
      setError('نام کاربری باید ۳ تا ۲۰ حرف باشد (حروف، عدد، _ یا .)')
      return
    }
    if (password.length < 8) {
      setError('رمز عبور باید حداقل ۸ کاراکتر باشد')
      return
    }

    setLoading(true)
    const result = isSignUp
      ? await authClient.signUp.email({
          // Players sign up with a username only; a private placeholder email satisfies the account model.
          email: `p_${crypto.randomUUID().replace(/-/g, '')}@players.invalid`,
          password,
          name,
          username: name,
        })
      : await authClient.signIn.username({ username: name, password })
    setLoading(false)

    if (result.error) {
      const code = result.error.code ?? ''
      if (isSignUp && /USERNAME.*TAKEN|ALREADY_EXISTS/i.test(code)) {
        setError('این نام کاربری قبلاً گرفته شده است')
      } else if (isSignUp) {
        setError('ساخت حساب انجام نشد. دوباره تلاش کن.')
      } else {
        setError('نام کاربری یا رمز عبور اشتباه است')
      }
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#faf7f0] px-4 py-10 text-[#1c1b19]">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div aria-hidden="true" className="grid size-14 grid-cols-3 gap-0.5 rounded-xl border-2 border-[#1c1b19] p-1.5">
            {[1, 1, 0, 0, 1, 0, 1, 1, 2].map((c, i) => (
              <span key={i} className={c === 2 ? 'rounded-sm bg-[#2a9d8f]' : c === 1 ? 'rounded-sm bg-[#1c1b19]' : ''} />
            ))}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">هزارتو</h1>
          <p className="text-sm text-[#6f6a60]">
            {isSignUp ? 'یک نام کاربری بساز تا پیشرفتت ذخیره شود' : 'وارد شو و بازی را از همان‌جا ادامه بده'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl border-2 border-[#1c1b19] bg-white/60 p-5" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="username" className="text-sm font-semibold">نام کاربری</label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="rounded-lg border-2 border-[#1c1b19] bg-[#faf7f0] px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[#e4572e] focus-visible:ring-offset-2"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-semibold">رمز عبور</label>
            <input
              id="password"
              name="password"
              type="password"
              dir="ltr"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border-2 border-[#1c1b19] bg-[#faf7f0] px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[#e4572e] focus-visible:ring-offset-2"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-[#e4572e]/10 px-3 py-2 text-sm text-[#b23a17]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg border-2 border-[#1c1b19] bg-[#1c1b19] px-4 py-2.5 font-bold text-[#faf7f0] transition-colors hover:bg-[#33312d] disabled:opacity-50"
          >
            {loading ? 'لطفاً صبر کن...' : isSignUp ? 'ساخت حساب و شروع بازی' : 'ورود'}
          </button>
        </form>

        <p className="text-center text-sm text-[#6f6a60]">
          {isSignUp ? 'قبلاً حساب ساختی؟ ' : 'حساب نداری؟ '}
          <Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-bold text-[#1c1b19] underline underline-offset-4">
            {isSignUp ? 'ورود' : 'ثبت‌نام'}
          </Link>
        </p>
      </div>
    </main>
  )
}
