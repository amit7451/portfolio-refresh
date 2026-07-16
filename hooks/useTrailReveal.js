import { useEffect, useRef, useState } from "react";

/**
 * useTrailReveal
 * ------------------------------------------------------------------
 * Attaches an IntersectionObserver to a ref and flips `isVisible` once
 * the element crosses the given threshold. Pair with the global
 * `.reveal` / `.is-visible` classes in globals.css. No animation
 * library required, and it unobserves itself after first reveal so it
 * costs nothing on repeat scrolls.
 * ------------------------------------------------------------------
 */
export default function useTrailReveal({ threshold = 0.18, rootMargin = "0px 0px -8% 0px" } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}
