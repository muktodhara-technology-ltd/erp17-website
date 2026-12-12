import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.product;

export const metadata = pageMetadata(page);

export default function ProductsPage() {
  return (
    <DesignPage
      cur={page.cur}
      final={page.final}
      mainClassName={page.mainClass}
      html={pageSource("product")}
      where={page.file}
    />
  );
}
