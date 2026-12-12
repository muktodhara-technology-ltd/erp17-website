/* =====================================================================
   Static written content of the design — case studies (portfolio) and
   step-by-step guides (education) — plus the building blocks shared with
   the API-driven pages (cards, subscribe forms, share row).
   Port of the design's src/content.py.

   Files:  src/design/content/cases/<slug>.html  →  /portfolio/<slug>/
           src/design/content/learn/<slug>.html  →  /education/<slug>/
   Each file: "--- key: value ---" front matter, then the text;
   English after <!--en-->, Bangla after <!--bn-->.
   ===================================================================== */
import fs from "node:fs";
import path from "node:path";
import { esc, readDesignJson } from "./markup";
import { SAMPLE, TILES, dateLong, dateShort, readTime, two, yes } from "./text";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://erp17.com";
const CONTENT_DIR = path.join(process.cwd(), "src", "design", "content");

/* ---------------------------------------------------------------- loading */
function parseFile(file, folder) {
  const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const where = `src/design/content/${folder}/${path.basename(file)}`;
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${where}: missing --- front matter ---`);
  const item = { slug: path.basename(file, ".html"), where };
  for (const line of m[1].split("\n")) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i < 0) throw new Error(`${where}: "${line}" is not key: value`);
    item[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  item.body = m[2].trim();
  return item;
}

function need(item, ...keys) {
  const miss = keys.filter((k) => !item[k]);
  if (miss.length) throw new Error(`${item.where}: missing ${miss.join(", ")}`);
}

function loadFolder(folder) {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".html"))
    .sort()
    .map((f) => parseFile(path.join(dir, f), folder));
}

const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date));

let cache = null;
export function loadContent() {
  if (cache) return cache;
  const edu = readDesignJson("education.json");
  const eduCats = Object.fromEntries(edu.categories.map((c) => [c.id, c]));

  const cases = loadFolder("cases").map((c) => {
    need(c, "title_en", "title_bn", "excerpt_en", "excerpt_bn", "industry_en", "industry_bn",
      "client_en", "client_bn", "highlight_en", "highlight_bn", "date", "read", "cover", "modules");
    return {
      ...c,
      kind: "case",
      href: `case-${c.slug}.html`,
      mods: c.modules.split(",").map((s) => s.trim()).filter(Boolean),
    };
  });

  const learn = loadFolder("learn").map((a) => {
    need(a, "title_en", "title_bn", "excerpt_en", "excerpt_bn", "category", "date", "read", "cover");
    if (!eduCats[a.category]) {
      throw new Error(`${a.where}: category "${a.category}" is not in education.json (${Object.keys(eduCats).join(", ")})`);
    }
    return { ...a, kind: "learn", href: `learn-${a.slug}.html` };
  });

  cases.sort(byDateDesc);
  learn.sort(byDateDesc);
  cache = { cases, learn, edu, eduCats };
  return cache;
}

/* ---------------------------------------------------------------- small parts */
export const metaRow = (...parts) =>
  `<div class="meta">${parts.filter(Boolean).map((p) => `<span>${p}</span>`).join("")}</div>`;

const searchWords = (...words) => esc(words.filter(Boolean).join(" ").toLowerCase());

/** Card for a guide (education) or case study. */
export function staticCard(x, eduCats) {
  if (x.kind === "learn") {
    const c = eduCats[x.category];
    return `<article class="card" data-item data-cat="${x.category}" data-type="guide" data-search="${searchWords(x.keywords)}">
  <div class="cover"><img src="${x.cover}" alt="" width="1200" height="675" loading="lazy"></div>
  <div class="card-b">
    <span class="kicker">[[${c.en}||${c.bn}]]</span>
    <h3><a href="${x.href}">[[${x.title_en}||${x.title_bn}]]</a></h3>
    <p>[[${x.excerpt_en}||${x.excerpt_bn}]]</p>
    ${metaRow(`{{i:book}} ${two("Guide", "গাইড")}`, `{{i:clock}} ${readTime(x.read)}`)}
  </div>
</article>`;
  }
  return `<article class="card">
  <div class="cover"><img src="${x.cover}" alt="" width="1200" height="675" loading="lazy">${yes(x.demo) ? SAMPLE : ""}</div>
  <div class="card-b">
    <span class="kicker">[[${x.industry_en}||${x.industry_bn}]]</span>
    <h3><a href="${x.href}">[[${x.title_en}||${x.title_bn}]]</a></h3>
    <p>[[${x.excerpt_en}||${x.excerpt_bn}]]</p>
    ${metaRow(`{{i:cal}} <time datetime="${x.date}">${dateShort(x.date)}</time>`, `{{i:clock}} ${readTime(x.read)}`)}
  </div>
</article>`;
}

/** Newsletter subscribe form (site.js handles form[data-subscribe]). */
export const subForm = (pid, extraCls = "") => `<form class="sub-form ${extraCls}" data-subscribe novalidate>
  <div class="sub-row">
    <label class="sr" for="${pid}-email">[[Email address||ইমেইল ঠিকানা]]</label>
    <input id="${pid}-email" name="email" type="email" autocomplete="email" required {{ph:Your work email||আপনার ইমেইল}}>
    <button class="btn btn-primary" type="submit">[[Subscribe||সাবস্ক্রাইব]]</button>
  </div>
  <fieldset class="ed">
    <legend>[[Edition||সংস্করণ]]</legend>
    <label><input type="radio" name="edition" value="en"> English</label>
    <label><input type="radio" name="edition" value="bn"> বাংলা</label>
  </fieldset>
  <p class="form-msg" role="status" hidden></p>
</form>`;

export const subBand = (pid) => `<section class="wrap" style="padding-block:8px 72px">
  <div class="sub-band">
    <div class="sb-text">
      <span class="ic-tile">{{i:send}}</span>
      <div>
        <h2>[[Get the ERP17 Digest||ERP17 ডাইজেস্ট পড়ুন]]</h2>
        <p>[[One email a month with product updates and practical tips for running a business in Bangladesh.||মাসে একটি ইমেইল: প্রোডাক্টের আপডেট আর বাংলাদেশে ব্যবসা চালানোর কাজের টিপস।]] <a href="newsletter.html">[[See past issues||আগের সংখ্যাগুলো দেখুন]]</a></p>
      </div>
    </div>
    ${subForm(pid, "on-dark")}
  </div>
</section>`;

/** Share links; `route` is the page's path on this site, e.g. "/blog/12/". */
export function shareRow(route, titleEn) {
  const url = `${SITE_URL}${route}`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titleEn);
  return `<div class="share">
  <span class="lbl">[[Share||শেয়ার করুন]]</span>
  <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener">{{i:fb}}<span class="sr">Facebook</span></a>
  <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener">{{i:li}}<span class="sr">LinkedIn</span></a>
  <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener">{{i:wa}}<span class="sr">WhatsApp</span></a>
  <button type="button" data-copy="${esc(url)}">{{i:link}}<span class="sr">[[Copy link||লিংক কপি করুন]]</span></button>
</div>`;
}

export const sideCta = () => `<div class="side-card side-cta"><h3>[[See ERP17 with your own data||নিজের ডেটায় ERP17 দেখুন]]</h3>
  <p>[[Book a free demo. Single modules start at ৳1,000 a month.||ফ্রি ডেমো বুক করুন। একক মডিউল মাসে ৳১,০০০ থেকে।]]</p>
  <a class="btn btn-primary btn-block" href="contact.html?topic=demo#form">[[Book a Free Demo||ফ্রি ডেমো বুক করুন]]</a></div>`;

/* ---------------------------------------------------------------- article pages (guides & case studies) */
function splitLangs(item) {
  const body = item.body;
  if (!body.includes("<!--en-->") || !body.includes("<!--bn-->")) {
    throw new Error(`${item.where}: the text needs both <!--en--> and <!--bn-->`);
  }
  const [pre, rest] = [body.slice(0, body.indexOf("<!--en-->")), body.slice(body.indexOf("<!--en-->") + 9)];
  const [en, bnPart] = [rest.slice(0, rest.indexOf("<!--bn-->")), rest.slice(rest.indexOf("<!--bn-->") + 9)];
  const out = [];
  const toc = [];
  for (const [lang, part] of [["en", en], ["bn", bnPart]]) {
    let n = 0;
    const heads = [];
    let html = part.trim().replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
      n += 1;
      heads.push([`${lang}-s${n}`, inner.replace(/<[^>]+>/g, "")]);
      return `<h2 id="${lang}-s${n}">${inner}</h2>`;
    });
    // wide tables scroll inside themselves on mobile, not the whole page
    html = html.replace(/(<table\b[\s\S]*?<\/table>)/g, '<div class="tbl">$1</div>');
    out.push(`<div class="art-body" lang="${lang}">\n${html}\n</div>`);
    toc.push([lang, heads.map(([id, t]) => `<a href="#${id}">${t}</a>`).join(""), heads.length]);
  }
  return { pre: pre.trim(), body: out.join("\n"), toc };
}

function related(x, all) {
  const pool = x.kind === "learn" ? all.learn : all.cases;
  const same = pool.filter((y) => y !== x && y.category === x.category);
  const rest = pool.filter((y) => y !== x && y.category !== x.category);
  return [...same, ...rest].slice(0, 3);
}

/** Full page body for a guide or case study. */
export function articlePage(x) {
  const all = loadContent();
  const { pre, body, toc } = splitLangs(x);
  let section, catLink, cat, meta, relTitle, relLink;
  if (x.kind === "learn") {
    cat = all.eduCats[x.category];
    section = ["education.html", "Education", "এডুকেশন"];
    catLink = `education.html?cat=${x.category}`;
    meta = [
      `{{i:book}} ${two("Step-by-step guide", "ধাপে ধাপে গাইড")}`,
      `{{i:cal}} ${two("Updated", "হালনাগাদ")} <time datetime="${x.date}">${dateLong(x.date)}</time>`,
      `{{i:clock}} ${readTime(x.read)}`,
    ];
    relTitle = two("More guides", "আরও গাইড");
    relLink = ["education.html", two("All lessons", "সব লেসন")];
  } else {
    cat = { en: "Case studies", bn: "কেস স্টাডি" };
    section = ["portfolio.html", "Portfolio", "পোর্টফোলিও"];
    catLink = "portfolio.html#cases";
    meta = [
      `{{i:case}} [[${x.industry_en}||${x.industry_bn}]]`,
      `{{i:cal}} <time datetime="${x.date}">${dateLong(x.date)}</time>`,
      `{{i:clock}} ${readTime(x.read)}`,
    ];
    relTitle = two("More customer stories", "আরও গ্রাহকের গল্প");
    relLink = ["portfolio.html", two("Back to Portfolio", "পোর্টফোলিওতে ফিরুন")];
  }

  const note =
    x.kind === "case" && yes(x.demo)
      ? '<p class="demo-note">{{i:flag}}<span>[[Sample case study: the client, figures and quote are placeholders. ' +
        "Replace them with a real client story before publishing.||নমুনা কেস স্টাডি: ক্লায়েন্ট, সংখ্যা ও উক্তি সবই উদাহরণ। " +
        "প্রকাশের আগে আসল ক্লায়েন্টের গল্প দিয়ে বদলে দিন।]]</span></p>"
      : "";

  const side = [];
  if (toc.some(([, , n]) => n >= 2)) {
    const navs = toc
      .map(([l, links]) => `<nav lang="${l}" aria-label="${l === "en" ? "On this page" : "এই পেজে"}">${links}</nav>`)
      .join("");
    side.push(`<div class="side-card toc"><h3>[[On this page||এই পেজে]]</h3>${navs}</div>`);
  }
  if (x.kind === "case") {
    const mods = x.mods.map((m) => `<span>${m}</span>`).join("");
    side.push(`<div class="side-card glance"><h3>[[At a glance||এক নজরে]]</h3>
  <dl><dt>[[Client||ক্লায়েন্ট]]</dt><dd>[[${x.client_en}||${x.client_bn}]]</dd>
  <dt>[[Industry||ইন্ডাস্ট্রি]]</dt><dd>[[${x.industry_en}||${x.industry_bn}]]</dd>
  <dt>[[Modules used||ব্যবহৃত মডিউল]]</dt><dd class="mods">${mods}</dd></dl></div>`);
  }
  if (x.kind === "learn") {
    side.push(`<div class="side-card"><h3>[[Stuck on a step?||কোনো ধাপে আটকে গেছেন?]]</h3>
  <p>[[Our support team answers in Bangla and English.||আমাদের সাপোর্ট টিম বাংলা ও ইংরেজিতে উত্তর দেয়।]]</p>
  <a href="https://wa.me/8801982211000" target="_blank" rel="noopener">[[WhatsApp 01982-211000||WhatsApp ০১৯৮২-২১১০০০]]</a>
  <a href="contact.html?topic=support#form">[[Send a support request||সাপোর্টের অনুরোধ পাঠান]]</a></div>`);
  }
  side.push(sideCta());

  const route = x.kind === "learn" ? `/education/${x.slug}/` : `/portfolio/${x.slug}/`;
  const rel = related(x, all).map((y) => staticCard(y, all.eduCats)).join("\n");
  const band = x.kind === "learn" ? subBand(`sb-${x.slug}`) : "";
  return `<section class="p-hero art-hero">
  ${TILES}
  <div class="wrap">
    <p class="crumb"><a href="index.html">[[Home||হোম]]</a> / <a href="${section[0]}">[[${section[1]}||${section[2]}]]</a> / <a href="${catLink}">[[${cat.en}||${cat.bn}]]</a></p>
    <h1>[[${x.title_en}||${x.title_bn}]]</h1>
    <p class="lede">[[${x.excerpt_en}||${x.excerpt_bn}]]</p>
    <div class="art-meta">${meta.map((m) => `<span>${m}</span>`).join("")}</div>
  </div>
</section>

<section class="band">
  <div class="wrap art-wrap">
    <article class="article">
      ${note}
      <img class="art-cover" src="${x.cover}" alt="" width="1200" height="675">
      ${pre}
${body}
      ${shareRow(route, x.title_en)}
    </article>
    <aside class="art-side">
      ${side.join("")}
    </aside>
  </div>
</section>
${rel ? `
<section class="band soft tight">
  <div class="wrap">
    <div class="sec-head"><div><h2>${relTitle}</h2></div><a class="link-arrow" href="${relLink[0]}">${relLink[1]} {{i:arrow}}</a></div>
    <div class="cards">
${rel}
    </div>
  </div>
</section>` : ""}
${band}`;
}

