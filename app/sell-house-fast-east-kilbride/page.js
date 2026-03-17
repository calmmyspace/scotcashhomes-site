import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in East Kilbride — Cash Offer in 24 Hours', description: 'Sell your East Kilbride house fast for cash. No fees, no chains, completion in 7 days. We buy any house in East Kilbride in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="East Kilbride" areas={['Village','Westwood','East Mains','Murray','Calderwood','St Leonards','Nerston','Stewartfield','Hairmyres','Whitehills','Lindsayfield','Mossneuk']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Fiona C.', text: 'Relocating to England for work and couldn\'t wait months for an estate agent. Scot Cash Homes bought my Calderwood semi in 8 days. Money in my account before I started the new job.' }}
    marketInfo="East Kilbride average house price is around £140,000-£170,000. Scotland's largest new town has a diverse property market from original 1950s housing to modern Stewartfield builds. Traditional sales take 3-5 months. A cash sale completes in days, not months."
  />
}
