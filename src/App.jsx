import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Intro from './components/Intro'
import Hero from './components/Hero'
import News from './components/News'
import About from './components/About'
import Voyage from './components/Voyage'
import Research from './components/Research'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LogPose from './components/LogPose'
import NightSky from './components/NightSky'
import { Ribbon, PrintFilters } from './components/ui'
import { islands, results } from './data'
import { useActiveIsland } from './hooks'
import { useGear } from './gear'

const ISLAND_IDS = islands.map((i) => i.id)

function shouldPlayIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('voyage-intro')
  } catch {
    return false
  }
}

export default function App() {
  const [intro] = useState(shouldPlayIntro)
  const [ready, setReady] = useState(!intro)
  const active = useActiveIsland(ISLAND_IDS)
  const gear = useGear()

  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x: clip (not hidden) so position: sticky keeps working inside */}
      <div className="min-h-screen overflow-x-clip">
        <PrintFilters />
        {gear === 'gear5' && <NightSky />}
        {intro && <Intro onDone={() => setReady(true)} />}
        <Nav active={active} />
        <main>
          {ready ? <Hero /> : <section id="top" className="min-h-[100svh]" />}
          <News />
          <Ribbon
            color="gold"
            items={['Amazon ML 2026 · AIR 44', 'Thesis complete', `Eternal Hackathon · ${results.eternal.place}`, 'Codeforces Expert 1827', 'LeetCode Knight 1996', 'Set sail']}
          />
          <About />
          <Voyage />
          <Research />
          <Ribbon
            color="ink"
            reverse
            items={['C++', 'Python', 'PyTorch', 'LightGBM', 'FAISS', 'FastAPI', 'Distributed Systems', 'Kafka', 'Docker', 'AWS', 'System Design']}
          />
          <Projects />
          <Skills />
          <Ribbon color="blood" items={['Build', 'Break', 'Measure', 'Ship it', 'Set sail', 'No code left behind']} />
          <Achievements />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <LogPose active={active} />
      </div>
    </MotionConfig>
  )
}
