import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.about;

export const metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <DesignPage
      cur={page.cur}
      final={page.final}
      mainClassName={page.mainClass}
      html={pageSource("about")}
      where={page.file}
    />
  );
}
