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
      <div className={`p-8 rounded-2xl text-center ${dark ? 'bg-brand-900/50 border border-brand-700' : 'bg-brand-50 border border-brand-200'}`}>
        <div className="text-4xl mb-3">✅</div>
        <h3 className={`text-xl font-bold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>Offer Request Received!</h3>
        <p className={dark ? 'text-gray-300' : 'text-gray-600'}>We&apos;ll call you within 24 hours with your free cash offer. No obligation.</p>
      </div>
    )
  }

  const inputClass = dark
    ? 'w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-brand-400 outline-none transition'
    : 'w-full px-4 py-3 rounded-lg bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition'

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input name="name" required placeholder="Your full name" className={inputClass} />
      <input name="phone" type="tel" required placeholder="Phone number" className={inputClass} />
      <input name="email" type="email" required placeholder="Email address" className={inputClass} />
      <input name="postcode" required placeholder="Property postcode (e.g. G1 2AB)" className={inputClass} />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-brand-600 text-white py-4 rounded-lg font-bold text-base hover:bg-brand-700 transition disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Get My Free Cash Offer →'}
      </button>
      <p className={`text-xs text-center ${dark ? 'text-white/40' : 'text-gray-400'}`}>Free, no-obligation offer. We&apos;ll never share your details.</p>
    </form>
  )
}
