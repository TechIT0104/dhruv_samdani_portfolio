import { motion } from 'framer-motion'
import { news } from '../data'
import { Section, Chapter, CountUp, Stamp, EASE } from './ui'

/* "Extra! Extra!" — the newest headlines arrive as a spinning newspaper,
   the classic film transition, then each story drops into its column. */

const story = {
  hide: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

function Story({ s, lead = false }) {
  const pending = s.status === 'pending'
  return (
    <motion.article variants={story} className={`relative flex flex-col ${lead ? 'gap-4' : 'gap-3'}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-sm bg-ink px-2 py-0.5 font-wanted text-[11px] font-bold uppercase tracking-widest text-parchment">
          {s.kicker}
        </span>
        {pending && (
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-blood px-2 py-0.5 font-wanted text-[10px] font-bold uppercase tracking-widest text-blood">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blood" />
            </span>
            Developing story
          </span>
        )}
      </div>

      <div className={`relative overflow-hidden rounded-sm border-[3px] border-ink bg-[#e9dcbc] ${lead ? 'py-6' : 'py-4'}`}>
        <div className="grain absolute inset-0 opacity-60" />
        <p className={`relative text-center font-bangers leading-none text-ink ${lead ? 'text-7xl sm:text-8xl' : 'text-6xl'}`}>
          {s.figureText ? (
            <span className={pending ? 'text-ocean' : 'text-blood'}>{s.figureText}</span>
          ) : (
            <CountUp
              to={s.figure}
              decimals={s.figureDecimals || 0}
              prefix={s.figurePrefix || ''}
              suffix={s.figureSuffix || ''}
              delay={1.1}
              className={pending ? 'text-ocean' : 'text-blood'}
            />
          )}
        </p>
        {pending && (
          <div className="absolute right-2 top-2">
            <Stamp color="blood" delay={1.8} rotate={8}>Results Monday</Stamp>
          </div>
        )}
      </div>

      <h3 className={`section-label uppercase leading-[1.05] text-ink ${lead ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{s.headline}</h3>
      <p className="text-[15px] leading-relaxed text-ink/80">{s.body}</p>
      {s.facts && (
        <div className="mt-1 border-y-[3px] border-double border-ink py-3">
          <p className="mb-2 font-wanted text-[10px] font-bold uppercase tracking-[0.25em] text-ink/60">By the numbers</p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
            {s.facts.map(([v, k]) => (
              <div key={k} className="border-l-[3px] border-blood pl-2.5">
                <dt className="sr-only">{k}</dt>
                <dd className="section-label text-2xl leading-none text-ink">{v}</dd>
                <dd className="mt-1 text-xs leading-tight text-ink/65">{k}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <a href={s.link.href} className="group mt-auto inline-flex w-max items-center gap-1.5 font-wanted text-sm font-bold uppercase tracking-wider text-ink underline decoration-blood decoration-[3px] underline-offset-4">
        {s.link.label}
        <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </a>
    </motion.article>
  )
}

export default function News() {
  const [lead, ...rest] = news
  return (
    <div className="keep-dark relative overflow-hidden bg-ink">
      <div className="grain-dark pointer-events-none absolute inset-0" />
      <Section id="news" className="pt-16 md:pt-20">
        <Chapter no="01" sea="News Coo" kicker="Breaking" title="Latest News" color="gold" light />

        <motion.div initial="hide" whileInView="show" viewport={{ once: true, margin: '-140px' }}>
          <motion.div
            variants={{
              hide: { rotate: -720, scale: 0.08, opacity: 0 },
              show: {
                rotate: -1.2,
                scale: 1,
                opacity: 1,
                transition: { duration: 1.15, ease: [0.16, 1, 0.3, 1], when: 'beforeChildren', staggerChildren: 0.15 },
              },
            }}
            className="keep-base relative rounded-sm border-[4px] border-ink bg-[#f3ead4] p-5 text-ink shadow-[12px_12px_0_#f5b301] sm:p-8"
          >
            {/* masthead */}
            <motion.header variants={story} className="border-b-[4px] border-double border-ink pb-3 text-center">
              <div className="flex items-center justify-between gap-2 border-b-2 border-ink pb-2 font-wanted text-[10px] font-bold uppercase tracking-[0.2em] text-ink/70 sm:text-xs">
                <span>Special Edition</span>
                <span className="hidden sm:inline">From the Grand Line</span>
                <span>November 2026</span>
              </div>
              <h3 className="section-label mt-3 text-[2.1rem] uppercase leading-none tracking-tight text-ink sm:text-6xl md:text-7xl">
                The Grand Line Gazette
              </h3>
              <p className="mt-2 font-bangers text-xl uppercase tracking-wider text-blood sm:text-2xl">
                Extra! Extra! Three headlines from the voyage
              </p>
            </motion.header>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-0">
              <div className="lg:border-r-2 lg:border-ink lg:pr-8">
                <Story s={lead} lead />
              </div>
              <div className="grid gap-8 border-t-2 border-ink pt-8 lg:border-t-0 lg:pl-8 lg:pt-0">
                {rest.map((s, i) => (
                  <div key={s.kicker} className={i > 0 ? 'border-t-2 border-ink pt-8' : ''}>
                    <Story s={s} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Section>
    </div>
  )
}
