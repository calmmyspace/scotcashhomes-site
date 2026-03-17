'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-strong py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/25">SC</div>
          <span className="text-lg font-bold text-white">Scot Cash <span className="text-indigo-400">Homes</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/#how" className="text-white/50 hover:text-white transition">How It Works</Link>
          <Link href="/#why" className="text-white/50 hover:text-white transition">Why Us</Link>
          <Link href="/#areas" className="text-white/50 hover:text-white transition">Areas</Link>
          <Link href="/blog/how-to-sell-house-fast-scotland" className="text-white/50 hover:text-white transition">Blog</Link>
          <a href="tel:01414590103" className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:from-indigo-400 hover:to-indigo-500 transition text-sm shadow-lg shadow-indigo-500/25">
            0141 459 0103
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5">
          <span className="w-6 h-0.5 bg-white/70 transition"></span>
          <span className="w-6 h-0.5 bg-white/70 transition"></span>
          <span className="w-6 h-0.5 bg-white/70 transition"></span>
        </button>
      </div>
      {open && (
        <div className="md:hidden glass-strong border-t border-white/10 p-6 flex flex-col gap-4 text-sm font-medium mt-2 mx-4 rounded-2xl">
          <Link href="/#how" onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition">How It Works</Link>
          <Link href="/#why" onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition">Why Us</Link>
          <Link href="/#areas" onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition">Areas We Cover</Link>
          <Link href="/blog/how-to-sell-house-fast-scotland" onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition">Blog</Link>
          <a href="tel:01414590103" className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-5 py-3 rounded-xl font-semibold text-center shadow-lg shadow-indigo-500/25">Call Free: 0141 459 0103</a>
        </div>
      )}
    </nav>
  )
}
