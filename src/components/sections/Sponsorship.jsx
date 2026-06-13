import { useState } from 'react'
import { motion } from 'framer-motion'

const TIERS = [
  {
    id: 'presenting',
    tier: 'Presenting Partner',
    price: 'Custom',
    color: '#C8A96E',
    perks: [
      'Category exclusivity across the property',
      'Naming rights for a signature venue or space',
      'Year-round digital + physical media ownership',
      'Custom experiential activation budget',
      'Executive access & VIP hosting',
      'First right of refusal on all major events',
      'Co-branded national media campaigns',
    ],
    desc: 'The pinnacle of mall partnership. Own a category, define your brand presence across 40M annual touchpoints.',
  },
  {
    id: 'signature',
    tier: 'Signature Sponsor',
    price: 'From $2M/yr',
    color: '#BBBBBB',
    perks: [
      'Signature event series naming rights',
      'Premium digital display network',
      'Seasonal activation opportunities (4x/year)',
      'Dedicated floor presence & kiosk rights',
      'Social + content partnership',
      'VIP & hospitality access',
    ],
    desc: 'Own the season. Drive quarterly campaigns with built-in audiences and co-branded media.',
  },
  {
    id: 'activation',
    tier: 'Activation Partner',
    price: 'From $250K/yr',
    color: '#A07840',
    perks: [
      'Quarterly pop-up activation space',
      'Digital screen rotations',
      'Social media amplification',
      'Event co-sponsorship credits',
      'Data & audience insights reports',
    ],
    desc: 'Test, reach, and convert. Flexible partnership to match your campaign calendar.',
  },
]

const AUDIENCES = [
  { label: 'Families', pct: 62, color: '#C8A96E' },
  { label: 'Millennials (25–40)', pct: 41, color: '#9B8860' },
  { label: 'Gen Z (18–24)', pct: 28, color: '#7A6A48' },
  { label: 'International', pct: 20, color: '#5C5035' },
]

export default function Sponsorship({ onNavigate }) {
  const [active, setActive] = useState(0)
  const tier = TIERS[active]

  return (
    <div style={{
      height: '100vh', background: '#080808',
      display: 'flex', overflow: 'hidden', position: 'relative',
    }}>
      {/* Pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 30% 50%, rgba(200,169,110,0.05) 0%, transparent 60%)',
      }} />

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', width: '100%' }}>
        {/* Left */}
        <div style={{
          width: '40%', padding: '60px 0 60px 8vw',
          borderRight: '1px solid rgba(200,169,110,0.12)',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="section-eyebrow" style={{ marginBottom: 20 }}>07 — BRAND PARTNERSHIP</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 3.5vw, 52px)',
              fontWeight: 700, lineHeight: 1.1,
              color: '#FAFAFA', margin: '0 0 16px', letterSpacing: '-0.02em',
            }}>
              Make MOA<br />Your <em style={{ color: '#C8A96E' }}>Stage</em>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.8,
              marginBottom: 36, maxWidth: 360,
            }}>
              40 million annual visitors. A media platform unlike any other physical space in North America. When you sponsor MOA, you don't just place an ad — you become part of the experience.
            </p>

            {/* Audience breakdown */}
            <div style={{ marginBottom: 36 }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 10, letterSpacing: '0.3em',
                color: 'rgba(200,169,110,0.5)', marginBottom: 16,
              }}>AUDIENCE COMPOSITION</div>
              {AUDIENCES.map((a) => (
                <div key={a.label} style={{ marginBottom: 12 }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    marginBottom: 6,
                  }}>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{a.label}</span>
                    <span style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 14, color: '#C8A96E',
                    }}>{a.pct}%</span>
                  </div>
                  <div style={{
                    height: 2, background: 'rgba(255,255,255,0.06)',
                    borderRadius: 1, overflow: 'hidden',
                  }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${a.pct}%` }}
                      transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                      style={{
                        height: '100%', background: a.color, borderRadius: 1,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Media assets */}
            <div style={{
              padding: '16px 20px',
              border: '1px solid rgba(200,169,110,0.15)',
              background: 'rgba(200,169,110,0.04)',
              marginBottom: 32,
            }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 10, letterSpacing: '0.25em',
                color: 'rgba(200,169,110,0.6)', marginBottom: 10,
              }}>MEDIA ASSETS INCLUDED</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
                {[
                  '200+ Digital Screens', 'Interior Signage', 'Exterior Billboards',
                  'Social Channels (2M+ followers)', 'Email (800K subscribers)', 'MOA App',
                ].map((a) => (
                  <span key={a} style={{
                    fontSize: 11, color: 'rgba(255,255,255,0.4)',
                  }}>· {a}</span>
                ))}
              </div>
            </div>

            <button className="btn-gold" onClick={() => onNavigate(8)}>
              Start a Partnership Conversation
            </button>
          </motion.div>
        </div>

        {/* Right — tier selector */}
        <div style={{
          flex: 1, padding: '60px 5vw 60px 4vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            {/* Tier tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
              {TIERS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setActive(i)}
                  style={{
                    flex: 1, padding: '10px 8px', textAlign: 'center',
                    background: i === active ? 'rgba(200,169,110,0.12)' : 'transparent',
                    border: `1px solid ${i === active ? 'rgba(200,169,110,0.4)' : 'rgba(255,255,255,0.08)'}`,
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    fontSize: 11, fontWeight: i === active ? 600 : 400,
                    color: i === active ? '#C8A96E' : 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}>{t.tier}</div>
                </button>
              ))}
            </div>

            {/* Active tier card */}
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                border: `1px solid ${tier.color}30`,
                background: `${tier.color}06`,
                padding: '32px 32px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 11, letterSpacing: '0.25em',
                    color: tier.color, marginBottom: 4,
                  }}>PARTNERSHIP TIER</div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 28, fontWeight: 700,
                    color: '#FAFAFA', letterSpacing: '-0.02em',
                  }}>{tier.tier}</div>
                </div>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 20, color: tier.color,
                  textAlign: 'right',
                }}>
                  {tier.price}
                </div>
              </div>

              <p style={{
                fontSize: 13, color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.7, marginBottom: 24,
              }}>{tier.desc}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tier.perks.map((p) => (
                  <div key={p} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 12,
                    padding: '10px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                  }}>
                    <div style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: tier.color, flexShrink: 0, marginTop: 6,
                    }} />
                    <span style={{
                      fontSize: 13, color: 'rgba(255,255,255,0.65)',
                      lineHeight: 1.5,
                    }}>{p}</span>
                  </div>
                ))}
              </div>

              <button
                className="btn-gold"
                onClick={() => onNavigate(8)}
                style={{ marginTop: 28 }}
              >
                Inquire About This Tier
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
