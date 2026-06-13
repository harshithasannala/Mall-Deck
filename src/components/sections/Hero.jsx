import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const BG = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=85&auto=format&fit=crop'

const words = ['RETAIL.', 'DINING.', 'EVENTS.', 'CULTURE.', 'EVERYTHING.']

export default function Hero({ onNext, onNavigate }) {
  const [wordIdx, setWordIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % words.length), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', background: '#050505' }}>
      {/* Background image with Ken Burns */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <img
          src={BG}
          alt="Mall of America"
          className="kenburns"
          style={{
            width: '110%', height: '110%', objectFit: 'cover',
            objectPosition: 'center', transform: 'scale(1.08)',
          }}
        />
        {/* Gradient overlays */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.5) 50%, rgba(5,5,5,0.7) 100%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(5,5,5,0.95) 0%, transparent 50%)',
        }} />
      </div>

      {/* Gold geometric accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '35vw', height: '100%',
        borderLeft: '1px solid rgba(200,169,110,0.12)',
        background: 'linear-gradient(to left, rgba(200,169,110,0.04), transparent)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10, height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 8vw', maxWidth: 900,
      }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 11, letterSpacing: '0.4em',
            color: '#C8A96E', marginBottom: 28,
            display: 'flex', alignItems: 'center', gap: 16,
          }}
        >
          <div style={{ width: 40, height: 1, background: '#C8A96E' }} />
          BLOOMINGTON, MINNESOTA
          <div style={{ width: 40, height: 1, background: '#C8A96E' }} />
        </motion.div>

        {/* Main title */}
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(52px, 7.5vw, 110px)',
              fontWeight: 900, lineHeight: 0.95,
              color: '#FAFAFA', letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            MALL OF
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: 32 }}>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(52px, 7.5vw, 110px)',
              fontWeight: 900, lineHeight: 0.95,
              letterSpacing: '-0.02em', margin: 0,
              background: 'linear-gradient(135deg, #E8C97E 0%, #C8A96E 50%, #A07840 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            AMERICA
          </motion.h1>
        </div>

        {/* Rotating word */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          style={{ marginBottom: 40, display: 'flex', alignItems: 'center', gap: 12 }}
        >
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(18px, 2.2vw, 28px)',
            color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em',
          }}>THE DESTINATION FOR</span>
          <div style={{ position: 'relative', height: 36, overflow: 'hidden', width: 200 }}>
            {words.map((w, i) => (
              <motion.span
                key={w}
                animate={{
                  y: i === wordIdx ? 0 : i < wordIdx ? -40 : 40,
                  opacity: i === wordIdx ? 1 : 0,
                }}
                style={{
                  position: 'absolute', top: 0, left: 0,
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(18px, 2.2vw, 28px)',
                  color: '#C8A96E', letterSpacing: '0.15em',
                  lineHeight: '36px',
                }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                {w}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{
            display: 'flex', gap: 40, marginBottom: 48,
            paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {[
            { n: '40M+', l: 'Annual Visitors' },
            { n: '5.6M', l: 'Sq Ft' },
            { n: '500+', l: 'Retailers' },
            { n: '#1', l: 'U.S. Tourist Site' },
          ].map((s) => (
            <div key={s.l}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(22px, 2.5vw, 32px)',
                color: '#C8A96E', letterSpacing: '0.05em',
              }}>{s.n}</div>
              <div style={{
                fontSize: 10, letterSpacing: '0.2em',
                color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase',
                marginTop: 2,
              }}>{s.l}</div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          style={{ display: 'flex', gap: 16 }}
        >
          <button className="btn-gold" onClick={() => onNavigate(1)}>
            Explore the Opportunity
          </button>
          <button className="btn-outline" onClick={() => onNavigate(8)}>
            Schedule a Meeting
          </button>
        </motion.div>
      </div>

      {/* Bottom ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          borderTop: '1px solid rgba(200,169,110,0.2)',
          background: 'rgba(5,5,5,0.7)', backdropFilter: 'blur(10px)',
          padding: '14px 0', overflow: 'hidden',
        }}
      >
        <div style={{
          display: 'flex', gap: 60,
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 11, letterSpacing: '0.3em',
          color: 'rgba(200,169,110,0.6)',
          animation: 'ticker 30s linear infinite',
          whiteSpace: 'nowrap',
        }}>
          {Array(4).fill([
            'RETAIL LEASING', '●', 'BRAND SPONSORSHIP', '●',
            'EVENT BOOKING', '●', 'NORTH AMERICA\'S LARGEST MALL', '●',
            '40 MILLION VISITORS', '●', 'BLOOMINGTON MN', '●',
          ]).flat().map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
        <style>{`
          @keyframes ticker {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </motion.div>
    </div>
  )
}
