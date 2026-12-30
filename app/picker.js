'use client'

import { useRef, useState } from 'react'
import GameList from './game-list'
import { MAX_PLAYERS } from '@/lib/games'

const times = [
  { minutes: 20, label: '20 minutes' },
  { minutes: 45, label: '45 minutes' },
  { minutes: 60, label: 'An hour' },
  { minutes: 120, label: 'All evening' },
]

export default function Picker({ start, firstGames }) {
  const [choice, setChoice] = useState(start)
  const [games, setGames] = useState(firstGames)
  const [failed, setFailed] = useState(false)
  const last = useRef(0)

  async function choose(change) {
    const next = { ...choice, ...change }
    setChoice(next)
    const turn = ++last.current
    try {
      const response = await fetch(`/api/games?${new URLSearchParams(next)}`)
      if (!response.ok) throw new Error(`The API answered ${response.status}`)
      const found = (await response.json()).games
      // Only the last choice counts, even if an older answer arrives after it.
      if (turn !== last.current) return
      setGames(found)
      setFailed(false)
    } catch (error) {
      console.error(error)
      if (turn === last.current) setFailed(true)
    }
  }

  return (
    <>
      <section className="felt">
        <div className="wrap">
          <h1>Who’s at the table?</h1>
          <fieldset className="pawns">
            <legend>Players</legend>
            {Array.from({ length: MAX_PLAYERS }, (_, i) => i + 1).map((n) => (
              <label key={n} className={n <= choice.players ? 'pawn in' : 'pawn'}>
                <input type="radio" name="players" checked={choice.players === n} onChange={() => choose({ players: n })} />
                <svg viewBox="0 0 40 56" aria-hidden="true">
                  <path d="M20 3a10 10 0 0 1 6 18c1 9 4 15 9 20 2 2 2 5 2 8v4H3v-4c0-3 0-6 2-8 5-5 8-11 9-20a10 10 0 0 1 6-18z" />
                </svg>
                <span>{n}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="times">
            <legend>Time to play</legend>
            {times.map(({ minutes, label }) => (
              <label key={minutes}>
                <input type="radio" name="minutes" checked={choice.minutes === minutes} onChange={() => choose({ minutes })} />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </section>
      <section className="wrap results">
        <h2 aria-live="polite">{failed ? 'Could not look on the shelf' : summary(games.length)}</h2>
        {failed ? (
          <p><button type="button" onClick={() => choose({})}>Try again</button></p>
        ) : games.length > 0 ? (
          <GameList games={games} />
        ) : (
          <p>Add some time or change the number of players.</p>
        )}
      </section>
    </>
  )
}

const summary = (n) => (n === 0 ? 'No game fits' : n === 1 ? 'One game fits' : `${n} games fit`)
