import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

let globalLenis = null;
let tickerCallback = null;
let cachedGsap = null;
let cachedScrollTrigger = null;

export function getLenis() {
  return globalLenis;
}

/* ─────────────────────────────────────────────────────────────────────────
   Lenis Smooth Scroll — 120Hz/60Hz Hardware Acceleration.
   Loaded lazily ONLY on legacy routes so /new* routes ship 0 KB of Lenis/GSAP.
───────────────────────────────────────────────────────────────────────── */
export default function SmoothScroll({ children }) {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let timer;

    const isV2Route =
      location.pathname.startsWith('/new') ||
      location.pathname.startsWith('/pricing') ||
      location.pathname.startsWith('/investment') ||
      location.pathname.startsWith('/v2');

    // Clear any residual mobile menu / modal scroll lock on route change
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    if (isV2Route) {
      if (tickerCallback && cachedGsap) {
        cachedGsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (globalLenis) {
        globalLenis.destroy();
        globalLenis = null;
        window.__lenis = null;
      }
      document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped', 'lenis-scrolling');
      window.scrollTo(0, 0);
      return;
    }

    (async () => {
      if (!globalLenis) {
        const [, { default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
          import('../styles/legacyBlueprint.css'),
          import('lenis'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        cachedGsap = gsap;
        cachedScrollTrigger = ScrollTrigger;

        const lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.2,
          infinite: false,
        });

        globalLenis = lenis;
        window.__lenis = lenis;

        lenis.on('scroll', ScrollTrigger.update);

        tickerCallback = (time) => {
          if (globalLenis) globalLenis.raf(time * 1000);
        };

        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
      } else {
        globalLenis.start();
      }

      if (cancelled || !globalLenis) return;
      lenisRef.current = globalLenis;

      window.scrollTo(0, 0);
      globalLenis.scrollTo(0, { immediate: true });

      timer = setTimeout(() => {
        if (globalLenis) {
          globalLenis.resize();
          if (cachedScrollTrigger) cachedScrollTrigger.refresh();
        }
      }, 100);
    })();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [location.pathname]);

  return children;
}
