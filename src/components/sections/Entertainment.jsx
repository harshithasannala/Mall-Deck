import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ATTRACTIONS = [
  {
    id: 'nickelodeon',
    name: 'Nickelodeon Universe',
    tag: 'INDOOR THEME PARK',
    desc: '7 acres of indoor amusement. North America\'s largest indoor theme park features 27 rides and attractions — including a roller coaster — under a naturally lit glass atrium. The anchor that turns a shopping trip into a day-long family experience.',
    stats: [{ n: '7', l: 'Acres Indoor' }, { n: '27', l: 'Rides & Attractions' }, { n: '12M+', l: 'Riders / Year' }],
    img: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=900&q=80&auto=format&fit=crop',
    color: '#FF6B35',
  },
  {
    id: 'sealife',
    name: 'SEA LIFE Minnesota',
    tag: 'AQUARIUM',
    desc: 'An immersive aquarium experience featuring 10,000+ sea creatures across themed zones, interactive rock pools, and a 300-foot ocean tunnel. A top attraction for families and a unique backdrop for private events and corporate activations.',
    stats: [{ n: '10K+', l: 'Sea Creatures' }, { n: '300ft', l: 'Ocean Tunnel' }, { n: 'Top 5', l: 'MN Attraction' }],
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=900&q=80&auto=format&fit=crop',
    color: '#00B4D8',
  },
  {
    id: 'flyover',
    name: 'FlyOver America',
    tag: 'FLIGHT SIMULATION',
    desc: 'A cinematic ride experience that simulates flying over America\'s most breathtaking landscapes. State-of-the-art suspended seats, wind, mist, and scent effects make this one of the most shared social media experiences in the property.',
    stats: [{ n: '4D', l: 'Sensory Effects' }, { n: 'Top 10', l: 'MN Experience' }, { n: 'Viral', l: 'Social Content' }],
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80&auto=format&fit=crop',
    color: '#C8A96E',
  },
  {
    id: 'more',
    name: '40+ More Attractions',
    tag: 'ENTERTAINMENT COMPLEX',
    desc: 'Mini golf, escape rooms, comedy clubs, virtual reality, bowling, celebrity chef restaurants, a luxury spa, and a 14-screen cinema. Mall of America is a full entertainment ecosystem that brings people back weekly — not just seasonally.',
    stats: [{ n: '40+', l: 'Entertainment Venues' }, { n: '365', l: 'Days / Year' }, { n: '6–8hrs', l: 'Avg Visit Length' }],
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&auto=format&fit=crop',
    color: '#9B59B6',
  },
]

export default function Entertainment({ onNavigate }) {
  const [active, setActive] = useState(0)
  const att = ATTRACTIONS[active]

  return (
    <div style={{
      height: '100vh', background: '#050505',
      display: 'flex', overflow: 'hidden', position: 'relative',
    }}>
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', width: '100%' }}>
        {/* Attraction selector */}
        <div style={{
          width: '25%', borderRight: '1px solid rgba(255,255,255,0.06)',
          padding: '60px 0 60px 8vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="section-eyebrow" style={{ marginBottom: 24 }}>05 — ENTERTAINMENT</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(24px, 2.2vw, 36px)',
              fontWeight: 700, lineHeight: 1.15,
              color: '#FAFAFA', margin: '0 0 32px', letterSpacing: '-0.02em',
            }}>
              More Than<br />a Mall.<br /><em style={{ color: '#C8A96E' }}>A World.</em>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {ATTRACTIONS.map((a, i) => (
                <button
                  key={a.id}
                  onClick={() => setActive(i)}
                  style={{
                    textAlign: 'left', background: 'none',
                    border: 'none', cursor: 'pointer', padding: '12px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', gap: 12,
                    transition: 'all 0.2s',
                  }}
                >
                  <motion.div
                    animate={{
                      width: i === active ? 28 : 12,
                      background: i === active ? a.color : 'rgba(255,255,255,0.15)',
                    }}
                    style={{ height: 2, borderRadius: 1, flexShrink: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span style={{
                    fontSize: 12, fontWeight: i === active ? 600 : 400,
                    color: i === active ? '#FAFAFA' : 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s',
                  }}>
                    {a.name}
                  </span>
                </button>
              ))}
            </div>

            <div style={{ marginTop: 32 }}>
              <button className="btn-outline" onClick={() => onNavigate(6)}>
                Book a Venue →
              </button>
            </div>
          </motion.div>
        </div>

        {/* Main image panel */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={att.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.6 }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <img
                src={att.img}
                alt={att.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(to top, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.3) 50%, transparent 80%)`,
              }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(to right, rgba(5,5,5,0.2) 0%, transparent 40%)`,
              }} />
            </motion.div>
          </AnimatePresence>

          {/* Content overlay at bottom */}
          <AnimatePresence mode="wait">
            <motion.div
              key={att.id + '-content'}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '0 48px 44px',
              }}
            >
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 11, letterSpacing: '0.3em',
                marginBottom: 8,
                color: att.color,
              }}>
                {att.tag}
              </div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(32px, 4vw, 60px)',
                fontWeight: 700, color: '#FAFAFA',
                margin: '0 0 16px', letterSpacing: '-0.02em',
              }}>
                {att.name}
              </h3>
              <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
                <p style={{
                  color: 'rgba(255,255,255,0.6)', fontSize: 14,
                  lineHeight: 1.7, flex: 1, maxWidth: 480, margin: 0,
                }}>
                  {att.desc}
                </p>
                <div style={{ display: 'flex', gap: 28, flexShrink: 0 }}>
                  {att.stats.map((s) => (
                    <div key={s.l}>
                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 30, lineHeight: 1,
                        color: att.color, marginBottom: 4,
                      }}>{s.n}</div>
                      <div style={{
                        fontSize: 10, color: 'rgba(255,255,255,0.35)',
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                      }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Top tag */}
          <div style={{
            position: 'absolute', top: 32, right: 32,
            padding: '8px 16px',
            border: '1px solid rgba(200,169,110,0.3)',
            background: 'rgba(5,5,5,0.6)',
            backdropFilter: 'blur(10px)',
          }}>
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 10, letterSpacing: '0.3em',
              color: '#C8A96E',
            }}>
              {active + 1} / {ATTRACTIONS.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
