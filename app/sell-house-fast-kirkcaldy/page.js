import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Kirkcaldy — Cash Offer in 24 Hours', description: 'Sell your Kirkcaldy house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Kirkcaldy in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Kirkcaldy" areas={['Town Centre','Pathhead','Gallatown','Sinclairtown','Dysart','Linktown','Templehall','Dunnikier','Hayfield','Raith','Kinghorn','Burntisland']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Margaret P.', text: 'Had a tenanted flat in Sinclairtown that I wanted rid of. Didn\'t want to evict the tenants. Scot Cash Homes bought it with the tenants still in place. Smooth and fair.' }}
    marketInfo="Kirkcaldy average house price is around £100,000-£130,000. Fife's largest town has seen regeneration but traditional property sales still face delays — mortgage issues, chains, and Home Report costs. A cash sale gives you a guaranteed completion in as little as 7 days."
  />
}
