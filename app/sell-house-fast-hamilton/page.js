import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Hamilton — Cash Offer in 24 Hours', description: 'Sell your Hamilton house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Hamilton in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Hamilton" areas={['Town Centre','Burnbank','Whitehill','Ferniegair','Hillhouse','Udston','Silvertonhill','Low Waters','Auchingramont','Peacock Cross','Chantinghall']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'Graeme H.', text: 'Divorce meant we needed a quick sale of the family home in Whitehill. Scot Cash Homes were sensitive to the situation and completed in 13 days. Both of us got our share and moved on.' }}
    marketInfo="Hamilton average house price is around £130,000-£160,000. As South Lanarkshire's main town, Hamilton has a strong property market but traditional sales still face the usual delays — chains, mortgage approvals, and viewings. A cash sale removes all of that."
  />
}
