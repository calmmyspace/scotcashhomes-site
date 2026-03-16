import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Inverness & Highlands — Cash Offer', description: 'Sell your Inverness or Highland property fast for cash. We buy remote properties, rural homes, and anything other agents won\'t touch.' }
export default function Page() {
  return <CityPage city="Inverness" areas={['City centre, Crown, Merkinch, Culloden','Black Isle — Fortrose, Cromarty','Dingwall, Alness, Invergordon, Tain','Nairn & Moray coast','Fort William & Lochaber','Aviemore & Badenoch','Remote & rural Highland properties']}
    situations={[
      { title: 'Remote property no agent will list?', desc: 'We buy rural properties that mainstream agents refuse to take on.' },
      { title: 'Holiday let exit?', desc: 'We buy furnished holiday properties — licence and bookings not required.' },
      { title: 'Croft house or agricultural tie?', desc: 'We understand Highland title complexities and buy properties with restrictions.' },
    ]}
    testimonial={{ name: 'Fiona H.', text: 'Property on outskirts of Inverness with no mains drainage. Two agents refused to list it. Scot Cash Homes offered £95K and completed in 11 days.' }}
    marketInfo="Highland properties can take significantly longer to sell through traditional channels. Fewer buyers, longer distances, and a smaller agent pool all slow things down. We cover the entire Highlands."
  />
}
