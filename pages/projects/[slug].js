import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import { caseStudyProjects } from "@/lib/siteData";
import styles from "@/styles/PostPage.module.css";

export default function ProjectCaseStudyPage({ project }) {
  if (!project) return null;

  return (
    <PageShell>
      <Seo title={project.title} description={project.tagline} />
      <article className={`container ${styles.article}`}>
        <span className={styles.tag}>Case study · {project.year}</span>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.meta}>{project.tagline}</p>

        <div className={styles.body}>
          <div className={styles.empty}>
            <p>This case study is a placeholder — nothing has been written yet.</p>
            <p className={styles.emptyHint}>
              Add a cover image, stack list and write-up for &ldquo;{project.slug}&rdquo; in{" "}
              <code>lib/siteData.js</code> to replace this page.
            </p>
          </div>
        </div>
      </article>
    </PageShell>
  );
}

export async function getStaticPaths() {
  return {
    paths: caseStudyProjects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const project = caseStudyProjects.find((p) => p.slug === params.slug) ?? null;
  return { props: { project } };
}
