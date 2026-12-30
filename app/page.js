import Picker from './picker'
import { findGames } from '@/lib/games'

const start = { players: 4, minutes: 60 }

export default function Home() {
  // The first answer comes with the page; the picker asks the API for the next ones.
  return <Picker start={start} firstGames={findGames(start)} />
}
