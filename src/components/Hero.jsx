import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile, socials } from '../data'
import { Tilt, WaveLayer, Ship, EASE } from './ui'
import paperUrl from '../assets/poster-paper.webp'
import shadowUrl from '../assets/poster-shadow.webp'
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
   Printed on a generated sheet of aged, folded, torn paper
   (scripts/make_poster_paper.py -> poster-paper.webp, 900 x 1242). Every size
   is in container units (cqw = 1% of the poster's width), so the poster scales
   as one piece; the sheet is 138cqw tall. */
const SHEET_H = (1242 / 900) * 100 // cqw
const INK = '#2b1a0c'
/* Crop of the square headshot that centres the face: the image is drawn
   118% wide and shifted so the face sits on the photo's upper third. */
const CROP = { width: '125%', left: '-25%', top: '-10%' }

function Berry() {
  // the berry sign: a B struck through by two vertical bars
  return (
    <span className="relative mr-[0.08em] inline-block">
      B
      <span className="absolute -bottom-[0.06em] -top-[0.08em] left-[31%] w-[0.065em] bg-current" />
      <span className="absolute -bottom-[0.06em] -top-[0.08em] left-[55%] w-[0.065em] bg-current" />
    </span>
  )
}

function PosterNail({ left }) {
  return (
    <span
      aria-hidden="true"
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e2dccd,#7a7164_45%,#2a2520_80%)] shadow-[0_0.5cqw_0.6cqw_rgba(0,0,0,0.55),0_0_0_0.25cqw_rgba(30,20,10,0.5)]"
      style={{ left, top: `${0.042 * SHEET_H}cqw`, width: '3.6cqw', height: '3.6cqw' }}
    />
  )
}

function WantedPoster() {
  const [photoOk, setPhotoOk] = useState(Boolean(profile.photo))
  const skills = profile.crew.split(' · ')
  const fs = (cqw) => ({ fontSize: `${cqw}cqw` })
  return (
    <div className="keep-base relative [container-type:inline-size]" style={{ color: INK }}>
      {/* soft shadow on the wall, pre-blurred (no runtime filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bg-[length:100%_100%]"
        style={{ backgroundImage: `url(${shadowUrl})`, left: '-12cqw', top: '-12cqw', width: '124cqw', height: `${SHEET_H + 24}cqw` }}
      />
      <PosterNail left="8.5cqw" />
      <PosterNail left="91.5cqw" />

      <div
        className="relative flex flex-col items-center bg-[length:100%_100%] px-[7.5cqw] pt-[9cqw]"
        style={{ backgroundImage: `url(${paperUrl})`, height: `${SHEET_H}cqw` }}
      >
        {/* moonlight wash in Gear 5 */}
        <div className="poster-moon pointer-events-none absolute inset-0" aria-hidden="true" />

        <h2 className="ink-print relative font-poster leading-[0.8] tracking-[0.035em] mix-blend-multiply" style={fs(21.5)}>
          WANTED
        </h2>

        {/* the photo, printed into the sheet */}
        <div className="relative mt-[2.6cqw] w-full border-[0.9cqw] p-[0.8cqw] mix-blend-multiply" style={{ borderColor: INK }}>
          <div className="relative overflow-hidden border-[0.35cqw]" style={{ borderColor: INK, height: '47cqw' }}>
            {photoOk ? (
              <img
                src={profile.photo}
                alt={profile.name}
                onError={() => setPhotoOk(false)}
                className="absolute max-w-none [filter:sepia(0.38)_saturate(0.8)_contrast(1.08)_brightness(1.02)]"
                style={CROP}
              />
            ) : (
              <div className="grid h-full w-full place-items-center font-poster" style={fs(16)}>
                DS
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_7cqw_rgba(70,40,12,0.45)]" />
          </div>
        </div>

        <p className="relative mt-[2.4cqw] whitespace-nowrap font-oldstd font-bold leading-none tracking-[0.14em] mix-blend-multiply" style={fs(6.4)}>
          DEAD OR ALIVE
        </p>

        <p className="ink-print relative mt-[1.6cqw] whitespace-nowrap font-poster leading-none tracking-[0.03em] mix-blend-multiply" style={fs(11.2)}>
          {profile.name.toUpperCase()}
        </p>

        <p className="relative mt-[0.6cqw] whitespace-nowrap font-oldstd font-bold leading-none tracking-[0.01em] mix-blend-multiply" style={fs(10.2)}>
          <Berry />
          {profile.bounty}
          <span className="ml-[0.06em]">-</span>
        </p>

        <div className="relative mt-[2.4cqw] w-full border-y-[0.55cqw] border-double py-[1.2cqw] mix-blend-multiply" style={{ borderColor: INK }}>
          <p className="text-center font-fellit italic leading-none opacity-80" style={fs(2.9)}>
            wanted for
          </p>
          <ul className="mt-[1cqw] grid grid-cols-3 items-center">
            {skills.map((sk, i) => (
              <li
                key={sk}
                className={`px-[1cqw] text-center font-oldstd font-bold uppercase leading-[1.12] tracking-[0.04em] ${i > 0 ? 'border-l-[0.3cqw]' : ''}`}
                style={{ ...fs(3.05), borderColor: 'rgba(43,26,12,0.55)' }}
              >
                {sk}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mb-[5.2cqw] mt-auto flex w-full items-end justify-between mix-blend-multiply">
          <span className="font-fell tracking-[0.16em] opacity-75" style={fs(2.7)}>
            No. 2027 · IIIT Allahabad
          </span>
          <span className="font-poster leading-none tracking-[0.12em]" style={fs(4.6)}>
            MARINE
          </span>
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
