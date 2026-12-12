import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.contact;

export const metadata = pageMetadata(page);

export default function ContactPage() {
  return (
    <DesignPage
      cur={page.cur}
      final={page.final}
      mainClassName={page.mainClass}
      html={pageSource("contact")}
      where={page.file}
    />
  );
}
