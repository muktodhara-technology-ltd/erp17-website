import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.privacy;

export const metadata = pageMetadata(page);

export default function PrivacyPolicyPage() {
  return (
    <DesignPage
      cur={page.cur}
      final={page.final}
      mainClassName={page.mainClass}
      html={pageSource("privacy")}
      where={page.file}
    />
  );
}
