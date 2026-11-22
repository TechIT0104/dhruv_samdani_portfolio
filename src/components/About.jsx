import { motion } from 'framer-motion'
import { about, education, experience, stats } from '../data'
import { Section, Chapter, CountUp, slam } from './ui'

export default function About() {
  return (
    <Section id="origin">
      <Chapter no="02" sea="East Blue" kicker="Origin Story" title="About Me" color="ocean" />

      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-6">
          <motion.div {...slam()} className="panel-white p-7">
            <p className="mb-4 inline-block rounded-md border-2 border-ink bg-ocean px-3 py-1 font-bangers text-lg uppercase tracking-wide text-white">
              Who I Am
            </p>
            <div className="space-y-4 text-lg leading-relaxed text-ink/85">
              {about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>

          {experience.map((e) => (
            <motion.div key={e.company} {...slam(0.05)} className="panel p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bangers text-xl uppercase tracking-wide text-blood">Experience</p>
                <p className="font-wanted text-[11px] font-bold uppercase tracking-wider text-ink/60">{e.period}</p>
              </div>
              <p className="mt-1 text-lg font-bold leading-tight text-ink">
                {e.role} · <span className="text-ocean">{e.company}</span>
              </p>
              <ul className="mt-3 space-y-2">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-ink/80">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-ink bg-gold" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid content-start gap-6">
          <motion.div {...slam(0.1)} className="panel p-5">
            <p className="mb-3 font-bangers text-xl uppercase tracking-wide text-blood">Quick Stats</p>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -4, rotate: i % 2 ? 1.5 : -1.5 }}
                  className="rounded-md border-2 border-ink bg-cream p-3 text-center"
                >
                  <div className="font-bangers text-3xl leading-none text-ink">
                    <CountUp to={s.to} decimals={s.decimals || 0} prefix={s.prefix || ''} />
                  </div>
                  <div className="mt-1 font-wanted text-[10px] uppercase tracking-widest text-ink/60">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div {...slam(0.15)} className="panel p-5">
            <p className="mb-3 font-bangers text-xl uppercase tracking-wide text-ocean">Education</p>
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.school} className="border-l-4 border-ink pl-3">
                  <div className="font-bold leading-tight text-ink">{e.school}</div>
                  <div className="text-sm text-ink/70">
                    {e.degree} · {e.detail}
                  </div>
                  <div className="font-wanted text-[11px] uppercase tracking-wider text-ink/50">{e.period}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
