/* Header, menus, footer and closing CTA shared by every page — port of the design's src/partials.py.
   Each function returns design shorthand; DesignPage runs it through render(). */

const MEGA_ITEMS = [
  // [anchor, icon, EN name, BN name, EN line, BN line]
  ["crm", "crm", "CRM", "CRM", "Leads, follow-ups & sales pipeline", "লিড, ফলো-আপ ও সেলস পাইপলাইন"],
  ["hrm", "hr", "HRM & Payroll", "HRM ও পেরোল", "Attendance, leave, salary & pay slips", "হাজিরা, ছুটি, বেতন ও পে-স্লিপ"],
  ["accounts", "acc", "Accounts & Inventory", "Accounts ও Inventory", "Ledger to P&L, stock in every location", "লেজার থেকে লাভ-ক্ষতি, সব লোকেশনের স্টক"],
  ["vat", "vat", "VAT", "VAT", "Mushak reports and VAT records", "মূসক রিপোর্ট ও VAT হিসাব"],
  ["pos", "pos", "Point of Sale", "Point of Sale", "Retail & restaurant billing", "রিটেইল ও রেস্টুরেন্ট বিলিং"],
  ["ecommerce", "shop", "E-Commerce", "E-Commerce", "Online shop synced with your stock", "স্টকের সাথে যুক্ত অনলাইন শপ"],
];
const MEGA_ITEMS_2 = [
  ["club", "club", "Club Management", "Club Management", "Members, F&B and accounts", "সদস্য, F&B ও হিসাব"],
  ["gamezone", "game", "Gamezone", "Gamezone", "Sessions, tickets & machine cards", "সেশন, টিকিট ও মেশিন কার্ড"],
  ["hotel", "hotel", "Hotel & Resort Booking", "হোটেল ও রিসোর্ট বুকিং", "Rooms, check-in & billing", "রুম, চেক-ইন ও বিলিং"],
  ["email", "mail", "Business Email — Free", "Business Email — ফ্রি", "Email on your own domain", "নিজের ডোমেইনে অফিসিয়াল ইমেইল"],
  ["sms", "sms", "SMS Portal — Free", "SMS Portal — ফ্রি", "Send SMS from the web", "ওয়েব থেকে SMS পাঠান"],
  ["apps", "mobile", "Mobile Apps", "মোবাইল অ্যাপ", "Employee, admin & customer apps", "কর্মী, অ্যাডমিন ও কাস্টমার অ্যাপ"],
];
const RES_ITEMS = [
  // [page, cur, icon, EN name, BN name, EN line, BN line]
  ["portfolio.html", "portfolio", "case", "Portfolio", "পোর্টফোলিও", "Clients, testimonials & case studies", "ক্লায়েন্ট, মতামত ও কেস স্টাডি"],
  ["blog.html", "blog", "news", "Blog", "ব্লগ", "Business tips, product news & stories", "ব্যবসার টিপস, প্রোডাক্টের খবর ও গল্প"],
  ["education.html", "education", "grad", "Education", "এডুকেশন", "Video tutorials & step-by-step guides", "ভিডিও টিউটোরিয়াল ও ধাপে ধাপে গাইড"],
  ["newsletter.html", "newsletter", "send", "Newsletter", "নিউজলেটার", "The ERP17 Digest, once a month", "ERP17 ডাইজেস্ট, মাসে একবার"],
];
const RES_CUR = new Set(RES_ITEMS.map((r) => r[1]));

const megaLinks = (items) =>
  items
    .map(
      ([a, ic, en, bn, le, lb]) =>
        `<a href="product.html#${a}"><span class="ic-tile">{{i:${ic}}}</span>` +
        `<span><b>[[${en}||${bn}]]</b><small>[[${le}||${lb}]]</small></span></a>`,
    )
    .join("\n");

export const skipLink = () => "[[Skip to content||মূল অংশে যান]]";

/** Inner HTML of <header class="site-head">. `cur` = which menu item to highlight. */
export function headerInner(cur = "") {
  const c = (p) => (cur === p ? ' aria-current="page"' : "");
  const mobTile = ([a, ic, en, bn]) =>
    `        <a href="product.html#${a}"><span class="ic-tile">{{i:${ic}}}</span><span>[[${en}||${bn}]]</span></a>`;
  const mobLinks = (items) => items.map(mobTile).join("\n");
  const resLinks = RES_ITEMS.map(
    ([pg, k, ic, en, bn, le, lb]) =>
      `          <a href="${pg}"${c(k)}><span class="ic-tile">{{i:${ic}}}</span>` +
      `<span><b>[[${en}||${bn}]]</b><small>[[${le}||${lb}]]</small></span></a>`,
  ).join("\n");
  const resMob = RES_ITEMS.map(
    ([pg, k, ic, en, bn, le, lb]) =>
      `        <a href="${pg}"${c(k)}><span class="ic-tile">{{i:${ic}}}</span>` +
      `<span><b>[[${en}||${bn}]]</b><small>[[${le}||${lb}]]</small></span></a>`,
  ).join("\n");

  return `
  <div class="wrap">
    <a class="brand" href="index.html"><img src="assets/img/erp17-logo.png" alt="ERP17" width="151" height="34"></a>
    <nav class="menu" {{aria:Main menu||প্রধান মেনু}}>
      <a href="index.html"${c("home")}>[[Home||হোম]]</a>
      <div class="dd">
        <button type="button" aria-expanded="false" aria-controls="mega"${cur === "product" ? ' class="cur"' : ""}>[[Products||প্রোডাক্ট]] {{i:chev}}</button>
        <div class="mega" id="mega">
          <h6>[[Business modules||বিজনেস মডিউল]]</h6>
${megaLinks(MEGA_ITEMS)}
          <h6>[[Industry solutions & communication||ইন্ডাস্ট্রি সলিউশন ও কমিউনিকেশন]]</h6>
${megaLinks(MEGA_ITEMS_2)}
          <div class="foot"><span>[[Need several modules? Complete ERP starts at ৳5,000/month.||অনেকগুলো মডিউল লাগবে? Complete ERP ৳৫,০০০/মাস থেকে।]]</span><a href="pricing.html#erp">[[Compare ERP plans||ERP প্ল্যান তুলনা করুন]]</a></div>
        </div>
      </div>
      <a href="about.html"${c("about")}>[[About Us||আমাদের সম্পর্কে]]</a>
      <a href="pricing.html"${c("pricing")}>[[Pricing||প্রাইসিং]]</a>
      <div class="dd">
        <button type="button" aria-expanded="false" aria-controls="res-menu"${RES_CUR.has(cur) ? ' class="cur"' : ""}>[[Resources||রিসোর্স]] {{i:chev}}</button>
        <div class="mega sm" id="res-menu">
${resLinks}
        </div>
      </div>
      <a href="contact.html"${c("contact")}>[[Contact||যোগাযোগ]]</a>
    </nav>
    <div class="head-cta">
      <div class="lang" role="group" aria-label="Language / ভাষা"><button type="button" data-set-lang="en" aria-pressed="true">EN</button><button type="button" data-set-lang="bn" aria-pressed="false">বাংলা</button></div>
      <a class="btn btn-primary" href="contact.html?topic=demo#form">[[Free Demo||ফ্রি ডেমো]]</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="m-menu" {{aria:Open menu||মেনু খুলুন}}><svg class="i" aria-hidden="true"><use href="#i-menu"></use></svg></button>
    </div>
  </div>
  <nav class="m-menu" id="m-menu" {{aria:Mobile menu||মোবাইল মেনু}}>
    <div class="m-panel">
      <div class="m-list">
        <a class="m-link" href="index.html"${c("home")}>[[Home||হোম]]</a>
        <details class="m-group"${cur === "product" ? " open" : ""}>
          <summary class="m-link${cur === "product" ? " cur" : ""}">[[Products||প্রোডাক্ট]] {{i:chev}}</summary>
          <div class="m-sub">
            <h6>[[Business modules||বিজনেস মডিউল]]</h6>
            <div class="m-grid">
${mobLinks(MEGA_ITEMS)}
            </div>
            <h6>[[Industry solutions & communication||ইন্ডাস্ট্রি সলিউশন ও কমিউনিকেশন]]</h6>
            <div class="m-grid">
${mobLinks(MEGA_ITEMS_2)}
            </div>
            <a class="m-more" href="pricing.html#erp">[[Compare ERP plans||ERP প্ল্যান তুলনা করুন]] {{i:arrow}}</a>
          </div>
        </details>
        <a class="m-link" href="about.html"${c("about")}>[[About Us||আমাদের সম্পর্কে]]</a>
        <a class="m-link" href="pricing.html"${c("pricing")}>[[Pricing||প্রাইসিং]]</a>
        <details class="m-group"${RES_CUR.has(cur) ? " open" : ""}>
          <summary class="m-link${RES_CUR.has(cur) ? " cur" : ""}">[[Resources||রিসোর্স]] {{i:chev}}</summary>
          <div class="m-sub m-res">
${resMob}
          </div>
        </details>
        <a class="m-link" href="contact.html"${c("contact")}>[[Contact||যোগাযোগ]]</a>
      </div>
      <div class="m-foot">
        <a class="btn btn-primary" href="contact.html?topic=demo#form">[[Book a Free Demo||ফ্রি ডেমো বুক করুন]]</a>
        <div class="m-quick">
          <a href="tel:+8801982211000">{{i:phone}} <span lang="en">01982-211000</span><span lang="bn">০১৯৮২-২১১০০০</span></a>
          <a href="https://wa.me/8801982211000" target="_blank" rel="noopener">{{i:wa}} WhatsApp</a>
        </div>
      </div>
    </div>
  </nav>`;
}

export const finalCta = () => `<section class="wrap" style="padding-block:8px 72px">
  <div class="final">
    <div>
      <h2>[[Ready to simplify your operations?||কাজ সহজ করতে প্রস্তুত?]]</h2>
      <p>[[Book a free demo and see how ERP17 fits your business.||ফ্রি ডেমো বুক করুন — দেখে নিন ERP17 আপনার ব্যবসায় কীভাবে কাজে লাগে।]]</p>
    </div>
    <div class="btns">
      <a class="btn btn-primary btn-lg" href="contact.html?topic=demo#form">[[Book a Free Demo||ফ্রি ডেমো বুক করুন]]</a>
      <a class="btn btn-outline btn-lg" href="tel:+8801982211000">{{i:phone}} <span lang="en">01982-211000</span><span lang="bn">০১৯৮২-২১১০০০</span></a>
    </div>
  </div>
</section>`;

/** Inner HTML of <footer class="site-foot">. */
export const footerInner = () => `
  <div class="wrap f-top">
    <div class="f-brand">
      <img src="assets/img/erp17-logo.png" alt="ERP17" width="151" height="34">
      <p class="tagline">[[Smarter Business. Hassle-Free Life.||স্মার্ট ব্যবসা, ঝামেলামুক্ত জীবন।]]</p>
      <p>[[Cloud ERP for Bangladeshi businesses — accounts, HR, inventory, VAT, sales and more on one platform.||বাংলাদেশের ব্যবসার জন্য ক্লাউড ERP — হিসাব, HR, স্টক, VAT, বিক্রিসহ সব এক প্ল্যাটফর্মে।]]</p>
      <div class="social">
        <a href="https://www.facebook.com/muktodharalimited" target="_blank" rel="noopener" aria-label="Facebook">{{i:fb}}</a>
        <a href="https://wa.me/8801982211000" target="_blank" rel="noopener" aria-label="WhatsApp">{{i:wa}}</a>
      </div>
    </div>
    <div class="f-col">
      <h4>[[Products||প্রোডাক্ট]]</h4>
      <ul>
        <li><a href="product.html#crm">CRM</a></li>
        <li><a href="product.html#hrm">[[HRM & Payroll||HRM ও পেরোল]]</a></li>
        <li><a href="product.html#accounts">[[Accounts & Inventory||Accounts ও Inventory]]</a></li>
        <li><a href="product.html#vat">VAT</a></li>
        <li><a href="product.html#pos">Point of Sale</a></li>
        <li><a href="product.html#ecommerce">E-Commerce</a></li>
        <li><a href="pricing.html#erp">Complete ERP</a></li>
      </ul>
    </div>
    <div class="f-col">
      <h4>[[Company||প্রতিষ্ঠান]]</h4>
      <ul>
        <li><a href="about.html">[[About Us||আমাদের সম্পর্কে]]</a></li>
        <li><a href="pricing.html">[[Pricing||প্রাইসিং]]</a></li>
        <li><a href="contact.html">[[Contact||যোগাযোগ]]</a></li>
        <li><a href="contact.html?topic=demo#form">[[Free Demo||ফ্রি ডেমো]]</a></li>
      </ul>
    </div>
    <div class="f-col">
      <h4>[[Resources||রিসোর্স]]</h4>
      <ul>
        <li><a href="portfolio.html">[[Portfolio||পোর্টফোলিও]]</a></li>
        <li><a href="blog.html">[[Blog||ব্লগ]]</a></li>
        <li><a href="education.html">[[Education||এডুকেশন]]</a></li>
        <li><a href="newsletter.html">[[Newsletter||নিউজলেটার]]</a></li>
      </ul>
    </div>
    <div class="f-col">
      <h4>[[Contact||যোগাযোগ]]</h4>
      <ul>
        <li><a href="tel:+8801982211000"><span lang="en">+880 1982-211000</span><span lang="bn">+৮৮০ ১৯৮২-২১১০০০</span></a></li>
        <li><a href="tel:+8801752711277"><span lang="en">+880 1752-711277</span><span lang="bn">+৮৮০ ১৭৫২-৭১১২৭৭</span></a></li>
        <li><a href="mailto:info@erp17.com">info@erp17.com</a></li>
        <li><address>[[Dhaka: House #10, Road #7, Block C, Banasree, Rampura, Dhaka-1219||ঢাকা: বাড়ি #১০, রোড #৭, ব্লক সি, বনশ্রী, রামপুরা, ঢাকা-১২১৯]]</address></li>
        <li><address>[[Chattogram: House #13, Road #03, Lane #05, Block K, Halishahar, Chattogram||চট্টগ্রাম: বাড়ি #১৩, রোড #০৩, লেন #০৫, ব্লক কে, হালিশহর, চট্টগ্রাম]]</address></li>
      </ul>
    </div>
  </div>
  <div class="wrap f-trust">
    <div class="grp">
      <span class="lbl">A Product Of</span>
      <a class="badge-slot has-logo" href="https://muktodharaltd.com/" target="_blank" rel="noopener"><img src="assets/img/muktodhara-logo.png" alt="Muktodhara Technology Limited" width="171" height="26"></a>
    </div>
    <div class="grp">
      <span class="lbl">[[Member of||সদস্য]]</span>
      <span class="badge-slot" data-logo="basis">{{i:shield}} BASIS</span>
      <span class="badge-slot" data-logo="ecab">{{i:shield}} e-CAB</span>
    </div>
  </div>
  <div class="wrap f-pay">
    <span class="lbl">[[Secure payment by||নিরাপদ পেমেন্ট]]</span>
    <span class="badge-slot" data-logo="sslcommerz">{{i:shield}} SSLCOMMERZ</span>
    <div class="pay-tiles">
      <img src="assets/img/pay/bkash.png" alt="bKash" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/rocket.png" alt="Rocket" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/dbbl-nexus.png" alt="DBBL Nexus" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/amex.png" alt="American Express" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/city-touch.png" alt="City Touch" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/brac-bank.png" alt="BRAC Bank" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/bank-asia.png" alt="Bank Asia" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/islami-bank.png" alt="Islami Bank Bangladesh" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/mcash.png" alt="Islami Bank M Cash" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/mtb.png" alt="MTB" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/mycash.png" alt="MYCash" width="36" height="36" loading="lazy">
      <img src="assets/img/pay/ific.png" alt="IFIC Bank" width="36" height="36" loading="lazy">
    </div>
  </div>
  <div class="wrap f-bottom">
    <span><span lang="en">© <span data-year>2026</span> ERP17 Cloud Solution. All rights reserved.</span><span lang="bn">© <span data-year>২০২৬</span> ERP17 Cloud Solution। সর্বস্বত্ব সংরক্ষিত।</span></span>
    <nav class="f-legal" {{aria:Policies||নীতিমালা}}>
      <a href="privacy.html">[[Privacy Policy||প্রাইভেসি পলিসি]]</a>
      <a href="terms.html">[[Terms & Conditions||শর্তাবলি]]</a>
      <a href="refund.html">[[Refund & Cancellation||রিফান্ড ও ক্যানসেলেশন]]</a>
    </nav>
  </div>`;

/** Inner HTML of the floating WhatsApp button <a class="wa">. */
export const whatsappInner = () => "{{i:wa}}<span>[[Chat on WhatsApp||WhatsApp-এ কথা বলুন]]</span>";
