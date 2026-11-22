import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

/* "Gears" are the site's themes, named after the forms in One Piece:
   Base (sunlit parchment) and Gear 5 (a moonlit night in white and violet).
   The active gear lives on <html data-gear>, set before first paint by the
   inline script in index.html, and persists in localStorage. */

export const GEARS = {
  base: { label: 'Base', theme: '#f4e8cc' },
  gear5: { label: 'Gear 5', theme: '#140d26' },
}
const KEY = 'gear'
const listeners = new Set()

export function getGear() {
  return document.documentElement.dataset.gear === 'gear5' ? 'gear5' : 'base'
}

function apply(gear) {
  document.documentElement.dataset.gear = gear
  try {
    localStorage.setItem(KEY, gear)
  } catch {
    /* storage blocked: the choice lasts for this page view */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', GEARS[gear].theme)
  listeners.forEach((l) => l())
}

/* Switch gears. With View Transitions, the new gear spreads out of (x, y) as a
   circle; otherwise (or with reduced motion) it switches instantly. */
export function setGear(gear, x = innerWidth / 2, y = 0) {
  if (gear === getGear()) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduce) {
    apply(gear)
    return
  }
  const t = document.startViewTransition(() => flushSync(() => apply(gear)))
  t.ready
    .then(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 720, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
}

function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useGear() {
  return useSyncExternalStore(subscribe, getGear, () => 'base')
}
