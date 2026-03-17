import Link from 'next/link'
export const metadata = { title: 'How to Sell Your House Fast in Scotland (2026 Guide)', description: 'The complete guide to selling your Scottish property quickly. Every option from estate agents to cash buyers, with honest pros, cons, costs and timelines.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-16 mesh-bg overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Blog</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.1] mb-5">How to Sell Your House Fast in Scotland (2026 Guide)</h1>
        <p className="text-white/30 text-sm">Published March 2026 · 12 min read</p>
      </div>
    </section>
    <article className="relative py-16" style={{background:'#080818'}}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-white/40 leading-relaxed mb-4 text-lg">When you need to sell your Scottish property quickly, you have more options than you might think. This guide covers every realistic route — with honest timelines, costs, and pros and cons.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Your 5 Options for Selling Fast in Scotland</h2>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Option 1: Traditional Estate Agent</h3>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Timeline:</strong> 3–6 months &nbsp;|&nbsp; <strong>Cost:</strong> £5,000–£15,000</p>
        <p className="text-white/40 leading-relaxed mb-4">The standard route. You appoint an agent, get a Home Report (£500–£700), list the property, hold viewings, negotiate offers, and wait for the buyer&apos;s mortgage and chain to complete.</p>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Pros:</strong> Potentially highest sale price</p>
        <p className="text-white/40 leading-relaxed mb-4"><strong>Cons:</strong> Slowest option, expensive, uncertain — 1 in 3 sales fall through. Ongoing mortgage, council tax, and maintenance costs while you wait.</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Option 2: Online Estate Agent</h3>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Timeline:</strong> 2–5 months &nbsp;|&nbsp; <strong>Cost:</strong> £1,000–£3,000</p>
        <p className="text-white/40 leading-relaxed mb-4">Cheaper than high-street agents but you do more work yourself. Companies charge a flat fee upfront regardless of whether the house sells.</p>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Pros:</strong> Lower fees</p>
        <p className="text-white/40 leading-relaxed mb-4"><strong>Cons:</strong> You pay even if it doesn&apos;t sell, less local knowledge, still slow</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Option 3: Property Auction</h3>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Timeline:</strong> 4–8 weeks &nbsp;|&nbsp; <strong>Cost:</strong> Buyer&apos;s premium (but lower sale price)</p>
        <p className="text-white/40 leading-relaxed mb-4">Fast and certain — once the hammer falls, the buyer is legally committed. But Scottish auction properties typically sell 10–30% below market value.</p>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Pros:</strong> Guaranteed sale on auction day, fast completion (28 days)</p>
        <p className="text-white/40 leading-relaxed mb-4"><strong>Cons:</strong> Lower price, public process, Home Report still needed</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Option 4: Cash House Buyer</h3>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Timeline:</strong> 7–14 days &nbsp;|&nbsp; <strong>Cost:</strong> £0 (zero fees)</p>
        <p className="text-white/40 leading-relaxed mb-4">A company like <Link href="/" className="text-indigo-400 font-semibold hover:underline">Scot Cash Homes</Link> buys your property directly with their own cash funds. No mortgage approvals, no chain, no Home Report, no fees. You typically receive 75–85% of market value.</p>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Pros:</strong> Fastest option, guaranteed sale, zero fees, any condition, confidential</p>
        <p className="text-white/40 leading-relaxed mb-4"><strong>Cons:</strong> Lower than full market value (but the net difference is smaller once you account for traditional sale costs)</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Option 5: Private Sale</h3>
        <p className="text-white/40 leading-relaxed mb-2"><strong>Timeline:</strong> 4–8 weeks &nbsp;|&nbsp; <strong>Cost:</strong> Solicitor only (£500–£1,000)</p>
        <p className="text-white/40 leading-relaxed mb-4">If you have a buyer lined up (friend, family, neighbour), you skip marketing entirely. No Home Report needed for a private sale in Scotland.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">The Real Cost Comparison</h2>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Cost</th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">Cash Buyer</th><th className="p-3 text-center">Estate Agent</th></tr></thead>
          <tbody>
            {[['Sale price (£200K property)','£165,000 (82.5%)','£200,000'],['Agent fee (1.5%)','£0','-£3,000'],['Home Report','£0','-£600'],['Solicitor','£0 (we pay)','-£1,200'],['4 months mortgage (£800/mo)','£0','-£3,200'],['Council tax (4 months)','£0','-£600'],['Net proceeds','£165,000','£191,400'],['Time','7 days','4-6 months']].map(([f,us,them],i)=>(
              <tr key={f} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-emerald-400 font-semibold">{us}</td><td className="p-3 text-center text-white/30">{them}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>
        <p className="text-white/40 leading-relaxed mb-4 mt-6">The difference is around £26,000 — but you get your money <strong>5 months sooner</strong>, with <strong>zero risk</strong> of the sale falling through, and <strong>zero stress</strong>. For many people, that tradeoff is worth it.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Scotland-Specific Things You Need to Know</h2>

        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <h3 className="font-bold text-indigo-300 mb-2">Home Reports</h3>
          <p className="text-indigo-400/80 text-sm leading-relaxed">In Scotland, sellers must provide a <Link href="/blog/home-report-scotland-guide" className="underline font-semibold">Home Report</Link> before marketing through an agent. This costs £500–£700 and includes a single survey, energy report, and property questionnaire. <strong>Exception:</strong> You do NOT need a Home Report when selling privately to a cash buyer.</p>
        </div>

        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <h3 className="font-bold text-indigo-300 mb-2">Scottish Conveyancing Is Different</h3>
          <p className="text-indigo-400/80 text-sm leading-relaxed">Scotland uses <strong>missives</strong> (not exchange of contracts) — once concluded, both parties are legally bound. This means a Scottish sale can actually be faster than in England once both parties commit. Gazumping is also much rarer thanks to the sealed bid system.</p>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Tips to Speed Up Any Sale</h2>
        <ol className="list-decimal ml-6 space-y-2 mb-6 text-white/40">
          <li>Get your paperwork ready — title deeds, planning permissions, building warrants, factoring info</li>
          <li>Know your property&apos;s value — check Zoopla, Rightmove, and recent sales on your street</li>
          <li>Be available for viewings (if using an agent) — flexible sellers sell faster</li>
          <li>Price realistically — overpricing by even 5% can add months to your selling time</li>
          <li>Fix obvious issues — a broken boiler or leaking roof scares away buyers</li>
          <li>Or skip all of that — <Link href="/" className="text-indigo-400 font-semibold hover:underline">sell to a cash buyer</Link> and be done in a week</li>
        </ol>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">When a Cash Buyer Makes Sense</h2>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li>You need the money urgently (debt, relocation, <Link href="/sell-house-repossession-scotland" className="text-indigo-400 hover:underline">repossession</Link>)</li>
          <li>Your property has been on the market for months with no offers</li>
          <li>The property <Link href="/sell-house-any-condition-scotland" className="text-indigo-400 hover:underline">needs work you can&apos;t afford</Link></li>
          <li>You&apos;re going through a <Link href="/sell-house-divorce-scotland" className="text-indigo-400 hover:underline">divorce</Link> and need a clean break</li>
          <li>You&apos;ve <Link href="/sell-inherited-house-scotland" className="text-indigo-400 hover:underline">inherited a property</Link> you don&apos;t want to maintain</li>
          <li>You value certainty and speed over maximum price</li>
          <li>You don&apos;t want viewings, for-sale signs, or neighbours knowing</li>
        </ul>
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
