import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const EVENT_TYPES = [
  {
    id: 'concerts',
    label: 'Concerts & Live Music',
    icon: '♪',
    cap: '2,500',
    specs: 'Full production rigging · Green rooms · Loading docks · Broadcast-ready',
    desc: 'MOA\'s rotunda and North Garden have hosted Grammy-winning artists, world tours, and exclusive intimate performances. The built-in audience of 40M annual visitors means no show goes unnoticed.',
    img: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&q=80&auto=format&fit=crop',
    past: ['Taylor Swift', 'BTS Fan Events', 'Coldplay', 'Ed Sheeran Pop-Ups'],
  },
  {
    id: 'brand',
    label: 'Brand Activations',
    icon: '◈',
    cap: '10,000+',
    specs: 'Central atriums · Digital screens · Branded environments · PR infrastructure',
    desc: 'Turn the entire property into your brand\'s stage. From product launches to immersive experiential marketing, MOA provides the captive audience and the canvas. Brands have generated millions of organic social impressions from single-day activations.',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&auto=format&fit=crop',
    past: ['Nike Air Max Launch', 'Samsung Galaxy Tour', 'Netflix Stranger Things', 'Spotify Wrapped'],
  },
  {
    id: 'corporate',
    label: 'Corporate & Convention',
    icon: '◇',
    cap: '5,000',
    specs: 'Breakout rooms · Catering · A/V infrastructure · Overnight hotel packages',
    desc: 'With on-site hotel accommodations and dedicated meeting facilities, MOA hosts corporate conferences, trade shows, and incentive trips that blend business with extraordinary experiences.',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=900&q=80&auto=format&fit=crop',
    past: ['Fortune 500 Offsites', 'Tech Conferences', 'Healthcare Summits', 'Retail Industry Events'],
  },
  {
    id: 'film',
    label: 'Film, TV & Press',
    icon: '◉',
    cap: 'Unlimited',
    specs: 'Film permits · Closed sets · Press junket infrastructure · Media rooms',
    desc: 'MOA\'s iconic architecture has appeared in major films, national TV programs, and viral content campaigns. The property\'s scale and recognizability make it one of America\'s most powerful filming locations.',
    img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=900&q=80&auto=format&fit=crop',
    past: ['Mall Cop Series', 'ESPN Features', 'Morning Shows', 'Major Ad Campaigns'],
  },
]

export default function Events({ onNavigate }) {
  const [active, setActive] = useState(0)
  const ev = EVENT_TYPES[active]

  return (
    <div style={{
      height: '100vh', background: '#050505',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Full BG image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={ev.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <img
            src={ev.img}
            alt={ev.label}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.75) 50%, rgba(5,5,5,0.5) 100%)',
          }} />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10, height: '100%',
        display: 'flex',
      }}>
        {/* Left content */}
        <div style={{
          width: '55%', padding: '60px 0 60px 8vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="section-eyebrow" style={{ marginBottom: 20 }}>06 — EVENTS PLATFORM</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(36px, 4.5vw, 66px)',
              fontWeight: 700, lineHeight: 1.0,
              color: '#FAFAFA', margin: '0 0 24px', letterSpacing: '-0.02em',
            }}>
              Your Event.<br />Our <em style={{ color: '#C8A96E' }}>Platform.</em>
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <p style={{
                  color: 'rgba(255,255,255,0.6)', fontSize: 15,
                  lineHeight: 1.8, marginBottom: 28, maxWidth: 480,
                }}>
                  {ev.desc}
                </p>

                {/* Specs */}
                <div style={{
                  padding: '20px 24px',
                  border: '1px solid rgba(200,169,110,0.2)',
                  background: 'rgba(200,169,110,0.04)',
                  marginBottom: 28,
                }}>
                  <div style={{ display: 'flex', gap: 32, marginBottom: 14 }}>
                    <div>
                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 11, letterSpacing: '0.25em', color: 'rgba(200,169,110,0.6)',
                        marginBottom: 4,
                      }}>CAPACITY</div>
                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 32, color: '#C8A96E',
                      }}>{ev.cap}</div>
                    </div>
                  </div>
                  <div style={{
                    fontSize: 12, color: 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.05em',
                  }}>{ev.specs}</div>
                </div>

                {/* Past events */}
                <div style={{ marginBottom: 32 }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 10, letterSpacing: '0.3em',
                    color: 'rgba(200,169,110,0.5)', marginBottom: 10,
                  }}>NOTABLE PAST EVENTS</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
                    {ev.past.map((p) => (
                      <span key={p} style={{
                        fontSize: 12, color: 'rgba(255,255,255,0.45)',
                        fontWeight: 500,
                      }}>— {p}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', gap: 16 }}>
              <button className="btn-gold" onClick={() => onNavigate(8)}>
                Book a Venue
              </button>
              <button className="btn-outline" onClick={() => onNavigate(7)}>
                View Sponsorship
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right event selector */}
        <div style={{
          width: '45%', display: 'flex', alignItems: 'center',
          padding: '60px 5vw 60px 4vw', flexDirection: 'column', justifyContent: 'center',
        }}>
          <div style={{ width: '100%' }}>
            {EVENT_TYPES.map((e, i) => (
              <motion.button
                key={e.id}
                onClick={() => setActive(i)}
                whileHover={{ x: 4 }}
                style={{
                  width: '100%', textAlign: 'left',
                  padding: '20px 24px', marginBottom: 8,
                  background: i === active ? 'rgba(200,169,110,0.1)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${i === active ? 'rgba(200,169,110,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  cursor: 'pointer', transition: 'background 0.2s, border-color 0.2s',
                  display: 'flex', alignItems: 'center', gap: 16,
                }}
              >
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 20, color: i === active ? '#C8A96E' : 'rgba(255,255,255,0.2)',
                  transition: 'color 0.2s',
                }}>
                  {e.icon}
                </span>
                <div>
                  <div style={{
                    fontSize: 13, fontWeight: i === active ? 600 : 400,
                    color: i === active ? '#FAFAFA' : 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.02em', marginBottom: 2,
                    transition: 'color 0.2s',
                  }}>{e.label}</div>
                  {i === active && (
                    <div style={{
                      fontSize: 11, color: '#C8A96E',
                      letterSpacing: '0.08em',
                      fontFamily: "'Bebas Neue', sans-serif",
                    }}>UP TO {e.cap}</div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
