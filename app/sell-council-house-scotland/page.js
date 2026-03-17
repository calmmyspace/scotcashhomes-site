import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Sell Your Council House in Scotland — Ex-Council Cash Buyer', description: 'Bought your council house through Right to Buy? We buy ex-council properties in any condition. Non-standard construction, BISF, no-fines — no problem. Cash offer in 24 hours.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Ex-Council Property</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Sell your<br /><span className="text-indigo-400">council house fast</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">Bought through Right to Buy? Ex-council properties can be harder to sell through traditional channels. We buy them all — any construction type, any condition, any location in Scotland.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ Non-standard construction accepted</li>
            <li>✓ BISF, Wimpey No-Fines, Concrete — all welcome</li>
            <li>✓ Asbestos properties accepted</li>
            <li>✓ No mortgage lender restrictions</li>
            <li>✓ No Home Report needed</li>
            <li>✓ Cash offer in 24 hours</li>
          </ul>
        </div>
        <div className="glass-strong rounded-3xl p-8 gradient-border">
          <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
          <p className="text-white/30 text-sm mb-5">Ex-council? We specialise in these.</p>
          <LeadForm source="council-house" dark={true} />
        </div>
      </div>
    </section>
    <section className="relative py-16 max-w-4xl mx-auto px-6" style={{background:'#080818'}}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10">
      <h2 className="text-2xl font-bold text-white mb-4">Why Ex-Council Houses Are Harder to Sell</h2>
      <p className="text-white/40 leading-relaxed mb-4">Scotland&apos;s Right to Buy scheme closed in 2016, but hundreds of thousands of Scots still own properties they purchased under it. The problem? Many of these are non-standard construction — and most mortgage lenders won&apos;t approve buyers for them.</p>
      <p className="text-white/40 leading-relaxed mb-8">This means your pool of traditional buyers is tiny. Estate agents struggle to sell them. Properties sit on the market for months. But because we buy with cash, mortgage lender restrictions don&apos;t apply.</p>

      <h2 className="text-2xl font-bold text-white mb-6">Us vs Estate Agent for Ex-Council</h2>
      <div className="overflow-x-auto mb-8">
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <table className="w-full text-sm"><thead><tr className="bg-white/[0.03] text-white"><th className="p-3 text-left"></th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500">Scot Cash Homes</th><th className="p-3 text-center">Estate Agent</th></tr></thead>
        <tbody>
          {[['Accepts non-standard construction','Yes — all types','Most buyers can\'t get a mortgage'],['Timeline','7-14 days','6-12+ months'],['Home Report','Not needed','£500-£700 (may put buyers off)'],['Fees','£0','£1,500-£4,000'],['Buyer pool','We buy direct','Very limited'],['Certainty','100% guaranteed','High risk of fall-through']].map(([f,us,them],i)=>(
            <tr key={f} className={i%2===0?'bg-transparent':'bg-white/[0.02]'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-emerald-400 font-semibold">{us}</td><td className="p-3 text-center text-white/20">{them}</td></tr>
          ))}
        </tbody></table>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">Construction Types We Buy</h2>
      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {['BISF (British Iron & Steel Federation)','Wimpey No-Fines Concrete','Orlit Concrete','Airey Houses','Reema Concrete','Timber Frame','Swedish Timber','Cornish Unit','Unity (Butterley)','Any Non-Standard Construction'].map(t=>(
          <div key={t} className="card-3d rounded-xl px-4 py-3 text-sm text-white/50 font-medium">{t}</div>
        ))}
      </div>

      <div className="glass-strong rounded-3xl gradient-border p-8">
        <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,i)=><span key={i} className="text-yellow-400">★</span>)}</div>
        <p className="text-white/50 italic mb-3">&ldquo;Bought our council house in Drumchapel in 2003. Tried to sell through two different agents over 18 months — no buyer could get a mortgage because it&apos;s no-fines construction. Scot Cash Homes didn&apos;t care about the construction type. Sold in 10 days.&rdquo;</p>
        <p className="font-semibold text-white">Tommy &amp; Jean A., Glasgow</p>
      </div>
      </div>
    </section>
  </>)
}
