import Link from 'next/link'
import { playersText } from '@/lib/games'

export default function GameList({ games }) {
  return (
    <ul className="shelf">
      {games.map((game) => (
        <li key={game.id} className={game.color}>
          <Link href={`/games/${game.id}`}>{game.name}</Link>
          <span>{playersText(game)}, {game.minutes} minutes</span>
        </li>
      ))}
    </ul>
  )
}
