import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORIES = [
  {
    id: 'flagship',
    label: 'Flagship Retail',
    icon: '◆',
    desc: 'Secure a landmark flagship space in North America\'s most-visited destination. With 40M annual visitors and a captive audience unlike any other mall in the continent, Mall of America gives flagship brands unmatched visibility and volume.',
    stats: [{ n: '12M+', l: 'Avg Brand Impressions' }, { n: '6–8', l: 'Avg Visit Duration (hrs)' }, { n: '82K', l: 'Avg Visitor HHI' }],
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'luxury',
    label: 'Premium & Luxury',
    icon: '◈',
    desc: 'MOA\'s North Garden and premium corridors attract an affluent domestic and international clientele. With 8M+ international visitors annually, this is where global luxury brands build their American presence.',
    stats: [{ n: '8M+', l: 'Intl Visitors / Year' }, { n: '40%', l: 'Out-of-State Traffic' }, { n: 'AAA', l: 'Credit Tenant Mix' }],
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'popup',
    label: 'Pop-Up & Activation',
    icon: '◉',
    desc: 'Test markets, launch products, or run seasonal experiences with flexible short-term leasing. MOA\'s central atriums and event spaces are built for high-impact activations with guaranteed foot traffic.',
    stats: [{ n: '14', l: 'Premium Activation Zones' }, { n: '180K', l: 'Peak Weekend Traffic' }, { n: 'Flex', l: 'Daily / Weekly / Monthly' }],
    img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'fnb',
    label: 'F&B & Lifestyle',
    icon: '◎',
    desc: 'Food is a destination. MOA\'s 60+ dining options generate massive recurring traffic. Franchise, independent, or ghost kitchen concepts — the infrastructure, foot traffic, and demographics are all here.',
    stats: [{ n: '60+', l: 'Current F&B Concepts' }, { n: '28%', l: 'Revenue from Dining' }, { n: '$180M', l: 'Dining Revenue / Year' }],
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop',
  },
]

export default function Retail({ onNavigate }) {
  const [active, setActive] = useState(0)
  const cat = CATEGORIES[active]

  return (
    <div style={{
      height: '100vh', background: '#080808',
      display: 'flex', overflow: 'hidden', position: 'relative',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(200,169,110,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.04) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', width: '100%', height: '100%' }}>
        {/* Left sidebar */}
        <div style={{
          width: '30%', padding: '60px 0 60px 8vw',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          borderRight: '1px solid rgba(200,169,110,0.12)',
        }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="section-eyebrow" style={{ marginBottom: 20 }}>02 — RETAIL OPPORTUNITY</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(28px, 3vw, 44px)',
              fontWeight: 700, lineHeight: 1.1,
              color: '#FAFAFA', margin: '0 0 12px', letterSpacing: '-0.02em',
            }}>
              Find Your<br /><em style={{ color: '#C8A96E' }}>Place Here</em>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.45)', fontSize: 13, lineHeight: 1.7,
              marginBottom: 40, maxWidth: 280,
            }}>
              From luxury flagships to pop-up activations, MOA offers the ideal format for every retail strategy.
            </p>

            {/* Category tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {CATEGORIES.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActive(i)}
                  style={{
                    background: i === active ? 'rgba(200,169,110,0.12)' : 'transparent',
                    border: i === active ? '1px solid rgba(200,169,110,0.3)' : '1px solid transparent',
                    borderLeft: i === active ? '3px solid #C8A96E' : '3px solid transparent',
                    padding: '14px 16px',
                    cursor: 'pointer', textAlign: 'left',
                    display: 'flex', alignItems: 'center', gap: 12,
                    transition: 'all 0.25s ease',
                  }}
                >
                  <span style={{ color: '#C8A96E', fontSize: 14 }}>{c.icon}</span>
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13, fontWeight: i === active ? 600 : 400,
                    color: i === active ? '#FAFAFA' : 'rgba(255,255,255,0.45)',
                    letterSpacing: '0.02em',
                    transition: 'color 0.25s ease',
                  }}>
                    {c.label}
                  </span>
                </button>
              ))}
            </div>

            <div style={{ marginTop: 40 }}>
              <button className="btn-gold" onClick={() => onNavigate(8)}>
                Inquire About Leasing
              </button>
            </div>
          </motion.div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {/* Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id + '-img'}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              style={{ flex: 1, overflow: 'hidden', position: 'relative' }}
            >
              <img
                src={cat.img}
                alt={cat.label}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to right, rgba(8,8,8,0.5) 0%, transparent 40%), linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 60%)',
              }} />
            </motion.div>
          </AnimatePresence>

          {/* Bottom content panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '32px 48px',
                background: 'linear-gradient(to top, rgba(8,8,8,0.98) 70%, transparent)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ maxWidth: 480 }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 11, letterSpacing: '0.3em', color: '#C8A96E',
                    marginBottom: 10,
                  }}>{cat.icon} {cat.label.toUpperCase()}</div>
                  <p style={{
                    color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.7,
                  }}>{cat.desc}</p>
                </div>

                {/* Mini stats */}
                <div style={{ display: 'flex', gap: 32, flexShrink: 0 }}>
                  {cat.stats.map((s) => (
                    <div key={s.l} style={{ textAlign: 'center' }}>
                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 28, color: '#C8A96E',
                      }}>{s.n}</div>
                      <div style={{
                        fontSize: 10, color: 'rgba(255,255,255,0.4)',
                        letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2,
                      }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
