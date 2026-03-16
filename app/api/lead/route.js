import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const lead = await request.json()
    const timestamp = new Date().toISOString()

    if (!lead.name || !lead.phone || !lead.postcode) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const leadData = { timestamp, ...lead }
    console.log('NEW LEAD:', JSON.stringify(leadData))

    // Send email via Resend if key is set
    const resendKey = process.env.RESEND_API_KEY
    const notifyEmail = process.env.NOTIFY_EMAIL
    if (resendKey && notifyEmail) {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${resendKey}` },
          body: JSON.stringify({
            from: 'Scot Cash Homes <leads@scotcashhomes.com>',
            to: notifyEmail,
            subject: `New Lead: ${lead.postcode} — ${lead.source || 'website'}`,
            html: `<h2>New Property Lead</h2>
              <table style="border-collapse:collapse;width:100%">
                <tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Name</td><td style="padding:8px;border-bottom:1px solid #eee">${lead.name}</td></tr>
                <tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Phone</td><td style="padding:8px;border-bottom:1px solid #eee">${lead.phone}</td></tr>
                <tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Email</td><td style="padding:8px;border-bottom:1px solid #eee">${lead.email || '—'}</td></tr>
                <tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Postcode</td><td style="padding:8px;border-bottom:1px solid #eee">${lead.postcode}</td></tr>
                <tr><td style="padding:8px;font-weight:bold">Source</td><td style="padding:8px">${lead.source || 'unknown'}</td></tr>
              </table>
              <p style="margin-top:16px;color:#666">Call them within 24 hours. Lead from scotcashhomes.com.</p>`,
          }),
        })
      } catch (e) { console.error('Email failed:', e.message) }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
