import Link from 'next/link'
export const metadata = { title: 'Cash Buyers vs Estate Agents: Which Is Better in Scotland?', description: 'Honest comparison of selling to a cash buyer vs using an estate agent in Scotland. Pros, cons, costs, timelines and when each option makes sense.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-16 mesh-bg overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Blog</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Cash Buyers vs Estate Agents: Which Is Better?</h1>
        <p className="text-white/30 text-sm">Published March 2026 · 9 min read</p>
      </div>
    </section>
    <article className="relative py-16" style={{background:'#080818'}}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-white/40 leading-relaxed mb-4 text-lg">Both options have their place. Here&apos;s an honest breakdown to help you decide which is right for your situation.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">The Full Comparison</h2>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Factor</th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">Cash Buyer</th><th className="p-3 text-center">Estate Agent</th></tr></thead>
          <tbody>
            {[['Sale price','75-85% of market value','Potentially full market value'],['Fees','£0','1-3% commission + VAT'],['Solicitor','Paid by buyer','You pay (£800-£1,500)'],['Home Report','Not needed','Required (£500-£700)'],['Time to sell','7-14 days','3-6 months'],['Viewings','None','Dozens possible'],['Certainty','100% guaranteed','1 in 3 fall through'],['Chain risk','None (no chain)','High'],['Condition required','Any condition','Must be presentable'],['Privacy','Completely confidential','Public listing'],['Stress level','Minimal','Significant']].map(([f,cb,ea],i)=>(
              <tr key={f} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-emerald-400 font-semibold">{cb}</td><td className="p-3 text-center text-white/30">{ea}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">When an Estate Agent Is Better</h2>
        <p className="text-white/40 leading-relaxed mb-4">Be honest — an estate agent is the right choice when:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li><strong>You&apos;re not in a rush</strong> — you can wait 3-6 months for potentially more money</li>
          <li><strong>Your property is in great condition</strong> — it&apos;ll show well and attract mortgage buyers</li>
          <li><strong>The market is hot</strong> — high demand = competitive offers, possibly above asking</li>
          <li><strong>You don&apos;t mind viewings</strong> — strangers in your home every weekend</li>
          <li><strong>You can absorb the costs</strong> — Home Report, agent fees, solicitor, ongoing mortgage while waiting</li>
          <li><strong>Maximising price is your top priority</strong> — and you can accept the risk of fall-throughs</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">When a Cash Buyer Is Better</h2>
        <p className="text-white/40 leading-relaxed mb-4">A cash buyer is the right choice when:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li><strong>Speed matters</strong> — relocation, <Link href="/sell-house-repossession-scotland" className="text-indigo-400 hover:underline">repossession</Link>, debt, or time-sensitive circumstances</li>
          <li><strong>Your property is hard to sell</strong> — <Link href="/sell-house-any-condition-scotland" className="text-indigo-400 hover:underline">poor condition</Link>, <Link href="/sell-council-house-scotland" className="text-indigo-400 hover:underline">non-standard construction</Link>, <Link href="/sell-tenanted-property-scotland" className="text-indigo-400 hover:underline">tenanted</Link></li>
          <li><strong>Certainty matters more than price</strong> — you can&apos;t afford a fall-through</li>
          <li><strong>You want privacy</strong> — no public listing, no for-sale sign, no viewings</li>
          <li><strong>You&apos;re going through a <Link href="/sell-house-divorce-scotland" className="text-indigo-400 hover:underline">divorce</Link></strong> — a clean, fast break is more valuable than a few extra thousand</li>
          <li><strong>The property has been on the market for months</strong> — clearly the traditional route isn&apos;t working</li>
          <li><strong>You can&apos;t afford upfront costs</strong> — no Home Report, no agent fees, no solicitor costs</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">The Hidden Costs of Using an Agent</h2>
        <p className="text-white/40 leading-relaxed mb-4">The headline agent fee (1-3%) isn&apos;t the full picture. Here&apos;s what a typical 5-month sale actually costs:</p>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Cost</th><th className="p-3 text-center">Amount</th></tr></thead>
          <tbody>
            {[['Home Report','£600'],['Agent commission (1.5% on £180K)','£2,700'],['Solicitor fees','£1,200'],['5 months mortgage (£750/mo)','£3,750'],['5 months council tax','£625'],['5 months insurance','£125'],['Maintenance / staging','£500'],['Total hidden cost','£9,500']].map(([c,a],i)=>(
              <tr key={c} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className={`p-3 ${i===7?'font-bold text-white':'font-medium text-white/50'}`}>{c}</td><td className={`p-3 text-center ${i===7?'font-bold text-red-400':'text-white/40'}`}>{a}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>
        <p className="text-white/40 leading-relaxed mb-4 mt-6">So on a £180,000 property, you&apos;re spending £9,500 in costs and 5 months of your time for potentially £10,000-£20,000 more than a cash offer. And that&apos;s if the sale goes through — <strong>1 in 3 don&apos;t</strong>, and then you start again.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">How to Spot a Legitimate Cash Buyer</h2>
        <p className="text-white/40 leading-relaxed mb-4">Not all cash buying companies are equal. Look for:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li><strong>Proof of funds</strong> — a legitimate company will provide evidence they have the cash</li>
          <li><strong>No upfront fees</strong> — you should never pay anything. If they ask for money, walk away</li>
          <li><strong>Your own solicitor</strong> — you should always use an independent solicitor, never theirs</li>
          <li><strong>No pressure</strong> — a genuine offer is no-obligation. Take time to think</li>
          <li><strong>Realistic offer</strong> — 75-85% of market value is typical. Anyone offering 95%+ is likely not genuine</li>
          <li><strong>Reviews and track record</strong> — check Google, Trustpilot, and Companies House</li>
        </ul>

        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <h3 className="font-bold text-indigo-300 mb-2">Our approach at Scot Cash Homes</h3>
          <p className="text-indigo-400/80 text-sm leading-relaxed">We provide proof of funds, charge zero fees, encourage you to use your own solicitor, and our offer is always no-obligation. We buy with our own cash — no mortgage delays. <Link href="/" className="underline font-semibold">Get a free offer</Link> and decide in your own time.</p>
        </div>
      </div>
    </article>
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 gradient-animate" />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Want to compare? Get your free cash offer.</h2>
        <p className="text-white/60 mb-6">See what we&apos;d pay, then decide. No obligation. No pressure.</p>
        <a href="tel:01414590103" className="inline-flex bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-gray-100 transition glow-sm">Call Free: 0141 459 0103</a>
      </div>
    </section>
  </>)
}
