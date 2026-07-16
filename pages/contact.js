import Seo from "@/components/seo/Seo";
import PageShell from "@/components/layout/PageShell";
import Contact from "@/components/sections/Contact";

export default function ContactPage() {
  return (
    <PageShell>
      <Seo title="Contact" description="Get in touch." />
      <Contact />
    </PageShell>
  );
}
