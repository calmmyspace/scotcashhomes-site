import './globals.css'
import Nav from './components/Nav'
import Footer from './components/Footer'

export const metadata = {
  title: { default: 'Scot Cash Homes — Sell Your House Fast in Scotland', template: '%s | Scot Cash Homes' },
  description: 'Sell your house fast in Scotland for cash. No fees, no chains, completion in 7 days. We buy any house, any condition. Free cash offer in 24 hours.',
  keywords: 'sell house fast scotland, cash house buyer scotland, we buy any house scotland, quick house sale scotland, sell my house fast glasgow, sell house fast edinburgh',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
