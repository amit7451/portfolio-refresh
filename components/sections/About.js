import { profile, skills, certifications, education } from "@/lib/siteData";
import SectionHeading from "@/components/ui/SectionHeading";
import useTrailReveal from "@/hooks/useTrailReveal";
import styles from "./About.module.css";

const SKILL_GROUPS = [
  { label: "Languages", items: skills.languages },
  { label: "Frontend", items: skills.frontend },
  { label: "Backend", items: skills.backend },
  { label: "DevOps & Tools", items: skills.devops },
  { label: "Core strengths", items: skills.core },
];

export default function About() {
  const [ref, isVisible] = useTrailReveal();

  return (
    <section id="about" className="container">
      <SectionHeading
        eyebrow="Field guide · 02"
        title="About the specimen"
        lede={profile.summary}
      />

      <div
        ref={ref}
        className={`reveal ${isVisible ? "is-visible" : ""} ${styles.layout}`}
      >
        <div className={styles.skills}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className={styles.skillGroup}>
              <h3 className={styles.skillLabel}>{group.label}</h3>
              <ul className={styles.skillTags}>
                {group.items.map((item) => (
                  <li key={item} className={styles.tag}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.side}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Education</h3>
            <ul className={styles.eduList}>
              {education.map((e) => (
                <li key={e.id} className={styles.eduItem}>
                  <p className={styles.eduCredential}>{e.credential}</p>
                  <p className={styles.eduSchool}>{e.school}</p>
                  <p className={styles.eduMeta}>
                    {e.period} · {e.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Certifications</h3>
            <ul className={styles.certList}>
              {certifications.map((c) => (
                <li key={c.id}>
                  <a href={c.url} target="_blank" rel="noreferrer noopener">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
