import LeadForm from './LeadForm'

export default function CityPage({ city, areas, situations, testimonial, marketInfo }) {
  return (
    <>
      <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Cash Home Buyer — {city}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Sell Your House Fast<br />in <span className="text-gradient-bright">{city}</span></h1>
            <p className="text-white/40 text-lg mb-6 leading-relaxed">Get a fair cash offer for your {city} property in 24 hours. No fees, no chains, completion in as little as 7 days.</p>
            <a href="tel:01414590103" className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-6 py-3.5 rounded-xl font-bold hover:from-indigo-400 hover:to-indigo-500 transition shadow-lg shadow-indigo-500/25">
              Call Free: 0141 459 0103
            </a>
          </div>
          <div className="glass-strong rounded-3xl p-8 gradient-border">
            <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
            <p className="text-white/30 text-sm mb-5">No obligation. {city} properties only.</p>
            <LeadForm source={`city-${city.toLowerCase()}`} dark={true} />
          </div>
        </div>
      </section>

      <section className="relative py-20" style={{background:'#080818'}}>
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">We Buy Houses Across All of {city}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            {areas.map(a => (
              <div key={a} className="card-3d rounded-xl px-4 py-3 text-sm text-white/60 font-medium">{a}</div>
            ))}
          </div>
          <p className="text-white/30 leading-relaxed mb-6">Any property type. Any condition. Flats, houses, tenements, ex-council properties — we buy them all in {city} and the surrounding area.</p>

          {marketInfo && (
            <div className="glass-strong rounded-2xl p-6 mb-8 gradient-border">
              <h3 className="font-bold text-indigo-300 mb-2">{city} Property Market</h3>
              <p className="text-white/40 text-sm leading-relaxed">{marketInfo}</p>
            </div>
          )}

          <h2 className="text-2xl font-bold text-white mb-4 mt-12">Why {city} Homeowners Choose Us</h2>
          <div className="overflow-x-auto">
            <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
              <table className="w-full text-sm">
                <thead><tr><th className="p-3 text-left text-white/50 bg-white/[0.03]">Feature</th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">Scot Cash Homes</th><th className="p-3 text-center text-white/30 bg-white/[0.03]">Estate Agent</th></tr></thead>
                <tbody>
                  {[
                    ['Time to sell', '7-14 days', '3-6 months'],
                    ['Fees', '£0', '£3,000-£8,000'],
                    ['Home Report', 'Not needed', '£500-£700'],
                    ['Viewings', 'None', 'Dozens'],
                    ['Certainty', '100% guaranteed', '1 in 3 fall through'],
                    ['Solicitor', 'We pay', 'You pay (£1,000+)'],
                  ].map(([f, us, them], i) => (
                    <tr key={f} className={i % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'}>
                      <td className="p-3 font-medium text-white/50">{f}</td>
                      <td className="p-3 text-center text-emerald-400 font-semibold">{us}</td>
                      <td className="p-3 text-center text-white/20">{them}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {situations && situations.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-white mb-4 mt-12">Situations We Help With in {city}</h2>
              <div className="space-y-3">
                {situations.map(s => (
                  <div key={s.title} className="card-3d rounded-xl p-5">
                    <h3 className="font-bold text-white mb-1">{s.title}</h3>
                    <p className="text-white/30 text-sm">{s.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {testimonial && (
            <div className="glass-strong rounded-3xl p-8 mt-12 gradient-border">
              <div className="flex gap-1 mb-3">{[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400 text-lg">★</span>)}</div>
              <p className="text-white/50 italic mb-3">&ldquo;{testimonial.text}&rdquo;</p>
              <p className="font-semibold text-white">{testimonial.name}, {city}</p>
            </div>
          )}
        </div>
      </section>

      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 gradient-animate" />
        <div className="orb" style={{width:'250px',height:'250px',background:'rgba(34,211,238,0.2)',top:'-50px',right:'-50px',filter:'blur(80px)',position:'absolute'}} />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to sell your {city} home?</h2>
          <p className="text-white/60 mb-6">Free cash offer in 24 hours. Zero fees. Call now or scroll up to fill in the form.</p>
          <a href="tel:01414590103" className="inline-flex bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-indigo-50 transition glow-sm">
            Call Free: 0141 459 0103
          </a>
        </div>
      </section>
    </>
  )
}
