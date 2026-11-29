import { jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export type StarMap = Record<string, number>
export type GamePrefs = { sfx: boolean; music: boolean; hero: 'boy' | 'girl' }

export const gameSave = pgTable('game_save', {
  userId: text('userId').primaryKey(),
  stars: jsonb('stars').$type<StarMap>().notNull().default({}),
  prefs: jsonb('prefs').$type<Partial<GamePrefs>>().notNull().default({}),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
