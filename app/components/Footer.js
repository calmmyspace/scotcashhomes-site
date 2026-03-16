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
  ]
  const situations = [
    { name: 'Inherited Property', href: '/sell-inherited-house-scotland' },
    { name: 'Divorce & Separation', href: '/sell-house-divorce-scotland' },
    { name: 'Facing Repossession', href: '/sell-house-repossession-scotland' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">SC</div>
              <span className="text-lg font-bold text-white">Scot Cash <span className="text-brand-400">Homes</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-4">Scotland&apos;s trusted cash home buyer. We buy any house, any condition, any location. Cash offer in 24 hours. Zero fees.</p>
            <a href="tel:01414590103" className="text-brand-400 font-semibold text-lg">0141 459 0103</a>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Areas We Cover</h4>
            <ul className="space-y-2">
              {cities.map(c => <li key={c.href}><Link href={c.href} className="text-sm hover:text-white transition">Sell House Fast {c.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Situations</h4>
            <ul className="space-y-2">
              {situations.map(s => <li key={s.href}><Link href={s.href} className="text-sm hover:text-white transition">{s.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/blog/how-to-sell-house-fast-scotland" className="text-sm hover:text-white transition">How to Sell Fast</Link></li>
              <li><Link href="/blog/how-long-to-sell-house-scotland" className="text-sm hover:text-white transition">How Long Does It Take?</Link></li>
              <li><a href="mailto:info@scotcashhomes.com" className="text-sm hover:text-white transition">info@scotcashhomes.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; 2026 Scot Cash Homes. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
