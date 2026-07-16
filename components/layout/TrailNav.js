import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { navWaypoints } from "@/lib/siteData";
import useActiveSection from "@/hooks/useActiveSection";
import styles from "./TrailNav.module.css";

const SECTION_IDS = navWaypoints.map((w) => w.id);

export default function TrailNav() {
  const router = useRouter();
  const isHome = router.pathname === "/";
  const activeId = useActiveSection(isHome ? SECTION_IDS : null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    navWaypoints.findIndex((w) => w.id === activeId)
  );
  const progress =
    navWaypoints.length > 1 ? activeIndex / (navWaypoints.length - 1) : 0;

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ---- Mobile top bar ---- */}
      <header className={styles.mobileBar}>
        <Link href="/" className={styles.mobileBrand} onClick={closeDrawer}>
          <CairnMark />
          <span>Amit&rsquo;s Trail</span>
        </Link>
        <button
          type="button"
          className={styles.drawerToggle}
          aria-expanded={drawerOpen}
          aria-controls="trail-drawer"
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <span className={styles.toggleLine} data-open={drawerOpen} />
          <span className="visually-hidden">Toggle trail map</span>
        </button>
      </header>

      {drawerOpen && (
        <div
          id="trail-drawer"
          className={styles.drawer}
          role="dialog"
          aria-label="Site sections"
        >
          <ul className={styles.drawerList}>
            {navWaypoints.map((w) => (
              <li key={w.id}>
                <Link href={w.href} onClick={closeDrawer} className={styles.drawerLink}>
                  {w.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.drawerFoot}>
            <Link href="/projects" onClick={closeDrawer}>All case studies →</Link>
            <Link href="/blog" onClick={closeDrawer}>All field notes →</Link>
          </div>
        </div>
      )}

      {/* ---- Desktop trail rail ---- */}
      <nav className={styles.rail} aria-label="Section trail map">
        <Link href="/" className={styles.brand}>
          <CairnMark />
          <span className={styles.brandLabel}>Amit Kumar</span>
        </Link>

        <div className={styles.trail}>
          <svg
            className={styles.trailLine}
            viewBox="0 0 24 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M12 4 C 4 60, 20 100, 12 160 S 4 260, 12 320 S 20 380, 12 396"
              className={styles.trailPathGhost}
            />
            <path
              d="M12 4 C 4 60, 20 100, 12 160 S 4 260, 12 320 S 20 380, 12 396"
              className={styles.trailPathActive}
              pathLength="1"
              style={{ "--trail-progress": progress }}
            />
          </svg>

          <ol className={styles.waypoints}>
            {navWaypoints.map((w, i) => {
              const isActive = isHome && w.id === activeId;
              const isPast = isHome && i <= activeIndex;
              return (
                <li key={w.id} className={styles.waypoint}>
                  <Link
                    href={w.href}
                    className={styles.waypointLink}
                    data-active={isActive}
                  >
                    <span
                      className={styles.waypointDot}
                      data-past={isPast}
                      data-active={isActive}
                    />
                    <span className={styles.waypointLabel}>{w.label}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        <Link href="/projects" className={styles.railFoot}>
          <span className={styles.railFootIcon}>＋</span>
          <span className={styles.brandLabel}>More trails</span>
        </Link>
      </nav>
    </>
  );
}

function CairnMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="47" rx="18" ry="7" fill="var(--lichen)" />
      <ellipse cx="32" cy="33" rx="13" ry="6" fill="var(--clay)" />
      <ellipse cx="32" cy="21" rx="8.5" ry="5.2" fill="var(--moss)" />
    </svg>
  );
}
