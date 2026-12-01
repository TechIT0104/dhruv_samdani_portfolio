import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { gallery } from '../data'
import { Section, Chapter } from './ui'
import { useMedia } from '../hooks'

const ROT = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5]

/* A taped polaroid. */
function Polaroid({ g, i, onOpen, onBroken }) {
  const r = ROT[i % ROT.length]
  const tall = i % 3 !== 1
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 50, rotate: r * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: r }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
      transition={{ type: 'spring', stiffness: 170, damping: 16 }}
      className="keep-base group relative block w-full bg-[#fbf7ec] p-2 pb-9 text-left shadow-[0_12px_20px_-8px_rgba(26,20,16,0.5),0_0_0_1px_rgba(26,20,16,0.12)] sm:p-2.5 sm:pb-11"
      aria-label={`Open photo: ${g.caption}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 bg-[#eadcb4]/85 shadow-[0_1px_2px_rgba(0,0,0,0.15)]"
        style={{ transform: `translateX(-50%) rotate(${-r * 1.4}deg)` }}
      />
      <span className={`block overflow-hidden bg-ink ${tall ? 'aspect-[4/5]' : 'aspect-square'}`}>
        <img
          src={g.src}
          alt={g.caption}
          loading="lazy"
          onError={onBroken}
          style={g.pos ? { objectPosition: g.pos } : undefined}
          className="h-full w-full object-cover transition-transform duration-700 [filter:saturate(0.92)_contrast(1.04)] group-hover:scale-110"
        />
      </span>
      <span className="absolute inset-x-2.5 bottom-2 truncate font-wanted text-[11px] text-ink/80 sm:bottom-3 sm:text-xs">{g.caption}</span>
    </motion.button>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)
  const [dir, setDir] = useState(0)
  const [broken, setBroken] = useState({})
  const ref = useRef(null)
  const wide = useMedia('(min-width: 768px)')
  const reduce = useReducedMotion()

  // Columns drift at different speeds as the page scrolls past.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const amp = reduce ? 0 : wide ? 80 : 30
  const y0 = useTransform(scrollYProgress, [0, 1], [amp, -amp])
  const y1 = useTransform(scrollYProgress, [0, 1], [-amp * 0.7, amp * 0.7])
  const y2 = useTransform(scrollYProgress, [0, 1], [amp * 1.2, -amp * 0.9])
  const y3 = useTransform(scrollYProgress, [0, 1], [-amp * 0.4, amp])
  const ys = [y0, y1, y2, y3]

  const items = gallery.map((g, i) => ({ g, i })).filter(({ i }) => !broken[i])
  const cols = wide ? 4 : 2
  const columns = Array.from({ length: cols }, (_, c) => items.filter((_, k) => k % cols === c))

  const n = gallery.length
  const go = (step) => {
    setDir(step)
    setActive((a) => (a + step + n) % n)
  }

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  if (gallery.length === 0) return null

  return (
    <Section id="log">
      <Chapter no="08" sea="Log Book" kicker="Ashore" title="Beyond the Code" color="gold" />
      <p className="-mt-6 mb-6 max-w-2xl text-lg font-medium text-ink/75">
        Off the ship: debates, stages and a few thousand people. Tap a photo to open the log.
      </p>

      <div ref={ref} className="grid grid-cols-2 gap-4 py-12 sm:gap-6 md:grid-cols-4">
        {columns.map((col, c) => (
          <motion.div key={c} style={{ y: ys[c] }} className={`flex flex-col gap-7 sm:gap-9 ${c % 2 ? 'pt-10' : ''}`}>
            {col.map(({ g, i }) => (
              <Polaroid
                key={i}
                g={g}
                i={i}
                onOpen={() => {
                  setDir(0)
                  setActive(i)
                }}
                onBroken={() => setBroken((b) => ({ ...b, [i]: true }))}
              />
            ))}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[70] grid place-items-center bg-abyss/90 p-4 backdrop-blur sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={active}
                custom={dir}
                initial={{ opacity: 0, x: dir * 90, rotate: dir * 3, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -90, rotate: dir * -3, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1)
                  else if (info.offset.x > 70) go(-1)
                }}
                onClick={(e) => e.stopPropagation()}
                className="keep-base max-h-[86vh] max-w-3xl cursor-grab overflow-hidden bg-[#fbf7ec] p-3 pb-0 shadow-comicxl active:cursor-grabbing"
              >
                <img src={gallery[active].src} alt={gallery[active].caption} draggable={false} className="max-h-[74vh] w-auto select-none" />
                <figcaption className="flex items-center justify-between gap-4 py-3 font-wanted text-sm text-ink">
                  <span className="font-bold uppercase tracking-wide">{gallery[active].caption}</span>
                  <span className="tabular-nums text-ink/60">
                    {active + 1} / {n}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {[
              [-1, '←', 'Previous photo', 'left-2 sm:left-6'],
              [1, '→', 'Next photo', 'right-2 sm:right-6'],
            ].map(([step, glyph, label, pos]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={(e) => {
                  e.stopPropagation()
                  go(step)
                }}
                className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-pow font-body text-2xl font-extrabold leading-none text-coal shadow-comic transition-transform hover:scale-110 ${pos}`}
              >
                {glyph}
              </button>
            ))}
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-parchment font-bangers text-xl text-ink shadow-comic sm:right-6 sm:top-6"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
