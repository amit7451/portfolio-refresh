import Link from "next/link";
import { caseStudyProjects, shippedProjects } from "@/lib/siteData";
import SectionHeading from "@/components/ui/SectionHeading";
import useTrailReveal from "@/hooks/useTrailReveal";
import styles from "./Projects.module.css";

export default function Projects({ showAllLink = true }) {
  return (
    <section id="projects" className="container">
      <SectionHeading
        eyebrow="Field guide · 04"
        title="Case studies"
        lede="Three slots reserved for deeper write-ups. Each has its own page already — just waiting on the story."
      />

      <div className={styles.grid}>
        {caseStudyProjects.map((p) => (
          <CaseStudyCard key={p.slug} project={p} />
        ))}
      </div>

      <div className={styles.shippedBlock}>
        <h3 className={styles.shippedTitle}>Already on the trail</h3>
        <ul className={styles.shippedList}>
          {shippedProjects.map((p) => (
            <li key={p.id} className={styles.shippedItem}>
              <p className={styles.shippedName}>{p.name}</p>
              <p className={styles.shippedDesc}>{p.description}</p>
              <ul className={styles.shippedStack}>
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className={styles.shippedLinks}>
                {p.links.github && (
                  <a href={p.links.github} target="_blank" rel="noreferrer noopener">
                    Source ↗
                  </a>
                )}
                {p.links.live && (
                  <a href={p.links.live} target="_blank" rel="noreferrer noopener">
                    Live ↗
                  </a>
                )}
                {p.links.playstore && (
                  <a href={p.links.playstore} target="_blank" rel="noreferrer noopener">
                    Play Store ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {showAllLink && (
        <p className={styles.viewAll}>
          <Link href="/projects">Open the full projects trail →</Link>
        </p>
      )}
    </section>
  );
}

function CaseStudyCard({ project }) {
  const [ref, isVisible] = useTrailReveal();
  return (
    <Link
      href={`/projects/${project.slug}`}
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${styles.card}`}
    >
      <span className={styles.cardYear}>{project.year}</span>
      <h3 className={styles.cardTitle}>{project.title}</h3>
      <p className={styles.cardTagline}>{project.tagline}</p>
      <span className={styles.cardCta}>Open case study →</span>
    </Link>
  );
}
