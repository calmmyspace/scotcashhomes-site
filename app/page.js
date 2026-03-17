'use client'
import LeadForm from './components/LeadForm'
import Link from 'next/link'

const stats = [
  { num: '500+', label: 'Properties Bought', color: 'from-indigo-400 to-cyan-400' },
  { num: '7 Days', label: 'Average Completion', color: 'from-cyan-400 to-emerald-400' },
  { num: '£0', label: 'Fees Charged', color: 'from-emerald-400 to-indigo-400' },
  { num: '100%', label: 'Completion Rate', color: 'from-indigo-400 to-emerald-400' },
]

const steps = [
  { num: '01', title: 'Tell Us About Your Property', desc: 'Fill in our quick form or call us. Takes 2 minutes. We just need your postcode and a few details.', gradient: 'from-indigo-500 to-indigo-600' },
  { num: '02', title: 'Get Your Cash Offer', desc: 'We assess your property and present a fair, no-obligation cash offer within 24 hours. No pressure.', gradient: 'from-cyan-500 to-cyan-600' },
  { num: '03', title: 'Get Paid — You Choose When', desc: 'Accept the offer and we handle everything. Solicitors, paperwork, costs. Cash in your bank in 7 days or on your timeline.', gradient: 'from-emerald-500 to-emerald-600' },
]

const benefits = [
  { icon: '⚡', title: 'Cash in 7 Days', desc: 'We use our own funds. No mortgage approvals, no waiting, no uncertainty.', glow: 'hover:shadow-[0_0_40px_rgba(99,102,241,0.15)]' },
  { icon: '💷', title: 'Zero Fees', desc: 'No estate agent commission, no solicitor fees, no hidden costs. The price we offer is the price you get.', glow: 'hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]' },
  { icon: '🏠', title: 'Any Condition', desc: 'Damp, structural issues, fire damage, outdated — we buy it as-is. No repairs needed.', glow: 'hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]' },
  { icon: '🔒', title: 'Guaranteed Sale', desc: 'No chains, no fall-throughs, no last-minute price drops. Once we agree, it happens.', glow: 'hover:shadow-[0_0_40px_rgba(99,102,241,0.15)]' },
  { icon: '👁️', title: 'No Viewings', desc: 'No strangers in your home. No for-sale sign on your street. Completely private.', glow: 'hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]' },
  { icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', title: 'Scottish & Local', desc: 'We\'re based in Scotland. We know Scottish law, Scottish property, and Scottish people.', glow: 'hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]' },
]

const situations = [
  { title: 'Inherited Property', desc: 'Don\'t want or can\'t maintain an inherited home? We buy probate properties in any condition.', href: '/sell-inherited-house-scotland' },
  { title: 'Divorce & Separation', desc: 'A fast, clean sale lets both parties move on. Confidential and sensitive.', href: '/sell-house-divorce-scotland' },
  { title: 'Facing Repossession', desc: 'Stop repossession, clear your mortgage, protect your credit. We can complete before the court date.', href: '/sell-house-repossession-scotland' },
  { title: 'Any Condition', desc: 'Subsidence, damp, Japanese knotweed, non-standard construction — we still buy it.', href: '/sell-house-any-condition-scotland' },
  { title: 'Tenanted Property', desc: 'Sell with tenants in situ. No need for eviction or vacant possession.', href: '/sell-tenanted-property-scotland' },
  { title: 'Council House', desc: 'Bought via Right to Buy? Ex-council, non-standard construction — we buy them all.', href: '/sell-council-house-scotland' },
  { title: 'Negative Equity', desc: 'Owe more than it\'s worth? We can help negotiate with your lender for a managed sale.', href: '/sell-house-negative-equity-scotland' },
  { title: 'Relocating', desc: 'New job, new city, no time to wait 6 months. We complete on your schedule.', href: '#' },
]

const cities = [
  { name: 'Glasgow', href: '/sell-house-fast-glasgow' },
  { name: 'Edinburgh', href: '/sell-house-fast-edinburgh' },
  { name: 'Dundee', href: '/sell-house-fast-dundee' },
  { name: 'Aberdeen', href: '/sell-house-fast-aberdeen' },
  { name: 'Inverness', href: '/sell-house-fast-inverness' },
  { name: 'Stirling', href: '/sell-house-fast-stirling' },
  { name: 'Perth', href: '/sell-house-fast-perth' },
  { name: 'Falkirk', href: '/sell-house-fast-falkirk' },
  { name: 'Kilmarnock', href: '/sell-house-fast-kilmarnock' },
  { name: 'East Kilbride', href: '/sell-house-fast-east-kilbride' },
  { name: 'Hamilton', href: '/sell-house-fast-hamilton' },
  { name: 'Livingston', href: '/sell-house-fast-livingston' },
  { name: 'Ayr', href: '/sell-house-fast-ayr' },
  { name: 'Kirkcaldy', href: '/sell-house-fast-kirkcaldy' },
  { name: 'Motherwell', href: '/sell-house-fast-motherwell' },
]

const testimonials = [
  { name: 'James T.', location: 'Glasgow', text: 'They made selling my home quick and hassle-free, exactly what I needed during a tough time.', stars: 5 },
  { name: 'Sophie L.', location: 'Edinburgh', text: 'My flat had been on the market 4 months. Scot Cash Homes completed in 12 days. Lifesaver.', stars: 5 },
  { name: 'Craig M.', location: 'Dundee', text: 'No messing about. Fair offer, fast completion, zero fees. Exactly what they promised.', stars: 5 },
]

const comparison = [
  { feature: 'Time to sell', us: '7-14 days', them: '3-6 months' },
  { feature: 'Fees', us: '£0', them: '£5,000-£15,000' },
  { feature: 'Viewings', us: 'None', them: 'Dozens' },
  { feature: 'Home Report', us: 'Not needed', them: '£500-£700' },
  { feature: 'Certainty', us: '100% guaranteed', them: '1 in 3 fall through' },
  { feature: 'Condition', us: 'Any condition', them: 'Must be presentable' },
  { feature: 'Solicitor costs', us: 'We pay', them: 'You pay (£1,000+)' },
]

export default function Home() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative min-h-screen flex items-center overflow-hidden mesh-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-emerald-400 rounded-full pulse-glow" />
              <span className="text-xs font-semibold text-white/80">Buying Properties Across Scotland</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.08] mb-6">
              Sell Your House<br /><span className="text-gradient-bright">Fast for Cash.</span>
            </h1>
            <p className="text-lg text-white/50 mb-6 max-w-md leading-relaxed">
              Get a fair cash offer in 24 hours. No fees, no chains, no estate agents. We buy any house in Scotland in as little as 7 days.
            </p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm text-white/40">
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> No fees</span>
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> Any condition</span>
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> Cash in 7 days</span>
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> Guaranteed sale</span>
            </div>
            <a href="tel:01414590103" className="inline-flex items-center gap-2 bg-white text-indigo-700 px-6 py-3.5 rounded-xl font-bold text-base hover:bg-indigo-50 transition md:hidden glow-sm">
              Call Free: 0141 459 0103
            </a>
          </div>
          <div className="glass-strong rounded-3xl p-8 gradient-border">
            <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
            <p className="text-white/40 text-sm mb-5">No obligation. Takes 60 seconds.</p>
            <LeadForm source="homepage-hero" dark={true} />
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="relative py-10 border-y border-white/5" style={{background:'rgba(255,255,255,0.02)'}}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map(s => (
            <div key={s.label} className="py-2">
              <div className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>{s.num}</div>
              <div className="text-sm text-white/30 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how" className="relative py-24 mesh-bg overflow-hidden">
        <div className="orb orb-3" style={{opacity:0.2}} />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-2">Simple Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sell in <span className="text-gradient">3 easy steps</span></h2>
            <p className="text-white/30 max-w-md mx-auto">No paperwork, no stress, no surprises. We handle everything.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(s => (
              <div key={s.num} className="card-3d rounded-3xl p-8 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${s.gradient} rounded-2xl flex items-center justify-center text-xl font-bold text-white mx-auto mb-6 shadow-lg`}>{s.num}</div>
                <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Us ─── */}
      <section id="why" className="relative py-24 overflow-hidden" style={{background:'#080818'}}>
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-cyan-400 font-semibold text-sm uppercase tracking-wider mb-2">Why Scot Cash Homes</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The fastest, fairest way to sell</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map(b => (
              <div key={b.title} className={`card-3d rounded-3xl p-7 ${b.glow}`}>
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{b.title}</h3>
                <p className="text-white/35 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Comparison Table ─── */}
      <section className="relative py-24 mesh-bg overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Us vs <span className="text-white/40">Estate Agents</span></h2>
            <p className="text-white/30">See why thousands choose a cash sale.</p>
          </div>
          <div className="glass-strong rounded-3xl overflow-hidden gradient-border">
            <div className="grid grid-cols-3 text-sm font-semibold">
              <div className="p-4 bg-white/5"></div>
              <div className="p-4 text-center bg-gradient-to-r from-indigo-600 to-indigo-500 text-white">Scot Cash Homes</div>
              <div className="p-4 text-center text-white/40 bg-white/5">Estate Agent</div>
            </div>
            {comparison.map((c, i) => (
              <div key={c.feature} className={`grid grid-cols-3 text-sm ${i % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'}`}>
                <div className="p-4 font-medium text-white/60">{c.feature}</div>
                <div className="p-4 text-center text-emerald-400 font-semibold">{c.us}</div>
                <div className="p-4 text-center text-white/20">{c.them}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Situations ─── */}
      <section className="relative py-24 overflow-hidden" style={{background:'#080818'}}>
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-2">Whatever Your Situation</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">We can help</h2>
            <p className="text-white/30 max-w-md mx-auto">No judgement. Just solutions.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {situations.map((s, i) => (
              <Link key={s.title} href={s.href} className="card-3d rounded-2xl p-6 group">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${i % 3 === 0 ? 'from-indigo-500/20 to-indigo-600/20' : i % 3 === 1 ? 'from-cyan-500/20 to-cyan-600/20' : 'from-emerald-500/20 to-emerald-600/20'} flex items-center justify-center mb-4`}>
                  <span className={`text-sm font-bold ${i % 3 === 0 ? 'text-indigo-400' : i % 3 === 1 ? 'text-cyan-400' : 'text-emerald-400'}`}>{String(i+1).padStart(2,'0')}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-indigo-300 transition">{s.title}</h3>
                <p className="text-white/30 text-sm leading-relaxed">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="relative py-24 mesh-bg overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trusted by <span className="text-gradient">Scottish homeowners</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="glass-strong rounded-3xl p-8 gradient-border">
                <div className="flex gap-1 mb-4">{[...Array(t.stars)].map((_, i) => <span key={i} className="text-yellow-400 text-lg">★</span>)}</div>
                <p className="text-white/60 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-white/30">{t.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Areas ─── */}
      <section id="areas" className="relative py-24 overflow-hidden" style={{background:'#080818'}}>
        <div className="absolute inset-0 grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-2">Scotland-Wide</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">We buy houses across Scotland</h2>
            <p className="text-white/30">Click your city for local information and a free offer.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {cities.map(c => (
              <Link key={c.href} href={c.href} className="card-3d rounded-2xl p-4 text-center group">
                <div className="text-base font-bold text-white group-hover:text-indigo-300 transition">{c.name}</div>
                <div className="text-xs text-white/25 mt-1 group-hover:text-indigo-400/60 transition">Sell house fast →</div>
              </Link>
            ))}
            <div className="rounded-2xl p-4 text-center border border-dashed border-white/10">
              <div className="text-base font-bold text-white/20">+ All Scotland</div>
              <div className="text-xs text-white/15 mt-1">Every city & town</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 gradient-animate" />
        <div className="orb" style={{width:'300px',height:'300px',background:'rgba(34,211,238,0.3)',top:'-50px',right:'-50px',filter:'blur(100px)',position:'absolute'}} />
        <div className="orb" style={{width:'250px',height:'250px',background:'rgba(16,185,129,0.2)',bottom:'-50px',left:'-50px',filter:'blur(100px)',position:'absolute'}} />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Ready to sell?</h2>
          <p className="text-white/60 text-lg mb-8">Free cash offer in 24 hours. No fees. No obligation. Any condition.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01414590103" className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-indigo-50 transition glow-sm">
              Call Free: 0141 459 0103
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="border-2 border-white/20 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/10 hover:border-white/30 transition backdrop-blur-sm">
              Get Online Offer
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
