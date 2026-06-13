import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CONCEPTS = [
  {
    label: 'Fine Dining',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80&auto=format&fit=crop',
    count: '12+',
    desc: 'White-tablecloth restaurants and chef-driven concepts serving visitors who spend 6–8 hours on property.',
  },
  {
    label: 'Fast Casual',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80&auto=format&fit=crop',
    count: '30+',
    desc: 'High-volume quick-service brands generating consistent revenue across all seven days of the week.',
  },
  {
    label: 'Bar & Lounge',
    img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=700&q=80&auto=format&fit=crop',
    count: '8+',
    desc: 'Evening destinations that extend dwell time and capture the entertainment-going crowd.',
  },
  {
    label: 'Food Hall',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80&auto=format&fit=crop',
    count: '20+',
    desc: 'Curated vendor halls that function as culinary destinations in their own right.',
  },
]

export default function Dining({ onNavigate }) {
  const [active, setActive] = useState(0)

  return (
    <div style={{
      height: '100vh', background: '#0C0A08',
      display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Warm texture overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 70% 50%, rgba(200,130,50,0.06) 0%, transparent 70%)',
      }} />

      <div style={{
        position: 'relative', zIndex: 10,
        display: 'flex', height: '100%',
      }}>
        {/* Left image grid */}
        <div style={{ width: '50%', position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={CONCEPTS[active].img}
              alt={CONCEPTS[active].label}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AnimatePresence>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, transparent 60%, rgba(12,10,8,0.9) 100%), linear-gradient(to bottom, rgba(12,10,8,0.4) 0%, transparent 20%)',
          }} />

          {/* Overlaid stat */}
          <motion.div
            key={`stat-${active}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              position: 'absolute', bottom: 40, left: 40,
              fontFamily: "'Bebas Neue', sans-serif",
            }}
          >
            <div style={{ fontSize: 72, color: '#C8A96E', lineHeight: 1 }}>{CONCEPTS[active].count}</div>
            <div style={{
              fontSize: 11, letterSpacing: '0.3em',
              color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase',
            }}>{CONCEPTS[active].label} Concepts</div>
          </motion.div>
        </div>

        {/* Right content */}
        <div style={{
          width: '50%', padding: '60px 8vw 60px 5vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="section-eyebrow" style={{ marginBottom: 20 }}>04 — DINING & LIFESTYLE</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 3.5vw, 52px)',
              fontWeight: 700, lineHeight: 1.1,
              color: '#FAFAFA', margin: '0 0 16px', letterSpacing: '-0.02em',
            }}>
              Dining as a<br /><em style={{ color: '#C8A96E' }}>Destination</em>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.8,
              marginBottom: 36, maxWidth: 380,
            }}>
              Food isn't an afterthought at Mall of America — it's a primary draw. Our dining tenants benefit from the longest average dwell times in American retail: 6–8 hours per visit.
            </p>

            {/* Key metric */}
            <div style={{
              display: 'flex', gap: 1,
              background: 'rgba(200,169,110,0.12)',
              marginBottom: 36,
            }}>
              {[
                { n: '$180M', l: 'Annual F&B Revenue' },
                { n: '6–8hrs', l: 'Avg Dwell Time' },
                { n: '28%', l: 'Revenue Share' },
              ].map((s) => (
                <div key={s.l} style={{
                  flex: 1, padding: '20px 16px',
                  background: '#0C0A08', textAlign: 'center',
                }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 28, color: '#C8A96E',
                  }}>{s.n}</div>
                  <div style={{
                    fontSize: 10, color: 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                  }}>{s.l}</div>
                </div>
              ))}
            </div>

            {/* Concept tabs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 36 }}>
              {CONCEPTS.map((c, i) => (
                <button
                  key={c.label}
                  onClick={() => setActive(i)}
                  style={{
                    padding: '14px 16px', textAlign: 'left',
                    background: i === active ? 'rgba(200,169,110,0.1)' : 'transparent',
                    border: `1px solid ${i === active ? 'rgba(200,169,110,0.35)' : 'rgba(255,255,255,0.08)'}`,
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    fontSize: 12, fontWeight: i === active ? 600 : 400,
                    color: i === active ? '#C8A96E' : 'rgba(255,255,255,0.45)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>{c.label}</div>
                  {i === active && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      style={{
                        fontSize: 11, color: 'rgba(255,255,255,0.4)',
                        lineHeight: 1.6, margin: 0,
                      }}
                    >
                      {c.desc}
                    </motion.p>
                  )}
                </button>
              ))}
            </div>

            <button className="btn-gold" onClick={() => onNavigate(8)}>
              Explore F&B Leasing
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
