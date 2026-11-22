import { useMemo } from 'react'

/* Gear 5's sky, fixed behind the page: twinkling four-point stars and a few
   big soft clouds drifting by. Everything animates with CSS transforms and
   opacity only, so it runs on the compositor and costs nothing to scroll. */

function rand(seed) {
  // tiny deterministic PRNG, so the sky is the same on every visit
  let x = seed
  return () => {
    x = (x * 16807) % 2147483647
    return (x - 1) / 2147483646
  }
}

function Sparkle({ size }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      <path d="M10 0 Q10.9 9.1 20 10 Q10.9 10.9 10 20 Q9.1 10.9 0 10 Q9.1 9.1 10 0Z" fill="#f6f2ff" />
    </svg>
  )
}

function SoftCloud({ className, style }) {
  return (
    <svg viewBox="0 0 200 90" className={className} style={style} aria-hidden="true">
      <path
        d="M30 75 Q8 75 10 58 Q12 42 32 44 Q34 20 60 22 Q72 4 98 12 Q118 0 136 18 Q162 12 168 36 Q192 38 190 58 Q188 76 166 75 Z"
        fill="#ffffff"
      />
    </svg>
  )
}

export default function NightSky() {
  const stars = useMemo(() => {
    const r = rand(5)
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: `${(r() * 100).toFixed(2)}%`,
      top: `${(r() * 100).toFixed(2)}%`,
      size: 6 + Math.round(r() * 10),
      delay: `${(-r() * 4).toFixed(2)}s`,
      dur: `${(2.6 + r() * 2.8).toFixed(2)}s`,
    }))
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-40 overflow-hidden" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute animate-twinkle"
          style={{ left: s.left, top: s.top, animationDelay: s.delay, animationDuration: s.dur }}
        >
          <Sparkle size={s.size} />
        </span>
      ))}
      <SoftCloud className="absolute left-0 top-[18%] w-[34rem] animate-drift opacity-[0.06]" style={{ animationDuration: '140s', animationDelay: '-30s' }} />
      <SoftCloud className="absolute left-0 top-[62%] w-[26rem] animate-drift opacity-[0.05]" style={{ animationDuration: '180s', animationDelay: '-110s' }} />
      <SoftCloud className="absolute left-0 top-[86%] w-[20rem] animate-drift opacity-[0.07]" style={{ animationDuration: '120s', animationDelay: '-70s' }} />
    </div>
  )
}
