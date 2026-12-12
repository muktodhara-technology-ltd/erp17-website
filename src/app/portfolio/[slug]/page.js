import { notFound } from "next/navigation";
import DesignPage from "@/components/site/DesignPage";
import { articlePage, loadContent } from "@/lib/design/content";
import { pageMetadata } from "@/lib/design/pages";

/* Case studies: src/design/content/cases/<slug>.html */
export const dynamicParams = false;

const findCase = (slug) => loadContent().cases.find((c) => c.slug === slug);

export function generateStaticParams() {
  return loadContent().cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const x = findCase(slug);
  if (!x) return {};
  return pageMetadata({
    titleEn: `${x.title_en} — ERP17 Case Study`,
    titleBn: `${x.title_bn} — ERP17 কেস স্টাডি`,
    desc: x.excerpt_en,
    route: `/portfolio/${x.slug}/`,
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const x = findCase(slug);
  if (!x) notFound();
  return <DesignPage cur="portfolio" html={articlePage(x)} where={x.where} />;
}
