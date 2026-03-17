import Link from 'next/link'
export const metadata = { title: 'How Much Does It Cost to Sell a House in Scotland? (2026)', description: 'Every cost of selling a house in Scotland broken down. Home Report, estate agent fees, solicitor, mortgage exit fees, and how to avoid most of them.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-16 mesh-bg overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Blog</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.1] mb-5">How Much Does It Cost to Sell a House in Scotland?</h1>
        <p className="text-white/30 text-sm">Published March 2026 · 8 min read</p>
      </div>
    </section>
    <article className="relative py-16" style={{background:'#080818'}}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-white/40 leading-relaxed mb-4 text-lg">Selling a house isn&apos;t free — even if you don&apos;t pay the buyer anything. Here&apos;s a breakdown of every cost you&apos;ll face when selling a property in Scotland in 2026.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">The Full Cost Breakdown</h2>
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm"><thead><tr className="bg-white/[0.05] text-white/60"><th className="p-3 text-left">Cost</th><th className="p-3 text-center">Agent Sale</th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">Cash Buyer Sale</th></tr></thead>
          <tbody>
            {[['Home Report','£500-£700','Not needed (£0)'],['Estate agent commission','£2,000-£8,000 (1-3%)','Not needed (£0)'],['Solicitor / conveyancing','£800-£1,500','We pay (£0)'],['Mortgage exit fee','£50-£300','£50-£300'],['Energy Performance Certificate','Included in Home Report','Not needed'],['Mortgage payments while selling','£2,400-£6,000 (3-6 months)','£0-£800 (1-2 weeks)'],['Council tax while selling','£300-£900 (3-6 months)','£0-£100 (1-2 weeks)'],['Buildings insurance','£100-£250 (3-6 months)','Minimal'],['Property staging / repairs','£500-£5,000','Not needed (£0)'],['Removal costs','£500-£1,500','£500-£1,500']].map(([c,a,cb],i)=>(
              <tr key={c} className={i%2===0?'bg-white/[0.02]':'bg-transparent'}><td className="p-3 font-medium text-white/50">{c}</td><td className="p-3 text-center text-white/30">{a}</td><td className="p-3 text-center text-emerald-400 font-semibold">{cb}</td></tr>
            ))}
          </tbody></table>
        </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Cost by Cost: What You&apos;re Actually Paying</h2>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">1. Home Report — £500-£700</h3>
        <p className="text-white/40 leading-relaxed mb-4">Scotland&apos;s unique requirement. You must commission a <Link href="/blog/home-report-scotland-guide" className="text-indigo-400 hover:underline">Home Report</Link> before marketing your property through an agent. It includes a survey, valuation, energy report, and questionnaire. You pay this upfront regardless of whether the house sells.</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">2. Estate Agent Fees — £2,000-£8,000</h3>
        <p className="text-white/40 leading-relaxed mb-4">Most Scottish agents charge 1-1.5% + VAT. On a £200,000 sale at 1.25% + VAT, that&apos;s £3,000. Some charge higher rates, especially in rural areas. Online agents charge £500-£1,500 flat fee upfront (whether it sells or not).</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">3. Solicitor / Conveyancing — £800-£1,500</h3>
        <p className="text-white/40 leading-relaxed mb-4">Your solicitor handles missives, title checks, and the transfer. Costs include their fee plus outlays (registration, searches, etc). This is mandatory for all sales — but when selling to a cash buyer like <Link href="/" className="text-indigo-400 font-semibold hover:underline">Scot Cash Homes</Link>, we pay your solicitor costs.</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">4. Mortgage Exit Fee — £50-£300</h3>
        <p className="text-white/40 leading-relaxed mb-4">Most lenders charge a small fee for closing your mortgage account. Check your terms — some also charge early repayment charges (ERCs) if you&apos;re within a fixed rate period. ERCs can be 1-5% of the outstanding balance, so check before committing.</p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">5. Ongoing Costs While Waiting</h3>
        <p className="text-white/40 leading-relaxed mb-4">This is the cost most sellers forget. While your property sits on the market for 3-6 months, you&apos;re still paying:</p>
        <ul className="list-disc ml-6 space-y-2 mb-6 text-white/40">
          <li>Mortgage interest — £600-£1,200/month on a typical Scottish property</li>
          <li>Council tax — £100-£200/month</li>
          <li>Buildings insurance — £20-£50/month</li>
          <li>Heating/maintenance — especially in winter to keep the property presentable for viewings</li>
        </ul>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">6. Capital Gains Tax (If Applicable)</h3>
        <p className="text-white/40 leading-relaxed mb-4">If the property is <strong>not</strong> your main residence (e.g., a buy-to-let, second home, or <Link href="/sell-inherited-house-scotland" className="text-indigo-400 hover:underline">inherited property</Link>), you may owe Capital Gains Tax on the profit. Current rates are 18% (basic rate) or 24% (higher rate) on residential property gains above your annual exempt amount (£3,000 in 2025/26).</p>
        <p className="text-white/40 leading-relaxed mb-4">CGT applies regardless of how you sell — cash buyer or agent. Consult an accountant for your specific situation.</p>

        <h2 className="text-2xl font-bold text-white mb-4 mt-10">Total Cost: Traditional vs Cash Buyer</h2>
        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-white mb-3">Traditional Sale (£200K property)</h3>
              <ul className="space-y-1 text-sm text-white/40 mb-3">
                <li>Home Report: £600</li>
                <li>Agent (1.5%): £3,000</li>
                <li>Solicitor: £1,200</li>
                <li>5 months mortgage: £4,000</li>
                <li>5 months council tax: £750</li>
                <li>Insurance + maintenance: £500</li>
              </ul>
              <p className="font-bold text-red-400 text-lg">Total: ~£10,050</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-3">Cash Buyer Sale (£200K property)</h3>
              <ul className="space-y-1 text-sm text-white/40 mb-3">
                <li>Home Report: £0</li>
                <li>Agent: £0</li>
                <li>Solicitor: £0 (we pay)</li>
                <li>2 weeks mortgage: £400</li>
                <li>2 weeks council tax: £50</li>
                <li>Insurance + maintenance: £0</li>
              </ul>
              <p className="font-bold text-indigo-400 text-lg">Total: ~£450</p>
            </div>
          </div>
        </div>
        <p className="text-white/40 leading-relaxed mb-4">The difference in selling costs alone is <strong>nearly £10,000</strong>. This significantly closes the gap between a cash offer at 80% and a full market price sale through an agent.</p>

        <div className="glass-strong rounded-2xl gradient-border p-6 mb-6">
          <h3 className="font-bold text-indigo-300 mb-2">Want to see the real numbers for your property?</h3>
          <p className="text-indigo-400/80 text-sm leading-relaxed">Get a <Link href="/" className="underline font-semibold">free cash offer from Scot Cash Homes</Link> and compare it against what you&apos;d actually receive through an agent after all costs. You might be surprised how close they are.</p>
        </div>
      </div>
    </article>
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 gradient-animate" />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Zero fees. Zero costs. Zero stress.</h2>
        <p className="text-white/60 mb-6">Free cash offer in 24 hours. The price we offer is the price you get.</p>
        <a href="tel:01414590103" className="inline-flex bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-gray-100 transition glow-sm">Call Free: 0141 459 0103</a>
      </div>
    </section>
  </>)
}
