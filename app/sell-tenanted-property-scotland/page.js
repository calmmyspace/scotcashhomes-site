import LeadForm from '../components/LeadForm'
export const metadata = { title: 'Sell a Tenanted Property in Scotland — No Eviction Needed', description: 'Sell your tenanted property in Scotland without evicting tenants. We buy with sitting tenants, HMOs, and all tenancy types. Cash offer in 24 hours.' }
export default function Page() {
  return (<>
    <section className="relative pt-32 pb-20 mesh-bg overflow-hidden">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Tenanted Property</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">Sell with<br /><span className="text-indigo-400">tenants in situ</span></h1>
          <p className="text-white/70 text-lg mb-4 leading-relaxed">Want to sell your rental property without the hassle of evicting tenants? We buy tenanted properties across Scotland — any tenancy type, any condition.</p>
          <ul className="space-y-2 text-white/60 text-sm mb-6">
            <li>✓ No eviction process needed</li>
            <li>✓ No vacant possession required</li>
            <li>✓ Private Residential Tenancies accepted</li>
            <li>✓ HMO properties accepted</li>
            <li>✓ Problem tenants? We still buy</li>
            <li>✓ Cash offer in 24 hours</li>
          </ul>
        </div>
        <div className="glass-strong rounded-3xl p-8 gradient-border">
          <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
          <p className="text-white/30 text-sm mb-5">Tenanted property? No problem.</p>
          <LeadForm source="tenanted-property" dark={true} />
        </div>
      </div>
    </section>
    <section className="relative py-16 max-w-4xl mx-auto px-6" style={{background:'#080818'}}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10">
      <h2 className="text-2xl font-bold text-white mb-4">Why Selling a Tenanted Property Is Hard</h2>
      <p className="text-white/40 leading-relaxed mb-6">In Scotland, tenants on a Private Residential Tenancy (PRT) have strong legal protections. You can only evict on specific grounds, and the process can take 3-6 months through the First-tier Tribunal. Even then, there&apos;s no guarantee the tribunal will grant an eviction order just because you want to sell.</p>
      <p className="text-white/40 leading-relaxed mb-8">Most estate agents won&apos;t list a tenanted property, and most mortgage lenders won&apos;t approve a buyer purchasing a property with sitting tenants. That leaves you stuck — until now.</p>

      <h2 className="text-2xl font-bold text-white mb-6">Selling to Us vs Evicting First</h2>
      <div className="overflow-x-auto mb-8">
        <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
        <table className="w-full text-sm"><thead><tr className="bg-white/[0.03] text-white"><th className="p-3 text-left"></th><th className="p-3 text-center bg-gradient-to-r from-indigo-600 to-indigo-500">Sell to Us (With Tenants)</th><th className="p-3 text-center">Evict Then Sell</th></tr></thead>
        <tbody>
          {[['Timeline','7-14 days','6-12 months'],['Eviction needed','No','Yes (tribunal process)'],['Legal costs','£0','£1,000-£3,000'],['Void period','None','2-6 months no rent'],['Tenant relationship','Preserved','Damaged'],['Certainty','100% guaranteed','Eviction may be refused'],['Your stress','Minimal','Significant']].map(([f,us,them],i)=>(
            <tr key={f} className={i%2===0?'bg-transparent':'bg-white/[0.02]'}><td className="p-3 font-medium text-white/50">{f}</td><td className="p-3 text-center text-emerald-400 font-semibold">{us}</td><td className="p-3 text-center text-white/20">{them}</td></tr>
          ))}
        </tbody></table>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">We Buy All Types of Tenanted Property</h2>
      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {['Private Residential Tenancies (PRT)','Short Assured Tenancies','HMO Licensed Properties','Ex-Council Buy-to-Let','Multi-unit Buildings','Properties with Rent Arrears','Properties with Problem Tenants','Housing Association Transfers'].map(t=>(
          <div key={t} className="card-3d rounded-xl px-4 py-3 text-sm text-white/50 font-medium">{t}</div>
        ))}
      </div>

      <div className="glass-strong rounded-3xl gradient-border p-8">
        <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,i)=><span key={i} className="text-yellow-400">★</span>)}</div>
        <p className="text-white/50 italic mb-3">&ldquo;Had three tenanted flats in Paisley. Wanted out of the landlord game but couldn&apos;t face evicting anyone. Scot Cash Homes bought all three with tenants in place. Fair price, quick completion, everyone happy.&rdquo;</p>
        <p className="font-semibold text-white">Brian K., Paisley</p>
      </div>
      </div>
    </section>
  </>)
}
