import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
// Advance by real time, not frames, so animations still finish on throttled tabs / slow phones
gsap.ticker.lagSmoothing(0);

export const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shared state the night sky reads every frame: scrolling "speeds up time"
export const skyState = { boost: 0 };

let lenis = null;

export function startSmoothScroll() {
  if (reducedMotion || lenis) return lenis;
  document.documentElement.classList.add('js-motion');
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', (e) => {
    ScrollTrigger.update();
    skyState.boost = Math.min(1, skyState.boost + Math.abs(e.velocity) * 0.004);
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  return lenis;
}

// Plain scroll fallback keeps the sky reacting when Lenis is off
if (typeof window !== 'undefined') {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (lenis) return;
    skyState.boost = Math.min(1, skyState.boost + Math.abs(window.scrollY - lastY) * 0.0015);
    lastY = window.scrollY;
  }, { passive: true });
}

export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4, ...opts });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: reducedMotion ? 'auto' : 'smooth' });
}

export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

export { gsap, ScrollTrigger };
