import { findGames } from '@/lib/games'

// GET /api/games?players=4&minutes=60
export function GET(request) {
  const { searchParams } = new URL(request.url)
  const filter = {}
  for (const name of ['players', 'minutes']) {
    const value = searchParams.get(name)
    if (value === null) continue
    if (!/^[1-9]\d{0,3}$/.test(value)) {
      return Response.json({ error: `"${name}" must be a whole number above zero` }, { status: 400 })
    }
    filter[name] = Number(value)
  }
  return Response.json({ games: findGames(filter) })
}
