import { forwardRef, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { projects } from '../data'
import { Section, Chapter, Nail, Ship, accent, EASE } from './ui'
import { GitHubIcon, ExternalIcon } from './icons'
import { useMedia } from '../hooks'

const FILTERS = [
  ['all', 'All'],
  ['competition', 'Competitions'],
  ['ml', 'ML & AI'],
  ['systems', 'Systems'],
  ['fullstack', 'Full-stack'],
]
const TILT = [-2.2, 1.6, -1.2, 2]

/* ======================= Most Wanted: the poster wall ======================= */

function WantedCard({ p, i, onOpen }) {
  const rot = TILT[i % TILT.length]
  return (
    <motion.article
      initial={{ opacity: 0, y: 80, rotate: rot * 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: rot }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ rotate: 0, y: -10 }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      style={{ transformOrigin: '50% 2%' }}
      className="keep-base relative w-[18.5rem] shrink-0 snap-center sm:w-[21rem] lg:w-[22.5rem] [filter:drop-shadow(0_20px_16px_rgba(40,22,8,0.4))_drop-shadow(0_3px_3px_rgba(40,22,8,0.3))]"
    >
      <Nail className="absolute left-1/2 top-2.5 z-20 -translate-x-1/2" />
      <div className="torn aged-paper paper-folds flex flex-col px-6 pb-5 pt-7">
        <div className="flex items-baseline justify-between font-fell text-[0.72rem] tracking-[0.25em] text-[#3a2614]/75">
          <span>No. {String(i + 1).padStart(2, '0')}</span>
          <span>Most Wanted</span>
        </div>
        <h3 className="ink-print mt-1 text-center font-poster text-[3rem] leading-none tracking-[0.03em]">WANTED</h3>
        <p className="mt-2 border-y-[3px] border-double border-[#3a2614] py-1 text-center font-fell text-[0.8rem] tracking-[0.18em]">{p.wanted.kicker}</p>
        <p className="ink-print mt-3 text-center font-poster text-[1.75rem] leading-[1.05]">{p.title}</p>

        <div className="mt-4 border-[3px] border-[#3a2614] p-[4px]">
          <div className="border border-[#3a2614]/70 px-3 py-2.5 text-center">
            <p className="font-fell text-[0.68rem] tracking-[0.35em] text-[#3a2614]/70">Bounty</p>
            <p className="ink-print font-poster text-[2.6rem] leading-none text-[#8e1b1b]">{p.wanted.bounty}</p>
            <p className="mt-1 font-fellit text-sm italic">{p.wanted.note}</p>
          </div>
        </div>

        <p className="mt-4 font-fellit text-[15px] leading-snug">{p.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((t) => (
            <span key={t} className="rounded-full border border-[#3a2614]/60 bg-[#f6e8c6]/70 px-2 py-0.5 text-[11px] font-semibold">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-[#3a2614]/50 pt-3">
          <button
            type="button"
            onClick={() => onOpen(p.id)}
            className="font-fell text-[0.95rem] tracking-[0.12em] underline decoration-[#8e1b1b] decoration-2 underline-offset-4 transition-colors hover:text-[#8e1b1b]"
          >
            Read the log ↓
          </button>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-fell text-[0.95rem] tracking-[0.1em] transition-colors hover:text-[#8e1b1b]">
              <GitHubIcon width={15} height={15} /> Code
            </a>
          )}
        </div>
      </div>
      {p.pending && (
        <motion.div
          initial={{ opacity: 0, scale: 2.4, rotate: 30 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 9 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 360, damping: 16 }}
          className="pointer-events-none absolute -right-3 top-7 z-10"
        >
          <div className="stamp-ink rounded-md border-[3px] border-[#b3122b] bg-[#f3e4bf]/80 px-2 py-0.5 font-fell text-[12px] tracking-[0.12em] text-[#b3122b] [box-shadow:inset_0_0_0_2px_#f3e4bf,inset_0_0_0_4px_#b3122b]">
            Final results awaited
          </div>
        </motion.div>
      )}
    </motion.article>
  )
}

function WallIntro() {
  return (
    <div className="w-[17rem] shrink-0 snap-start sm:w-[20rem]">
      <p className="font-wanted text-xs font-bold uppercase tracking-[0.3em] text-ink/60">The harbour wall</p>
      <h3 className="section-label mt-2 text-6xl uppercase leading-[0.95] text-ink sm:text-7xl">
        Most
        <br />
        Wanted
      </h3>
      <p className="mt-4 text-lg font-medium leading-relaxed text-ink/75">The four bounties I'm proudest of. Keep scrolling to walk the wall.</p>
      <span aria-hidden="true" className="mt-5 inline-block animate-[nudge_1.4s_ease-in-out_infinite] font-bangers text-4xl text-blood">
        →
      </span>
    </div>
  )
}

function WallOutro() {
  return (
    <div className="w-[16rem] shrink-0 snap-end">
      <div className="keep-dark rounded-[14px] border-[3px] border-ink bg-ink p-6 text-parchment shadow-[8px_8px_0_#d7263d]">
        <p className="font-wanted text-xs font-bold uppercase tracking-[0.25em] text-pow">Below deck</p>
        <p className="mt-2 font-bangers text-3xl uppercase leading-tight text-gold">The rest of the loot is in the hold</p>
        <a href="#hold" className="btn-comic mt-5 bg-gold px-5 py-2 text-sm text-ink">
          Open the hold ↓
        </a>
      </div>
    </div>
  )
}

function MostWanted({ items, onOpen }) {
  const reduce = useReducedMotion()
  // Pin and pan only where there is room for it; elsewhere it is a swipeable row.
  const roomy = useMedia('(min-width: 1024px) and (min-height: 700px)')
  const pinned = roomy && !reduce
  const outer = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)

  useLayoutEffect(() => {
    if (!pinned) return
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const x = useSpring(rawX, { stiffness: 140, damping: 30, mass: 0.35 })
  const shipLeft = useTransform(scrollYProgress, (v) => `${(v * 100).toFixed(2)}%`)

  const cards = items.map((p, i) => <WantedCard key={p.id} p={p} i={i} onOpen={onOpen} />)

  if (!pinned) {
    return (
      <div id="competitions" className="scroll-mt-24">
        <div className="no-scrollbar flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-5 pb-12 pt-10 sm:px-8">
          <WallIntro />
          {cards}
          <WallOutro />
        </div>
        <p className="px-5 text-center font-wanted text-xs uppercase tracking-[0.25em] text-ink/55 sm:px-8">Swipe the wall →</p>
      </div>
    )
  }

  return (
    <div id="competitions" ref={outer} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-14">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-center gap-12 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-[10vw]"
        >
          <WallIntro />
          {cards}
          <WallOutro />
        </motion.div>

        {/* progress rope with our ship */}
        <div className="pointer-events-none absolute bottom-8 left-1/2 h-[3px] w-[min(36rem,60vw)] -translate-x-1/2 rounded-full bg-ink/20" aria-hidden="true">
          <motion.div style={{ scaleX: scrollYProgress, originX: 0 }} className="absolute inset-0 rounded-full bg-blood" />
          <motion.div style={{ left: shipLeft }} className="absolute bottom-0 w-9 -translate-x-1/2">
            <Ship className="w-full" />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/* ======================= The Hold: every project ======================= */

const HoldCard = forwardRef(function HoldCard({ p, no, isOpen, onToggle }, ref) {
  const a = accent(p.accent)
  return (
    <motion.article
      ref={ref}
      id={`p-${p.id}`}
      layout="position"
      initial={{ opacity: 0, scale: 0.86, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.86, rotate: 2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="group panel-white flex scroll-mt-28 flex-col overflow-hidden p-0 transition-shadow hover:shadow-comicxl"
    >
      <div className={`h-2.5 border-b-[3px] border-ink ${a.bg}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="font-bangers text-4xl leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:2px_rgb(var(--ink))] group-hover:text-pow">
            {String(no).padStart(2, '0')}
          </span>
          <div className="flex shrink-0 gap-1.5">
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} on GitHub`}
                className="grid h-9 w-9 place-items-center rounded-md border-2 border-ink bg-parchment text-ink transition-transform hover:-translate-y-0.5 hover:bg-pow hover:text-coal"
              >
                <GitHubIcon width={16} height={16} />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} live demo`}
                className="grid h-9 w-9 place-items-center rounded-md border-2 border-ink bg-parchment text-ink transition-transform hover:-translate-y-0.5 hover:bg-pow hover:text-coal"
              >
                <ExternalIcon width={16} height={16} />
              </a>
            )}
          </div>
        </div>

        <h4 className="mt-2 font-bangers text-2xl uppercase leading-tight tracking-wide text-ink">{p.title}</h4>
        <p className="font-wanted text-[11px] font-bold uppercase tracking-widest text-ink/60">{p.subtitle}</p>
        {p.pending && (
          <span className="mt-2 inline-flex items-center gap-1.5 font-wanted text-[11px] font-bold uppercase tracking-widest text-blood">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blood" />
            </span>
            Final results awaited
          </span>
        )}

        <p className="mt-3 text-sm leading-relaxed text-ink/80">{p.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.loot.map((l) => (
            <span key={l} className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 text-xs font-bold text-ink">
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-gold" aria-hidden="true" />
              {l}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="log"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2.5 border-t-2 border-dashed border-ink/30 pt-4">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-ink/80">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-ink ${a.bg}`} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <span key={t} className="ink-chip px-2.5 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="mt-auto flex items-center gap-2 self-start pt-4 font-wanted text-xs font-bold uppercase tracking-widest text-ink underline decoration-blood decoration-2 underline-offset-4"
        >
          {isOpen ? 'Close the log' : 'Read the log'}
          <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="inline-block no-underline">
            ▾
          </motion.span>
        </button>
      </div>
    </motion.article>
  )
})

function Hold({ filter, setFilter, open, toggle }) {
  const shown = filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter))
  const count = (k) => (k === 'all' ? projects.length : projects.filter((p) => p.tags.includes(k)).length)
  return (
    <div id="hold" className="scroll-mt-28">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-wanted text-xs font-bold uppercase tracking-[0.3em] text-ink/60">The hold</p>
          <h3 className="section-label mt-1 text-4xl uppercase leading-none text-ink sm:text-5xl">All the loot</h3>
        </div>
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-[22px] border-[3px] border-ink bg-cream p-1 shadow-comic">
          {FILTERS.map(([k, label]) => {
            const on = filter === k
            return (
              <button
                key={k}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(k)}
                className="relative rounded-full px-3 py-1.5 font-wanted text-[11px] font-bold uppercase tracking-wider sm:px-3.5 sm:text-xs"
              >
                {on && (
                  <motion.span layoutId="hold-filter" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className={`relative transition-colors ${on ? 'text-parchment' : 'text-ink'}`}>
                  {label} <span className="opacity-60">{count(k)}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <HoldCard key={p.id} p={p} no={projects.indexOf(p) + 1} isOpen={open.has(p.id)} onToggle={() => toggle(p.id)} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function Projects() {
  const posters = projects.filter((p) => p.wanted)
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(() => new Set())

  const toggle = (id) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  // From a poster: show everything, open that project's log and sail to it.
  const openFromPoster = (id) => {
    setFilter('all')
    setOpen((s) => new Set(s).add(id))
    setTimeout(() => document.getElementById(`p-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 160)
  }

  return (
    <div id="bounties" className="relative scroll-mt-24">
      <Section className="pb-2 md:pb-4">
        <Chapter no="05" sea="Treasure Hold" kicker="Most Wanted" title="Projects" color="blood" />
      </Section>
      <MostWanted items={posters} onOpen={openFromPoster} />
      <Section className="pt-10 md:pt-14">
        <Hold filter={filter} setFilter={setFilter} open={open} toggle={toggle} />
      </Section>
    </div>
  )
}
