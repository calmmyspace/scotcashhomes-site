import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Facing Repossession in Scotland? Sell Fast & Clear Your Mortgage', description: 'Stop repossession by selling to a cash buyer. Clear your mortgage, protect your credit, keep your equity. Cash offer in 24 hours.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Repossession Help</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Facing<br /><span className="text-indigo-400">repossession?</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">You still have options. Selling to a cash buyer before the court date can clear your mortgage, stop the repossession, protect your credit, and put remaining equity in your pocket.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ Complete before court grants repossession order</li>
            <li>✓ Clear your mortgage entirely</li>
            <li>✓ Keep any remaining equity</li>
            <li>✓ Protect your credit record</li>
            <li>✓ Completely confidential</li>
          </ul>
        </div>
        <div className="glass-strong rounded-3xl p-8 gradient-border">
          <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
          <p className="text-white/30 text-sm mb-5">Urgent? We can act today.</p>
          <LeadForm source="repossession" dark={true} />
        </div>
      </div>
    </section>
    <section className="relative py-16 max-w-4xl mx-auto px-6" style={{background:'#080818'}}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10">
      <h2 className="text-2xl font-bold text-white mb-6">Repossession vs Voluntary Sale</h2>
      <div className="overflow-x-auto mb-8">
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <table className="w-full text-sm"><thead><tr className="bg-white/[0.03] text-white"><th className="p-3 text-left"></th><th className="p-3 text-center">Repossession</th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500">Sell to Us</th></tr></thead>
        <tbody>
          {[['Sale price','~65% of value (auction)','75-85% of value'],['Remaining debt','You may still owe','Mortgage cleared'],['Cash to you','£0','Any equity remaining'],['Credit impact','Severe (6+ years)','Minimal'],['Control','None — lender decides','You choose timeline'],['Privacy','Public auction','Completely confidential']].map(([f,bad,good],i)=>(
            <tr key={f} className={i%2===0?'bg-transparent':'bg-white/[0.02]'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-red-400">{bad}</td><td className="p-3 text-center text-emerald-400 font-semibold">{good}</td></tr>
          ))}
        </tbody></table>
        </div>
      </div>
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
        <p className="text-red-300 font-semibold mb-2">Don&apos;t wait for the court date.</p>
        <p className="text-red-400 text-sm">The earlier you act, the more options you have. Call us now on <a href="tel:01414590103" className="font-bold underline">0141 459 0103</a>.</p>
      </div>
      </div>
    </section>
  </>)
}
