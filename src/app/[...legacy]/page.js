import { notFound } from "next/navigation";
import DesignPage from "@/components/site/DesignPage";
import { LEGACY_REDIRECTS } from "@/lib/design/legacy";

/* Pages of the previous design that moved — see src/lib/design/legacy.js */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LEGACY_REDIRECTS).map((p) => ({ legacy: p.split("/") }));
}

export const metadata = {
  title: { absolute: "Page moved — ERP17" },
  robots: { index: false, follow: true },
};

export default async function LegacyRedirect({ params }) {
  const { legacy } = await params;
  const target = LEGACY_REDIRECTS[legacy.join("/")];
  if (!target) notFound();

  const html = `<section class="wrap nf">
  <b>{{i:arrow}}</b>
  <h1>[[This page has moved||পেজটি সরানো হয়েছে]]</h1>
  <p>[[Taking you to the new page…||নতুন পেজে নিয়ে যাওয়া হচ্ছে…]]</p>
  <div class="btns"><a class="btn btn-primary btn-lg" href="${target}">[[Continue||এগিয়ে যান]]</a></div>
</section>`;

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(target)});` }} />
      <DesignPage html={html} where="redirect" />
    </>
  );
}
