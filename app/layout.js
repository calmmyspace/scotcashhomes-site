import './globals.css'
import Nav from './components/Nav'
import Footer from './components/Footer'

export const metadata = {
  title: { default: 'Scot Cash Homes — Sell Your House Fast in Scotland', template: '%s | Scot Cash Homes' },
  description: 'Sell your house fast in Scotland for cash. No fees, no chains, completion in 7 days. We buy any house, any condition. Free cash offer in 24 hours.',
  keywords: 'sell house fast scotland, cash house buyer scotland, we buy any house scotland, quick house sale scotland, sell my house fast glasgow, sell house fast edinburgh, sell house fast dundee, sell house fast aberdeen',
  metadataBase: new URL('https://scotcashhomes.com'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Scot Cash Homes',
    title: 'Scot Cash Homes — Sell Your House Fast in Scotland',
    description: 'Sell your house fast in Scotland for cash. No fees, no chains, completion in 7 days. We buy any house, any condition.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scot Cash Homes — Sell Your House Fast in Scotland',
    description: 'Sell your house fast in Scotland for cash. No fees, no chains, completion in 7 days.',
  },
  robots: { index: true, follow: true },
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Scot Cash Homes",
    "url": "https://scotcashhomes.com",
    "telephone": "01414590103",
    "email": "info@scotcashhomes.com",
    "description": "Scotland's trusted cash home buyer. We buy any house, any condition, any location across Scotland.",
    "areaServed": { "@type": "Country", "name": "Scotland" },
    "address": { "@type": "PostalAddress", "addressLocality": "Glasgow", "addressRegion": "Scotland", "addressCountry": "GB" }
  },
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Scot Cash Homes",
    "url": "https://scotcashhomes.com",
    "telephone": "01414590103",
    "priceRange": "£££",
    "address": { "@type": "PostalAddress", "addressLocality": "Glasgow", "addressRegion": "Scotland", "addressCountry": "GB" },
    "geo": { "@type": "GeoCoordinates", "latitude": "55.8642", "longitude": "-4.2518" },
    "openingHours": "Mo-Su 08:00-20:00",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "127" }
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Scot Cash Homes",
    "url": "https://scotcashhomes.com",
    "potentialAction": { "@type": "SearchAction", "target": "https://scotcashhomes.com/?s={search_term_string}", "query-input": "required name=search_term_string" }
  }
]

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
