import { useState, useEffect, useCallback, useRef } from 'react'
import Navigation from './components/Navigation'
import NavDots from './components/NavDots'
import Hero from './components/sections/Hero'
import Overview from './components/sections/Overview'
import Retail from './components/sections/Retail'
import Luxury from './components/sections/Luxury'
import Dining from './components/sections/Dining'
import Entertainment from './components/sections/Entertainment'
import Events from './components/sections/Events'
import Sponsorship from './components/sections/Sponsorship'
import Contact from './components/sections/Contact'

const SECTIONS = [
  { id: 'hero', label: 'Welcome', component: Hero },
  { id: 'overview', label: 'The Property', component: Overview },
  { id: 'retail', label: 'Retail', component: Retail },
  { id: 'luxury', label: 'Luxury', component: Luxury },
  { id: 'dining', label: 'Dining', component: Dining },
  { id: 'entertainment', label: 'Entertainment', component: Entertainment },
  { id: 'events', label: 'Events', component: Events },
  { id: 'sponsorship', label: 'Sponsorship', component: Sponsorship },
  { id: 'contact', label: 'Get Started', component: Contact },
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [animating, setAnimating] = useState(false)
  const [prev, setPrev] = useState(null)
  const busy = useRef(false)

  const go = useCallback((idx) => {
    if (busy.current || idx === current || idx < 0 || idx >= SECTIONS.length) return
    busy.current = true
    setDirection(idx > current ? 1 : -1)
    setPrev(current)
    setAnimating(true)
    setCurrent(idx)
    setTimeout(() => {
      setPrev(null)
      setAnimating(false)
      busy.current = false
    }, 700)
  }, [current])

  const next = useCallback(() => go(current + 1), [go, current])
  const prev2 = useCallback(() => go(current - 1), [go, current])

  useEffect(() => {
    let lastTime = 0
    const wheel = (e) => {
      const now = Date.now()
      if (now - lastTime < 950) return
      lastTime = now
      if (e.deltaY > 30) next()
      else if (e.deltaY < -30) prev2()
    }
    let ty = 0
    const ts = (e) => { ty = e.touches[0].clientY }
    const te = (e) => {
      const d = ty - e.changedTouches[0].clientY
      if (Math.abs(d) > 60) { d > 0 ? next() : prev2() }
    }
    const key = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') next()
      if (e.key === 'ArrowUp' || e.key === 'PageUp') prev2()
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('touchstart', ts, { passive: true })
    window.addEventListener('touchend', te, { passive: true })
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('touchstart', ts)
      window.removeEventListener('touchend', te)
      window.removeEventListener('keydown', key)
    }
  }, [next, prev2])

  const SectionComp = SECTIONS[current].component
  const PrevComp = prev !== null ? SECTIONS[prev].component : null

  return (
    <div className="deck-container">
      <Navigation
        sections={SECTIONS}
        current={current}
        onNavigate={go}
      />
      <NavDots sections={SECTIONS} current={current} onNavigate={go} />

      {/* Exiting section */}
      {PrevComp && animating && (
        <div
          key={`exit-${prev}`}
          style={{
            position: 'absolute', inset: 0, zIndex: 1,
            opacity: 0,
            transform: direction > 0 ? 'translateY(-40%)' : 'translateY(40%)',
            transition: 'opacity 0.55s ease, transform 0.55s cubic-bezier(0.32,0.72,0,1)',
            pointerEvents: 'none',
          }}
        >
          <PrevComp onNext={next} onNavigate={go} sectionIndex={prev} />
        </div>
      )}

      {/* Entering section */}
      <div
        key={`enter-${current}`}
        style={{
          position: 'absolute', inset: 0, zIndex: 2,
          opacity: animating ? 0 : 1,
          transform: animating
            ? direction > 0 ? 'translateY(60px)' : 'translateY(-60px)'
            : 'translateY(0)',
          transition: animating
            ? 'none'
            : 'opacity 0.65s ease, transform 0.65s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <SectionComp onNext={next} onNavigate={go} sectionIndex={current} />
      </div>

      {/* Scroll hint */}
      {current < SECTIONS.length - 1 && (
        <button
          onClick={next}
          style={{
            position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            background: 'transparent', border: 'none', cursor: 'pointer', zIndex: 50,
            animation: 'fadeUp 1s ease 1.5s both',
          }}
          aria-label="Next section"
        >
          <div style={{ animation: 'bounce 1.8s ease-in-out infinite' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#C8A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </button>
      )}

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </div>
  )
}
