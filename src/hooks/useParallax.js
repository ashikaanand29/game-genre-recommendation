import { useEffect, useRef, useState } from "react";

// Returns a value roughly in [-1, 1] describing how far the section's
// center is from the viewport's center, updated on scroll (rAF throttled).
// Used to drive a subtle parallax translateY on decorative layers.
export function useParallax() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const center = rect.top + rect.height / 2;
      const p = (center - vh / 2) / vh;
      setProgress(Math.max(-1, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const scroller = document.querySelector(".scroll-container");
    (scroller || window).addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => (scroller || window).removeEventListener("scroll", onScroll);
  }, []);

  return [ref, progress];
}
