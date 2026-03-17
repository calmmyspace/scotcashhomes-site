import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Kilmarnock — Cash Offer in 24 Hours', description: 'Sell your Kilmarnock house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Kilmarnock in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Kilmarnock" areas={['Town Centre','Riccarton','Bonnyton','Onthank','Bellfield','New Farm Loch','Crosshouse','Hurlford','Shortlees','Howard Park']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Linda M.', text: 'Inherited my aunt\'s house in Bonnyton. It needed a new roof and rewiring. No estate agent would list it without repairs. Scot Cash Homes bought it as-is in 11 days.' }}
    marketInfo="Kilmarnock average house price is around £100,000-£130,000. As East Ayrshire's main town, the market has a mix of traditional sandstone properties and ex-council housing. Traditional sales can take 4-6 months. A cash sale gives you certainty and speed."
  />
}
