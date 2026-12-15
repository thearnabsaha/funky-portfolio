import { notFound } from "next/navigation";
import { AwtPage, awtMeta } from "@/components/work/AwtPage";
import { CaseStudyPage, workMeta } from "@/components/work/WorkPages";
import { caseStudies, getCaseStudy } from "@/config/content/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...caseStudies.map((c) => ({ slug: c.slug })), { slug: "awt" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  return slug === "awt" ? awtMeta : workMeta(getCaseStudy(slug));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  if (slug === "awt") return <AwtPage />;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  return <CaseStudyPage c={c} />;
}
