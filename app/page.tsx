import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { loadSave } from '@/app/actions/save'
import { MazeGame } from '@/components/game/maze-game'

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')

  const save = await loadSave()
  const user = session.user as typeof session.user & { displayUsername?: string | null; username?: string | null }
  const username = user.displayUsername || user.username || user.name

  return <MazeGame username={username} initialSave={save} />
}
