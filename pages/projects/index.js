import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import Projects from "@/components/sections/Projects";

export default function ProjectsIndexPage() {
  return (
    <PageShell>
      <Seo title="Projects" description="Case studies and shipped work." />
      <Projects showAllLink={false} />
    </PageShell>
  );
}
