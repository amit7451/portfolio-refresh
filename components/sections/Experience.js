import { experience } from "@/lib/siteData";
import SectionHeading from "@/components/ui/SectionHeading";
import useTrailReveal from "@/hooks/useTrailReveal";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className="container">
      <SectionHeading
        eyebrow="Field guide · 03"
        title="Route so far"
        lede="Camps along the trail — where the work happened, and what shipped."
      />

      <ol className={styles.list}>
        {experience.map((job) => (
          <ExperienceEntry key={job.id} job={job} />
        ))}
      </ol>
    </section>
  );
}

function ExperienceEntry({ job }) {
  const [ref, isVisible] = useTrailReveal();
  return (
    <li ref={ref} className={`reveal ${isVisible ? "is-visible" : ""} ${styles.entry}`}>
      <div className={styles.marker} aria-hidden="true" />
      <div className={styles.body}>
        <div className={styles.headRow}>
          <div>
            <h3 className={styles.role}>{job.role}</h3>
            <a
              href={job.orgUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={styles.org}
            >
              {job.org}
            </a>
          </div>
          <span className={styles.period}>
            {job.start} — {job.end}
          </span>
        </div>

        <ul className={styles.highlights}>
          {job.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>

        <ul className={styles.stack}>
          {job.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
