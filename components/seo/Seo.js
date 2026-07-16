import Head from "next/head";
import { profile } from "@/lib/siteData";

export default function Seo({ title, description }) {
  const fullTitle = title ? `${title} · ${profile.name}` : `${profile.name} — ${profile.role}`;
  const desc = description || profile.summary;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
  );
}
