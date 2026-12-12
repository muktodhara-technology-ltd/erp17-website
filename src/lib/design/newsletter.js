/* Newsletter pages in the new design ("The ERP17 Digest"), filled from the
   newsletters API (src/lib/newsletters.js). Port of nl_fragments() / issue_page()
   in the design's content.py. */
import { esc, escText, fill, readDesignFile } from "./markup";
import { subBand, subForm } from "./content";
import { isHtmlContent } from "@/lib/newsletters-core";
import { TILES, bn, dateLong, isoDate, monthName, monthYear, plain, slug, yearOf } from "./text";

/** "[Completed] Maintenance …" → "Maintenance …" (same as the old site) */
export const displayTitle = (title = "") => title.replace(/^(\[[^\]]+\]|\([^)]+\))\s*/i, "").trim() || title;

const issueRoute = (i) => `/newsletter/${i.slug}/`;

function shorten(text, max = 240) {
  const t = plain(text);
  if (t.length <= max) return t;
  return `${t.slice(0, t.lastIndexOf(" ", max) > 120 ? t.lastIndexOf(" ", max) : max).trim()}…`;
}

/** Shield CMS HTML from the design shorthand ([[ ]] || {{ }}) without touching its markup. */
const shield = (html) =>
  String(html)
    .replace(/\[\[/g, "&#91;&#91;")
    .replace(/\]\]/g, "&#93;&#93;")
    .replace(/\|\|/g, "&#124;&#124;")
    .replace(/\{\{/g, "&#123;&#123;");

/** Section headings of an issue (h2/h3), used for "In this issue". */
function headings(item) {
  const src = String(item.content || item.description || "");
  if (!isHtmlContent(src)) return [];
  return [...src.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)]
    .map((m) => plain(m[1]))
    .filter(Boolean)
    .slice(0, 6);
}

const topicPills = (item) => item.categories.map((c) => `<span>${escText(c)}</span>`).join("");

/** Issues sorted newest first, numbered oldest = 1 */
function number(items) {
  const list = [...items].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  list.forEach((item, i) => (item.no = list.length - i));
  return list;
}

/** /newsletter/ */
export function newsletterListPage(apiItems) {
  const issues = number(apiItems);
  const src = readDesignFile("pages", "newsletter.html");
  const forms = {
    "sub-form-hero": subForm("nl-hero"),
    "sub-form-foot": subForm("nl-foot"),
  };

  if (!issues.length) {
    return fill(
      src,
      {
        ...forms,
        "nl-mock": "",
        "nl-latest": `<div class="empty"><b>[[The first issue is on its way||প্রথম সংখ্যাটি শিগগিরই আসছে]]</b><p>[[Subscribe and it will come straight to your inbox.||সাবস্ক্রাইব করুন, সরাসরি ইনবক্সে পৌঁছে যাবে।]]</p></div>`,
        "nl-pills": "",
        "nl-archive": "",
      },
      "newsletter.html",
    );
  }

  const latest = issues[0];
  const hi = headings(latest);
  const mockRows = hi.slice(0, 3).map((t) => `<div class="mk-row"><span class="ic-tile">{{i:news}}</span><b>${escText(t)}</b></div>`).join("");
  const mock = `<div class="nl-mock" aria-hidden="true">
  <div class="mk-top"><img src="assets/img/erp17-logo.png" alt="" width="151" height="34"><span>${monthYear(latest.date)}</span></div>
  <div class="mk-body">
    <small>[[The ERP17 Digest||ERP17 ডাইজেস্ট]]</small>
    <h3>${escText(displayTitle(latest.title))}</h3>
    ${mockRows}
    <span class="mk-btn">[[Read the issue||সংখ্যাটি পড়ুন]]</span>
  </div>
</div>`;

  let right = "";
  if (hi.length) {
    right = `<div class="ic-right">
    <h4>[[In this issue||এই সংখ্যায়]]</h4>
    <ul>${hi.map((t) => `<li><span class="ic-tile">{{i:news}}</span><span>${escText(t)}</span></li>`).join("")}</ul>
  </div>`;
  } else if (latest.image) {
    right = `<div class="ic-right ic-photo"><img src="${esc(latest.image)}" alt="" loading="lazy"></div>`;
  }
  const latestCard = `<article class="issue-card${right ? "" : " solo"}">
  <div class="ic-left">
    <span class="flag">[[Latest issue||সর্বশেষ সংখ্যা]]</span>
    ${latest.date ? `<p class="ic-date">{{i:cal}} <time datetime="${isoDate(latest.date)}">${dateLong(latest.date)}</time></p>` : ""}
    <h3>${escText(displayTitle(latest.title))}</h3>
    <p>${escText(shorten(latest.excerpt))}</p>
    <div class="mods">${topicPills(latest)}</div>
    <a class="btn btn-primary" href="${issueRoute(latest)}">[[Read this issue||এই সংখ্যাটি পড়ুন]] {{i:arrow}}</a>
  </div>
  ${right}
</article>`;

  const topics = [];
  for (const i of issues) for (const c of i.categories) if (!topics.some((t) => slug(t) === slug(c))) topics.push(c);
  const pills = [
    '<button type="button" data-f="topic" data-v="all">[[All topics||সব বিষয়]]</button>',
    ...topics.map((t) => `<button type="button" data-f="topic" data-v="${slug(t)}">${escText(t)}</button>`),
  ];
  const years = [...new Set(issues.map((i) => yearOf(i.date)).filter(Boolean))];
  if (years.length > 1) {
    pills.push('<span class="pill-sep" aria-hidden="true"></span>');
    pills.push('<button type="button" data-f="yr" data-v="all">[[All years||সব বছর]]</button>');
    pills.push(...years.map((y) => `<button type="button" data-f="yr" data-v="${y}">[[${y}||${bn(y)}]]</button>`));
  }

  const groups = (years.length ? years : [""]).map((y) => {
    const rows = issues
      .filter((i) => yearOf(i.date) === y)
      .map(
        (i) => `<a class="arch-item" href="${issueRoute(i)}" data-item data-topic="${i.categories.map(slug).join(" ")}" data-yr="${y}">
  <span class="arch-m"><b>${monthName(i.date) || "&nbsp;"}</b><small>[[Issue ${i.no}||সংখ্যা ${bn(i.no)}]]</small></span>
  <span class="arch-t"><b>${escText(displayTitle(i.title))}</b><span>${escText(shorten(i.excerpt, 180))}</span><span class="mods">${topicPills(i)}</span></span>
  <span class="arch-go">{{i:arrow}}</span>
</a>`,
      );
    return `<section class="arch-year" data-fsection>${y ? `<h3>[[${y}||${bn(y)}]]</h3>` : ""}\n${rows.join("\n")}\n</section>`;
  });

  return fill(
    src,
    { ...forms, "nl-mock": mock, "nl-latest": latestCard, "nl-pills": pills.join("\n"), "nl-archive": groups.join("\n") },
    "newsletter.html",
  );
}

/** Body of one issue: CMS HTML as written, or plain text split into paragraphs. */
function issueBody(item) {
  const content = item.content || item.description || "";
  const image = item.image ? `<figure class="nl-fig"><img src="${esc(item.image)}" alt="" loading="lazy"></figure>` : "";
  const text = isHtmlContent(content)
    ? shield(content)
    : String(content)
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${escText(p).replace(/\n/g, "<br>")}</p>`)
        .join("\n");
  return `${image}<div class="nl-html">\n${text}\n</div>`;
}

/** /newsletter/<slug>/ */
export function newsletterIssuePage(item, allItems) {
  const issues = number(allItems);
  const idx = issues.findIndex((i) => i.id === item.id);
  const no = idx >= 0 ? issues[idx].no : null;
  const newer = idx > 0 ? issues[idx - 1] : null;
  const older = idx >= 0 && idx + 1 < issues.length ? issues[idx + 1] : null;
  const title = displayTitle(item.title);

  const nav = [
    older
      ? `<a class="prev" href="${issueRoute(older)}">{{i:arrow}}<span><small>[[Previous issue||আগের সংখ্যা]]</small><b>${monthYear(older.date) || escText(displayTitle(older.title))}</b></span></a>`
      : "<span></span>",
    '<a class="all" href="newsletter.html#archive">[[All issues||সব সংখ্যা]]</a>',
    newer
      ? `<a class="next" href="${issueRoute(newer)}"><span><small>[[Next issue||পরের সংখ্যা]]</small><b>${monthYear(newer.date) || escText(displayTitle(newer.title))}</b></span>{{i:arrow}}</a>`
      : "<span></span>",
  ];

  const meta = [
    no ? `<span>{{i:send}} [[Issue ${no}||সংখ্যা ${bn(no)}]]</span>` : "",
    item.date ? `<span>{{i:cal}} <time datetime="${isoDate(item.date)}">${dateLong(item.date)}</time></span>` : "",
    item.categories.length ? `<span>{{i:tag}} ${item.categories.map(escText).join(", ")}</span>` : "",
  ].join("");

  return `<section class="p-hero">
  ${TILES}
  <div class="wrap">
    <p class="crumb"><a href="index.html">[[Home||হোম]]</a> / <a href="newsletter.html">[[Newsletter||নিউজলেটার]]</a>${item.date ? ` / ${monthYear(item.date)}` : ""}</p>
    <h1>${escText(title)}</h1>
    ${item.excerpt ? `<p class="lede">${escText(shorten(item.excerpt, 260))}</p>` : ""}
    <div class="art-meta">${meta}</div>
  </div>
</section>

<section class="band soft">
  <div class="wrap">
    <article class="nl-issue">
      <header class="nl-top"><img src="assets/img/erp17-logo.png" alt="ERP17" width="151" height="34"><span>[[The ERP17 Digest||ERP17 ডাইজেস্ট]]${item.date ? `<b>${monthYear(item.date)}</b>` : ""}</span></header>
      <div class="nl-body">
${issueBody(item)}
      </div>
      <footer class="nl-foot">[[You are reading the web version of the ERP17 Digest, the newsletter of ERP17 Cloud Solution.||আপনি ERP17 ডাইজেস্টের ওয়েব সংস্করণ পড়ছেন। এটি ERP17 Cloud Solution-এর নিউজলেটার।]]</footer>
    </article>
    <nav class="issue-nav" {{aria:Issues||সংখ্যাগুলো}}>${nav.join("")}</nav>
  </div>
</section>
${subBand(`sb-nl-${item.id}`)}`;
}

