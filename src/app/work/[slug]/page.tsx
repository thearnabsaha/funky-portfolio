import { notFound } from "next/navigation";
import { CaseStudyPage, workMeta } from "@/components/work/WorkPages";
import { caseStudies, getCaseStudy } from "@/config/content/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return workMeta(getCaseStudy((await params).slug));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  return <CaseStudyPage c={c} />;
}
