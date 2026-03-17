import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Livingston — Cash Offer in 24 Hours', description: 'Sell your Livingston house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Livingston in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Livingston" areas={['Ladywell','Howden','Dedridge','Knightsridge','Murieston','Carmondean','Eliburn','Pumpherston','Deans','Bellsquarry','Adambrae','Mid Calder']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Kirsty W.', text: 'Needed to sell my Dedridge flat fast after redundancy. Estate agents said 4 months minimum. Scot Cash Homes completed in 10 days and I could focus on finding a new job without the stress.' }}
    marketInfo="Livingston average house price is around £150,000-£180,000. West Lothian's largest town sits between Edinburgh and Glasgow, making it popular with commuters. Despite good demand, traditional sales still take months. A cash sale gives you speed and certainty."
  />
}
