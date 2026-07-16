import Link from "next/link";
import { profile } from "@/lib/siteData";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.line}>
          Charted &amp; built by {profile.name} · {year}
        </p>
        <nav className={styles.links} aria-label="Footer">
          <a href={profile.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
