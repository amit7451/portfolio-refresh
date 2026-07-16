import { useEffect, useState } from "react";

/**
 * useActiveSection
 * ------------------------------------------------------------------
 * Tracks which of the given section ids is currently most in view, so
 * the TrailNav can highlight the matching waypoint and draw the trail
 * line up to it. Only runs on the home page, where all sections exist
 * on one scroll.
 * ------------------------------------------------------------------
 */
export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids?.[0] ?? null);

  useEffect(() => {
    if (!ids || !ids.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.4, 0.6], rootMargin: "-15% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
