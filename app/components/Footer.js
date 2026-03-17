import Link from 'next/link'

export default function Footer() {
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
  const situations = [
    { name: 'Inherited Property', href: '/sell-inherited-house-scotland' },
    { name: 'Divorce & Separation', href: '/sell-house-divorce-scotland' },
    { name: 'Facing Repossession', href: '/sell-house-repossession-scotland' },
    { name: 'Tenanted Property', href: '/sell-tenanted-property-scotland' },
    { name: 'Council House', href: '/sell-council-house-scotland' },
    { name: 'Negative Equity', href: '/sell-house-negative-equity-scotland' },
    { name: 'Any Condition', href: '/sell-house-any-condition-scotland' },
  ]

  return (
    <footer className="relative" style={{background:'#040410'}}>
      {/* Gradient glow top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="h-20 bg-gradient-to-b from-indigo-500/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 pb-8">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20">SC</div>
              <span className="text-lg font-bold text-white">Scot Cash <span className="text-indigo-400">Homes</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-4 text-white/25">Scotland&apos;s trusted cash home buyer. We buy any house, any condition, any location. Cash offer in 24 hours. Zero fees.</p>
            <a href="tel:01414590103" className="text-indigo-400 font-semibold text-lg hover:text-indigo-300 transition">0141 459 0103</a>
          </div>
          <div>
            <h4 className="text-white/80 font-semibold text-sm mb-4">Areas A-G</h4>
            <ul className="space-y-2">
              {cities.filter(c => c.name.match(/^[A-G]/)).map(c => <li key={c.href}><Link href={c.href} className="text-sm text-white/25 hover:text-indigo-400 transition">{c.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white/80 font-semibold text-sm mb-4">Areas H-Z</h4>
            <ul className="space-y-2">
              {cities.filter(c => c.name.match(/^[H-Z]/)).map(c => <li key={c.href}><Link href={c.href} className="text-sm text-white/25 hover:text-indigo-400 transition">{c.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white/80 font-semibold text-sm mb-4">Situations</h4>
            <ul className="space-y-2">
              {situations.map(s => <li key={s.href}><Link href={s.href} className="text-sm text-white/25 hover:text-cyan-400 transition">{s.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white/80 font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/blog/how-to-sell-house-fast-scotland" className="text-sm text-white/25 hover:text-emerald-400 transition">How to Sell Fast</Link></li>
              <li><Link href="/blog/how-long-to-sell-house-scotland" className="text-sm text-white/25 hover:text-emerald-400 transition">How Long Does It Take?</Link></li>
              <li><Link href="/blog/home-report-scotland-guide" className="text-sm text-white/25 hover:text-emerald-400 transition">Home Reports Guide</Link></li>
              <li><Link href="/blog/cash-buyers-vs-estate-agents-scotland" className="text-sm text-white/25 hover:text-emerald-400 transition">Cash Buyers vs Agents</Link></li>
              <li><Link href="/blog/cost-of-selling-house-scotland" className="text-sm text-white/25 hover:text-emerald-400 transition">Cost of Selling</Link></li>
              <li><a href="mailto:info@scotcashhomes.com" className="text-sm text-white/25 hover:text-white transition">info@scotcashhomes.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/15">
          <p>&copy; 2026 Scot Cash Homes. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white/40 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/40 transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
