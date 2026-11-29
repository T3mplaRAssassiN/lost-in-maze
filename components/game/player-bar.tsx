'use client'

import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

export type SaveStatus = 'saved' | 'saving' | 'error'

const STATUS_TEXT: Record<SaveStatus, string> = {
  saved: 'ذخیره شد',
  saving: 'در حال ذخیره...',
  error: 'خطا در ذخیره',
}

export function PlayerBar({ username, status }: { username: string; status: SaveStatus }) {
  const [leaving, setLeaving] = useState(false)

  async function handleSignOut() {
    setLeaving(true)
    await authClient.signOut()
    window.location.href = '/sign-in'
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border-2 border-[var(--ink)] bg-[#f3eee2] px-3 py-2">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-extrabold text-[var(--paper)]"
        >
          {username.slice(0, 1).toUpperCase()}
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-xs text-[var(--muted)]">بازیکن</span>
          <span className="font-extrabold">{username}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span
          role="status"
          className={`flex items-center gap-1.5 text-sm ${status === 'error' ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}`}
        >
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${
              status === 'saved' ? 'bg-[var(--goal)]' : status === 'saving' ? 'animate-pulse bg-[#f2b705]' : 'bg-[var(--accent)]'
            }`}
          />
          {STATUS_TEXT[status]}
        </span>
        <button type="button" onClick={handleSignOut} disabled={leaving}>
          خروج
        </button>
      </div>
    </div>
  )
}
