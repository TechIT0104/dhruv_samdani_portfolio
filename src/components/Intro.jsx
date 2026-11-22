import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass } from './ui'

/* Opening curtain, shown once per browser session: the compass spins, the
   title lands, then the two halves of the curtain part to reveal the hero. */
export default function Intro({ onDone }) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(false)
      onDone()
      try {
        sessionStorage.setItem('voyage-intro', '1')
      } catch {
        /* storage unavailable: the intro simply shows again next time */
      }
    }, 1300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[100]" exit={{ opacity: 1, transition: { duration: 0.75 } }} aria-hidden="true">
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 border-b-[3px] border-pow bg-abyss"
            exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.7, 0, 0.3, 1] } }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-abyss"
            exit={{ y: '100%', transition: { duration: 0.7, ease: [0.7, 0, 0.3, 1] } }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
          >
            <motion.div initial={{ rotate: -540, scale: 0.2 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
              <Compass className="h-16 w-16" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-bangers text-4xl uppercase tracking-wider text-pow sm:text-5xl"
            >
              The voyage begins
            </motion.p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="h-1 w-40 origin-left rounded-full bg-blood"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
