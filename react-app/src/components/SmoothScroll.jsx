import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis = null;
let tickerCallback = null;

export function getLenis() {
  return globalLenis;
}

/* ─────────────────────────────────────────────────────────────────────────
   Lenis Smooth Scroll — 120Hz/60Hz Hardware Acceleration.
   Integrated synchronously with GSAP Ticker & ScrollTrigger.
───────────────────────────────────────────────────────────────────────── */
export default function SmoothScroll({ children }) {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const isV2Route =
      location.pathname.startsWith('/new') ||
      location.pathname.startsWith('/pricing') ||
      location.pathname.startsWith('/investment') ||
      location.pathname.startsWith('/v2');

    // Clear any residual mobile menu / modal scroll lock on route change
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    if (isV2Route) {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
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

    // Singleton Lenis instance for legacy routes: prevents recreation / destroy lag on route change
    if (!globalLenis) {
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

    lenisRef.current = globalLenis;

    // Instantly reset scroll to top on navigation
    window.scrollTo(0, 0);
    globalLenis.scrollTo(0, { immediate: true });

    // Refresh layout measurements after route transition
    const timer = setTimeout(() => {
      if (globalLenis) {
        globalLenis.resize();
        ScrollTrigger.refresh();
      }
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [location.pathname]);

  return children;
}
