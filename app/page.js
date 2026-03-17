'use client'
import LeadForm from './components/LeadForm'
import Link from 'next/link'

const stats = [
  { num: '500+', label: 'Properties Bought' },
  { num: '7 Days', label: 'Average Completion' },
  { num: '£0', label: 'Fees Charged' },
  { num: '100%', label: 'Completion Rate' },
]

const steps = [
  { num: '01', title: 'Tell Us About Your Property', desc: 'Fill in our quick form or call us. Takes 2 minutes. We just need your postcode and a few details.' },
  { num: '02', title: 'Get Your Cash Offer', desc: 'We assess your property and present a fair, no-obligation cash offer within 24 hours. No pressure.' },
  { num: '03', title: 'Get Paid — You Choose When', desc: 'Accept the offer and we handle everything. Solicitors, paperwork, costs. Cash in your bank in 7 days or on your timeline.' },
]

const benefits = [
  { icon: '⚡', title: 'Cash in 7 Days', desc: 'We use our own funds. No mortgage approvals, no waiting, no uncertainty.' },
  { icon: '💷', title: 'Zero Fees', desc: 'No estate agent commission, no solicitor fees, no hidden costs. The price we offer is the price you get.' },
  { icon: '🏠', title: 'Any Condition', desc: 'Damp, structural issues, fire damage, outdated — we buy it as-is. No repairs needed.' },
  { icon: '🔒', title: 'Guaranteed Sale', desc: 'No chains, no fall-throughs, no last-minute price drops. Once we agree, it happens.' },
  { icon: '👁️', title: 'No Viewings', desc: 'No strangers in your home. No for-sale sign on your street. Completely private.' },
  { icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', title: 'Scottish & Local', desc: 'We\'re based in Scotland. We know Scottish law, Scottish property, and Scottish people.' },
]

const situations = [
  { title: 'Inherited Property', desc: 'Don\'t want or can\'t maintain an inherited home? We buy probate properties in any condition.', href: '/sell-inherited-house-scotland' },
  { title: 'Divorce & Separation', desc: 'A fast, clean sale lets both parties move on. Confidential and sensitive.', href: '/sell-house-divorce-scotland' },
  { title: 'Facing Repossession', desc: 'Stop repossession, clear your mortgage, protect your credit. We can complete before the court date.', href: '/sell-house-repossession-scotland' },
  { title: 'Problem Property', desc: 'Subsidence, damp, Japanese knotweed, non-standard construction — we still buy it.', href: '#' },
  { title: 'Tenanted Property', desc: 'Sell with tenants in situ. No need for eviction or vacant possession.', href: '#' },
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
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/scothouse1/1920/1080')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 to-brand-900/70" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Buying Properties Across Scotland
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.1] mb-6">
              Sell Your House<br /><span className="text-brand-300">Fast for Cash.</span>
            </h1>
            <p className="text-lg text-white/70 mb-6 max-w-md leading-relaxed">
              Get a fair cash offer in 24 hours. No fees, no chains, no estate agents. We buy any house in Scotland in as little as 7 days.
            </p>
            <div className="flex flex-wrap gap-4 mb-8 text-sm text-white/60">
              <span className="flex items-center gap-1.5">✓ No fees</span>
              <span className="flex items-center gap-1.5">✓ Any condition</span>
              <span className="flex items-center gap-1.5">✓ Cash in 7 days</span>
              <span className="flex items-center gap-1.5">✓ Guaranteed sale</span>
            </div>
            <a href="tel:01414590103" className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3.5 rounded-lg font-bold text-base hover:bg-gray-100 transition md:hidden">
              📞 Call Free: 0141 459 0103
            </a>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-1">Get Your Free Cash Offer</h2>
            <p className="text-white/50 text-sm mb-5">No obligation. Takes 60 seconds.</p>
            <LeadForm source="homepage-hero" dark={true} />
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="bg-white border-b py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl font-bold text-brand-600">{s.num}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">Simple Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Sell in 3 easy steps</h2>
            <p className="text-gray-500 max-w-md mx-auto">No paperwork, no stress, no surprises. We handle everything.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(s => (
              <div key={s.num} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center">
                <div className="w-14 h-14 bg-brand-600 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-5">{s.num}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Us ─── */}
      <section id="why" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">Why Scot Cash Homes</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">The fastest, fairest way to sell</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map(b => (
              <div key={b.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-brand-200 hover:shadow-lg transition">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Comparison Table ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Us vs Estate Agents</h2>
            <p className="text-gray-500">See why thousands choose a cash sale.</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="grid grid-cols-3 bg-gray-900 text-white text-sm font-semibold">
              <div className="p-4"></div>
              <div className="p-4 text-center bg-brand-600">Scot Cash Homes</div>
              <div className="p-4 text-center">Estate Agent</div>
            </div>
            {comparison.map((c, i) => (
              <div key={c.feature} className={`grid grid-cols-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <div className="p-4 font-medium text-gray-700">{c.feature}</div>
                <div className="p-4 text-center text-brand-600 font-semibold">{c.us}</div>
                <div className="p-4 text-center text-gray-400">{c.them}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Situations ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">Whatever Your Situation</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">We can help</h2>
            <p className="text-gray-500 max-w-md mx-auto">No judgement. Just solutions.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {situations.map(s => (
              <Link key={s.title} href={s.href} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-brand-200 hover:shadow-lg transition group">
                <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Scottish homeowners</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="flex gap-0.5 mb-4">{[...Array(t.stars)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-400">{t.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Areas ─── */}
      <section id="areas" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">Scotland-Wide</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">We buy houses across Scotland</h2>
            <p className="text-gray-500">Click your city for local information and a free offer.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cities.map(c => (
              <Link key={c.href} href={c.href} className="bg-brand-50 border border-brand-100 rounded-xl p-5 text-center hover:bg-brand-100 hover:border-brand-300 transition group">
                <div className="text-lg font-bold text-brand-700 group-hover:text-brand-800">{c.name}</div>
                <div className="text-xs text-brand-500">Sell house fast →</div>
              </Link>
            ))}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
              <div className="text-lg font-bold text-gray-400">+ All Scotland</div>
              <div className="text-xs text-gray-400">Every city & town</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to sell?</h2>
          <p className="text-white/70 text-lg mb-8">Free cash offer in 24 hours. No fees. No obligation. Any condition.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01414590103" className="bg-white text-brand-700 px-8 py-4 rounded-lg font-bold text-base hover:bg-gray-100 transition">
              📞 Call Free: 0141 459 0103
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-white/10 transition">
              Get Online Offer
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
