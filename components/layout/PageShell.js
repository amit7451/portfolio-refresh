import Link from "next/link";
import styles from "./PageShell.module.css";

export default function PageShell({ children }) {
  return (
    <div className={styles.shell}>
      <div className={`container ${styles.backRow}`}>
        <Link href="/#home" className={styles.backLink}>
          ← Back to trailhead
        </Link>
      </div>
      {children}
    </div>
  );
}
