import DesignPage from "@/components/site/DesignPage";
import { PAGES, pageMetadata, pageSource } from "@/lib/design/pages";

const page = PAGES.notFound;

export const metadata = pageMetadata({ ...page, noindex: true });

export default function NotFound() {
  return <DesignPage html={pageSource("notFound")} where={page.file} />;
}
