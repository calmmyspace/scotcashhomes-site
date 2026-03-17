import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Ayr — Cash Offer in 24 Hours', description: 'Sell your Ayr house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Ayr in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Ayr" areas={['Town Centre','Doonfoot','Alloway','Belmont','Forehill','Kincaidston','Lochside','Heathfield','Wallacetown','Whitletts','Newton-on-Ayr','Prestwick']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Alan R.', text: 'Mum\'s house in Doonfoot had been sitting empty for a year after she went into care. Scot Cash Homes bought it quickly, no repairs needed. The money went straight to funding her care.' }}
    marketInfo="Ayr average house price is around £130,000-£160,000. As South Ayrshire's main town, the coastal property market ranges from sought-after Alloway and Doonfoot to more affordable areas. Traditional sales can take 4-6 months. A cash sale completes in days."
  />
}
