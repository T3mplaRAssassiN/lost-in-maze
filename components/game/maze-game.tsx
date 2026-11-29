'use client'

import '@/app/game.css'
import { useEffect, useState } from 'react'
import { saveProgress } from '@/app/actions/save'
import { GAME_MARKUP } from './markup'
import { PlayerBar, type SaveStatus } from './player-bar'

type SaveData = { stars: Record<string, number>; prefs: Record<string, unknown> }

declare global {
  interface Window {
    __MAZE_SAVE__?: SaveData
    __mazeSave?: () => void
    __mazeState?: { progress: { stars: Record<string, number> }; prefs: Record<string, unknown> }
    __mazeBooted?: boolean
  }
}

export function MazeGame({ username, initialSave }: { username: string; initialSave: SaveData }) {
  const [status, setStatus] = useState<SaveStatus>('saved')

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined

    window.__mazeSave = () => {
      setStatus('saving')
      clearTimeout(timer)
      timer = setTimeout(async () => {
        try {
          await saveProgress(window.__mazeState ?? {})
          setStatus('saved')
        } catch {
          setStatus('error')
        }
      }, 400)
    }

    // The game script is a self-running bundle; boot it only once per page load.
    if (!window.__mazeBooted) {
      window.__mazeBooted = true
      window.__MAZE_SAVE__ = initialSave
      const script = document.createElement('script')
      script.src = '/game/maze.js'
      document.body.appendChild(script)
    }

    return () => clearTimeout(timer)
  }, [initialSave])

  return (
    <div className="maze-root">
      <div className="flex w-full max-w-[640px] flex-col gap-3">
        <PlayerBar username={username} status={status} />
        <div dangerouslySetInnerHTML={{ __html: GAME_MARKUP }} />
      </div>
    </div>
  )
}
