import LeadForm from './LeadForm'

export default function CityPage({ city, areas, situations, testimonial, marketInfo }) {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/city${city}/1920/600')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-300 font-semibold text-sm uppercase tracking-wider mb-3">Cash Home Buyer — {city}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Sell Your House Fast<br />in <span className="text-brand-300">{city}</span></h1>
            <p className="text-white/70 text-lg mb-6 leading-relaxed">Get a fair cash offer for your {city} property in 24 hours. No fees, no chains, completion in as little as 7 days.</p>
            <a href="tel:01414590103" className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3.5 rounded-lg font-bold hover:bg-gray-100 transition">
              📞 Call Free: 0141 459 0103
            </a>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
            <p className="text-white/50 text-sm mb-5">No obligation. {city} properties only.</p>
            <LeadForm source={`city-${city.toLowerCase()}`} dark={true} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">We Buy Houses Across All of {city}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            {areas.map(a => (
              <div key={a} className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-700 font-medium">{a}</div>
            ))}
          </div>
          <p className="text-gray-500 leading-relaxed mb-6">Any property type. Any condition. Flats, houses, tenements, ex-council properties — we buy them all in {city} and the surrounding area.</p>

          {marketInfo && (
            <div className="bg-brand-50 border border-brand-100 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-brand-800 mb-2">{city} Property Market</h3>
              <p className="text-brand-700 text-sm leading-relaxed">{marketInfo}</p>
            </div>
          )}

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-12">Why {city} Homeowners Choose Us</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-900 text-white"><th className="p-3 text-left">Feature</th><th className="p-3 text-center bg-brand-600">Scot Cash Homes</th><th className="p-3 text-center">Estate Agent</th></tr></thead>
              <tbody>
                {[
                  ['Time to sell', '7-14 days', '3-6 months'],
                  ['Fees', '£0', '£3,000-£8,000'],
                  ['Home Report', 'Not needed', '£500-£700'],
                  ['Viewings', 'None', 'Dozens'],
                  ['Certainty', '100% guaranteed', '1 in 3 fall through'],
                  ['Solicitor', 'We pay', 'You pay (£1,000+)'],
                ].map(([f, us, them], i) => (
                  <tr key={f} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-3 font-medium text-gray-700">{f}</td>
                    <td className="p-3 text-center text-brand-600 font-semibold">{us}</td>
                    <td className="p-3 text-center text-gray-400">{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {situations && situations.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-12">Situations We Help With in {city}</h2>
              <div className="space-y-3">
                {situations.map(s => (
                  <div key={s.title} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                    <p className="text-gray-500 text-sm">{s.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {testimonial && (
            <div className="bg-brand-50 border border-brand-100 rounded-xl p-8 mt-12">
              <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}</div>
              <p className="text-gray-700 italic mb-3">&ldquo;{testimonial.text}&rdquo;</p>
              <p className="font-semibold text-gray-900">{testimonial.name}, {city}</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-brand-600">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to sell your {city} home?</h2>
          <p className="text-white/70 mb-6">Free cash offer in 24 hours. Zero fees. Call now or scroll up to fill in the form.</p>
          <a href="tel:01414590103" className="inline-flex bg-white text-brand-700 px-8 py-4 rounded-lg font-bold text-base hover:bg-gray-100 transition">
            📞 Call Free: 0141 459 0103
          </a>
        </div>
      </section>
    </>
  )
}
