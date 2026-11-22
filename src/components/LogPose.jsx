import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { islands } from '../data'

/* A Log Pose: a compass in a glass globe. On arrival at each island it
   announces the name for a moment, then tucks the label away so it never
   sits on top of content. The needle swings as you sail; tapping it sets
   course for the next island. */
export default function LogPose({ active = 0 }) {
  const { scrollYProgress } = useScroll()
  const needle = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1080]), { stiffness: 50, damping: 9 })
  const [announce, setAnnounce] = useState(false)
  const [hover, setHover] = useState(false)
  const cur = islands[active]
  const next = islands[active + 1]

  useEffect(() => {
    if (active === 0) return
    setAnnounce(true)
    const t = setTimeout(() => setAnnounce(false), 2400)
    return () => clearTimeout(t)
  }, [active])
  const showLabel = announce || hover

  const sail = () => {
    const el = document.getElementById(next ? next.id : 'top')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <AnimatePresence>
      {active > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.7 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.7 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 sm:bottom-6 sm:right-6"
        >
          <AnimatePresence>
            {showLabel && (
              <motion.div
                key="label"
                initial={{ opacity: 0, x: 24, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="hidden rounded-xl border-[3px] border-ink bg-parchment px-3 py-1.5 shadow-comic sm:block"
                role="status"
              >
                <p className="font-wanted text-[10px] font-bold uppercase tracking-[0.25em] text-ink/55">
                  Now arriving · Island {String(active).padStart(2, '0')}
                </p>
                <p className="font-bangers text-lg uppercase leading-none tracking-wide text-ink">
                  {cur.sea} <span className="text-ink/45">· {cur.label}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={sail}
            whileHover={{ scale: 1.08, rotate: -6 }}
            whileTap={{ scale: 0.92 }}
            aria-label={next ? `Sail to the next island: ${next.label}` : 'Sail back to the start'}
            title={next ? `Next island: ${next.label}` : 'Back to the start'}
            className="relative grid h-14 w-14 place-items-center rounded-full border-[3px] border-ink bg-[rgb(var(--glass))] shadow-comic sm:h-16 sm:w-16"
          >
            <span className="absolute inset-[5px] rounded-full border-2 border-dashed border-ink/30" />
            <span className="absolute left-[22%] top-[16%] h-3 w-2 rotate-[30deg] rounded-full bg-white/80" />
            <motion.svg viewBox="0 0 40 40" className="relative h-9 w-9 sm:h-10 sm:w-10" style={{ rotate: needle }} aria-hidden="true">
              <path d="M20 3 L24.5 20 L15.5 20 Z" className="fill-blood stroke-ink" strokeWidth="2" strokeLinejoin="round" />
              <path d="M20 37 L24.5 20 L15.5 20 Z" className="fill-cream stroke-ink" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="20" cy="20" r="3" className="fill-gold stroke-ink" strokeWidth="1.5" />
            </motion.svg>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
