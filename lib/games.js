// The library. To add a game, copy one and change it: its page and the API follow.
export const games = [
  { id: 'harbour-lights', name: 'Harbour Lights', players: [2, 4], minutes: 30, color: 'blue', about: 'Bring your boats home before the fog closes the harbour. Quick to explain, hard to put down.' },
  { id: 'the-last-loaf', name: 'The Last Loaf', players: [3, 6], minutes: 20, color: 'yellow', about: 'Everyone is a baker and everyone is lying about the flour. Loud, short and better with friends.' },
  { id: 'moss', name: 'Moss', players: [1, 2], minutes: 45, color: 'green', about: 'Cover a wall, one tile at a time. A quiet game that also works alone.' },
  { id: 'night-train', name: 'Night Train', players: [2, 5], minutes: 90, color: 'red', about: 'Build a line across the mountains before the snow. For an evening with nowhere to be.' },
  { id: 'paper-kingdoms', name: 'Paper Kingdoms', players: [3, 5], minutes: 60, color: 'blue', about: 'Draw your own map, then find out who else drew a river there.' },
  { id: 'hush', name: 'Hush', players: [4, 6], minutes: 15, color: 'red', about: 'Agree on a plan without saying a word. Somebody always laughs.' },
  { id: 'orchard-row', name: 'Orchard Row', players: [1, 4], minutes: 40, color: 'green', about: 'Plant, wait, pick. The one we lend to people who say they do not like board games.' },
]

export const MAX_PLAYERS = 6

// The games that fit this many players and this much time. Leave one out to not filter by it.
export const findGames = ({ players, minutes } = {}) =>
  games.filter(
    (game) =>
      (players === undefined || (players >= game.players[0] && players <= game.players[1])) &&
      (minutes === undefined || game.minutes <= minutes),
  )

export const playersText = ({ players: [min, max] }) => `${min} to ${max} players`
