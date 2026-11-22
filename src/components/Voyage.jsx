import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { voyage } from '../data'
import { Section, Chapter, Ship, Stamp, Compass } from './ui'

/* A winding sea route, drawn in pixel space so strokes stay crisp at any size.
   It crosses the column centre once per leg and swings out by ~30% of the width. */
function buildRoute(W, H) {
  const cx = W / 2
  const A = W * 0.42
  const legs = Math.max(2, Math.round(H / 260))
  const h = H / legs
  let d = `M ${cx} 0`
  for (let i = 0; i < legs; i++) {
    const y0 = i * h
    const dir = i % 2 ? -1 : 1
    d += ` C ${cx + dir * A} ${y0 + h * 0.25}, ${cx + dir * A} ${y0 + h * 0.75}, ${cx} ${y0 + h}`
  }
  return d
}

function Milestone({ m, i }) {
  const fromLeft = i % 2 === 0
  if (m.final) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 140, damping: 16 }}
        className="keep-dark relative overflow-hidden rounded-[14px] border-[3px] border-ink bg-ink p-6 text-parchment shadow-[9px_9px_0_#d7263d]"
      >
        <Compass className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 opacity-15" />
        <p className="font-wanted text-xs font-bold uppercase tracking-[0.3em] text-pow">{m.when} · {m.sea}</p>
        <h3 className="mt-2 font-bangers text-3xl uppercase tracking-wide text-gold">{m.title}</h3>
        <p className="mt-2 leading-relaxed text-parchment/85">{m.text}</p>
        <a href="#denden" className="btn-comic mt-5 bg-gold text-ink">
          Recruit me <span aria-hidden="true">→</span>
        </a>
      </motion.div>
    )
  }
  return (
    <motion.div
      initial={{ opacity: 0, x: fromLeft ? -60 : 60, rotate: fromLeft ? -2 : 2 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      className={`relative rounded-[14px] border-[3px] border-ink p-5 shadow-comiclg ${m.highlight ? 'bg-butter' : 'bg-cream'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-wanted text-xs font-bold uppercase tracking-widest text-ink/60">{m.when}</span>
        <span className={`rounded-full border-2 border-ink px-2 py-0.5 font-wanted text-[10px] font-bold uppercase tracking-widest ${m.highlight ? 'bg-blood text-white' : 'bg-parchment text-ink'}`}>
          {m.sea}
        </span>
      </div>
      <h3 className="mt-2 font-bangers text-2xl uppercase leading-tight tracking-wide text-ink">{m.title}</h3>
      <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{m.text}</p>
      {m.pending && (
        <div className="mt-3">
          <Stamp color="blood" rotate={-4} delay={0.5}>Final results Monday</Stamp>
        </div>
      )}
    </motion.div>
  )
}

export default function Voyage() {
  const wrap = useRef(null)
  const col = useRef(null)
  const pathRef = useRef(null)
  const lenRef = useRef(0)
  const marksRef = useRef([])
  const items = useRef([])
  const [dims, setDims] = useState({ W: 0, H: 0 })
  const [marks, setMarks] = useState([])
  const [reached, setReached] = useState(0)

  const { scrollYProgress } = useScroll({ target: col, offset: ['start 65%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.0005 })
  const shipX = useMotionValue(0)
  const shipY = useMotionValue(0)
  const shipR = useMotionValue(0)
  const shipFlip = useMotionValue(1)

  const d = dims.W ? buildRoute(dims.W, dims.H) : ''

  const place = (v) => {
    const p = pathRef.current
    const L = lenRef.current
    if (!p || !L) return
    const s = Math.max(0, Math.min(1, v)) * L
    const a = p.getPointAtLength(s)
    const b = p.getPointAtLength(Math.min(L, s + 2))
    const dx = b.x - a.x
    shipX.set(a.x)
    shipY.set(a.y)
    shipFlip.set(dx < -0.08 ? -1 : 1)
    shipR.set(Math.max(-12, Math.min(12, (b.y - a.y) * (dx < 0 ? -5 : 5))))
    const n = marksRef.current.filter((m) => m && m.frac <= v + 0.004).length
    setReached((r) => (r === n ? r : n))
  }
  useMotionValueEvent(progress, 'change', place)

  // Size the route: column width x down to the last island (Laugh Tale), so the
  // sea route ends exactly at the X. Re-measured on reflow (fonts, resizes).
  useLayoutEffect(() => {
    const measure = () => {
      const c = col.current
      const last = items.current[voyage.length - 1]
      if (!c || !last) return
      const W = c.clientWidth
      const H = Math.round(last.offsetTop + Math.min(44, last.offsetHeight / 2))
      setDims((o) => (o.W === W && o.H === H ? o : { W, H }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrap.current)
    return () => ro.disconnect()
  }, [])

  // Pin an island marker on the route next to each card, then place the ship.
  useLayoutEffect(() => {
    const p = pathRef.current
    if (!p || !d) return
    const L = p.getTotalLength()
    lenRef.current = L
    const ms = items.current.map((li) => {
      if (!li) return null
      const y = li.offsetTop + Math.min(44, li.offsetHeight / 2)
      let lo = 0
      let hi = L
      for (let k = 0; k < 26; k++) {
        const mid = (lo + hi) / 2
        if (p.getPointAtLength(mid).y < y) lo = mid
        else hi = mid
      }
      const pt = p.getPointAtLength(lo)
      return { x: pt.x, y: pt.y, frac: lo / L }
    })
    marksRef.current = ms
    setMarks(ms)
    place(progress.get())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d])

  return (
    <Section id="voyage">
      <Chapter no="03" sea="Grand Line" kicker="Road to the Pirate King" title="The Voyage" color="blood" />
      <p className="-mt-6 mb-12 max-w-2xl text-lg font-medium text-ink/75 md:mb-16">
        From the East Blue to Laugh Tale. Scroll to sail the route; every island is a stop on the way.
      </p>

      <div ref={wrap} className="relative pb-4">
        {/* the route column: left on phones, centred on desktop */}
        <div
          ref={col}
          style={{ height: dims.H || '100%' }}
          className="pointer-events-none absolute left-0 top-0 z-10 w-16 md:left-1/2 md:w-40 md:-translate-x-1/2"
          aria-hidden="true"
        >
          {dims.W > 0 && (
            <svg width={dims.W} height={dims.H} viewBox={`0 0 ${dims.W} ${dims.H}`} className="absolute inset-0 overflow-visible">
              <path d={d} fill="none" className="stroke-ink" strokeOpacity="0.35" strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" />
              <path ref={pathRef} d={d} fill="none" stroke="none" />
              <motion.path d={d} fill="none" className="stroke-ink" strokeWidth="9" strokeLinecap="round" style={{ pathLength: progress }} />
              <motion.path d={d} fill="none" className="stroke-blood" strokeWidth="4.5" strokeLinecap="round" style={{ pathLength: progress }} />
            </svg>
          )}

          {marks.map((m, i) =>
            m ? (
              <div key={i} className="absolute" style={{ left: m.x, top: m.y }}>
                {voyage[i].final ? (
                  <motion.span
                    animate={{ scale: reached > i ? 1.25 : 1, rotate: reached > i ? 0 : -20 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                    className="block -translate-x-1/2 -translate-y-1/2 font-bangers text-5xl leading-none text-blood"
                    style={{ WebkitTextStroke: '2px rgb(var(--ink))' }}
                  >
                    X
                  </motion.span>
                ) : (
                  <motion.span
                    animate={{ scale: reached > i ? 1.2 : 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                    className={`block h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink transition-colors duration-300 ${
                      reached > i ? (voyage[i].highlight ? 'bg-blood' : 'bg-gold') : 'bg-parchment'
                    }`}
                  />
                )}
              </div>
            ) : null,
          )}

          {dims.W > 0 && (
            <motion.div style={{ x: shipX, y: shipY }} className="absolute left-0 top-0 z-10">
              <div className="-translate-x-1/2 -translate-y-[78%]">
                <motion.div style={{ rotate: shipR, scaleX: shipFlip }}>
                  <Ship className="w-12 drop-shadow-[3px_3px_0_rgba(26,20,16,0.35)] md:w-16" />
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>

        <ol className="space-y-8 md:space-y-0">
          {voyage.map((m, i) => (
            <li
              key={`${m.when}-${m.title}`}
              ref={(el) => (items.current[i] = el)}
              className={`pl-20 md:w-1/2 md:pl-0 ${i % 2 === 0 ? 'md:mr-auto md:pr-24' : 'md:ml-auto md:pl-24'} ${i > 0 ? 'md:-mt-14' : ''}`}
            >
              <Milestone m={m} i={i} />
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
