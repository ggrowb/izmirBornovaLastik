import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  // Disable Lenis for reduced-motion users and coarse-pointer mobile devices (keeps mobile native & light)
  if (prefersReduced || isTouchDevice) {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return;
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Recalculate pinned sections after web fonts settle (prevents CLS/pin drift)
  document.fonts?.ready.then(() => {
    ScrollTrigger.refresh();
  });
}
