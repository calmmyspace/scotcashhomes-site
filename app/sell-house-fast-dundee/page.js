import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Dundee — Cash Offer in 24 Hours', description: 'Sell your Dundee house fast for cash. No fees, no chains, completion in 7 days. Any condition, any area of Dundee.' }
export default function Page() {
  return <CityPage city="Dundee" areas={['City Centre — Overgate, Waterfront','West End — Perth Road, Blackness','Broughty Ferry, Barnhill, Monifieth','Lochee, Menzieshill, Charleston','Stobswell, Hilltown, Maryfield','Carnoustie, Arbroath, Forfar']}
    situations={[
      { title: 'Waterfront regeneration area?', desc: 'We buy properties in development zones — even if planning changes are affecting value.' },
      { title: 'Student let to offload?', desc: 'We buy tenanted properties near Dundee University without needing vacant possession.' },
    ]}
    testimonial={{ name: 'Craig M.', text: 'Flat in Stobswell on the market 5 months. Two viewings. No offers. Scot Cash Homes completed in 9 days.' }}
    marketInfo="Dundee is one of Scotland's most affordable property markets. We buy across all areas regardless of price bracket or condition."
  />
}
