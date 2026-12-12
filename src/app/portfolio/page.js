import DesignPage from "@/components/site/DesignPage";
import { fill } from "@/lib/design/markup";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";
import { portfolioFragments } from "@/lib/design/portfolio";

const page = PAGES.portfolio;

export const metadata = pageMetadata(page);

export default function PortfolioPage() {
  const html = fill(pageSource("portfolio"), portfolioFragments(), page.file);
  return <DesignPage cur={page.cur} final={page.final} html={html} where={page.file} />;
}
