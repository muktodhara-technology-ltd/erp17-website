/* Education page in the new design: tutorial videos from the educations API
   (src/lib/educations-api.js) together with the written step-by-step guides
   in src/design/content/learn. Port of edu_fragments() in the design's content.py. */
import { esc, escText, fill, readDesignFile } from "./markup";
import { loadContent, metaRow, staticCard, subBand } from "./content";
import { bn, dateShort, isoDate, slug, two } from "./text";

/* API categories are free text ("POS", "HRM", …); these words place them in the
   design's topics (src/design/data/education.json). Anything else becomes its own topic. */
const ALIASES = {
  start: ["start", "getting started", "general", "overview", "introduction", "basics", "setup"],
  crm: ["crm", "clienthub", "client hub", "sales", "lead", "leads"],
  hrm: ["hrm", "hr", "payroll", "attendance", "leave", "hrm & payroll", "hr & payroll", "employee"],
  acc: ["accounts", "account", "accounting", "inventory", "accounts & inventory", "finance", "stock"],
  vat: ["vat", "mushak", "tax", "taxease"],
  pos: ["pos", "point of sale", "restaurant", "retail", "kds"],
  shop: ["e-commerce", "ecommerce", "shop", "online shop", "website"],
  apps: ["apps", "app", "mobile", "mobile app", "mobile apps"],
  comm: ["email", "sms", "email & sms", "notify", "business email", "sms portal"],
};

/* Cover for a video without a YouTube thumbnail, by topic */
const THUMBS = {
  start: "tour", crm: "crm-lead", hrm: "payroll", acc: "vouchers", vat: "vat-invoice",
  pos: "pos-sale", shop: "shop", apps: "ess-app", comm: "sms",
};

function topicOf(category, cats) {
  const key = String(category || "").trim().toLowerCase();
  if (!key) return "start";
  for (const [id, words] of Object.entries(ALIASES)) {
    if (cats[id] && (words.includes(key) || key === cats[id].en.toLowerCase())) return id;
  }
  return `x-${slug(category)}`;
}

function videoCard(v, cat) {
  const thumb = v.youtubeId
    ? `https://i.ytimg.com/vi/${encodeURIComponent(v.youtubeId)}/hqdefault.jpg`
    : `/assets/img/videos/${THUMBS[v.topic] || "tour"}.svg`;
  const badge = v.youtubeId ? "" : `<span class="dur soon">${two("Coming soon", "শিগগিরই আসছে")}</span>`;
  return `<article class="card vcard" data-item data-cat="${v.topic}" data-type="video" data-search="${escText(`${v.title} ${v.category}`.toLowerCase())}">
  <div class="cover"><img src="${esc(thumb)}" alt="" width="1280" height="720" loading="lazy"><span class="play" aria-hidden="true"><i>{{i:play}}</i></span>${badge}</div>
  <div class="card-b">
    <span class="kicker">${cat}</span>
    <h3><button type="button" data-video="${esc(v.youtubeId || "")}" data-ten="${esc(v.title)}" data-tbn="${esc(v.title)}">${escText(v.title)}</button></h3>
    ${metaRow(`{{i:video}} ${two("Video", "ভিডিও")}`, v.date ? `{{i:cal}} <time datetime="${isoDate(v.date)}">${dateShort(v.date)}</time>` : "")}
  </div>
</article>`;
}

/** /education/ */
export function educationPage(apiVideos) {
  const { learn, edu, eduCats } = loadContent();

  // topics: the design's own, then any new ones the API brings
  const topics = edu.categories.map((c) => ({ id: c.id, icon: c.icon, label: `[[${c.en}||${c.bn}]]`, count: 0 }));
  const videos = apiVideos.map((v) => ({ ...v, topic: topicOf(v.category, eduCats) }));
  for (const v of videos) {
    if (!topics.some((t) => t.id === v.topic)) {
      topics.push({ id: v.topic, icon: "grad", label: escText(v.category), count: 0 });
    }
  }
  const topic = Object.fromEntries(topics.map((t) => [t.id, t]));
  videos.forEach((v) => (topic[v.topic].count += 1));
  learn.forEach((a) => (topic[a.category].count += 1));

  const tiles = topics
    .filter((t) => t.count > 0)
    .map(
      (t) => `<button type="button" class="cat-tile" data-f="cat" data-v="${t.id}" data-fscroll>` +
        `<span class="ic-tile">{{i:${t.icon}}}</span><span><b>${t.label}</b>` +
        `<small>[[${t.count} ${t.count === 1 ? "lesson" : "lessons"}||${bn(t.count)}টি লেসন]]</small></span></button>`,
    );

  // "Start here": the tour step plays the first getting-started video, if there is one
  const tour = videos.find((v) => v.topic === "start" && v.youtubeId);
  const steps = edu.path.map((st) => {
    const extra = st.video && tour
      ? ` data-video="${esc(tour.youtubeId)}" data-ten="${esc(tour.title)}" data-tbn="${esc(tour.title)}"`
      : "";
    return `<li><b>[[${st.title_en}||${st.title_bn}]]</b><span>[[${st.text_en}||${st.text_bn}]]</span>` +
      `<a href="${st.href}"${extra}>[[${st.link_en}||${st.link_bn}]] {{i:arrow}}</a></li>`;
  });

  const popular = edu.popular
    .map((p) => `<button type="button" data-fq="${esc(p.q)}">[[${p.en}||${p.bn}]]</button>`)
    .join("");

  // videos and guides together: topic order first, videos before guides, newest first
  const order = topics.map((t) => t.id);
  const items = [
    ...videos.map((v) => [order.indexOf(v.topic), 0, videoCard(v, topic[v.topic].label)]),
    ...learn.map((a) => [order.indexOf(a.category), 1, staticCard(a, eduCats)]),
  ].sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  return fill(
    readDesignFile("pages", "education.html"),
    {
      "edu-tiles": tiles.join("\n"),
      "edu-path": steps.join("\n"),
      "edu-popular": popular,
      "edu-grid": items.map((i) => i[2]).join("\n"),
      "edu-total": String(items.length),
      "edu-total-bn": bn(items.length),
      "sub-band": subBand("sb-page"),
    },
    "education.html",
  );
}
