import { profile } from '../data'
import { WaveLayer } from './ui'

export default function Footer() {
  return (
    <footer className="relative">
      <div className="relative h-14" aria-hidden="true">
        <WaveLayer fill="rgb(var(--sea-1))" amp={8} base={34} speed={20} className="inset-0" />
        <WaveLayer fill="rgb(var(--abyss))" amp={9} base={62} speed={12} flip foam={false} className="inset-0" />
      </div>
      <div className="keep-dark bg-ink px-5 pb-8 pt-4 text-parchment sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-bangers text-2xl uppercase tracking-wide">
            Dhruv<span className="text-blood">.</span> Samdani
          </p>
          <p className="font-wanted text-xs uppercase tracking-widest text-parchment/70">
            The voyage continues · © {new Date().getFullYear()} · {profile.location}
          </p>
          <a href="#top" className="font-wanted text-xs uppercase tracking-widest text-pow hover:underline">
            ↑ Back to the ship
          </a>
        </div>
      </div>
    </footer>
  )
}
