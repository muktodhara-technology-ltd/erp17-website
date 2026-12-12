import Script from "next/script";
import "./globals.css";
import { ICON_SPRITE } from "@/lib/design/icons";
import { DEFAULT_LANG } from "@/lib/design/markup";
import { browserApiConfig } from "@/lib/api-config";

const FB_PIXEL_ID = "1740860900389081";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://erp17.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "ERP17 — Cloud ERP for Bangladeshi Businesses",
  description:
    "ERP17 — cloud ERP for Bangladeshi businesses: CRM, HRM & payroll, accounts, inventory, VAT, POS and e-commerce on one platform.",
  applicationName: "ERP17",
  icons: {
    icon: [{ url: "/assets/img/favicon.png", type: "image/png" }],
    apple: [{ url: "/assets/img/apple-touch-icon.png" }],
  },
  openGraph: {
    type: "website",
    siteName: "ERP17 Cloud Solution",
    images: ["/assets/img/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#2d7a00",
};

/* The visitor's saved language (or ?lang=en|bn) is applied before the page paints,
   so both languages never flash together. site.js does the switching afterwards. */
const LANG_BOOT = `(function(){try{var q=new URLSearchParams(location.search).get('lang');var l=q||localStorage.getItem('erp17-lang');if(q)localStorage.setItem('erp17-lang',q);if(l==='en'||l==='bn'){document.documentElement.setAttribute('data-lang',l);document.documentElement.lang=l;}}catch(e){}})();`;

/* API endpoints for the contact and pricing forms (see src/lib/api-config.js) */
const API_BOOT = `window.ERP17_API=${JSON.stringify(browserApiConfig)};`;

const FB_PIXEL = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${FB_PIXEL_ID}');fbq('track','PageView');`;

export default function RootLayout({ children }) {
  return (
    <html lang={DEFAULT_LANG} data-lang={DEFAULT_LANG} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT + API_BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Saira:wght@300;400;500;600;700&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
        />
        <Script id="fb-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: FB_PIXEL }} />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </head>
      <body suppressHydrationWarning>
        <svg
          width="0"
          height="0"
          style={{ position: "absolute" }}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ICON_SPRITE }}
        />
        {children}
        <Script src="/assets/js/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
