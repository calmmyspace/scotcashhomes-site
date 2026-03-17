'use client'
import { useState } from 'react'

export default function LeadForm({ source = 'homepage', dark = false }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const fd = new FormData(e.target)
    const data = { name: fd.get('name'), phone: fd.get('phone'), email: fd.get('email'), postcode: fd.get('postcode'), source }
    try {
      await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    } catch (err) { /* still show success */ }
    setSubmitted(true)
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className={`p-8 rounded-2xl text-center ${dark ? 'glass-strong' : 'bg-indigo-50 border border-indigo-200'}`}>
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/25">
          <span className="text-2xl text-white">✓</span>
        </div>
        <h3 className={`text-xl font-bold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>Offer Request Received!</h3>
        <p className={dark ? 'text-white/40' : 'text-gray-600'}>We&apos;ll call you within 24 hours with your free cash offer. No obligation.</p>
      </div>
    )
  }

  const inputClass = dark
    ? 'w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder:text-white/25 focus:border-indigo-400/50 focus:bg-white/[0.08] outline-none transition duration-300'
    : 'w-full px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition duration-300'

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input name="name" required placeholder="Your full name" className={inputClass} />
      <input name="phone" type="tel" required placeholder="Phone number" className={inputClass} />
      <input name="email" type="email" required placeholder="Email address" className={inputClass} />
      <input name="postcode" required placeholder="Property postcode (e.g. G1 2AB)" className={inputClass} />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600 text-white py-4 rounded-xl font-bold text-base hover:from-indigo-400 hover:to-indigo-500 transition disabled:opacity-50 shadow-lg shadow-indigo-500/25"
      >
        {loading ? 'Submitting...' : 'Get My Free Cash Offer →'}
      </button>
      <p className={`text-xs text-center ${dark ? 'text-white/20' : 'text-gray-400'}`}>Free, no-obligation offer. We&apos;ll never share your details.</p>
    </form>
  )
}
