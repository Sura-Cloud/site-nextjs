import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="wrap text">
      <h1>This piece is missing</h1>
      <p>There is no page at this address. <Link href="/">Find a game</Link>.</p>
    </div>
  )
}
