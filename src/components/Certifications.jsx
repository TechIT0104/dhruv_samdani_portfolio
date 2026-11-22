import { useState } from 'react'
import { motion } from 'framer-motion'
import { certifications } from '../data'
import { Pin } from './ui'
import { ExternalIcon } from './icons'

const ROT = [-1.5, 1.2]

/* Rendered inside the Achievements island: certificates pinned up like the notes. */
export default function Certifications() {
  const [broken, setBroken] = useState({})
  if (!certifications || certifications.length === 0) return null

  return (
    <div id="certs" className="mt-16 scroll-mt-28">
      <div className="mb-8 flex items-center gap-3">
        <span className="rounded-md border-[3px] border-ink bg-ocean px-4 py-1.5 font-bangers text-xl uppercase tracking-wide text-white shadow-comic">
          Certifications
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ originX: 0 }}
          className="h-[3px] flex-1 bg-ink"
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {certifications.map((c, i) => {
          const r = ROT[i % ROT.length]
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: -40, rotate: r * 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: r }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 140, damping: 14, delay: i * 0.1 }}
              whileHover={{ rotate: 0, y: -6 }}
              style={{ transformOrigin: '50% 0%' }}
              className="relative"
            >
              <Pin color={i % 2 ? '#1f7fb5' : '#d7263d'} className="absolute -top-2.5 left-1/2 z-10 -translate-x-1/2" />
              <div className="panel-white flex flex-col overflow-hidden p-0">
                {!broken[i] && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-[3px] border-ink bg-cream">
                    <span className="absolute right-2 top-2 z-10 rotate-6 rounded-md border-2 border-ink bg-gold px-2 py-0.5 font-wanted text-[10px] font-bold uppercase tracking-widest text-coal">
                      ✶ Verified ✶
                    </span>
                    <img
                      src={c.image}
                      alt={c.title}
                      loading="lazy"
                      onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                      className="h-full w-full object-contain p-2"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-bangers text-2xl uppercase tracking-wide text-ink">{c.title}</h3>
                    <p className="font-wanted text-[11px] font-bold uppercase tracking-widest text-ink/60">{c.issuer}</p>
                  </div>
                  {c.verifyUrl && (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ocean px-3 py-1.5 font-wanted text-[11px] font-bold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5"
                    >
                      Verify <ExternalIcon width={13} height={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
