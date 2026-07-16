import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import Blog from "@/components/sections/Blog";

export default function BlogIndexPage() {
  return (
    <PageShell>
      <Seo title="Field Notes" description="Articles on system design, bugs and working with AI." />
      <Blog showAllLink={false} />
    </PageShell>
  );
}
