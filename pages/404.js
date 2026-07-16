import Link from "next/link";
import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import styles from "@/styles/NotFound.module.css";

export default function NotFoundPage() {
  return (
    <PageShell>
      <Seo title="Lost the trail" description="Page not found." />
      <div className={`container ${styles.wrap}`}>
        <p className="eyebrow">404</p>
        <h1 className={styles.title}>Looks like the trail ends here</h1>
        <p className={styles.copy}>
          Nothing&rsquo;s marked at this waypoint. Head back to the trailhead and pick a new
          direction.
        </p>
        <Link href="/" className={styles.cta}>
          Back to the trailhead →
        </Link>
      </div>
    </PageShell>
  );
}
