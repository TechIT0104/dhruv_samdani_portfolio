import { Fragment, useState } from 'react'
import { motion } from 'framer-motion'
import { research as R } from '../data'
import { Section, Chapter, CountUp, Stamp, slam, EASE } from './ui'
import { ExternalIcon, GitHubIcon } from './icons'

// Series colours come from CSS variables: a pair validated on the light card
// (#1f7fb5 / #d7263d) and a separately validated pair for Gear 5's dark card
// (#4a94dc / #e94a68), see --chart-base / --chart-ours in index.css.
const BASE = 'rgb(var(--chart-base))' // MHEL-LLaMo (published)
const OURS = 'rgb(var(--chart-ours))' // MHEL-LLaMo+ (ours)

/* ---------- How a name travels: the pipeline, with flowing connectors ---------- */
const STEPS = [
  ['01', 'Mention', 'A name in a historical newspaper'],
  ['02', 'Retrieve', 'BELA finds the top 50 Wikidata candidates'],
  ['03', 'Rerank', 'LambdaMART re-orders them using 23 features'],
  ['04', 'Route', 'Link it, call it NIL, or ask the LLM'],
]

function Pipeline() {
  const total = R.routes.reduce((s, r) => s + r.n, 0)
  return (
    <div>
      <p className="mb-4 font-wanted text-xs font-bold uppercase tracking-[0.25em] text-ink/60">How a name travels</p>
      <div className="flex flex-col items-stretch md:flex-row md:items-center">
        {STEPS.map(([no, title, cap], i) => (
          <Fragment key={no}>
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.18, type: 'spring', stiffness: 220, damping: 18 }}
              className={`rounded-lg border-[3px] border-ink p-3 shadow-comic md:w-44 md:shrink-0 ${i === 3 ? 'keep-base bg-pow' : 'bg-cream'}`}
            >
              <p className="font-wanted text-[10px] font-bold uppercase tracking-widest text-ink/50">Step {no}</p>
              <p className="font-bangers text-xl uppercase tracking-wide text-ink">{title}</p>
              <p className="text-xs leading-snug text-ink/70">{cap}</p>
            </motion.div>
            {i < STEPS.length - 1 && (
              <div className="flex justify-center md:flex-1" aria-hidden="true">
                <span className="flow-y my-1 block h-7 w-1 md:hidden" />
                <span className="flow-x mx-1 hidden h-1 w-full min-w-[1.5rem] md:block" />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <div className="mt-6 rounded-lg border-[3px] border-ink bg-cream p-4 sm:p-5">
        <p className="font-wanted text-xs font-bold uppercase tracking-[0.2em] text-ink/70">
          Where the router sent {total.toLocaleString('en-US')} test mentions
        </p>
        <div className="mt-3 space-y-3">
          {R.routes.map((r, i) => {
            const share = (r.n / total) * 100
            const llm = i === R.routes.length - 1
            return (
              <div key={r.name} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 sm:grid-cols-[8rem_1fr_13.5rem]">
                <span className="text-sm font-semibold text-ink">{r.name}</span>
                <div className="h-4 rounded-r-[4px] bg-ink/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: EASE }}
                    style={{ width: `${share}%`, originX: 0, background: llm ? OURS : 'rgb(var(--ink))' }}
                    className="h-full rounded-r-[4px]"
                    title={`${r.name}: ${r.n.toLocaleString('en-US')} mentions (${share.toFixed(0)}%), ${r.acc}% correct`}
                  />
                </div>
                <span className="col-span-2 -mt-2 text-xs text-ink/70 sm:col-span-1 sm:mt-0 sm:text-right">
                  <b className="tabular-nums text-ink">{share.toFixed(0)}%</b> of mentions · {r.acc}% correct
                </span>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-ink/60">The reference system sends 89% of mentions to the LLM; the router sends 34%.</p>
      </div>
    </div>
  )
}

/* ---------- Score on each of the 12 test sets ---------- */
function SetChart() {
  const [hover, setHover] = useState(null)
  const max = 0.8
  const ticks = [0, 0.2, 0.4, 0.6, 0.8]
  const cols = 'grid-cols-[4.6rem_1fr_3rem] gap-2 sm:grid-cols-[6rem_1fr_3.4rem] sm:gap-3'
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="font-wanted text-xs font-bold uppercase tracking-[0.25em] text-ink/60">Score on each test set (24B LLM)</p>
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-ink">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-r-[3px]" style={{ background: BASE }} /> MHEL-LLaMo, best published
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-r-[3px]" style={{ background: OURS }} /> MHEL-LLaMo+ (ours)
          </span>
        </div>
      </div>

      <div className="relative mt-4">
        {/* recessive grid */}
        <div className={`pointer-events-none absolute inset-0 grid ${cols}`} aria-hidden="true">
          <span />
          <div className="relative">
            {ticks.map((t) => (
              <span key={t} className="absolute inset-y-0 w-px bg-ink/10" style={{ left: `${(t / max) * 100}%` }} />
            ))}
          </div>
          <span />
        </div>

        <div className={`relative grid ${cols} pb-1 text-[10px] font-bold uppercase tracking-widest text-ink/50`}>
          <span>Test set</span>
          <span />
          <span className="text-right">Gain</span>
        </div>

        {R.sets.map((name, i) => {
          const b = R.baseline[i]
          const o = R.ours[i]
          const on = hover === i
          return (
            <div
              key={name}
              className={`relative grid ${cols} cursor-default items-center rounded py-1.5 ${on ? 'bg-ink/5' : ''}`}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setHover(on ? null : i)}
            >
              <span className="truncate text-xs font-semibold text-ink/80">{name}</span>
              <div className="relative">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.05, ease: EASE }}
                  style={{ width: `${(b / max) * 100}%`, originX: 0, background: BASE }}
                  className="h-2 rounded-r-[4px]"
                />
                <div className="h-[2px]" />
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.05, ease: EASE }}
                  style={{ width: `${(o / max) * 100}%`, originX: 0, background: OURS }}
                  className="h-2 rounded-r-[4px]"
                />
                {on && (
                  <div className="keep-dark absolute -top-9 right-0 z-10 whitespace-nowrap rounded-md border-2 border-ink bg-ink px-2 py-1 text-[11px] font-semibold text-parchment shadow-comic">
                    {name}: {b.toFixed(3)} → <span className="text-pow">{o.toFixed(3)}</span>
                  </div>
                )}
              </div>
              <span className="text-right text-xs font-bold tabular-nums text-ink">+{(o - b).toFixed(3)}</span>
            </div>
          )
        })}

        <div className={`relative grid ${cols} pt-1`}>
          <span />
          <div className="relative h-4">
            {ticks.map((t) => (
              <span key={t} className="absolute -translate-x-1/2 text-[10px] tabular-nums text-ink/50" style={{ left: `${(t / max) * 100}%` }}>
                {t.toFixed(1)}
              </span>
            ))}
          </div>
          <span />
        </div>
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-wanted text-xs font-bold uppercase tracking-widest text-ink/60 hover:text-ink">View as table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[22rem] text-left text-xs">
            <thead>
              <tr className="border-b-2 border-ink">
                <th className="py-1 pr-3">Test set</th>
                <th className="py-1 pr-3 text-right">MHEL-LLaMo</th>
                <th className="py-1 pr-3 text-right">MHEL-LLaMo+</th>
                <th className="py-1 text-right">Gain</th>
              </tr>
            </thead>
            <tbody>
              {R.sets.map((name, i) => (
                <tr key={name} className="border-b border-ink/15">
                  <td className="py-1 pr-3">{name}</td>
                  <td className="py-1 pr-3 text-right tabular-nums">{R.baseline[i].toFixed(3)}</td>
                  <td className="py-1 pr-3 text-right tabular-nums">{R.ours[i].toFixed(3)}</td>
                  <td className="py-1 text-right tabular-nums">+{(R.ours[i] - R.baseline[i]).toFixed(3)}</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="py-1 pr-3">Macro</td>
                <td className="py-1 pr-3 text-right tabular-nums">0.611</td>
                <td className="py-1 pr-3 text-right tabular-nums">0.693</td>
                <td className="py-1 text-right tabular-nums">+0.082</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}

export default function Research() {
  return (
    <Section id="research">
      <Chapter no="04" sea="Ohara" kicker="The Poneglyph" title="Research" color="ocean" />

      <motion.article {...slam()} className="panel-white overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-ink bg-ocean px-5 py-3 text-white sm:px-8">
          <p className="font-wanted text-[11px] font-bold uppercase tracking-[0.2em]">{R.venue}</p>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pow px-3 py-0.5 font-wanted text-[11px] font-bold uppercase tracking-widest text-coal">
            {R.paperUrl ? 'Published' : R.status}
          </span>
        </div>

        <div className="p-5 sm:p-8 md:p-10">
          <div className="relative">
            <h3 className="section-label pr-0 text-4xl uppercase leading-[1.02] text-ink sm:text-5xl md:pr-40 md:text-6xl">{R.title}</h3>
            <p className="mt-3 max-w-3xl text-lg font-medium italic text-ink/75">{R.subtitle}</p>
            <p className="mt-2 font-wanted text-xs font-bold uppercase tracking-wider text-ink/60">{R.authors}</p>
            <div className="absolute right-0 top-0 hidden md:block">
              <Stamp color="ocean" rotate={9} delay={0.6}>{R.paperUrl ? 'Published' : 'Thesis complete'}</Stamp>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="space-y-4 text-[17px] leading-relaxed text-ink/85">
                {R.summary.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={R.demoUrl} target="_blank" rel="noreferrer" className="btn-comic bg-blood text-white">
                  Try the live demo <ExternalIcon width={16} height={16} />
                </a>
                {R.paperUrl ? (
                  <a href={R.paperUrl} target="_blank" rel="noreferrer" className="btn-comic bg-pow text-coal">
                    Read the paper <ExternalIcon width={16} height={16} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border-[3px] border-dashed border-ink/50 px-5 py-3 font-extrabold uppercase tracking-wide text-ink/55">
                    Paper link coming soon
                  </span>
                )}
                <a href={R.demoRepo} target="_blank" rel="noreferrer" className="btn-comic bg-parchment px-4 text-ink" aria-label="Demo source on GitHub">
                  <GitHubIcon width={18} height={18} /> Demo code
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 self-start">
              {R.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20, rotate: i % 2 ? 2 : -2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, type: 'spring', stiffness: 200, damping: 16 }}
                  className="rounded-lg border-[3px] border-ink bg-cream p-4 shadow-comic"
                >
                  <p className="font-bangers text-4xl leading-none text-ink sm:text-5xl">
                    <CountUp to={m.to} decimals={m.decimals || 0} suffix={m.suffix || ''} />
                  </p>
                  <p className="mt-2 text-sm font-bold leading-tight text-ink">{m.label}</p>
                  <p className="mt-0.5 text-xs text-ink/60">{m.note}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="my-10 h-[3px] bg-ink/80" />
          <Pipeline />
          <div className="my-10 h-[3px] bg-ink/80" />
          <SetChart />

          <div className="mt-8 flex flex-wrap gap-2">
            {R.stack.map((t) => (
              <span key={t} className="ink-chip text-xs">{t}</span>
            ))}
          </div>
        </div>
      </motion.article>
    </Section>
  )
}
