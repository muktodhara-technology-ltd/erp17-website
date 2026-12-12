import { render } from "@/lib/design/markup";
import { finalCta, footerInner, headerInner, skipLink, whatsappInner } from "@/lib/design/shell";

/**
 * One page of the site in the ERP17 design: header, <main>, footer and the WhatsApp button.
 * `html` is design markup (see src/lib/design/markup.js). The markup is rendered to static HTML
 * at build time; public/assets/js/site.js (loaded in the root layout) makes it interactive.
 */
export default function DesignPage({ cur = "", html, final = false, mainClassName, where = "page" }) {
  const main = render(final ? `${html}\n${finalCta()}` : html, where);
  return (
    <>
      <a className="skip" href="#main" dangerouslySetInnerHTML={{ __html: render(skipLink(), "skip-link") }} />
      <header className="site-head" dangerouslySetInnerHTML={{ __html: render(headerInner(cur), "header") }} />
      <main id="main" className={mainClassName} dangerouslySetInnerHTML={{ __html: main }} />
      <footer className="site-foot" dangerouslySetInnerHTML={{ __html: render(footerInner(), "footer") }} />
      <a
        className="wa"
        href="https://wa.me/8801982211000"
        target="_blank"
        rel="noopener"
        dangerouslySetInnerHTML={{ __html: render(whatsappInner(), "whatsapp") }}
      />
    </>
  );
}
