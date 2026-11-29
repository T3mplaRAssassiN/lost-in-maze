'use server'

import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { gameSave, type GamePrefs, type StarMap } from '@/lib/db/schema'

const MAX_LEVELS = 200

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

function cleanStars(input: unknown): StarMap {
  const out: StarMap = {}
  if (!input || typeof input !== 'object') return out
  for (const [key, value] of Object.entries(input)) {
    const idx = Number(key)
    const stars = Number(value)
    if (!Number.isInteger(idx) || idx < 0 || idx >= MAX_LEVELS) continue
    if (!Number.isInteger(stars) || stars < 1 || stars > 3) continue
    out[String(idx)] = stars
  }
  return out
}

function cleanPrefs(input: unknown): Partial<GamePrefs> {
  if (!input || typeof input !== 'object') return {}
  const p = input as Record<string, unknown>
  const out: Partial<GamePrefs> = {}
  if (typeof p.sfx === 'boolean') out.sfx = p.sfx
  if (typeof p.music === 'boolean') out.music = p.music
  if (p.hero === 'boy' || p.hero === 'girl') out.hero = p.hero
  return out
}

export async function loadSave() {
  const userId = await getUserId()
  const [row] = await db.select().from(gameSave).where(eq(gameSave.userId, userId))
  return { stars: row?.stars ?? {}, prefs: row?.prefs ?? {} }
}

export async function saveProgress(input: { progress?: { stars?: unknown }; prefs?: unknown }) {
  const userId = await getUserId()
  const incoming = cleanStars(input?.progress?.stars)
  const prefs = cleanPrefs(input?.prefs)

  const [existing] = await db
    .select({ stars: gameSave.stars })
    .from(gameSave)
    .where(eq(gameSave.userId, userId))

  // Keep the best result per level so an older tab can never lower progress.
  const stars: StarMap = { ...(existing?.stars ?? {}) }
  for (const [k, v] of Object.entries(incoming)) stars[k] = Math.max(stars[k] ?? 0, v)

  await db
    .insert(gameSave)
    .values({ userId, stars, prefs, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: gameSave.userId,
      set: { stars, prefs, updatedAt: new Date() },
    })

  return { ok: true as const }
}
