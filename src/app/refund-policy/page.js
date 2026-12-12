import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.refund;

export const metadata = pageMetadata(page);

export default function RefundPolicyPage() {
  return (
    <DesignPage
      cur={page.cur}
      final={page.final}
      mainClassName={page.mainClass}
      html={pageSource("refund")}
      where={page.file}
    />
  );
}
