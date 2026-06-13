import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const STATS = [
  { value: 40, suffix: 'M+', label: 'Annual Visitors', sub: 'More than Disney World', decimals: 0 },
  { value: 5.6, suffix: 'M', label: 'Square Feet', sub: 'Total enclosed space', decimals: 1 },
  { value: 500, suffix: '+', label: 'Retailers & Dining', sub: 'Brands under one roof', decimals: 0 },
  { value: 2.87, suffix: 'M', label: 'Retail Sq Ft', sub: 'Dedicated retail area', decimals: 2 },
  { value: 12, suffix: 'K+', label: 'Free Parking Spaces', sub: 'Across 7 ramps', decimals: 0 },
  { value: 30, suffix: 'M+', label: 'Catchment Population', sub: 'Within one day\'s drive', decimals: 0 },
]

function AnimatedStat({ value, suffix, label, sub, decimals, inView }) {
  const [display, setDisplay] = useState(0)
  const startRef = useRef(null)

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const start = performance.now()
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(eased * value)
      if (t < 1) requestAnimationFrame(step)
    }
    startRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(startRef.current)
  }, [inView, value])

  const formatted = decimals === 0
    ? Math.round(display).toLocaleString()
    : display.toFixed(decimals)

  return (
    <div>
      <div style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(32px, 3.2vw, 50px)',
        color: '#C8A96E', letterSpacing: '0.02em', lineHeight: 1, marginBottom: 8,
      }}>
        {formatted}{suffix}
      </div>
      <div style={{
        fontSize: 11, fontWeight: 600, color: '#FAFAFA',
        letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4,
      }}>{label}</div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.03em' }}>
        {sub}
      </div>
    </div>
  )
}

export default function Overview({ onNavigate }) {
  const statsRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect() }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div style={{
      height: '100vh', background: '#0A0A0A',
      display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Dot grid background */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: 'radial-gradient(circle at 1px 1px, #C8A96E 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, #C8A96E, transparent)',
      }} />

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', height: '100%' }}>
        {/* Left panel */}
        <div style={{
          width: '38%', padding: '60px 0 60px 8vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          borderRight: '1px solid rgba(200,169,110,0.15)',
        }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-eyebrow" style={{ marginBottom: 20 }}>01 — THE PROPERTY</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 3.8vw, 56px)',
              fontWeight: 700, lineHeight: 1.05,
              color: '#FAFAFA', margin: '0 0 24px', letterSpacing: '-0.02em',
            }}>
              Where Scale<br />Meets <em style={{ color: '#C8A96E' }}>Energy</em>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.8,
              marginBottom: 32, maxWidth: 340,
            }}>
              Mall of America isn't just North America's largest mall — it's the continent's most visited tourist destination, drawing more annual visitors than Disney World, the Grand Canyon, and Graceland combined.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
              {[
                { icon: '⊙', text: 'Bloomington, MN — minutes from MSP Airport' },
                { icon: '⊙', text: '35+ direct flight markets within reach' },
                { icon: '⊙', text: 'Light rail connection to downtown Minneapolis' },
                { icon: '⊙', text: 'International destination for global travelers' },
              ].map((item) => (
                <div key={item.text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span style={{ color: '#C8A96E', fontSize: 12, marginTop: 3, flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>

            <button className="btn-gold" onClick={() => onNavigate(2)}>
              View Retail Opportunity →
            </button>
          </motion.div>
        </div>

        {/* Right panel — stats grid */}
        <div ref={statsRef} style={{
          flex: 1, padding: '60px 6vw 60px 5vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1px', background: 'rgba(200,169,110,0.12)',
              border: '1px solid rgba(200,169,110,0.12)',
            }}>
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="stat-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  style={{
                    background: '#0F0F0F', padding: '28px 22px',
                    border: '1px solid transparent', cursor: 'default',
                  }}
                >
                  <AnimatedStat {...s} inView={inView} />
                </motion.div>
              ))}
            </div>

            {/* Demographics bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              style={{
                marginTop: 20, padding: '22px 26px',
                border: '1px solid rgba(200,169,110,0.15)',
                background: 'rgba(200,169,110,0.04)',
              }}
            >
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: 14,
              }}>
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 11, letterSpacing: '0.25em', color: '#C8A96E',
                }}>VISITOR PROFILE</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>Annual</span>
              </div>
              <div style={{ display: 'flex', gap: 28 }}>
                {[
                  { label: 'Avg HHI', value: '$82K+' },
                  { label: 'Intl Visitors', value: '8M+' },
                  { label: 'Ages 18–44', value: '58%' },
                  { label: 'Repeat Visitors', value: '72%' },
                ].map((d) => (
                  <div key={d.label}>
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 24, color: '#FAFAFA',
                    }}>{d.value}</div>
                    <div style={{
                      fontSize: 10, color: 'rgba(255,255,255,0.35)',
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                    }}>{d.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
