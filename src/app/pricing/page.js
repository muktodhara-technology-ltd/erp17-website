import Script from "next/script";
import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.pricing;

export const metadata = pageMetadata(page);

export default function PricingPage() {
  return (
    <>
      <DesignPage
        cur={page.cur}
        final={page.final}
        mainClassName={page.mainClass}
        html={pageSource("pricing")}
        where={page.file}
      />
      {/* Prices, packages, add-ons and the order/demo popups — waits for site.js */}
      <Script src="/assets/js/pricing.js" strategy="afterInteractive" />
    </>
  );
}
