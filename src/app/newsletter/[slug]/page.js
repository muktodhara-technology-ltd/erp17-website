import { notFound } from "next/navigation";
import DesignPage from "@/components/site/DesignPage";
import { getNewsletterBySlug, getNewsletters } from "@/lib/newsletters";
import { displayTitle, newsletterIssuePage } from "@/lib/design/newsletter";
import { pageMetadata } from "@/lib/design/pages";

export async function generateStaticParams() {
  const newsletterItems = await getNewsletters().catch(() => []);
  return newsletterItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = (await getNewsletters()).find((n) => n.slug === slug);
  if (!item) return {};
  const title = displayTitle(item.title);
  return pageMetadata({
    titleEn: `${title} — ERP17 Digest`,
    titleBn: `${title} — ERP17 ডাইজেস্ট`,
    desc: item.excerpt?.slice(0, 200) || "The ERP17 Digest — news and updates from ERP17.",
    route: `/newsletter/${item.slug}/`,
  });
}

export default async function NewsletterDetailsPage({ params }) {
  const { slug } = await params;
  const [newsletter, newsletterItems] = await Promise.all([getNewsletterBySlug(slug), getNewsletters()]);
  if (!newsletter) notFound();

  return (
    <DesignPage
      cur="newsletter"
      html={newsletterIssuePage(newsletter, newsletterItems)}
      where={`newsletter/${slug}`}
    />
  );
}
