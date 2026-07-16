import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import Experience from "@/components/sections/Experience";

export default function ExperiencePage() {
  return (
    <PageShell>
      <Seo title="Experience" description="Work history and what shipped along the way." />
      <Experience />
    </PageShell>
  );
}
