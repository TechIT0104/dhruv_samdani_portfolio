import { useEffect, useState } from 'react'

/* Live boolean for a CSS media query. */
export function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatch(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return match
}

/* Index of the island (section) currently under the reading line.
   Section offsets are measured once (and again when the page resizes), so the
   scroll handler only compares numbers and never forces a layout. */
export function useActiveIsland(ids) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    let raf = 0
    let tops = []
    const measure = () => {
      tops = ids.map((id) => {
        const el = document.getElementById(id)
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity
      })
    }
    const calc = () => {
      raf = 0
      const line = window.scrollY + window.innerHeight * 0.38
      let idx = 0
      for (let i = 0; i < tops.length; i++) if (tops[i] <= line) idx = i
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = ids.length - 1
      setActive(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc)
    }
    const ro = new ResizeObserver(() => {
      measure()
      onScroll()
    })
    ro.observe(document.body)
    measure()
    calc()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ids])
  return active
}
