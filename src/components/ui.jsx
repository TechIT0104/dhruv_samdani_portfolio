import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

const ACCENTS = {
  gold: { bg: 'bg-gold', text: 'text-coal', ring: 'border-gold', hex: '#f5b301' },
  ocean: { bg: 'bg-ocean', text: 'text-white', ring: 'border-ocean', hex: '#1f7fb5' },
  blood: { bg: 'bg-blood', text: 'text-white', ring: 'border-blood', hex: '#d7263d' },
  hero: { bg: 'bg-hero', text: 'text-white', ring: 'border-hero', hex: '#2e6fb0' },
}
export const accent = (k) => ACCENTS[k] || ACCENTS.gold

export const EASE = [0.2, 0.9, 0.25, 1]

/* Comic panel "slam": cards drop onto the page with a little spring. */
export const slam = (delay = 0) => ({
  initial: { opacity: 0, y: 44, scale: 0.96, rotate: -0.8 },
  whileInView: { opacity: 1, y: 0, scale: 1, rotate: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { type: 'spring', stiffness: 170, damping: 19, delay },
})

/* Small compass rose used as the island marker. */
export function Compass({ className = '', spin = false }) {
  return (
    <svg viewBox="0 0 40 40" className={`${className} ${spin ? 'animate-[spin_14s_linear_infinite]' : ''}`} aria-hidden="true">
      <circle cx="20" cy="20" r="17" className="fill-cream stroke-ink" strokeWidth="3" />
      <path d="M20 5 L24 20 L20 35 L16 20 Z" className="fill-ink" />
      <path d="M20 5 L24 20 L16 20 Z" className="fill-blood" />
      <path d="M5 20 L20 16.5 L35 20 L20 23.5 Z" className="fill-ink" opacity="0.35" />
      <circle cx="20" cy="20" r="2.6" className="fill-gold stroke-ink" strokeWidth="1.5" />
    </svg>
  )
}

/* Island heading — a compass marker, the island name, and a title whose words
   rise out of a mask, finished with a rope underline that draws itself. */
export function Chapter({ no, sea, kicker, title, color = 'blood', light = false }) {
  const a = accent(color)
  const words = title.split(' ')
  return (
    <div className="mb-10 md:mb-14">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mb-3 flex flex-wrap items-center gap-3"
      >
        <motion.span
          initial={{ rotate: -200, scale: 0.4 }}
          whileInView={{ rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 120, damping: 12 }}
          className="inline-block"
        >
          <Compass className="h-9 w-9" />
        </motion.span>
        <span className={`inline-block rounded-md border-2 border-ink ${a.bg} ${a.text} px-2 py-0.5 font-wanted text-xs font-bold uppercase tracking-widest`}>
          Island {no}
        </span>
        <span className={`font-wanted text-xs font-bold uppercase tracking-[0.3em] ${light ? 'text-parchment/80' : 'text-ink/70'}`}>
          {sea}
          {kicker ? <span className="opacity-60"> · {kicker}</span> : null}
        </span>
      </motion.div>

      {/* The observer sits on the (unclipped) heading; each word starts hidden
          below its mask and rises via variants. */}
      <motion.h2
        initial="hide"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className={`section-label text-5xl uppercase leading-none sm:text-6xl md:text-7xl ${light ? 'text-parchment' : 'text-ink'}`}
      >
        {words.map((w, i) => (
          <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-1 pt-1 align-bottom last:mr-0">
            <motion.span
              className="inline-block"
              variants={{
                hide: { y: '115%' },
                show: { y: '0%', transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </motion.h2>

      <div className="mt-3 flex items-center gap-2">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          style={{ originX: 0 }}
          className={`h-[7px] w-28 rounded-full border-2 border-ink ${a.bg}`}
        />
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.75, type: 'spring', stiffness: 300 }}
          className="h-[7px] w-6 rounded-full border-2 border-ink bg-parchment"
        />
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.85, type: 'spring', stiffness: 300 }}
          className="h-[7px] w-3 rounded-full border-2 border-ink bg-parchment"
        />
      </div>
    </div>
  )
}

/* Number that counts up when it scrolls into view. */
export function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 1.6, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setVal(to)
      return
    }
    const controls = animate(0, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: setVal })
    return () => controls.stop()
  }, [inView, to, duration, delay, reduce])
  const shown = val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}

/* 3D tilt wrapper that follows the cursor (used for posters/cards). */
export function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), { stiffness: 150, damping: 14 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), { stiffness: 150, damping: 14 })
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* Scrolling comic ribbon (news-strip style). */
export function Ribbon({ items, color = 'ink', reverse = false }) {
  const bg = color === 'blood' ? 'bg-blood text-white' : color === 'gold' ? 'bg-gold text-coal' : 'bg-ink text-parchment'
  const row = [...items, ...items]
  return (
    <div className={`relative -my-px overflow-hidden border-y-[3px] border-ink ${bg} py-3`}>
      <div className={`flex w-max gap-8 whitespace-nowrap ${reverse ? 'animate-ticker-rev' : 'animate-ticker'}`}>
        {row.map((t, i) => (
          <span key={i} className="font-bangers text-xl uppercase tracking-wider">
            {t} <span className="px-2 opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* Section shell with id + responsive padding. */
export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      {children}
    </section>
  )
}

/* A periodic comic wave. Drawn 2880 wide (8 periods) so sliding it by half is seamless. */
function wavePath(amp, base, period = 360, width = 2880, height = 120) {
  let d = `M0 ${base} Q ${period / 4} ${base - amp} ${period / 2} ${base}`
  for (let x = period; x <= width; x += period / 2) d += ` T ${x} ${base}`
  return `${d} L ${width} ${height} L 0 ${height} Z`
}

/* Layer of animated sea. `speed` is seconds per loop; `flip` reverses direction.
   `fill` is any CSS colour (theme variables welcome, e.g. 'rgb(var(--sea-1))'). */
export function WaveLayer({ fill = 'rgb(var(--sea-1))', amp = 12, base = 30, speed = 14, flip = false, className = '', foam = true }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 overflow-hidden ${className}`}>
      <div
        className="h-full w-[200%]"
        style={{ animation: `${flip ? 'wave-rev' : 'wave'} ${speed}s linear infinite` }}
      >
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <path d={wavePath(amp, base)} style={{ fill }} className="stroke-ink" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          {foam && (
            <path
              d={wavePath(amp * 0.6, base + 16).split(' L 2880')[0]}
              fill="none"
              style={{ stroke: 'rgb(var(--foam))' }}
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeDasharray="10 16"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      </div>
    </div>
  )
}

/* Full-width animated sea used as a divider between sections. */
export function Sea({ className = '', tone = 'ocean' }) {
  const back = tone === 'ink' ? 'rgb(var(--ink) / 0.85)' : 'rgb(var(--sea-1))'
  const front = tone === 'ink' ? 'rgb(var(--ink))' : 'rgb(var(--sea-2))'
  return (
    <div className={`relative h-16 sm:h-20 ${className}`} aria-hidden="true">
      <WaveLayer fill={back} amp={10} base={34} speed={18} className="inset-y-0" />
      <WaveLayer fill={front} amp={12} base={58} speed={11} flip className="inset-y-0" />
    </div>
  )
}

/* Original pirate-ship illustration (generic skull & crossbones on the sail). */
export function Ship({ className = '', flag = '#d7263d' }) {
  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden="true">
      <g stroke="#1a1410" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <line x1="70" y1="8" x2="70" y2="100" />
        <line x1="114" y1="34" x2="114" y2="98" />
        <path d="M70 8 L96 13.5 L70 20 Z" fill={flag} />
        <path d="M34 26 Q70 17 106 26 Q113 54 106 80 Q70 71 34 80 Q27 54 34 26 Z" fill="#fbf4e2" />
        <path d="M114 40 Q133 50 142 76 L114 78 Z" fill="#fbf4e2" />
        <line x1="138" y1="94" x2="157" y2="82" />
        <path d="M12 96 L150 92 Q146 116 124 124 L40 126 Q18 120 12 96 Z" fill="#8b5a33" />
        <path d="M14 96 L14 83 L40 83 L40 95" fill="#a8703f" />
        <path d="M17 106 L146 102" fill="none" strokeWidth="2.5" />
      </g>
      <g fill="#f5b301" stroke="#1a1410" strokeWidth="2">
        <circle cx="52" cy="114" r="3.5" />
        <circle cx="76" cy="114" r="3.5" />
        <circle cx="100" cy="113" r="3.5" />
        <circle cx="124" cy="111" r="3.5" />
      </g>
      <g transform="translate(70 50)">
        <g stroke="#1a1410" strokeWidth="4.5" strokeLinecap="round">
          <line x1="-15" y1="-11" x2="15" y2="15" />
          <line x1="15" y1="-11" x2="-15" y2="15" />
        </g>
        <circle cx="0" cy="-2" r="10" fill="#1a1410" />
        <rect x="-6" y="5" width="12" height="7" rx="2" fill="#1a1410" />
        <circle cx="-3.7" cy="-2.5" r="2.7" fill="#fbf4e2" />
        <circle cx="3.7" cy="-2.5" r="2.7" fill="#fbf4e2" />
      </g>
    </svg>
  )
}

/* An iron nail head (holds posters to the wall). */
export function Nail({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-3.5 w-3.5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#d6cfc0,#6a6256_50%,#2a2520)] shadow-[0_2px_2px_rgba(0,0,0,0.55),0_0_0_1px_rgba(0,0,0,0.4)] ${className}`}
    />
  )
}

/* A coloured push-pin (holds notes to the bounty board). */
export function Pin({ color = '#d7263d', className = '' }) {
  return (
    <span aria-hidden="true" className={`block ${className}`}>
      <span
        className="block h-5 w-5 rounded-full border-2 border-ink shadow-[2px_3px_0_rgba(26,20,16,0.45)]"
        style={{ background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.75) 0 18%, ${color} 22%)` }}
      />
    </span>
  )
}

/* SVG filters used by CSS (.ink-print): a slight letterpress roughness. */
export function PrintFilters() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
      <defs>
        <filter id="ink-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

/* Rubber "stamp" that slams down (used for results and pending notices). */
export function Stamp({ children, color = 'blood', className = '', delay = 0.4, rotate = -8 }) {
  const c = color === 'blood' ? 'border-blood text-blood' : color === 'ocean' ? 'border-ocean text-ocean' : 'border-ink text-ink'
  return (
    <motion.span
      initial={{ opacity: 0, scale: 2.4, rotate: rotate - 14 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring', stiffness: 380, damping: 18 }}
      className={`pointer-events-none inline-block select-none rounded-md border-[3px] ${c} bg-cream/85 px-2.5 py-1 font-wanted text-xs font-bold uppercase tracking-[0.2em] ${className}`}
    >
      {children}
    </motion.span>
  )
}

/* ---- Classic wanted-poster pieces (hero poster + Most Wanted wall) ---- */
/* Scroll flourish beside the name (mirrored for the right side). */
export function Flourish({ flip = false }) {
  return (
    <svg viewBox="0 0 24 100" className={`h-full w-[5cqw] shrink-0 ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
      <path
        d="M19 5C10 1 5 11 11 15c4 3 8-1 5-4M11 15c-5 6-2 19 0 27 1 4-3 7-7 8 4 1 8 4 7 8-2 8-5 21 0 27M11 85c3-3 8 1 5 4-3 4-10 2-9-3M7 86c1 7 8 11 12 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Text stretched upward into the tall, condensed poster look. */
export function Tall({ children, size, stretch = 1.3, className = '' }) {
  return (
    <span className={`block leading-none ${className}`} style={{ fontSize: `${size}cqw`, height: `${size * 0.74 * stretch}cqw` }}>
      <span className="inline-block origin-top" style={{ transform: `scaleY(${stretch})` }}>
        {children}
      </span>
    </span>
  )
}
