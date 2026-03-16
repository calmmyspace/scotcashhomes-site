import CityPage from '../components/CityPage'
export const metadata = { title: 'Sell Your House Fast in Perth — Cash Offer in 24 Hours', description: 'Sell your Perth & Perthshire property fast for cash. Any condition, any location. Cash offer in 24 hours.' }
export default function Page() {
  return <CityPage city="Perth" areas={['North Muirton, Letham, Craigie, Tulloch','Scone, Luncarty, Almondbank','Kinross, Milnathort','Crieff, Pitlochry, Aberfeldy','Blairgowrie, Dunkeld','Rural Perthshire']}
    testimonial={{ name: 'Hamish D.', text: 'Beautiful cottage near Pitlochry but impossible to sell in winter. Scot Cash Homes completed in January when nobody else was buying.' }}
  />
}
