import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Aberdeen — Cash Offer in 24 Hours', description: 'Sell your Aberdeen house fast for cash. We understand the oil market impact. No fees, any condition. Cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Aberdeen" areas={['City Centre — Union Street, Rosemount','West End — Mannofield, Cults, Milltimber','Torry, Kincorth, Nigg, Cove Bay','Bridge of Don, Dyce, Bucksburn','Westhill, Inverurie, Stonehaven','Portlethen, Ellon, Banchory']}
    situations={[
      { title: 'Negative equity?', desc: 'We work with your lender to negotiate a short sale. Walk away clean without bankruptcy.' },
      { title: 'Oil industry relocation?', desc: 'Need to move fast for a contract? We complete on your timeline — even offshore rotation schedules.' },
      { title: 'Granite building with high maintenance?', desc: 'We buy traditional Aberdeen granite properties regardless of condition or repair costs.' },
    ]}
    testimonial={{ name: 'Neil R.', text: 'Oil crash meant I was £30K in negative equity. No agent would touch it. Scot Cash Homes worked with my lender and I was free in 3 weeks.' }}
    marketInfo="Aberdeen's market has faced unique challenges since the oil downturn. Many homeowners are stuck with properties worth less than they paid. We understand this market and make fair offers based on current realistic values."
  />
}
