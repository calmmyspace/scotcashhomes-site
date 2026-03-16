import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Edinburgh — Cash Offer in 24 Hours', description: 'Sell your Edinburgh property fast for cash. No fees, no chains, completion in 7 days. We buy any house or flat in Edinburgh. Free cash offer.' }
export default function Page() {
  return <CityPage city="Edinburgh" areas={['Old Town & New Town','Leith, Newhaven, Trinity','Morningside, Bruntsfield, Marchmont','Portobello, Joppa, Craigentinny','Gorgie, Dalry, Corstorphine','Musselburgh, Livingston, Dalkeith']}
    situations={[
      { title: 'Tenement flat with shared repairs?', desc: 'We buy flats with outstanding common repair obligations. Many Edinburgh owners face five-figure repair bills — sell to us instead.' },
      { title: 'Listed building restrictions?', desc: 'We understand the costs of listed properties. These are factored into our offer, not used to negotiate last-minute.' },
      { title: 'HMO property?', desc: 'We buy HMO-licensed properties with or without tenants.' },
    ]}
    testimonial={{ name: 'Sophie L.', text: 'My Marchmont flat had been on the market for 4 months. Scot Cash Homes completed in 12 days. I relocated for my new job on time.' }}
    marketInfo="Edinburgh has high property values but selling through agents means Home Report costs (£600+), solicitor fees (£1,200+), and commission (£3,000-£6,000). Our cash offer accounts for these savings."
  />
}
