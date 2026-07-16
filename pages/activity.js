import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import ActivityTrail from "@/components/sections/ActivityTrail";

export default function ActivityPage() {
  return (
    <PageShell>
      <Seo title="Trail Log" description="GitHub and LeetCode activity." />
      <ActivityTrail />
    </PageShell>
  );
}
