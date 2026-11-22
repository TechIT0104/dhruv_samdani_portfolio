import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { setGear, useGear } from '../gear'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1="12" y1="2.5" x2="12" y2="5" transform={`rotate(${a} 12 12)`} />
        ))}
      </g>
    </svg>
  )
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M7 18.5h10.2a3.8 3.8 0 0 0 .5-7.57A5.5 5.5 0 0 0 7.2 9.6 4.5 4.5 0 0 0 7 18.5Z"
        fill="#fff"
        stroke="#3b2a6a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* The gear shift: Base form (sunlit parchment) <-> Gear 5 (moonlit night).
   Switching to Gear 5 pops a "GEAR 5!" burst beside the switch. */
export default function GearSwitch({ className = '' }) {
  const gear = useGear()
  const on = gear === 'gear5'
  const [burst, setBurst] = useState(0)

  useEffect(() => {
    if (!burst) return
    const t = setTimeout(() => setBurst(0), 1500)
    return () => clearTimeout(t)
  }, [burst])

  const shift = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const next = on ? 'base' : 'gear5'
    setGear(next, r.left + r.width / 2, r.top + r.height / 2)
    setBurst(next === 'gear5' ? Date.now() : 0)
  }

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Gear 5 mode"
        title={on ? 'Gear 5 is on: shift back to Base form' : 'Shift into Gear 5 (night mode)'}
        onClick={shift}
        className={`relative flex h-10 w-[5.1rem] items-center rounded-full border-[3px] border-ink shadow-comic transition-colors duration-300 ${
          on ? 'bg-[#7c5cff]' : 'bg-cream'
        }`}
      >
        <span
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 font-bangers text-[15px] leading-none tracking-wide ${
            on ? 'left-2.5 text-white' : 'right-2 text-ink'
          }`}
        >
          {on ? 'G5' : 'Gear 5'}
        </span>
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 520, damping: 22 }}
          className={`relative z-10 grid h-7 w-7 place-items-center rounded-full border-2 border-ink ${
            on ? 'ml-auto mr-[3px] bg-white text-[#3b2a6a]' : 'ml-[3px] bg-gold text-coal'
          }`}
        >
          {on ? <CloudIcon /> : <SunIcon />}
        </motion.span>
      </button>

      <AnimatePresence>
        {burst ? (
          <motion.span
            key={burst}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.2, rotate: -18, y: 0 }}
            animate={{ opacity: 1, scale: [0.2, 1.25, 1], rotate: -8, y: 8 }}
            exit={{ opacity: 0, scale: 1.4, y: -6, transition: { duration: 0.3 } }}
            transition={{ duration: 0.55, ease: [0.2, 1.6, 0.4, 1] }}
            className="pointer-events-none absolute right-0 top-full z-50 mt-2 whitespace-nowrap font-bangers text-3xl tracking-wider text-white [-webkit-text-stroke:1.5px_#3b2a6a] [text-shadow:3px_3px_0_#7c5cff]"
          >
            Gear 5!
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
