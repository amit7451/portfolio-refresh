import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import { posts } from "@/lib/siteData";
import styles from "@/styles/PostPage.module.css";

export default function BlogPostPage({ post }) {
  if (!post) return null;

  return (
    <PageShell>
      <Seo title={post.title} description={post.excerpt} />
      <article className={`container ${styles.article}`}>
        <span className={styles.tag}>{post.tag}</span>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.meta}>
          {formatDate(post.date)} · {post.readMins} min read
        </p>

        <div className={styles.body}>
          {post.body ? (
            <p>{post.body}</p>
          ) : (
            <div className={styles.empty}>
              <p>This article hasn&rsquo;t been written yet — dummy placeholder.</p>
              <p className={styles.emptyHint}>
                Fill in <code>body</code> for &ldquo;{post.slug}&rdquo; in{" "}
                <code>lib/siteData.js</code> to replace this.
              </p>
            </div>
          )}
        </div>
      </article>
    </PageShell>
  );
}

function formatDate(iso) {
  const date = new Date(iso);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export async function getStaticPaths() {
  return {
    paths: posts.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = posts.find((p) => p.slug === params.slug) ?? null;
  return { props: { post } };
}
