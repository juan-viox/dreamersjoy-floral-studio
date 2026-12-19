'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const arrangements = [
  // ═══ THE WINTER EDIT ═══
  { id: 'winter-spiced-cream-petite', name: 'Winter Edit — Spiced Cream (Petite Centerpiece)', price: '$95', desc: '4–6" vessel. Toffee garden roses, cappuccino ranunculus, cream lisianthus, dusty miller.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-spiced-cream-signature', name: 'Winter Edit — Spiced Cream (Signature Centerpiece)', price: '$155', desc: '7–9" vessel. Cream amaryllis, toffee garden roses, cappuccino ranunculus, cream lisianthus, nigella pods, dusty miller.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-spiced-cream-statement', name: 'Winter Edit — Spiced Cream (Statement Centerpiece)', price: '$245', desc: '12–16" vessel. Cream amaryllis, toffee garden roses, cappuccino ranunculus, cream lisianthus, white hellebore, nigella pods, bleached birch, dusty miller.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-spiced-cream-bouquet', name: 'Winter Edit — Spiced Cream (Hand-Tied Bouquet)', price: '$115', desc: 'Hand-tied, wrapped in unbleached paper. Cream amaryllis, toffee garden roses, cappuccino ranunculus, cream lisianthus, nigella pods.', category: 'The Winter Edit — Hand-Tied Bouquets' },
  { id: 'winter-juniper-smoke-petite', name: 'Winter Edit — Juniper Smoke (Petite Centerpiece)', price: '$95', desc: '4–6" vessel. White amaryllis, paperwhite narcissus, cream lisianthus, berried juniper, cedar.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-juniper-smoke-signature', name: 'Winter Edit — Juniper Smoke (Signature Centerpiece)', price: '$155', desc: '7–9" vessel. White amaryllis, paperwhite narcissus, white hellebore, cream lisianthus, berried juniper, cedar, blue spruce.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-juniper-smoke-statement', name: 'Winter Edit — Juniper Smoke (Statement Centerpiece)', price: '$245', desc: '12–16" vessel. Two white amaryllis, paperwhite narcissus, white hellebore, cream lisianthus, berried juniper, cedar, blue spruce.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-juniper-smoke-bouquet', name: 'Winter Edit — Juniper Smoke (Hand-Tied Bouquet)', price: '$115', desc: 'Hand-tied, wrapped in unbleached paper. White amaryllis, paperwhite narcissus, white hellebore, berried juniper, cedar.', category: 'The Winter Edit — Hand-Tied Bouquets' },
  { id: 'winter-garnet-hour-petite', name: 'Winter Edit — Garnet Hour (Petite Centerpiece)', price: '$95', desc: '4–6" vessel. Burgundy amaryllis, plum anemone, oxblood ranunculus, burgundy hypericum, dusty miller.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-garnet-hour-signature', name: 'Winter Edit — Garnet Hour (Signature Centerpiece)', price: '$155', desc: '7–9" vessel. Burgundy amaryllis, plum anemone, oxblood ranunculus, black-plum hellebore, burgundy hypericum, steel-blue eryngium.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-garnet-hour-statement', name: 'Winter Edit — Garnet Hour (Statement Centerpiece)', price: '$245', desc: '12–16" vessel. Two burgundy amaryllis, plum anemone, oxblood ranunculus, black-plum hellebore, burgundy garden rose, steel-blue eryngium.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-garnet-hour-bouquet', name: 'Winter Edit — Garnet Hour (Hand-Tied Bouquet)', price: '$115', desc: 'Hand-tied, wrapped in unbleached paper. Burgundy amaryllis, plum anemone, oxblood ranunculus, black-plum hellebore, burgundy hypericum.', category: 'The Winter Edit — Hand-Tied Bouquets' },
  { id: 'winter-silver-thaw-petite', name: 'Winter Edit — Silver Thaw (Petite Centerpiece)', price: '$95', desc: '4–6" vessel. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, baby blue eucalyptus, dusty miller.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-silver-thaw-signature', name: 'Winter Edit — Silver Thaw (Signature Centerpiece)', price: '$155', desc: '7–9" vessel. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, silver brunia, baby blue eucalyptus.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-silver-thaw-statement', name: 'Winter Edit — Silver Thaw (Statement Centerpiece)', price: '$245', desc: '12–16" vessel. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, silver brunia, white hellebore, baby blue eucalyptus.', category: 'The Winter Edit — Centerpieces' },
  { id: 'winter-silver-thaw-bouquet', name: 'Winter Edit — Silver Thaw (Hand-Tied Bouquet)', price: '$115', desc: 'Hand-tied, wrapped in unbleached paper. White anemone, white ranunculus, pale tweedia, steel-blue eryngium, silver brunia.', category: 'The Winter Edit — Hand-Tied Bouquets' },
  // ═══ HAND-TIED BOUQUETS ═══
  { id: 'small-bouquet', name: 'Small Bouquet', price: '$75+', desc: 'A delicate, thoughtfully composed bouquet. Perfect for simple gestures and everyday moments.', category: 'Hand-Tied Bouquets' },
  { id: 'medium-bouquet', name: 'Medium Bouquet', price: '$95 – $125', desc: 'A balanced, fuller bouquet with a curated mix of seasonal florals.', category: 'Hand-Tied Bouquets' },
  { id: 'large-bouquet', name: 'Large Bouquet', price: '$125 – $165', desc: 'An abundant, expressive bouquet with layered blooms and natural movement.', category: 'Hand-Tied Bouquets' },
  { id: 'signature-bouquet', name: 'Signature Bouquet', price: '$165+', desc: 'A luxurious hand-tied bouquet featuring carefully selected stems. Designed for gifting and special occasions.', category: 'Hand-Tied Bouquets' },
  // ═══ COLLECTION I · SOFT GARDEN ═══
  { id: 'softgarden-petite', name: 'Soft Garden — Petite', price: '$85+', desc: 'Garden roses, ranunculus, white anemone. Delicate and quietly present. Ivory, blush, pale blue, soft green.', category: 'Collection I — Soft Garden' },
  { id: 'softgarden-signature', name: 'Soft Garden — Signature', price: '$125+', desc: 'Garden roses, lisianthus, hellebore. Fuller presence, airy feel. Our most-loved scale in the Soft Garden palette.', category: 'Collection I — Soft Garden' },
  { id: 'softgarden-statement', name: 'Soft Garden — Statement', price: '$175+', desc: 'Ranunculus, anemone, paperwhite, bare winter branches. Sculptural presence in soft, quiet tones.', category: 'Collection I — Soft Garden' },
  // ═══ COLLECTION II · DUSTY ROMANTIC ═══
  { id: 'dustyromantic-petite', name: 'Dusty Romantic — Petite', price: '$85+', desc: 'Garden roses in deeper tones, plum anemone, hellebore. Moody and intimate. Mauve, antique rose, dusty blush.', category: 'Collection II — Dusty Romantic' },
  { id: 'dustyromantic-signature', name: 'Dusty Romantic — Signature', price: '$125+', desc: 'Garden roses, hellebore, plum anemone, hypericum berry. Rich and textured compositions with layered tones.', category: 'Collection II — Dusty Romantic' },
  { id: 'dustyromantic-statement', name: 'Dusty Romantic — Statement', price: '$175+', desc: 'Burgundy amaryllis, garden roses, hellebore, dark branches. Softly dramatic, with moodier depth and structure.', category: 'Collection II — Dusty Romantic' },
  // ═══ COLLECTION III · CITRUS SCULPTURAL ═══
  { id: 'citrussculptural-petite', name: 'Citrus Sculptural — Petite', price: '$85+', desc: 'Apricot ranunculus, coral anemone, forced tulips. Modern and expressive. Apricot, coral, butter yellow, soft green.', category: 'Collection III — Citrus Sculptural' },
  { id: 'citrussculptural-signature', name: 'Citrus Sculptural — Signature', price: '$125+', desc: 'Ranunculus, mimosa, forced tulips, select orchid accents. Warm, expressive, with structural detail.', category: 'Collection III — Citrus Sculptural' },
  { id: 'citrussculptural-statement', name: 'Citrus Sculptural — Statement', price: '$175+', desc: 'Mimosa, forced tulips, kumquat branches, orchids. Modern and elevated with sculptural winter accents.', category: 'Collection III — Citrus Sculptural' },
  // ═══ SEASONAL ARRANGEMENTS (legacy / custom sizing) ═══
  { id: 'petite', name: 'Petite Arrangement', price: '$85+', desc: 'A refined touch for intimate spaces. Perfect for a bedside, powder room, or thoughtful gesture.', category: 'Seasonal Arrangements' },
  { id: 'signature', name: 'Signature Arrangement', price: '$125+', desc: 'Our most-loved arrangement size. Designed to elevate dining tables, entryways, and everyday living.', category: 'Seasonal Arrangements' },
  { id: 'statement', name: 'Statement Arrangement', price: '$175+', desc: 'Sculptural and expressive. Designed to anchor a space and draw the eye with effortless presence.', category: 'Seasonal Arrangements' },
  { id: 'collectors', name: "Collector’s Piece", price: '$250+', desc: 'One-of-a-kind and highly composed. Designed for those who appreciate exceptional floral work.', category: 'Seasonal Arrangements' },
]

// The seasonal edit currently running. /winter-edit links here as
// /order?collection=winter-edit; both values change together each season.
const EDIT_SLUG = 'winter-edit'
const EDIT_LABEL = 'Winter Edit'

const colorOptions = ['Soft & Neutral', 'Romantic Pastels', 'Rich & Moody', "Designer’s Choice"]

export default function OrderPage() {
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState('')
  const [color, setColor] = useState("Designer’s Choice")
  const [form, setForm] = useState({ date: '', recipientName: '', address: '', cardMessage: '', deliveryNotes: '', name: '', email: '', phone: '' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [highlightEdit, setHighlightEdit] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    if (params.get('collection') === EDIT_SLUG) {
      setHighlightEdit(true)
      setTimeout(() => {
        const el = document.getElementById('edit-category')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 400)
    }
    // Pre-select a specific arrangement from /shop → /order?arrangement=<id>
    const arr = params.get('arrangement')
    if (arr) {
      const match = arrangements.find(a => a.id === arr)
      if (match) {
        setSelected(match.name)
        setTimeout(() => {
          const el = document.getElementById(`arrangement-${arr}`)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 400)
      }
    }
  }, [])

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/public/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.name.split(' ')[0] || 'Order',
          lastName: form.name.split(' ').slice(1).join(' ') || 'Customer',
          email: form.email,
          phone: form.phone,
          description: `ORDER: ${selected} | Color: ${color} | Date: ${form.date} | Recipient: ${form.recipientName} | Address: ${form.address} | Card: ${form.cardMessage} | Notes: ${form.deliveryNotes}`,
          source: 'web_form',
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setDone(true)
    } catch {
      alert('Something went wrong. Please try again.')
    }
    setSubmitting(false)
  }

  if (done) {
    return (
      <Page>
        <div style={{ textAlign: 'center', padding: '120px 24px' }}>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, marginBottom: 16 }}>Thank you for your order.</h1>
          <p style={{ fontSize: 16, color: 'rgba(51,65,85,0.6)', lineHeight: 1.7, maxWidth: '50ch', margin: '0 auto' }}>Your arrangement is being thoughtfully prepared using the most beautiful stems available this season. You will receive a confirmation once your delivery is complete.</p>
          <Link href="/" style={{ display: 'inline-block', marginTop: 40, padding: '14px 36px', background: '#334155', color: '#FAFAF8', fontSize: 13, fontWeight: 400, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>Return to Studio</Link>
        </div>
      </Page>
    )
  }

  return (
    <Page>
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '60px 24px 120px' }}>
        <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8B7355', marginBottom: 20 }}>Place an Order</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 300, marginBottom: 12 }}>Order Your Arrangement</h1>
        <p style={{ fontSize: 15, color: 'rgba(51,65,85,0.6)', lineHeight: 1.7, maxWidth: '50ch', marginBottom: 48 }}>Select your arrangement and allow us to design with the most beautiful blooms of the season. Each piece is created with intention, movement, and a refined sense of composition.</p>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 48 }}>
          {[1,2,3,4].map(s => (
            <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: s <= step ? '#334155' : 'rgba(201,184,168,0.3)', transition: 'background 0.3s' }} />
          ))}
        </div>

        {/* Step 1: Select Arrangement */}
        {step === 1 && (
          <div>
            <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B7C6E', marginBottom: 24 }}>Step 1 &mdash; Select Your Arrangement</p>
            {Array.from(new Set(arrangements.map(a => a.category))).map(category => (
              <div key={category} id={category.includes(EDIT_LABEL) ? 'edit-category' : undefined} style={{ marginBottom: 32, padding: category.includes(EDIT_LABEL) && highlightEdit ? '20px 24px' : 0, background: category.includes(EDIT_LABEL) && highlightEdit ? 'rgba(139,115,85,0.04)' : 'transparent', border: category.includes(EDIT_LABEL) && highlightEdit ? '1px solid rgba(139,115,85,0.2)' : 'none', borderRadius: 4 }}>
                <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: category.includes(EDIT_LABEL) ? '#8B7355' : 'rgba(51,65,85,0.5)', marginBottom: 14, paddingBottom: 8, borderBottom: '1px solid rgba(201,184,168,0.3)' }}>{category}</p>
                <div style={{ display: 'grid', gap: 16 }}>
                  {arrangements.filter(a => a.category === category).map(a => (
                    <button key={a.id} id={`arrangement-${a.id}`} onClick={() => setSelected(a.name)} style={{
                      display: 'block', width: '100%', textAlign: 'left', padding: '24px 28px',
                      border: selected === a.name ? '2px solid #8B7355' : '1px solid rgba(201,184,168,0.3)',
                      borderRadius: 4, background: selected === a.name ? 'rgba(139,115,85,0.04)' : '#fff',
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: '#334155' }}>{a.name}</h3>
                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: '#8B7355' }}>{a.price}</span>
                      </div>
                      <p style={{ fontSize: 14, color: 'rgba(51,65,85,0.55)', lineHeight: 1.6, marginTop: 6 }}>{a.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <p style={{ fontSize: 13, fontStyle: 'italic', color: 'rgba(51,65,85,0.4)', marginTop: 16 }}>Each arrangement is seasonally designed. Specific flowers are not guaranteed.</p>
            <div style={{ marginTop: 32, textAlign: 'right' }}>
              <button onClick={() => selected && setStep(2)} disabled={!selected} style={btnStyle(!selected)}>Continue</button>
            </div>
          </div>
        )}

        {/* Step 2: Design Preferences */}
        {step === 2 && (
          <div>
            <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B7C6E', marginBottom: 24 }}>Step 2 &mdash; Design Preferences</p>
            <label style={labelStyle}>Color Direction (optional)</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 32 }}>
              {colorOptions.map(c => (
                <button key={c} onClick={() => setColor(c)} style={{
                  padding: '14px 20px', border: color === c ? '2px solid #8B7355' : '1px solid rgba(201,184,168,0.3)',
                  borderRadius: 4, background: color === c ? 'rgba(139,115,85,0.04)' : '#fff',
                  cursor: 'pointer', fontSize: 14, color: '#334155', fontFamily: "'Jost', sans-serif", textAlign: 'left',
                }}>{c}</button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
              <button onClick={() => setStep(1)} style={btnOutlineStyle}>Back</button>
              <button onClick={() => setStep(3)} style={btnStyle(false)}>Continue</button>
            </div>
          </div>
        )}

        {/* Step 3: Delivery Details */}
        {step === 3 && (
          <div>
            <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B7C6E', marginBottom: 24 }}>Step 3 &mdash; Delivery Details</p>
            <div style={{ display: 'grid', gap: 16 }}>
              <div>
                <label style={labelStyle}>Delivery Date</label>
                <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} style={inputStyle} required />
              </div>
              <div>
                <label style={labelStyle}>Recipient Name</label>
                <input type="text" value={form.recipientName} onChange={e => setForm({...form, recipientName: e.target.value})} placeholder="Who is this for?" style={inputStyle} required />
              </div>
              <div>
                <label style={labelStyle}>Delivery Address</label>
                <input type="text" value={form.address} onChange={e => setForm({...form, address: e.target.value})} placeholder="Full delivery address" style={inputStyle} required />
              </div>
              <div>
                <label style={labelStyle}>Card Message</label>
                <textarea value={form.cardMessage} onChange={e => setForm({...form, cardMessage: e.target.value})} placeholder="What would you like the card to say?" style={{...inputStyle, minHeight: 80, resize: 'vertical' as const}} />
              </div>
              <div>
                <label style={labelStyle}>Delivery Notes (optional)</label>
                <input type="text" value={form.deliveryNotes} onChange={e => setForm({...form, deliveryNotes: e.target.value})} placeholder="Gate codes, placement instructions, etc." style={inputStyle} />
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(51,65,85,0.5)', marginTop: 16, lineHeight: 1.6 }}>Delivery will be calculated based on distance and selection. Same-day delivery is available for orders placed before 1:00 PM.</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
              <button onClick={() => setStep(2)} style={btnOutlineStyle}>Back</button>
              <button onClick={() => form.date && form.recipientName && form.address ? setStep(4) : null} disabled={!form.date || !form.recipientName || !form.address} style={btnStyle(!form.date || !form.recipientName || !form.address)}>Continue</button>
            </div>
          </div>
        )}

        {/* Step 4: Contact & Review */}
        {step === 4 && (
          <div>
            <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#6B7C6E', marginBottom: 24 }}>Step 4 &mdash; Contact &amp; Review</p>
            <div style={{ display: 'grid', gap: 16, marginBottom: 32 }}>
              <div>
                <label style={labelStyle}>Your Name</label>
                <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full name" style={inputStyle} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@email.com" style={inputStyle} required />
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="(555) 123-4567" style={inputStyle} />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div style={{ padding: 28, border: '1px solid rgba(201,184,168,0.3)', borderRadius: 4, background: '#F5F0EB', marginBottom: 32 }}>
              <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8B7355', marginBottom: 16 }}>Order Summary</p>
              <div style={{ display: 'grid', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'rgba(51,65,85,0.6)' }}>Arrangement</span><span style={{ fontWeight: 400 }}>{selected}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'rgba(51,65,85,0.6)' }}>Color Direction</span><span style={{ fontWeight: 400 }}>{color}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'rgba(51,65,85,0.6)' }}>Delivery Date</span><span style={{ fontWeight: 400 }}>{form.date}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'rgba(51,65,85,0.6)' }}>Delivery Address</span><span style={{ fontWeight: 400, maxWidth: '60%', textAlign: 'right' }}>{form.address}</span></div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => setStep(3)} style={btnOutlineStyle}>Back</button>
              <button onClick={handleSubmit} disabled={submitting || !form.name || !form.email} style={btnStyle(submitting || !form.name || !form.email)}>
                {submitting ? 'Submitting...' : 'Submit Order'}
              </button>
            </div>
            <p style={{ fontSize: 12, color: 'rgba(51,65,85,0.4)', marginTop: 16, textAlign: 'center' }}>We will confirm your order and delivery details via email. Payment will be arranged during confirmation.</p>
          </div>
        )}
      </div>
    </Page>
  )
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Place an Order | DreamersJoy Floral Studio</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body style={{
        fontFamily: "'Jost', sans-serif",
        fontWeight: 300,
        color: '#334155',
        background: '#FAFAF8',
        margin: 0,
        padding: 0,
        lineHeight: 1.6,
        WebkitFontSmoothing: 'antialiased',
      }}>
        <nav style={{ padding: '20px 0', borderBottom: '1px solid rgba(201,184,168,0.2)' }}>
          <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link href="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 400, color: '#334155', textDecoration: 'none' }}>DreamersJoy</Link>
            <a href="/booking" style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B7355', textDecoration: 'none', borderBottom: '1px solid #C9B8A8', paddingBottom: 2 }}>Inquire Instead</a>
          </div>
        </nav>
        {children}
        <footer style={{ padding: '32px 24px', borderTop: '1px solid rgba(201,184,168,0.2)', textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: 'rgba(51,65,85,0.3)' }}>&copy; 2026 DreamersJoy Floral Studio. All rights reserved.</p>
        </footer>
      </body>
    </html>
  )
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 500, letterSpacing: '0.12em',
  textTransform: 'uppercase', color: '#8B7355', marginBottom: 6,
}
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 16px', border: '1px solid #C9B8A8',
  background: 'rgba(255,255,255,0.6)', color: '#334155',
  fontFamily: "'Jost', sans-serif", fontSize: 14, fontWeight: 300,
  outline: 'none', borderRadius: 0, WebkitAppearance: 'none',
}
const btnStyle = (disabled: boolean): React.CSSProperties => ({
  padding: '14px 36px', background: disabled ? 'rgba(201,184,168,0.3)' : '#334155',
  color: disabled ? 'rgba(51,65,85,0.3)' : '#FAFAF8', fontFamily: "'Jost', sans-serif",
  fontSize: 13, fontWeight: 400, letterSpacing: '0.1em', textTransform: 'uppercase',
  border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
})
const btnOutlineStyle: React.CSSProperties = {
  padding: '14px 36px', border: '1px solid #C9B8A8', background: 'transparent',
  color: '#334155', fontFamily: "'Jost', sans-serif", fontSize: 13, fontWeight: 400,
  letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer',
}
