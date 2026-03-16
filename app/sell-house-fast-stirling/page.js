import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Stirling — Cash Offer in 24 Hours', description: 'Sell your Stirling property fast for cash. No fees, no chains, any condition. Cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Stirling" areas={['City Centre — Top of the Town, Riverside','Raploch, St Ninians, Cambusbarron','Bridge of Allan, Dunblane','Bannockburn, Cowie, Plean, Fallin','Alloa, Clackmannanshire','Tillicoultry, Dollar, Alva']}
    testimonial={{ name: 'Linda K.', text: 'Needed to sell my 2-bed in Raploch quickly. The area reputation made it hard through agents. Scot Cash Homes didn\'t care about postcodes — just made a fair offer.' }}
  />
}
