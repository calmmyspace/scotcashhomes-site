import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Motherwell — Cash Offer in 24 Hours', description: 'Sell your Motherwell house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Motherwell in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Motherwell" areas={['Town Centre','Forgewood','North Motherwell','Airbles','Shields','Jerviston','Muirhouse','Carfin','Newarthill','Craigneuk','Wishaw','Bellshill']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Derek F.', text: 'Ex-council house in Forgewood that needed a new bathroom and kitchen. Estate agents said spend £15K first. Scot Cash Homes bought it as-is. Money in my bank in 12 days.' }}
    marketInfo="Motherwell average house price is around £110,000-£140,000. North Lanarkshire's main town has a high proportion of ex-council housing. Traditional sales for ex-council properties can be particularly slow. A cash buyer eliminates mortgage lender restrictions and surveys."
  />
}
