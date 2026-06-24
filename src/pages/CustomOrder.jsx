import React, { useState } from 'react'

function CustomOrder({ showToast }) {
  const CATEGORIES = ['hat', 'bag', 'sweater']
  const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  const [category, setCategory]   = useState('')
  const [size, setSize]           = useState('')
  const [color, setColor]         = useState('')
  const [budget, setBudget]       = useState('')
  const [notes, setNotes]         = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit() {
    if (!category) { showToast('Please select a category ⚠️'); return }
    if (!size)     { showToast('Please select a size ⚠️'); return }
    setSubmitted(true)
    showToast('Custom request sent! 🎉')
  }

  function handleReset() {
    setSubmitted(false)
    setCategory('')
    setSize('')
    setColor('')
    setBudget('')
    setNotes('')
  }

  if (submitted) {
    return (
      <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #FDF0F3, #EEF8F8)', padding: '5rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="custom-inner">
          <div className="success-box">
            <span style={{ fontSize: 64, display: 'block', marginBottom: 16 }}>🎉</span>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, marginBottom: 10 }}>Request Sent!</h2>
            <p style={{ color: 'var(--mid)', fontSize: 16, lineHeight: 1.7 }}>
              We'll review your request and get back to you within 24–48 hours. Thanks for choosing MichiCrochet! 💕
            </p>
            <button className="btn btn-outline" style={{ marginTop: 20 }} onClick={handleReset}>
              Send Another Request
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #FDF0F3, #EEF8F8)', padding: '5rem 2rem' }}>
      <div className="custom-inner">

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: 52 }}>✨</span>
          <h1 className="section-title" style={{ marginTop: 20, marginBottom: 12 }}>Custom Order Request</h1>
          <p className="section-sub" style={{ fontSize: 16, lineHeight: 1.7 }}>
            Tell us what you have in mind and we'll bring your crochet dream to life!
          </p>
        </div>

        <div style={{ background: '#fff', borderRadius: 24, padding: '2.5rem', boxShadow: 'var(--shadow-md)' }}>

          {/* Category */}
          <div className="input-group">
            <label>What would you like? *</label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  className={`cat-btn${category === c ? ' active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c === 'hat' ? '🪣 Hat' : c === 'bag' ? '👜 Bag' : '🧥 Sweater'}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="input-group">
            <label>Size *</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {SIZES.map(s => (
                <button
                  key={s}
                  className={`size-btn${size === s ? ' active' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Color & Budget */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="input-group">
              <label>Color *</label>
              <input
                className="input"
                placeholder="e.g. pastel pink, navy blue"
                value={color}
                onChange={e => setColor(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Your Budget (RS) *</label>
              <input
                type="number"
                className="input"
                placeholder="e.g. 2000"
                min="0"
                value={budget}
                onChange={e => setBudget(e.target.value)}
              />
            </div>
          </div>

          {/* Extra Notes */}
          <div className="input-group">
            <label>Extra Notes</label>
            <textarea
              className="input"
              placeholder="Any special details — patterns, occasion, gifting, etc."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <button className="btn btn-primary btn-full" onClick={handleSubmit}>
            Send Custom Request →
          </button>

        </div>
      </div>
    </div>
  )
}

export default CustomOrder
