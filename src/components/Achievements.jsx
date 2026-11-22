import { motion } from 'framer-motion'
import { achievements, trophies } from '../data'
import { Section, Chapter, CountUp, Pin } from './ui'
import Certifications from './Certifications'

const PINS = ['#d7263d', '#1f7fb5', '#f5b301', '#3a8f5b', '#d7263d', '#2e6fb0']
const ROT = [-2, 1.6, -1.2, 2.2, -1.6, 1.1]

function LiveDot({ className = '' }) {
  return (
    <span className={`relative flex h-2.5 w-2.5 ${className}`} title="Result pending">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-ink bg-blood" />
    </span>
  )
}

/* Headline numbers: tiles flip down like hanging signs and count up. */
function TrophyRoom() {
  return (
    <motion.div
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ show: { transition: { staggerChildren: 0.09 } } }}
      className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
      style={{ perspective: 900 }}
    >
      {trophies.map((t) => (
        <motion.div
          key={t.label}
          variants={{
            hide: { opacity: 0, rotateX: -95, y: 10 },
            show: { opacity: 1, rotateX: 0, y: 0, transition: { type: 'spring', stiffness: 150, damping: 14 } },
          }}
          whileHover={{ y: -6 }}
          style={{ transformOrigin: '50% 0%' }}
          className="keep-dark group relative overflow-hidden rounded-xl border-[3px] border-ink bg-ink px-3 py-4 text-center text-parchment shadow-[5px_5px_0_#f5b301]"
        >
          <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 group-hover:left-[130%]" />
          {t.pending && (
            <span className="absolute right-2.5 top-2.5">
              <LiveDot />
            </span>
          )}
          <p className="font-bangers text-[1.9rem] leading-none tracking-wide text-pow sm:text-4xl">
            {t.text ?? <CountUp to={t.to} prefix={t.prefix || ''} suffix={t.suffix || ''} />}
          </p>
          <p className="mt-2 text-[11px] font-bold uppercase leading-tight tracking-wider sm:text-xs">{t.label}</p>
          <p className="mt-0.5 text-[11px] text-parchment/65">{t.note}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Achievements() {
  return (
    <Section id="claimed">
      <Chapter no="07" sea="Bounty Board" kicker="Trophies & Wins" title="Achievements" color="hero" />

      <TrophyRoom />

      {/* the bounty board: notes pinned to weathered planks */}
      <div className="wood-board relative mt-12 rounded-[18px] border-[4px] border-ink px-4 pb-8 pt-6 shadow-comiclg sm:px-8 sm:pb-10">
        <div className="mb-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: -20, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            className="inline-block rounded-md border-[3px] border-ink bg-gold px-5 py-1.5 font-bangers text-2xl uppercase tracking-wider text-coal shadow-comic"
          >
            Bounty Board
          </motion.span>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const r = ROT[i % ROT.length]
            return (
              <motion.div
                key={a.group}
                initial={{ opacity: 0, y: -60, rotate: r * 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: r }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ type: 'spring', stiffness: 140, damping: 13, delay: (i % 3) * 0.1 }}
                whileHover={{ rotate: [r, -r * 0.9, r * 0.45, 0], transition: { duration: 0.9 } }}
                style={{ transformOrigin: '50% 0%' }}
                className="relative"
              >
                <Pin color={PINS[i % PINS.length]} className="absolute -top-2.5 left-1/2 z-10 -translate-x-1/2" />
                <div className="keep-base relative h-full overflow-hidden rounded-sm bg-cream p-5 pt-6 text-ink shadow-[4px_7px_0_rgba(20,10,2,0.5)]">
                  <div className="grain pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply" />
                  <div className="relative flex items-baseline justify-between gap-2 border-b-2 border-ink/80 pb-2">
                    <h3 className="font-bangers text-xl uppercase leading-tight tracking-wide text-ink">{a.group}</h3>
                    <span className="font-bangers text-2xl text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <ul className="relative mt-3 space-y-2.5">
                    {a.items.map((it, j) => {
                      const text = typeof it === 'string' ? it : it.text
                      const pending = typeof it === 'object' && it.pending
                      return (
                        <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-ink/85">
                          {pending ? (
                            <LiveDot className="mt-1.5 shrink-0" />
                          ) : (
                            <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-ink" style={{ background: PINS[i % PINS.length] }} />
                          )}
                          <span>{text}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <Certifications />
    </Section>
  )
}
