import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navigation({ sections, current, onNavigate, navOpen, setNavOpen }) {
  return (
    <>
      {/* Logo */}
      <div style={{
        position: 'fixed', top: 28, left: 36, zIndex: 100,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 36, height: 36, border: '1px solid rgba(200,169,110,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: '#C8A96E',
            letterSpacing: '0.05em',
          }}>MOA</span>
        </div>
        <div style={{ display: 'none' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, color: '#C8A96E', letterSpacing: '0.2em' }}>MALL OF AMERICA</div>
        </div>
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setNavOpen(!navOpen)}
        style={{
          position: 'fixed', top: 24, right: 36, zIndex: 200,
          background: 'transparent', border: 'none', cursor: 'pointer',
          padding: 8, display: 'flex', flexDirection: 'column', gap: 5,
        }}
        aria-label="Toggle navigation"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={navOpen ? {
              rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
              y: i === 0 ? 11 : i === 2 ? -11 : 0,
              opacity: i === 1 ? 0 : 1,
            } : { rotate: 0, y: 0, opacity: 1 }}
            style={{
              display: 'block', width: 24, height: 1,
              background: navOpen ? '#C8A96E' : 'rgba(255,255,255,0.8)',
              transformOrigin: 'center',
            }}
          />
        ))}
      </button>

      {/* Full nav overlay */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 150,
              background: 'rgba(5,5,5,0.97)',
              backdropFilter: 'blur(20px)',
              display: 'flex', alignItems: 'center',
            }}
          >
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              style={{ paddingLeft: '10vw' }}
            >
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 11, letterSpacing: '0.3em', color: '#C8A96E',
                marginBottom: 40, opacity: 0.7,
              }}>
                NAVIGATE
              </div>
              <nav>
                {sections.map((s, i) => (
                  <motion.button
                    key={s.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                    onClick={() => { onNavigate(i); setNavOpen(false) }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 20,
                      background: 'none', border: 'none', cursor: 'pointer',
                      marginBottom: 24, padding: 0, textAlign: 'left',
                    }}
                  >
                    <span style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 11, color: '#C8A96E', letterSpacing: '0.2em',
                      width: 24, opacity: 0.6,
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: i === current ? 40 : 32,
                      color: i === current ? '#FAFAFA' : 'rgba(255,255,255,0.4)',
                      transition: 'all 0.2s ease',
                      letterSpacing: '-0.02em',
                      lineHeight: 1,
                    }}>
                      {s.label}
                    </span>
                    {i === current && (
                      <div style={{
                        width: 40, height: 1, background: '#C8A96E', marginLeft: 8,
                      }} />
                    )}
                  </motion.button>
                ))}
              </nav>
            </motion.div>

            {/* Side decoration */}
            <div style={{
              position: 'absolute', right: '8vw', top: '50%', transform: 'translateY(-50%)',
              opacity: 0.08,
            }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 180, color: '#C8A96E', lineHeight: 1,
                writingMode: 'vertical-rl',
                letterSpacing: '-0.05em',
              }}>MOA</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
