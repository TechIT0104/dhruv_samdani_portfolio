import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile, socials } from '../data'
import { Tilt, WaveLayer, Ship, EASE } from './ui'
import { GitHubIcon, LinkedInIcon, CodeIcon, MailIcon, DownloadIcon, ArrowDownIcon, CodeforcesIcon, CodeChefIcon } from './icons'

function useTypewriter(words, speed = 85, pause = 1500) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const cur = words[i % words.length]
    let t
    if (!del && text === cur) t = setTimeout(() => setDel(true), pause)
    else if (del && text === '') {
      setDel(false)
      setI((p) => p + 1)
    } else {
      t = setTimeout(
        () => setText((p) => (del ? cur.slice(0, p.length - 1) : cur.slice(0, p.length + 1))),
        del ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(t)
  }, [text, del, i, words, speed, pause])
  return text
}

/* Letters that drop in one by one, like a manga sound effect landing. */
function DropWord({ word, className, delay = 0 }) {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: -90, opacity: 0, rotate: i % 2 ? 14 : -14 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ delay: delay + i * 0.05, type: 'spring', stiffness: 420, damping: 16 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

function Cloud({ className = '', style }) {
  return (
    <svg viewBox="0 0 200 90" className={className} style={style} aria-hidden="true">
      <path
        d="M30 75 Q8 75 10 58 Q12 42 32 44 Q34 20 60 22 Q72 4 98 12 Q118 0 136 18 Q162 12 168 36 Q192 38 190 58 Q188 76 166 75 Z"
        style={{ fill: 'rgb(var(--cloud))' }}
        className="stroke-ink"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M48 60 Q70 52 92 60" fill="none" className="stroke-ink" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/* Wing-flap runs as a CSS animation (compositor thread), not a JS loop. */
function Gull({ className = '', delay = 0 }) {
  return (
    <svg viewBox="0 0 40 20" className={`animate-flap ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <path d="M2 14 Q10 2 20 12 Q30 2 38 14" fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---- The WANTED poster ------------------------------------------------------
   Laid out like the classic bounty poster: dark border, flat beige paper,
   a tall WANTED, a big framed photo, the name between scroll flourishes, and
   the fine print beside MARINE. Every size is in container units (cqw = 1% of
   the poster's width), so it scales as one piece. */
const INK = '#4a382e'
/* Crop of the square headshot that centres the face. */
const CROP = { width: '125%', left: '-25%', top: '-10%' }

/* Scroll flourish beside the name (mirrored for the right side). */
function Flourish({ flip = false }) {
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
function Tall({ children, size, stretch = 1.3, className = '' }) {
  return (
    <span className={`block leading-none ${className}`} style={{ fontSize: `${size}cqw`, height: `${size * 0.74 * stretch}cqw` }}>
      <span className="inline-block origin-top" style={{ transform: `scaleY(${stretch})` }}>
        {children}
      </span>
    </span>
  )
}

function PosterNail({ left }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-[1.6cqw] z-20 h-[3.4cqw] w-[3.4cqw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e2dccd,#7a7164_45%,#2a2520_80%)] shadow-[0_0.5cqw_0.6cqw_rgba(0,0,0,0.55)]"
      style={{ left }}
    />
  )
}

function WantedPoster() {
  const [photoOk, setPhotoOk] = useState(Boolean(profile.photo))
  const skills = profile.crew.split(' · ')
  const fs = (cqw) => ({ fontSize: `${cqw}cqw` })
  return (
    <div className="keep-base relative [container-type:inline-size]" style={{ color: INK }}>
      <PosterNail left="4.5cqw" />
      <PosterNail left="95.5cqw" />
      {/* dark border, then the paper */}
      <div className="bg-[#4a382e] p-[2.4cqw] shadow-[0_3cqw_5cqw_-1cqw_rgba(30,16,6,0.55)]">
        <div className="relative flex flex-col items-center overflow-hidden bg-[#ebdbbf] px-[6cqw] pb-[3.4cqw] pt-[3cqw]">
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-multiply" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_6cqw_rgba(120,84,50,0.25)]" aria-hidden="true" />
          {/* moonlight wash in Gear 5 */}
          <div className="poster-moon pointer-events-none absolute inset-0" aria-hidden="true" />

          <h2 className="relative text-center font-poster tracking-[0.02em]">
            <Tall size={21.5} stretch={1.32}>WANTED</Tall>
          </h2>

          <div className="relative mt-[3.4cqw] w-[86%] border-[0.45cqw] mix-blend-multiply" style={{ borderColor: INK, height: '58cqw' }}>
            <div className="absolute inset-0 overflow-hidden">
              {photoOk ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  onError={() => setPhotoOk(false)}
                  className="absolute max-w-none [filter:sepia(0.3)_saturate(0.85)_contrast(1.05)]"
                  style={CROP}
                />
              ) : (
                <div className="grid h-full w-full place-items-center font-poster" style={fs(16)}>
                  DS
                </div>
              )}
            </div>
          </div>

          {/* name and specialties between scroll flourishes */}
          <div className="relative mt-[4cqw] flex w-full items-stretch gap-[1.5cqw]">
            <Flourish />
            <div className="min-w-0 flex-1 text-center">
              <Tall size={9.4} stretch={1.7} className="whitespace-nowrap font-poster tracking-[0.01em]">
                {profile.name.toUpperCase().replace(' ', '·')}
              </Tall>
              <ul className="mt-[2.6cqw] grid grid-cols-3 items-center">
                {skills.map((sk, i) => (
                  <li
                    key={sk}
                    className={`px-[0.8cqw] font-oldstd font-bold uppercase leading-[1.15] tracking-[0.03em] ${i > 0 ? 'border-l-[0.3cqw]' : ''}`}
                    style={{ ...fs(2.55), borderColor: 'rgba(74,56,46,0.5)' }}
                  >
                    {sk}
                  </li>
                ))}
              </ul>
            </div>
            <Flourish flip />
          </div>

          <div className="relative mt-[3.6cqw] flex w-full items-end justify-between gap-[3cqw]">
            <p className="max-w-[62%] font-oldstd font-bold uppercase leading-[1.25] tracking-[0.02em]" style={fs(1.85)}>
              Last sighted shipping ML models and low-latency C++ systems across the Grand Line. IIIT Allahabad, batch of 2027.
              Approach with a job offer.
            </p>
            <span className="font-poster tracking-[0.02em]">
              <Tall size={8.6} stretch={1.28}>MARINE</Tall>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const role = useTypewriter(profile.roles)
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const k = reduce ? 0 : 1
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90 * k])
  const posterY = useTransform(scrollYProgress, [0, 1], [0, -170 * k])
  const posterR = useTransform(scrollYProgress, [0, 1], [0, 7 * k])
  const cloudY = useTransform(scrollYProgress, [0, 1], [0, 140 * k])
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 220 * k])
  const [first, last] = profile.name.split(' ')

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-40 pt-24 sm:px-8 sm:pb-44">
      {/* soften the sea chart behind the hero text */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_70%_at_30%_45%,rgb(var(--paper)/0.72),rgb(var(--paper)/0.3)_70%,transparent)]" />
      {/* sky: drifting clouds and gulls */}
      <motion.div style={{ y: cloudY }} className="pointer-events-none absolute inset-x-0 top-20 -z-10 h-64">
        <Cloud className="absolute left-0 top-6 w-40 animate-drift sm:w-56" style={{ animationDuration: '70s' }} />
        <Cloud className="absolute left-0 top-32 w-28 animate-drift opacity-90 sm:w-36" style={{ animationDuration: '95s', animationDelay: '-40s' }} />
        <Cloud className="absolute left-0 top-0 hidden w-48 animate-drift md:block" style={{ animationDuration: '120s', animationDelay: '-80s' }} />
        <Gull className="absolute left-[44%] top-10 w-8" />
        <Gull className="absolute left-[50%] top-16 w-6" delay={0.3} />
        <Gull className="absolute right-[8%] top-2 hidden w-7 md:block" delay={0.15} />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.08fr_0.92fr]">
        {/* LEFT — intro */}
        <motion.div style={{ y: textY }}>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="ink-chip mb-5 gap-2 bg-pow text-coal"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blood" />
            </span>
            Open to 6-month SDE / ML internships & new-grad roles
          </motion.span>

          <h1 className="comic-title text-6xl uppercase leading-[0.95] text-pow sm:text-7xl md:text-[5.5rem]">
            <motion.span
              className="hero-hi block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            >
              Hi, I'm
            </motion.span>
            <DropWord word={first} className="text-blood" delay={0.3} />{' '}
            <DropWord word={last} className="text-ocean" delay={0.55} />
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-5 inline-block rounded-md border-2 border-ink bg-ink px-3 py-1 font-wanted text-base text-parchment sm:text-lg"
          >
            {'> '}
            {role}
            <span className="animate-pulse">_</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-ink/80"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a href="#news" className="btn-comic group bg-blood text-white">
              Start the voyage
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-comic bg-parchment text-ink">
              <DownloadIcon width={18} height={18} /> Résumé
            </a>
          </motion.div>

          <motion.div
            initial="hide"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 1.25 } } }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {[
              [socials.github, GitHubIcon, 'GitHub'],
              [socials.linkedin, LinkedInIcon, 'LinkedIn'],
              [socials.leetcode, CodeIcon, 'LeetCode'],
              [socials.codeforces, CodeforcesIcon, 'Codeforces'],
              [socials.codechef, CodeChefIcon, 'CodeChef'],
              [`mailto:${profile.email}`, MailIcon, 'Email'],
            ].map(([href, Icon, label]) => (
              <motion.a
                key={label}
                variants={{ hide: { opacity: 0, y: 14, scale: 0.6 }, show: { opacity: 1, y: 0, scale: 1 } }}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="boing grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-cream text-ink shadow-comic transition-colors hover:bg-pow hover:text-coal"
                whileHover={{ y: -4, rotate: -8 }}
              >
                <Icon width={20} height={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — the poster, nailed up in front of the sun (a white "sun god" in Gear 5) */}
        <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[24rem] lg:max-w-[26rem] [@media(min-width:768px)_and_(max-height:820px)]:max-w-[20rem]">
          <div className="pointer-events-none absolute left-1/2 top-[40%] -z-10 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <div className="sunrays absolute left-1/2 top-1/2 aspect-square w-[260%] -translate-x-1/2 -translate-y-1/2 animate-[spin_120s_linear_infinite]" />
            <motion.div
              style={{ y: sunY }}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
              className="h-full w-full"
            >
              <div className="hero-sun relative h-full w-full rounded-full">
                <div className="absolute inset-[8%] rounded-full border-[3px] border-dashed border-ink/20" />
              </div>
            </motion.div>
          </div>

          <motion.div style={{ y: posterY, rotate: posterR }} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -14, y: 60 }}
              animate={{ opacity: 1, scale: 1, rotate: -2, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, type: 'spring', bounce: 0.4 }}
            >
              {/* hangs on its nails and sways a little in the sea breeze (CSS loop) */}
              <div className="origin-top animate-sway">
                <Tilt max={5}>
                  <WantedPoster />
                </Tilt>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* the sea, with our ship sailing the horizon */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-40" aria-hidden="true">
        <WaveLayer fill="rgb(var(--sea-1))" amp={9} base={22} speed={22} className="inset-x-0 bottom-0 top-4" />
        {/* negative delay: the ship is already on the horizon when the page opens */}
        <div className="absolute bottom-[42%] left-0 w-28 animate-sail sm:w-36" style={{ animationDelay: '-15s' }}>
          <div className="animate-rock">
            <Ship className="w-full" />
          </div>
        </div>
        <WaveLayer fill="rgb(var(--sea-2))" amp={11} base={40} speed={13} flip className="inset-x-0 bottom-0 top-14 sm:top-16" />
        <WaveLayer fill="rgb(var(--sea-3))" amp={7} base={60} speed={9} foam={false} className="inset-x-0 bottom-0 top-24 sm:top-[6.5rem]" />
      </div>

      <a href="#news" aria-label="Scroll to the latest news" className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 animate-bounce rounded-full border-[3px] border-ink bg-parchment p-1.5 text-ink shadow-comic">
        <ArrowDownIcon width={20} height={20} />
      </a>
    </section>
  )
}
