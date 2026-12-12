/* Portfolio page fragments from src/design/data/portfolio.json and the case studies
   (port of pf_fragments() in the design's src/content.py). */
import fs from "node:fs";
import path from "node:path";
import { esc, readDesignJson } from "./markup";
import { loadContent } from "./content";
import { SAMPLE, two, yes } from "./text";

/** Pixel size of a PNG / JPEG / GIF / WebP / SVG in public/ (reserves the logo's space). */
function imgSize(rel) {
  const file = path.join(process.cwd(), "public", rel);
  if (!fs.existsSync(file)) throw new Error(`Image not found: public/${rel}`);
  const b = fs.readFileSync(file);
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return [b.readUInt32BE(16), b.readUInt32BE(20)];
  }
  if (b.toString("ascii", 0, 3) === "GIF") return [b.readUInt16LE(6), b.readUInt16LE(8)];
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const kind = b.toString("ascii", 12, 16);
    if (kind === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") {
      const v = b.readUInt32LE(21);
      return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1];
    }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i += 1; continue; }
      const m = b[i + 1];
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(m)) {
        return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      }
      if (m === 0xff) i += 1;
      else if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) i += 2;
      else i += 2 + b.readUInt16BE(i + 2);
    }
  }
  if (file.toLowerCase().endsWith(".svg")) {
    const m = b.toString("utf8", 0, 2000).match(/viewBox="[\d.-]+[ ,]+[\d.-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/);
    if (m) return [Math.round(+m[1]), Math.round(+m[2])];
  }
  return null;
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .filter((w) => /^\p{L}/u.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/** Video card (portfolio "story" style); also used by the education page for API videos. */
export function storyVideoCard(v) {
  const yt = String(v.youtube || "").trim();
  const soon = two("Coming soon", "শিগগিরই আসছে");
  const badge = yt && v.duration ? `<span class="dur">${v.duration}</span>` : `<span class="dur soon">${soon}</span>`;
  return `<article class="card vcard" data-kind="story">
  <div class="cover"><img src="${v.thumb}" alt="" width="1280" height="720" loading="lazy"><span class="play" aria-hidden="true"><i>{{i:play}}</i></span>${badge}${v.demo ? SAMPLE : ""}</div>
  <div class="card-b">
    <span class="kicker">[[${v.client_en}||${v.client_bn}]]</span>
    <h3><button type="button" data-video="${esc(yt)}" data-ten="${esc(v.title_en)}" data-tbn="${esc(v.title_bn)}">[[${v.title_en}||${v.title_bn}]]</button></h3>
    <p>[[${v.desc_en}||${v.desc_bn}]]</p>
  </div>
</article>`;
}

export function portfolioFragments() {
  const pf = readDesignJson("portfolio.json");
  const { cases } = loadContent();

  const logos = pf.clients.map((cl) => {
    if (cl.logo) {
      const alt = esc(cl.name || "Client");
      const wh = imgSize(cl.logo);
      const dims = wh ? ` width="${wh[0]}" height="${wh[1]}"` : "";
      return `<div class="${cl.dark ? "logo-tile dark" : "logo-tile"}" title="${alt}"><img src="${cl.logo}" alt="${alt}"${dims} loading="lazy"></div>`;
    }
    return `<div class="logo-tile ph"><span class="ic-tile">{{i:${cl.icon || "case"}}}</span><b>[[Client logo||ক্লায়েন্টের লোগো]]</b><small>[[${cl.industry_en}||${cl.industry_bn}]]</small></div>`;
  });

  const person = (t) => {
    const nameEn = t.name_en || "Client name";
    let av;
    if (t.photo) av = `<img class="avatar" src="${t.photo}" alt="" width="48" height="48" loading="lazy">`;
    else if (t.demo || !t.name_en) av = `<span class="avatar">{{i:${t.icon || "user"}}}</span>`;
    else av = `<span class="avatar">${initials(nameEn)}</span>`;
    return `<figcaption class="who">${av}<span><b>[[${nameEn}||${t.name_bn || "ক্লায়েন্টের নাম"}]]</b><small>[[${t.role_en}||${t.role_bn}]]</small></span></figcaption>`;
  };

  const featured = pf.testimonials.find((t) => t.featured);
  const quote = featured
    ? `<figure class="tq-big">
  ${featured.demo ? SAMPLE : ""}
  <span class="q">{{i:quote}}</span>
  <div>
    <blockquote>[[${featured.quote_en}||${featured.quote_bn}]]</blockquote>
    ${person(featured)}
  </div>
</figure>`
    : "";

  const testimonials = pf.testimonials
    .filter((t) => t !== featured)
    .map(
      (t) => `<figure class="t-card">
  ${t.demo ? SAMPLE : ""}
  <span class="q">{{i:quote}}</span>
  <blockquote>[[${t.quote_en}||${t.quote_bn}]]</blockquote>
  <div class="mods">${(t.modules || []).map((m) => `<span>${m}</span>`).join("")}</div>
  ${person(t)}
</figure>`,
    );

  const caseCards = cases.map(
    (x) => `<article class="card case-card">
  <div class="cover"><img src="${x.cover}" alt="" width="1200" height="675" loading="lazy">${yes(x.demo) ? SAMPLE : ""}</div>
  <div class="card-b">
    <span class="kicker">[[${x.industry_en}||${x.industry_bn}]]</span>
    <h3><a href="${x.href}">[[${x.title_en}||${x.title_bn}]]</a></h3>
    <p class="hl">[[${x.highlight_en}||${x.highlight_bn}]]</p>
    <div class="mods">${x.mods.map((m) => `<span>${m}</span>`).join("")}</div>
    <span class="link-arrow">[[Read the case study||কেস স্টাডি পড়ুন]] {{i:arrow}}</span>
  </div>
</article>`,
  );

  return {
    "pf-logos": logos.join("\n"),
    "pf-quote": quote,
    "pf-testimonials": testimonials.join("\n"),
    "pf-videos": pf.videos.map(storyVideoCard).join("\n"),
    "pf-cases": caseCards.join("\n"),
  };
}

