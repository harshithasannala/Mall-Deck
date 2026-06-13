import { motion } from 'framer-motion'

export default function NavDots({ sections, current, onNavigate }) {
  return (
    <div style={{
      position: 'fixed', right: 28, top: '50%', transform: 'translateY(-50%)',
      zIndex: 100, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center',
    }}>
      {sections.map((s, i) => (
        <button
          key={s.id}
          onClick={() => onNavigate(i)}
          title={s.label}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          aria-label={s.label}
        >
          <motion.div
            animate={{
              height: i === current ? 28 : 6,
              width: 4,
              backgroundColor: i === current ? '#C8A96E' : 'rgba(255,255,255,0.25)',
              borderRadius: 2,
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{ width: 4, borderRadius: 2 }}
          />
        </button>
      ))}

      {/* Section label */}
      <motion.div
        key={current}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute', right: 24, top: '50%',
          transform: 'translateY(-50%) translateX(100%) rotate(90deg)',
          transformOrigin: 'right center',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 10, letterSpacing: '0.2em',
          color: 'rgba(200,169,110,0.6)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        {sections[current].label}
      </motion.div>
    </div>
  )
}
