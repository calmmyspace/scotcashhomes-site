import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Sell an Inherited House in Scotland — Fast Cash Sale', description: 'Inherited a property you don\'t want? We buy inherited houses in any condition across Scotland. Cash offer in 24 hours. Zero fees.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800">
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-brand-300 font-semibold text-sm uppercase tracking-wider mb-3">Inherited Property</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Inherited a house<br />you <span className="text-brand-300">can&apos;t maintain?</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">We buy inherited properties across Scotland in any condition. No clearance, no repairs, no Home Report. Cash in your bank in 7-14 days.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ Probate/confirmation properties accepted</li>
            <li>✓ Buy with contents included — no clearance needed</li>
            <li>✓ Any condition — even derelict</li>
            <li>✓ Multiple beneficiaries? We handle it</li>
            <li>✓ Stop paying council tax, insurance & maintenance</li>
          </ul>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
          <p className="text-white/50 text-sm mb-5">Inherited property? We&apos;ll take it from here.</p>
          <LeadForm source="inherited-property" dark={true} />
        </div>
      </div>
    </section>
    <section className="py-16 bg-white max-w-4xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Sell an Inherited Property to Us?</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm"><thead><tr className="bg-gray-900 text-white"><th className="p-3 text-left">Cost</th><th className="p-3 text-center bg-brand-600">Scot Cash Homes</th><th className="p-3 text-center">Traditional Sale</th></tr></thead>
        <tbody>
          {[['House clearance','Not needed (buy with contents)','£500-£2,000'],['Repairs','Not needed (buy as-is)','£5,000-£30,000'],['Home Report','Not needed','£600'],['Agent fees','£0','£2,000-£6,000'],['Solicitor','We pay','£1,000-£1,500'],['Time','7-14 days','3-9 months']].map(([f,us,them],i) => (
            <tr key={f} className={i%2===0?'bg-white':'bg-gray-50'}><td className="p-3 font-medium text-gray-700">{f}</td><td className="p-3 text-center text-brand-600 font-semibold">{us}</td><td className="p-3 text-center text-gray-400">{them}</td></tr>
          ))}
        </tbody></table>
      </div>
      <div className="bg-brand-50 border border-brand-100 rounded-xl p-8">
        <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,i)=><span key={i} className="text-yellow-400">★</span>)}</div>
        <p className="text-gray-700 italic mb-3">&ldquo;Dad passed and left the family home in Coatbridge. Three of us inheriting, all in different cities. Scot Cash Homes offered a fair price, we split it three ways, completed in 14 days.&rdquo;</p>
        <p className="font-semibold text-gray-900">Alison T., Glasgow</p>
      </div>
    </section>
  </>)
}
