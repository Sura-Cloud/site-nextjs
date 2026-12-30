import '@fontsource-variable/rubik'
import Link from 'next/link'
import './globals.css'

export const metadata = {
  title: { default: 'Table Six', template: '%s | Table Six' },
  description: 'A neighbourhood library of board games. Tell us how many you are and we will find one.',
}

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="wrap">
          <Link className="name" href="/">Table Six</Link>
          <nav aria-label="Main">
            <Link href="/about">How it works</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="wrap">Table Six, a neighbourhood library of board games</footer>
      </body>
    </html>
  )
}
