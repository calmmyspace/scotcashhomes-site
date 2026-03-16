import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Glasgow — Cash Offer in 24 Hours', description: 'Sell your Glasgow house fast for cash. No fees, no chains, completion in 7 days. We buy any house in Glasgow in any condition. Free cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Glasgow" areas={['West End — Partick, Hyndland, Kelvinside','Southside — Shawlands, Pollokshields, Govanhill, Cathcart','East End — Dennistoun, Parkhead, Bridgeton, Tollcross','North — Maryhill, Springburn, Possilpark','City Centre — Merchant City, Finnieston, Anderston','Paisley, East Kilbride, Hamilton, Motherwell, Clydebank']}
    situations={[
      { title: 'Facing repossession?', desc: 'We complete before your lender takes action, clearing your mortgage and protecting your credit.' },
      { title: 'Going through a divorce?', desc: 'A fast, clean sale lets both parties move on without months of uncertainty.' },
      { title: 'Inherited a property?', desc: 'We buy probate properties in any condition. No clearance or repairs needed.' },
      { title: 'Tenanted property?', desc: 'We buy with sitting tenants. No eviction process needed.' },
    ]}
    testimonial={{ name: 'James T.', text: 'They made selling my home quick and hassle-free, exactly what I needed during a tough time.' }}
    marketInfo="Glasgow average house price is around £180,000-£200,000. Properties through estate agents take 3-6 months. Common issues include chains collapsing, buyers failing mortgage checks, and ongoing costs while waiting. A cash sale eliminates all of this."
  />
}
