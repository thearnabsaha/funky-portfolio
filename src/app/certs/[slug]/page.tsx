import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CertPage } from "@/components/work/CertPage";
import { certStories, getCertStory } from "@/config/content/certstories";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return certStories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCertStory((await params).slug);
  if (!c) return {};
  const title = c.code + " · " + c.full + " | " + site.name.full;
  return {
    title,
    description: "How I earned the " + c.full + ", why it matters, and a link to verify it.",
    alternates: { canonical: "/certs/" + c.slug + "/" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCertStory((await params).slug);
  if (!c) notFound();
  return <CertPage c={c} />;
}
