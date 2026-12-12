import { notFound } from "next/navigation";
import DesignPage from "@/components/site/DesignPage";
import { articlePage, loadContent } from "@/lib/design/content";
import { pageMetadata } from "@/lib/design/pages";

/* Written step-by-step guides: src/design/content/learn/<slug>.html */
export const dynamicParams = false;

const findGuide = (slug) => loadContent().learn.find((a) => a.slug === slug);

export function generateStaticParams() {
  return loadContent().learn.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const x = findGuide(slug);
  if (!x) return {};
  return pageMetadata({
    titleEn: `${x.title_en} — ERP17 Education`,
    titleBn: `${x.title_bn} — ERP17 এডুকেশন`,
    desc: x.excerpt_en,
    route: `/education/${x.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const x = findGuide(slug);
  if (!x) notFound();
  return <DesignPage cur="education" html={articlePage(x)} where={x.where} />;
}
