/* Titles, descriptions and routes of the site's pages (from the design's src/build.py). */
import { readDesignFile } from "./markup";

export const PAGES = {
  index: {
    file: "index.html", cur: "home", route: "/", final: true,
    titleEn: "ERP17 — Cloud ERP for Bangladeshi Businesses", titleBn: "ERP17 — বাংলাদেশের ব্যবসার জন্য ক্লাউড ERP",
    desc: "ERP17 — cloud ERP for Bangladeshi businesses: CRM, HRM & payroll, accounts, inventory, VAT, POS and e-commerce on one platform. বাংলাদেশের ব্যবসার জন্য ক্লাউড ERP।",
  },
  product: {
    file: "product.html", cur: "product", route: "/products/", final: true,
    titleEn: "Products — ERP17", titleBn: "প্রোডাক্ট — ERP17",
    desc: "Every ERP17 module — CRM, HRM, Accounts, Inventory, VAT, POS, E-Commerce, club, gamezone and hotel software, free Business Email and SMS Portal.",
  },
  about: {
    file: "about.html", cur: "about", route: "/about-us/", final: true,
    titleEn: "About Us — ERP17", titleBn: "আমাদের সম্পর্কে — ERP17",
    desc: "ERP17 Cloud Solution is a product of Muktodhara Technology Limited, a software company with offices in Dhaka and Chattogram.",
  },
  pricing: {
    file: "pricing.html", cur: "pricing", route: "/pricing/", final: false, mainClass: "pg-pricing",
    titleEn: "Pricing — ERP17", titleBn: "প্রাইসিং — ERP17",
    desc: "ERP17 pricing — single modules from ৳1,000/month, Complete ERP from ৳5,000/month, free Business Email and SMS Portal. All prices exclude VAT.",
  },
  contact: {
    file: "contact.html", cur: "contact", route: "/contact/", final: false,
    titleEn: "Contact — ERP17", titleBn: "যোগাযোগ — ERP17",
    desc: "Book a free ERP17 demo or ask for a quote. Call or WhatsApp 01982-211000, or visit our Dhaka and Chattogram offices.",
  },
  portfolio: {
    file: "portfolio.html", cur: "portfolio", route: "/portfolio/", final: true,
    titleEn: "Portfolio — ERP17", titleBn: "পোর্টফোলিও — ERP17",
    desc: "Businesses that run on ERP17 — client logos, testimonials, video stories and case studies.",
  },
  blog: {
    file: "blog.html", cur: "blog", route: "/blog/", final: false,
    titleEn: "Blog — ERP17", titleBn: "ব্লগ — ERP17",
    desc: "The ERP17 blog — practical tips for running a business in Bangladesh, product news and customer stories.",
  },
  education: {
    file: "education.html", cur: "education", route: "/education/", final: false,
    titleEn: "Education — ERP17", titleBn: "এডুকেশন — ERP17",
    desc: "Learn ERP17 — video tutorials and step-by-step guides for CRM, HRM & payroll, accounts, VAT, POS and more.",
  },
  newsletter: {
    file: "newsletter.html", cur: "newsletter", route: "/newsletter/", final: false,
    titleEn: "Newsletter — The ERP17 Digest", titleBn: "নিউজলেটার — ERP17 ডাইজেস্ট",
    desc: "The ERP17 Digest — product updates and practical business tips from ERP17. Read past issues and subscribe.",
  },
  privacy: {
    file: "privacy.html", cur: "", route: "/privacy-policy/", final: false,
    titleEn: "Privacy Policy — ERP17", titleBn: "প্রাইভেসি পলিসি — ERP17",
    desc: "How ERP17 Cloud Solution collects, uses and protects personal information. ERP17-এর প্রাইভেসি পলিসি।",
  },
  terms: {
    file: "terms.html", cur: "", route: "/terms-condition/", final: false,
    titleEn: "Terms & Conditions — ERP17", titleBn: "শর্তাবলি — ERP17",
    desc: "Terms & Conditions for using the ERP17 website, software and mobile apps. ERP17 ব্যবহারের শর্তাবলি।",
  },
  refund: {
    file: "refund.html", cur: "", route: "/refund-policy/", final: false,
    titleEn: "Refund & Cancellation Policy — ERP17", titleBn: "রিফান্ড ও ক্যানসেলেশন পলিসি — ERP17",
    desc: "When you can cancel an ERP17 plan and get a refund. ERP17-এর রিফান্ড ও ক্যানসেলেশন পলিসি।",
  },
  notFound: {
    file: "404.html", cur: "", route: "/404/", final: false,
    titleEn: "Page not found — ERP17", titleBn: "পেজটি পাওয়া যায়নি — ERP17",
    desc: "Page not found — ERP17.",
  },
};

const OG_IMAGE = "/assets/img/og-image.png";

/** Next.js metadata for a page; the Bangla title goes in <meta name="title-bn"> for site.js. */
export function pageMetadata({ titleEn, titleBn, desc, route, noindex = false }) {
  return {
    title: { absolute: titleEn },
    description: desc,
    alternates: { canonical: route },
    openGraph: {
      type: "website",
      url: route,
      siteName: "ERP17 Cloud Solution",
      title: titleEn,
      description: desc,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: titleEn, description: desc, images: [OG_IMAGE] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    other: { "title-bn": titleBn },
  };
}

/** Source HTML of a static design page. */
export const pageSource = (key) => readDesignFile("pages", PAGES[key].file);
