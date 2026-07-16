import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import About from "@/components/sections/About";

export default function AboutPage() {
  return (
    <PageShell>
      <Seo title="About" description="Background, skills, education and certifications." />
      <About />
    </PageShell>
  );
}
