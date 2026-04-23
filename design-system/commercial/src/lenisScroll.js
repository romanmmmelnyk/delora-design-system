import Lenis from 'lenis'

/** Matches router hash scroll offset in `router/index.js`. */
export const HEADER_SCROLL_OFFSET = 84

let lenisInstance = null

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Lenis + trackpad on macOS feels worse than native scrolling; use normal browser scroll there. */
function isMacOS() {
  if (typeof navigator === 'undefined') return false
  return /^Mac/i.test(navigator.platform) || /Mac OS X|Macintosh/i.test(navigator.userAgent)
}

/**
 * Smooth scroll (wheel / touch / programmatic). Skipped when user prefers reduced motion or on macOS.
 */
export function initLenis() {
  if (typeof window === 'undefined' || prefersReducedMotion() || isMacOS()) return null

  lenisInstance = new Lenis({
    autoRaf: true,
    smoothWheel: true,
    stopInertiaOnNavigate: true,
    lerp: 0.09,
  })

  return lenisInstance
}

export function getLenis() {
  return lenisInstance
}
