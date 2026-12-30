import { notFound } from 'next/navigation'
import { games, playersText } from '@/lib/games'

// Every game's page is made in the build. Any other address is a 404.
export const dynamicParams = false
export const generateStaticParams = () => games.map(({ id }) => ({ id }))

const find = async (params) => {
  const { id } = await params
  return games.find((game) => game.id === id) ?? notFound()
}

export async function generateMetadata({ params }) {
  const game = await find(params)
  return { title: game.name, description: game.about }
}

export default async function GamePage({ params }) {
  const game = await find(params)
  return (
    <article className={`box ${game.color}`}>
      <div className="wrap">
        <h1>{game.name}</h1>
        <p>{game.about}</p>
        <p className="facts">{playersText(game)}, about {game.minutes} minutes</p>
        <a className="button" href={`mailto:hello@example.com?subject=${encodeURIComponent(`Borrow ${game.name}`)}`}>Borrow this game</a>
      </div>
    </article>
  )
}
