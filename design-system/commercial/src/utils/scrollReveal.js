/** Class toggled when a [data-scroll-reveal] node enters the viewport. */
export const SCROLL_REVEAL_VISIBLE_CLASS = 'scroll-reveal--visible';

/**
 * Observe `[data-scroll-reveal]` under rootEl and add {@link SCROLL_REVEAL_VISIBLE_CLASS} once visible.
 * @param {HTMLElement | null | undefined} rootEl
 * @returns {() => void} cleanup (disconnect observer)
 */
export function initScrollReveal(rootEl) {
  if (!rootEl?.querySelectorAll) return () => {};

  const nodes = rootEl.querySelectorAll('[data-scroll-reveal]');
  if (!nodes.length) return () => {};

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach((n) => n.classList.add(SCROLL_REVEAL_VISIBLE_CLASS));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add(SCROLL_REVEAL_VISIBLE_CLASS);
        observer.unobserve(entry.target);
      });
    },
    { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
  );
  nodes.forEach((n) => observer.observe(n));
  return () => observer.disconnect();
}
