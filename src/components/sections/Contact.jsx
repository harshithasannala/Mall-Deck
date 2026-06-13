import { useState } from 'react'
import { motion } from 'framer-motion'

const PATHS = [
  {
    id: 'lease',
    icon: '◆',
    title: 'Retail Leasing',
    desc: 'Flagship, standard, pop-up, or F&B. Let\'s find your ideal space.',
    action: 'Start a Lease Conversation',
  },
  {
    id: 'sponsor',
    icon: '◈',
    title: 'Brand Sponsorship',
    desc: 'From presenting partner to activation — own your audience.',
    action: 'Discuss a Partnership',
  },
  {
    id: 'event',
    icon: '◉',
    title: 'Event & Venue Booking',
    desc: 'Concerts, activations, conventions, and everything in between.',
    action: 'Book a Venue',
  },
]

export default function Contact({ onNavigate }) {
  const [path, setPath] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div style={{
      height: '100vh', position: 'relative', overflow: 'hidden',
      background: '#050505',
    }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80&auto=format&fit=crop"
          alt="background"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 100%, rgba(200,169,110,0.08) 0%, transparent 60%)',
        }} />
      </div>

      {/* Gold top line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, #C8A96E, transparent)',
      }} />

      <div style={{
        position: 'relative', zIndex: 10, height: '100%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '60px 8vw',
      }}>
        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ width: '100%', maxWidth: 900 }}
          >
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <div className="section-eyebrow" style={{ marginBottom: 16 }}>08 — GET STARTED</div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(36px, 5vw, 72px)',
                fontWeight: 700, lineHeight: 1.0,
                color: '#FAFAFA', margin: '0 0 16px', letterSpacing: '-0.02em',
              }}>
                Let's Build<br /><em style={{ color: '#C8A96E' }}>Something Great</em>
              </h2>
              <p style={{
                color: 'rgba(255,255,255,0.45)', fontSize: 15, lineHeight: 1.7,
                maxWidth: 520, margin: '0 auto',
              }}>
                Whether you're leasing, sponsoring, or booking — our commercial team is ready to build a partnership around your goals.
              </p>
            </div>

            {/* Path selector */}
            {!path ? (
              <div style={{ display: 'flex', gap: 16, marginBottom: 0, justifyContent: 'center' }}>
                {PATHS.map((p) => (
                  <motion.button
                    key={p.id}
                    onClick={() => setPath(p.id)}
                    whileHover={{ y: -4, borderColor: 'rgba(200,169,110,0.5)' }}
                    style={{
                      flex: 1, maxWidth: 260,
                      padding: '28px 24px', textAlign: 'left',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(200,169,110,0.15)',
                      cursor: 'pointer', transition: 'all 0.25s',
                    }}
                  >
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 24, color: '#C8A96E', marginBottom: 12,
                    }}>{p.icon}</div>
                    <div style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 20, fontWeight: 600,
                      color: '#FAFAFA', marginBottom: 10,
                    }}>{p.title}</div>
                    <p style={{
                      fontSize: 13, color: 'rgba(255,255,255,0.4)',
                      lineHeight: 1.6, marginBottom: 20,
                    }}>{p.desc}</p>
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 11, letterSpacing: '0.2em',
                      color: '#C8A96E',
                    }}>
                      {p.action} →
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ maxWidth: 560, margin: '0 auto' }}
              >
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28,
                }}>
                  <button
                    onClick={() => setPath(null)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'rgba(255,255,255,0.4)', fontSize: 13,
                    }}
                  >
                    ← Back
                  </button>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 11, letterSpacing: '0.25em', color: '#C8A96E',
                  }}>
                    {PATHS.find(p => p.id === path)?.title.toUpperCase()}
                  </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    {[
                      { key: 'name', label: 'Full Name', type: 'text' },
                      { key: 'company', label: 'Company', type: 'text' },
                    ].map((f) => (
                      <div key={f.key}>
                        <label style={{
                          display: 'block', fontSize: 10,
                          letterSpacing: '0.2em', textTransform: 'uppercase',
                          color: 'rgba(200,169,110,0.6)', marginBottom: 8,
                        }}>{f.label}</label>
                        <input
                          type={f.type}
                          required
                          value={form[f.key]}
                          onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                          style={{
                            width: '100%', padding: '12px 14px',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(200,169,110,0.2)',
                            color: '#FAFAFA', fontSize: 14,
                            outline: 'none', fontFamily: 'Inter, sans-serif',
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label style={{
                      display: 'block', fontSize: 10,
                      letterSpacing: '0.2em', textTransform: 'uppercase',
                      color: 'rgba(200,169,110,0.6)', marginBottom: 8,
                    }}>Business Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 14px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(200,169,110,0.2)',
                        color: '#FAFAFA', fontSize: 14,
                        outline: 'none', fontFamily: 'Inter, sans-serif',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block', fontSize: 10,
                      letterSpacing: '0.2em', textTransform: 'uppercase',
                      color: 'rgba(200,169,110,0.6)', marginBottom: 8,
                    }}>Tell Us About Your Goals</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 14px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(200,169,110,0.2)',
                        color: '#FAFAFA', fontSize: 14,
                        outline: 'none', resize: 'none',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    />
                  </div>
                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    Submit Inquiry
                  </button>
                </form>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', maxWidth: 480 }}
          >
            <div style={{
              width: 60, height: 60, border: '1px solid #C8A96E',
              borderRadius: '50%', margin: '0 auto 24px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, color: '#C8A96E',
            }}>✓</div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 36, fontWeight: 700,
              color: '#FAFAFA', margin: '0 0 12px',
            }}>We'll Be In Touch</h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7 }}>
              A member of our commercial partnerships team will reach out within 1 business day.
            </p>
          </motion.div>
        )}

        {/* Bottom contact bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            position: 'absolute', bottom: 32,
            display: 'flex', gap: 40,
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 11, letterSpacing: '0.2em',
            color: 'rgba(200,169,110,0.4)',
          }}
        >
          <span>MALL OF AMERICA · BLOOMINGTON, MN</span>
          <span>|</span>
          <span>COMMERCIAL@MALLOFAMERICA.COM</span>
          <span>|</span>
          <span>+1 (952) 883-8800</span>
        </motion.div>
      </div>
    </div>
  )
}
