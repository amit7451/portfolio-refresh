import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import UiIdeas from "@/components/sections/UiIdeas";

export default function UiIdeasPage() {
  return (
    <PageShell>
      <Seo title="UI Ideas" description="A pinboard for hero and landing page inspiration." />
      <UiIdeas showAllLink={false} />
    </PageShell>
  );
}
