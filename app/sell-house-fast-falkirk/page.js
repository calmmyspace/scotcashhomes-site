import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Falkirk — Cash Offer in 24 Hours', description: 'Sell your Falkirk house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Falkirk in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Falkirk" areas={['Camelon','Grahamston','Hallglen','Bantaskine','Callendar Park','Bainsford','Tamfourhill','Laurieston','Polmont','Stenhousemuir']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Stuart D.', text: 'Had a flat in Camelon that needed too much work for estate agents to touch. Scot Cash Homes gave me a fair offer and completed in 9 days. No hassle at all.' }}
    marketInfo="Falkirk average house price is around £140,000-£160,000. Centrally located between Glasgow and Edinburgh, the Falkirk property market is steady but traditional sales still take 3-6 months with chains, viewings, and uncertainty. A cash sale eliminates all of this."
  />
}
