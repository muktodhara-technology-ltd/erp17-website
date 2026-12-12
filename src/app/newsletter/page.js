import DesignPage from "@/components/site/DesignPage";
import { getNewsletters } from "@/lib/newsletters";
import { newsletterListPage } from "@/lib/design/newsletter";
import { PAGES, pageMetadata } from "@/lib/design/pages";

const page = PAGES.newsletter;

export const metadata = pageMetadata(page);

export default async function NewsletterPage() {
  const newsletterItems = await getNewsletters();
  return <DesignPage cur={page.cur} html={newsletterListPage(newsletterItems)} where={page.file} />;
}
