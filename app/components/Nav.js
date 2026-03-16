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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">SC</div>
          <span className={`text-lg font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>Scot Cash <span className="text-brand-500">Homes</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/#how" className={`${scrolled ? 'text-gray-600 hover:text-brand-600' : 'text-white/80 hover:text-white'} transition`}>How It Works</Link>
          <Link href="/#why" className={`${scrolled ? 'text-gray-600 hover:text-brand-600' : 'text-white/80 hover:text-white'} transition`}>Why Us</Link>
          <Link href="/#areas" className={`${scrolled ? 'text-gray-600 hover:text-brand-600' : 'text-white/80 hover:text-white'} transition`}>Areas</Link>
          <Link href="/blog/how-to-sell-house-fast-scotland" className={`${scrolled ? 'text-gray-600 hover:text-brand-600' : 'text-white/80 hover:text-white'} transition`}>Blog</Link>
          <a href="tel:01414590103" className="bg-brand-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-700 transition text-sm">
            0141 459 0103
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5">
          <span className={`w-6 h-0.5 ${scrolled ? 'bg-gray-900' : 'bg-white'} transition`}></span>
          <span className={`w-6 h-0.5 ${scrolled ? 'bg-gray-900' : 'bg-white'} transition`}></span>
          <span className={`w-6 h-0.5 ${scrolled ? 'bg-gray-900' : 'bg-white'} transition`}></span>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t p-6 flex flex-col gap-4 text-sm font-medium">
          <Link href="/#how" onClick={() => setOpen(false)} className="text-gray-700">How It Works</Link>
          <Link href="/#why" onClick={() => setOpen(false)} className="text-gray-700">Why Us</Link>
          <Link href="/#areas" onClick={() => setOpen(false)} className="text-gray-700">Areas We Cover</Link>
          <a href="tel:01414590103" className="bg-brand-600 text-white px-5 py-3 rounded-lg font-semibold text-center">Call Free: 0141 459 0103</a>
        </div>
      )}
    </nav>
  )
}
