import Link from "next/link";
import { posts } from "@/lib/siteData";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Blog.module.css";

export default function Blog({ showAllLink = true }) {
  return (
    <section id="blog" className="container">
      <SectionHeading
        eyebrow="Field guide · 07"
        title="Field notes"
        lede="Short write-ups on system design, bugs worth remembering, and working with AI tools day to day."
      />

      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={styles.entry}>
              <span className={styles.tag}>{post.tag}</span>
              <div className={styles.entryBody}>
                <h3 className={styles.entryTitle}>{post.title}</h3>
                <p className={styles.entryExcerpt}>{post.excerpt}</p>
              </div>
              <div className={styles.entryMeta}>
                <span>{formatDate(post.date)}</span>
                <span>{post.readMins} min read</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {showAllLink && (
        <p className={styles.viewAll}>
          <Link href="/blog">Read all field notes →</Link>
        </p>
      )}
    </section>
  );
}

function formatDate(iso) {
  const date = new Date(iso);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}
