import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Sell Your House During Divorce in Scotland — Fast Cash Sale', description: 'Going through a separation? A fast cash sale lets both parties move on. Confidential, fair, completion in 7-14 days.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Divorce & Separation</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Selling during<br />a <span className="text-indigo-400">divorce?</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">A fast, clean sale lets both parties move forward. No months of viewings, no chains, no uncertainty. Cash offer in 24 hours, completion in your timeline.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ Completely confidential</li>
            <li>✓ No viewings — no strangers in your home</li>
            <li>✓ Both parties receive agreed share</li>
            <li>✓ We work with both solicitors</li>
            <li>✓ Complete in 7-14 days</li>
            <li>✓ Clean financial break</li>
          </ul>
        </div>
        <div className="glass-strong rounded-3xl p-8 gradient-border">
          <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
          <p className="text-white/30 text-sm mb-5">Confidential. No obligation.</p>
          <LeadForm source="divorce" dark={true} />
        </div>
      </div>
    </section>
    <section className="relative py-16 max-w-4xl mx-auto px-6" style={{background:'#080818'}}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10">
      <h2 className="text-2xl font-bold text-white mb-4">How It Works With Two Parties</h2>
      <ol className="space-y-4 mb-8">
        {['Both parties (or solicitors) contact us','We make a fair cash offer based on market value','Both parties and solicitors review and agree','We handle all legalities — both solicitors kept informed','Cash split as agreed in the settlement','Completion in 7-14 days'].map((s,i)=>(
          <li key={i} className="flex gap-3"><span className="w-8 h-8 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{i+1}</span><span className="text-white/40 pt-1">{s}</span></li>
        ))}
      </ol>
      <div className="glass-strong rounded-3xl gradient-border p-8">
        <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,i)=><span key={i} className="text-yellow-400">★</span>)}</div>
        <p className="text-white/50 italic mb-3">&ldquo;Divorce was messy enough without the house dragging on. Estate agent said 4 months minimum. Scot Cash Homes completed in 11 days. We both got our share and moved on.&rdquo;</p>
        <p className="font-semibold text-white">David S., Glasgow</p>
      </div>
      </div>
    </section>
  </>)
}
