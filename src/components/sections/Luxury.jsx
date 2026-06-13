import { motion } from 'framer-motion'

const BRANDS = [
  'Nordstrom', 'Coach', 'Michael Kors', 'Kate Spade', 'Tory Burch',
  'Pandora', 'Swarovski', 'Vera Bradley', 'Hugo Boss', 'Lacoste',
]

const PILLARS = [
  {
    num: '01',
    title: 'Affluent Audience',
    body: 'Average household income of $82K+. 40% of visitors travel from outside Minnesota, with 8M+ international visitors annually seeking premium American retail.',
  },
  {
    num: '02',
    title: 'Premium Architecture',
    body: 'Dedicated premium corridors with elevated finishes, higher ceiling heights, and curated adjacencies that reinforce luxury positioning.',
  },
  {
    num: '03',
    title: 'VIP Experiences',
    body: 'Private shopping events, stylist partnerships, and celebrity activations. MOA provides the infrastructure; you create the moment.',
  },
  {
    num: '04',
    title: 'Global Platform',
    body: 'Media coverage, social reach, and international visitors make MOA a launch pad for global luxury brands entering the American market.',
  },
]

export default function Luxury({ onNavigate }) {
  return (
    <div style={{
      height: '100vh', position: 'relative', overflow: 'hidden',
      background: '#050505',
    }}>
      {/* Dramatic background image */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=90&auto=format&fit=crop"
          alt="Luxury retail"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '60% center' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(5,5,5,0.98) 45%, rgba(5,5,5,0.6) 75%, rgba(5,5,5,0.4) 100%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 60%)',
        }} />
      </div>

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10, height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 8vw',
      }}>
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <div className="section-eyebrow" style={{ marginBottom: 20 }}>03 — THE LUXURY EXPERIENCE</div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(40px, 5vw, 72px)',
            fontWeight: 700, lineHeight: 1.0,
            color: '#FAFAFA', margin: '0 0 8px', letterSpacing: '-0.02em',
            maxWidth: 560,
          }}>
            Where Premium<br />Brands <em style={{ color: '#C8A96E' }}>Belong</em>
          </h2>

          {/* Gold separator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '24px 0' }}>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, #C8A96E, transparent)' }} />
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 10, letterSpacing: '0.3em', color: 'rgba(200,169,110,0.6)',
            }}>EST. 1992</span>
          </div>

          <p style={{
            color: 'rgba(255,255,255,0.55)', fontSize: 15, lineHeight: 1.8,
            maxWidth: 460, marginBottom: 40,
          }}>
            MOA's premium positioning attracts the most coveted consumer segment in the midwest — affluent, international, and high-intent. Our luxury wing delivers the audience that defines brand prestige.
          </p>

          {/* 4 pillars */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 1, maxWidth: 540,
            background: 'rgba(200,169,110,0.1)',
            marginBottom: 40,
          }}>
            {PILLARS.map((p) => (
              <motion.div
                key={p.num}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{
                  padding: '20px 20px',
                  background: '#050505',
                  borderBottom: '1px solid rgba(200,169,110,0.08)',
                }}
              >
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 11, color: '#C8A96E',
                  letterSpacing: '0.2em', marginBottom: 6,
                }}>{p.num}</div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 14, fontWeight: 600,
                  color: '#FAFAFA', marginBottom: 6,
                }}>{p.title}</div>
                <p style={{
                  fontSize: 12, color: 'rgba(255,255,255,0.4)',
                  lineHeight: 1.6,
                }}>{p.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Brand logos text */}
          <div style={{ marginBottom: 36 }}>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 10, letterSpacing: '0.3em', color: 'rgba(200,169,110,0.5)',
              marginBottom: 12,
            }}>CURRENT PREMIUM TENANTS INCLUDE</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px' }}>
              {BRANDS.map((b) => (
                <span key={b} style={{
                  fontSize: 12, color: 'rgba(255,255,255,0.45)',
                  fontWeight: 500, letterSpacing: '0.05em',
                }}>
                  {b}
                </span>
              ))}
              <span style={{ fontSize: 12, color: 'rgba(200,169,110,0.4)' }}>+ 490 more</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            <button className="btn-gold" onClick={() => onNavigate(8)}>
              Discuss a Luxury Lease
            </button>
            <button className="btn-outline" onClick={() => onNavigate(1)}>
              View Demographics
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right decorative element */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          position: 'absolute', bottom: 40, right: '5vw',
          zIndex: 10,
          fontFamily: "'Playfair Display', serif",
          fontSize: 160, fontWeight: 900,
          color: 'rgba(200,169,110,0.06)',
          lineHeight: 1, letterSpacing: '-0.05em',
          userSelect: 'none',
        }}
      >
        LUXURY
      </motion.div>
    </div>
  )
}
