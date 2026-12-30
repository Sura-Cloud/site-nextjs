import GameList from '../game-list'
import { games } from '@/lib/games'

export const metadata = { title: 'How it works' }

export default function About() {
  return (
    <div className="wrap text">
      <h1>Borrow a game, bring it back</h1>
      <p>Pick a game, write to us and collect it on Thursday evening. Keep it for two weeks. Lending is free.</p>
      <p>Lost a piece? Tell us. We have a drawer full of spare ones, and yours probably fits.</p>
      <h2>Everything on the shelf</h2>
      <GameList games={games} />
      <h2>For developers</h2>
      <p>
        The same shelf is available as data: <a href="/api/games?players=4&minutes=60"><code>/api/games?players=4&amp;minutes=60</code></a>
      </p>
    </div>
  )
}
