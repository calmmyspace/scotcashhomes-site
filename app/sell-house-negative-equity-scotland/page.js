import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Sell a House in Negative Equity in Scotland — Options & Help', description: 'Owe more than your house is worth? We help Scottish homeowners in negative equity sell and move on. We negotiate with lenders. Confidential, no-obligation advice.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Negative Equity</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Trapped in<br /><span className="text-indigo-400">negative equity?</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">If you owe more than your property is worth, you might feel stuck. But you have options. We work with you and your lender to find a way forward — whether that&apos;s a managed sale, shortfall arrangement, or another solution.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ We negotiate with your lender on your behalf</li>
            <li>✓ Help arrange shortfall repayment plans</li>
            <li>✓ Stop debt growing from ongoing costs</li>
            <li>✓ Completely confidential</li>
            <li>✓ Better than repossession for your credit</li>
            <li>✓ Free, no-obligation advice</li>
          </ul>
        </div>
        <div className="glass-strong rounded-3xl p-8 gradient-border">
          <h2 className="text-xl font-bold text-white mb-1">Get Free Advice</h2>
          <p className="text-white/30 text-sm mb-5">Negative equity? Let&apos;s talk options.</p>
          <LeadForm source="negative-equity" dark={true} />
        </div>
      </div>
    </section>
    <section className="relative py-16 max-w-4xl mx-auto px-6" style={{background:'#080818'}}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10">
      <h2 className="text-2xl font-bold text-white mb-4">What Is Negative Equity?</h2>
      <p className="text-white/40 leading-relaxed mb-4">Negative equity means your mortgage balance is higher than your property&apos;s current market value. For example, if your mortgage is £120,000 but your house is only worth £100,000, you&apos;re in negative equity by £20,000.</p>
      <p className="text-white/40 leading-relaxed mb-8">This happens when property prices fall, or when you&apos;ve borrowed a high percentage of the value and haven&apos;t paid enough down yet. It doesn&apos;t mean you&apos;re stuck forever — there are ways to move forward.</p>

      <h2 className="text-2xl font-bold text-white mb-6">Managed Sale vs Repossession</h2>
      <div className="overflow-x-auto mb-8">
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <table className="w-full text-sm"><thead><tr className="bg-white/[0.03] text-white"><th className="p-3 text-left"></th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500">Managed Sale (With Us)</th><th className="p-3 text-center">Repossession</th></tr></thead>
        <tbody>
          {[['Sale price','Best achievable market price','Forced auction (20-40% below)'],['Shortfall','Negotiated repayment plan','Full amount owed immediately'],['Credit impact','Minimal (voluntary sale)','Severe (6+ years)'],['Control','You choose timeline','Lender decides everything'],['Privacy','Completely confidential','Public auction'],['Remaining debt','Manageable monthly plan','CCJ / debt collectors']].map(([f,us,them],i)=>(
            <tr key={f} className={i%2===0?'bg-transparent':'bg-white/[0.02]'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-emerald-400 font-semibold">{us}</td><td className="p-3 text-center text-red-400">{them}</td></tr>
          ))}
        </tbody></table>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">How We Help</h2>
      <ol className="space-y-4 mb-8">
        {['You contact us — we understand your full situation, no judgement','We assess your property and determine achievable sale price','We contact your lender (with your permission) to discuss a managed sale','We negotiate a shortfall arrangement — often a manageable monthly repayment','The sale completes, mortgage is cleared up to the sale price','You repay the shortfall at an agreed affordable rate — and move on with your life'].map((s,i)=>(
          <li key={i} className="flex gap-3"><span className="w-8 h-8 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{i+1}</span><span className="text-white/40 pt-1">{s}</span></li>
        ))}
      </ol>

      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-6 mb-8">
        <p className="text-yellow-300 font-semibold mb-2">Important: Act sooner rather than later</p>
        <p className="text-yellow-400 text-sm">The longer you stay in negative equity, the more you pay in mortgage interest, council tax, and maintenance on a property that&apos;s underwater. A managed sale stops the bleeding and gives you a path forward.</p>
      </div>

      <div className="glass-strong rounded-3xl gradient-border p-8">
        <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,i)=><span key={i} className="text-yellow-400">★</span>)}</div>
        <p className="text-white/50 italic mb-3">&ldquo;Bought at the peak and the value dropped. Felt trapped for years. Scot Cash Homes spoke to my lender, arranged a reasonable repayment plan for the shortfall, and I was finally free. Wish I&apos;d called sooner.&rdquo;</p>
        <p className="font-semibold text-white">Anonymous, Edinburgh</p>
      </div>
      </div>
    </section>
  </>)
}
