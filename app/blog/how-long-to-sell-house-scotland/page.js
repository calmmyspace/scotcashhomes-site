import Link from 'next/link'
export const metadata = { title: 'How Long Does It Take to Sell a House in Scotland?', description: 'Average timelines for selling a house in Scotland by method. Factors that speed up or slow down your sale, plus Scotland vs England differences.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-16 mesh-bg overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Blog</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.1] mb-5">How Long Does It Take to Sell a House in Scotland?</h1>
        <p className="text-white/30 text-sm">Published March 2026 · 8 min read</p>
      </div>
    </section>
    <article className="relative py-16" style={{background:'#080818'}}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-white/40 leading-relaxed mb-4 text-lg">The honest answer: it depends entirely on how you sell. Here&apos;s a realistic breakdown of timelines for every method available in Scotland.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Average Timelines by Method</h2>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Method</th><th className="p-3 text-center">Marketing</th><th className="p-3 text-center">Offer to Completion</th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">Total</th></tr></thead>
          <tbody>
            {[['Estate Agent','4-12 weeks','8-12 weeks','3-6 months'],['Online Agent','4-16 weeks','8-12 weeks','3-7 months'],['Auction','2-4 weeks','4 weeks','6-8 weeks'],['Cash Buyer','None','1-2 weeks','7-14 days'],['Private Sale','None','4-6 weeks','4-6 weeks']].map(([m,mk,oc,t],i)=>(
              <tr key={m} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className="p-3 font-medium text-white/50">{m}</td><td className="p-3 text-center text-white/30">{mk}</td><td className="p-3 text-center text-white/30">{oc}</td><td className="p-3 text-center text-emerald-400 font-semibold">{t}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">What Slows Down a Sale in Scotland?</h2>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li><strong>Chains</strong> — if your buyer is waiting on their own sale, one delay cascades to everyone</li>
          <li><strong>Mortgage approvals</strong> — lenders can take 4-8 weeks, and they can decline at the last minute</li>
          <li><strong>Home Report issues</strong> — a poor survey rating (Category 3) scares buyers away</li>
          <li><strong>Overpricing</strong> — even 5% too high can add months. The Scottish market is price-sensitive</li>
          <li><strong>Property condition</strong> — issues found in the survey lead to renegotiation or withdrawal</li>
          <li><strong>Slow solicitors</strong> — missives can stall if either party&apos;s solicitor is unresponsive</li>
          <li><strong>Seasonal timing</strong> — the market slows significantly in December/January and during school holidays</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Scotland vs England: Key Differences</h2>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Factor</th><th className="p-3 text-center">Scotland</th><th className="p-3 text-center">England</th></tr></thead>
          <tbody>
            {[['Legal system','Missives (binding once concluded)','Exchange of contracts'],['Survey','Seller provides Home Report','Buyer arranges survey'],['Gazumping risk','Low (sealed bid system)','Common'],['Average time','3-4 months','5-6 months'],['Conveyancing','Generally faster','Slower, more complex']].map(([f,s,e],i)=>(
              <tr key={f} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-white/40">{s}</td><td className="p-3 text-center text-white/20">{e}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>
        <p className="text-white/40 leading-relaxed mb-4 mt-6">Scotland&apos;s legal system is actually designed for faster sales once both parties commit. The missives system means fewer fall-throughs compared to England&apos;s exchange of contracts.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Seasonal Patterns in Scotland</h2>
        <p className="text-white/40 leading-relaxed mb-4"><strong>Fastest months:</strong> March–June (spring market) and September–October (autumn bounce)</p>
        <p className="text-white/40 leading-relaxed mb-4"><strong>Slowest months:</strong> December–January (holidays) and July–August (summer holidays)</p>
        <p className="text-white/40 leading-relaxed mb-6">However, these seasonal patterns only apply to traditional sales. A <Link href="/" className="text-indigo-400 font-semibold hover:underline">cash buyer</Link> operates year-round — they don&apos;t depend on market conditions, mortgage availability, or buyer demand.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">How to Speed Things Up</h2>
        <ol className="list-decimal ml-6 space-y-2 mb-6 text-white/40">
          <li><strong>Price correctly from day one</strong> — properties that reduce their price mid-listing take 30% longer to sell</li>
          <li><strong>Get your Home Report early</strong> — don&apos;t wait for an offer to commission one</li>
          <li><strong>Choose a proactive solicitor</strong> — ask them about typical turnaround times for concluding missives</li>
          <li><strong>Be flexible with viewings</strong> — evening and weekend availability helps significantly</li>
          <li><strong>Accept the first reasonable offer</strong> — waiting for a higher offer often backfires</li>
          <li><strong>Or sell to a cash buyer</strong> — <Link href="/" className="text-indigo-400 font-semibold hover:underline">Scot Cash Homes</Link> completes in 7-14 days regardless of season, condition, or market</li>
        </ol>

        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <h3 className="font-bold text-indigo-300 mb-2">The bottom line</h3>
          <p className="text-indigo-400/80 text-sm leading-relaxed">If time is critical — you&apos;re <Link href="/sell-house-repossession-scotland" className="underline">facing repossession</Link>, relocating, or going through a <Link href="/sell-house-divorce-scotland" className="underline">divorce</Link> — a cash sale is the only method that guarantees completion within days. Every other method involves uncertainty and waiting.</p>
        </div>
      </div>
    </article>
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 gradient-animate" />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Need to sell fast?</h2>
        <p className="text-white/60 mb-6">Free cash offer in 24 hours. No fees. No obligation.</p>
        <a href="tel:01414590103" className="inline-flex bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-gray-100 transition glow-sm">Call Free: 0141 459 0103</a>
      </div>
    </section>
  </>)
}
