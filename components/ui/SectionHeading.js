import useTrailReveal from "@/hooks/useTrailReveal";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({ eyebrow, title, lede }) {
  const [ref, isVisible] = useTrailReveal();

  return (
    <div ref={ref} className={`reveal ${isVisible ? "is-visible" : ""} ${styles.heading}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={styles.title}>
        {title}
        <svg
          className={styles.underline}
          viewBox="0 0 220 14"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M2 9 C 40 2, 80 13, 120 6 S 190 3, 218 9"
            data-drawn={isVisible}
          />
        </svg>
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
    </div>
  );
}
