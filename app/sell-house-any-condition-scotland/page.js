import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Sell a House in Any Condition in Scotland — We Buy Problem Properties', description: 'Fire damage, subsidence, damp, structural issues, derelict? We buy houses in any condition across Scotland. No repairs needed. Cash offer in 24 hours.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Any Condition</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">We buy houses in<br /><span className="text-indigo-400">any condition</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">Fire damage, subsidence, damp, Japanese knotweed, derelict — it doesn&apos;t matter. We buy properties in any condition across Scotland. No repairs, no surveys on your side, no hassle.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ No repairs needed — we buy as-is</li>
            <li>✓ No surveys on your side</li>
            <li>✓ No Home Report required</li>
            <li>✓ Structural issues? No problem</li>
            <li>✓ Uninhabitable? We still buy</li>
            <li>✓ Cash offer in 24 hours</li>
          </ul>
        </div>
        <div className="glass-strong rounded-3xl p-8 gradient-border">
          <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
          <p className="text-white/30 text-sm mb-5">Any condition. Seriously.</p>
          <LeadForm source="any-condition" dark={true} />
        </div>
      </div>
    </section>
    <section className="relative py-16 max-w-4xl mx-auto px-6" style={{background:'#080818'}}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10">
      <h2 className="text-2xl font-bold text-white mb-6">Conditions We Accept</h2>
      <div className="grid md:grid-cols-3 gap-3 mb-8">
        {['Fire Damage','Flood Damage','Subsidence','Severe Damp & Mould','Structural Issues','Japanese Knotweed','Asbestos','Non-Standard Construction','Derelict / Uninhabitable','Missing Roof','No Central Heating','Sitting Tenants','Planning Issues','Listed Building Problems','Contaminated Land','Short Lease','Flying Freehold','Underpinned','Woodworm & Rot','Former Cannabis Farm'].map(c=>(
          <div key={c} className="card-3d rounded-xl px-4 py-3 text-sm text-white/50 font-medium">{c}</div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">Why Problem Properties Don&apos;t Sell Traditionally</h2>
      <p className="text-white/40 leading-relaxed mb-4">Most buyers need a mortgage, and mortgage lenders require a satisfactory survey. Properties with structural issues, damp, asbestos, or non-standard construction will fail the survey — meaning no mortgage, meaning no sale.</p>
      <p className="text-white/40 leading-relaxed mb-8">Estate agents know this and often refuse to list problem properties, or they&apos;ll tell you to spend thousands on repairs first. We skip all of that — we assess the property ourselves, factor the condition into our offer, and buy it as-is with cash.</p>

      <h2 className="text-2xl font-bold text-white mb-6">Us vs Traditional Sale</h2>
      <div className="overflow-x-auto mb-8">
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <table className="w-full text-sm"><thead><tr className="bg-white/[0.03] text-white"><th className="p-3 text-left"></th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500">Scot Cash Homes</th><th className="p-3 text-center">Traditional Sale</th></tr></thead>
        <tbody>
          {[['Repairs needed','None — buy as-is','£5,000-£50,000+'],['Survey / Home Report','Not needed','Required (may scare buyers)'],['Buyer pool','We buy direct','Almost zero (no mortgage)'],['Timeline','7-14 days','6-18 months (if at all)'],['Fees','£0','Agent + solicitor + repairs'],['Certainty','100% guaranteed','Very high risk of no sale']].map(([f,us,them],i)=>(
            <tr key={f} className={i%2===0?'bg-transparent':'bg-white/[0.02]'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-emerald-400 font-semibold">{us}</td><td className="p-3 text-center text-white/20">{them}</td></tr>
          ))}
        </tbody></table>
        </div>
      </div>

      <div className="glass-strong rounded-3xl gradient-border p-8">
        <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,i)=><span key={i} className="text-yellow-400">★</span>)}</div>
        <p className="text-white/50 italic mb-3">&ldquo;Our house in Coatbridge had severe subsidence. Two estate agents refused to list it. A third listed it but no buyers could get a mortgage. Scot Cash Homes bought it in 9 days. We couldn&apos;t believe how easy it was.&rdquo;</p>
        <p className="font-semibold text-white">Sandra &amp; Jim G., Coatbridge</p>
      </div>
      </div>
    </section>
  </>)
}
