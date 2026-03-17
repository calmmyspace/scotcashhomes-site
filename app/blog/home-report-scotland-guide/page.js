import Link from 'next/link'
export const metadata = { title: 'Home Reports in Scotland: Complete 2026 Guide', description: 'Everything you need to know about Home Reports in Scotland. What they contain, how much they cost, when you need one, and how to avoid needing one altogether.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-16 mesh-bg overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Blog</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Home Reports in Scotland: Complete 2026 Guide</h1>
        <p className="text-white/30 text-sm">Published March 2026 · 10 min read</p>
      </div>
    </section>
    <article className="relative py-16" style={{background:'#080818'}}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-white/40 leading-relaxed mb-4 text-lg">If you&apos;re selling a property in Scotland, you&apos;ve probably heard about the Home Report. Here&apos;s everything you need to know — what it is, what it costs, and when you can avoid needing one.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">What Is a Home Report?</h2>
        <p className="text-white/40 leading-relaxed mb-4">A Home Report is a legal requirement in Scotland for anyone marketing a residential property for sale through an estate agent. Introduced in 2008 under the Housing (Scotland) Act 2006, it puts the burden of surveying on the seller rather than the buyer.</p>
        <p className="text-white/40 leading-relaxed mb-4">This is unique to Scotland — in England, Wales, and Northern Ireland, the buyer arranges and pays for their own survey.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">What&apos;s in a Home Report?</h2>
        <p className="text-white/40 leading-relaxed mb-4">A Home Report has three parts:</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">1. The Single Survey</h3>
        <p className="text-white/40 leading-relaxed mb-4">A physical inspection by a qualified surveyor covering the property&apos;s condition. Each element is rated on a scale of 1-3:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li><strong>Category 1:</strong> No immediate repair needed</li>
          <li><strong>Category 2:</strong> Repair or replacement needed but not urgent</li>
          <li><strong>Category 3:</strong> Urgent repair or replacement needed</li>
        </ul>
        <p className="text-white/40 leading-relaxed mb-4">The survey also includes a market valuation — this is the figure most buyers base their offer on.</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">2. The Energy Report</h3>
        <p className="text-white/40 leading-relaxed mb-4">An Energy Performance Certificate (EPC) rating from A (most efficient) to G (least efficient), plus recommendations for improvement. This is the same as in England.</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">3. The Property Questionnaire</h3>
        <p className="text-white/40 leading-relaxed mb-4">Completed by the seller, covering factual information: council tax band, parking, alterations, disputes, flooding history, and any other material facts.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">How Much Does a Home Report Cost?</h2>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Property Type</th><th className="p-3 text-center">Typical Cost</th></tr></thead>
          <tbody>
            {[['1-2 bed flat','£400-£500'],['3 bed semi/terraced','£500-£600'],['4 bed detached','£600-£750'],['Large/rural property','£700-£900']].map(([t,c],i)=>(
              <tr key={t} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className="p-3 font-medium text-white/50">{t}</td><td className="p-3 text-center text-white/40">{c}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>
        <p className="text-white/40 leading-relaxed mb-4 mt-6">The Home Report is valid for 12 weeks from the survey date. After that, lenders may require a refreshed valuation (typically £50–£100).</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">When You Do NOT Need a Home Report</h2>
        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <p className="text-indigo-400/80 text-sm leading-relaxed">You are exempt from providing a Home Report if you are selling privately — i.e., not through an estate agent or any form of marketing. This includes selling directly to a <Link href="/" className="underline font-semibold">cash buyer like Scot Cash Homes</Link>. This saves you £500–£700 immediately.</p>
        </div>
        <p className="text-white/40 leading-relaxed mb-4">Other exemptions include:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li>New-build properties (covered by NHBC warranty instead)</li>
          <li>Right to Buy sales (closed in Scotland since 2016)</li>
          <li>Properties being sold under compulsory purchase</li>
          <li>Mixed-use properties where residential is secondary</li>
          <li>Seasonal or holiday accommodation</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">How the Survey Rating Affects Your Sale</h2>
        <p className="text-white/40 leading-relaxed mb-4">A good Home Report (mostly Category 1 and 2 ratings) can speed up your sale — buyers and lenders have confidence in the property. A bad report (Category 3 ratings) can kill a sale:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li>Mortgage lenders may refuse to lend on properties with structural Category 3 issues</li>
          <li>Buyers will use Category 3 items to negotiate the price down significantly</li>
          <li>Some buyers will walk away entirely rather than take the risk</li>
        </ul>

        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-6 mb-6">
          <p className="text-yellow-300 font-semibold mb-2">Property with Category 3 issues?</p>
          <p className="text-yellow-400 text-sm">If your Home Report has major issues, selling to a <Link href="/sell-house-any-condition-scotland" className="underline font-semibold">cash buyer who accepts any condition</Link> means the report doesn&apos;t matter — we assess properties ourselves and buy regardless of survey ratings.</p>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">How to Get a Home Report</h2>
        <ol className="list-decimal ml-6 space-y-2 mb-6 text-white/40">
          <li>Contact a chartered surveyor (RICS accredited) in your area</li>
          <li>They&apos;ll arrange a convenient time to inspect the property</li>
          <li>The inspection takes 1-3 hours depending on property size</li>
          <li>You receive the completed report within 3-5 working days</li>
          <li>You must provide the report to any prospective buyer who requests it</li>
        </ol>
        <p className="text-white/40 leading-relaxed mb-4">Most estate agents will arrange the Home Report for you as part of their service — but you pay for it regardless of whether the house sells.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">The Bottom Line</h2>
        <p className="text-white/40 leading-relaxed mb-4">The Home Report is a £500–£700 cost you must pay before you can even list your property through an agent. It&apos;s designed to help buyers, but it&apos;s an upfront cost to sellers. If you want to avoid it entirely, selling privately to a cash buyer is the simplest route.</p>
      </div>
    </article>
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 gradient-animate" />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Skip the Home Report. Sell direct.</h2>
        <p className="text-white/60 mb-6">Free cash offer in 24 hours. No Home Report needed. No fees.</p>
        <a href="tel:01414590103" className="inline-flex bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-gray-100 transition glow-sm">Call Free: 0141 459 0103</a>
      </div>
    </section>
  </>)
}
