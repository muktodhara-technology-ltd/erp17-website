/* =====================================================================
   ERP17 design markup — JS port of the new design's src/build.py `expand()`.

   Page sources (src/design/pages/*.html) and the templates in this folder use
   the design's shorthand:
     [[English||বাংলা]]            two-language text (site.js shows one)
     {{i:crm}}                      icon from src/lib/design/icons.js
     {{aria:English||বাংলা}}        aria-label in both languages
     {{ph:English||বাংলা}}          placeholder in both languages
     {{alt:English||বাংলা}}         image alt in both languages
     {{opt:value|English||বাংলা}}   <option> in both languages
   Links keep the design's file names (pricing.html#crm, contact.html?topic=demo#form …);
   rewriteLinks() turns them into this site's routes.
   ===================================================================== */
import fs from "node:fs";
import path from "node:path";

/** First language a new visitor sees ("en" or "bn"). Keep in step with the boot script in app/layout.js. */
export const DEFAULT_LANG = "en";

const pick = (en, bn) => (DEFAULT_LANG === "bn" ? bn : en);
const quot = (s) => String(s).replace(/"/g, "&quot;");

/* ---------------------------------------------------------------- escaping */
export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escape text that comes from an API so it can never be read as design shorthand. */
export function escText(value) {
  return esc(value)
    .replace(/\[\[/g, "&#91;&#91;")
    .replace(/\]\]/g, "&#93;&#93;")
    .replace(/\|\|/g, "&#124;&#124;")
    .replace(/\{\{/g, "&#123;&#123;");
}

/* ---------------------------------------------------------------- expand */
export function expand(html, where = "page") {
  let out = html.replace(
    /\{\{i:([a-z0-9-]+)\}\}/g,
    '<svg class="i" aria-hidden="true"><use href="#i-$1"></use></svg>',
  );
  // <option> cannot hold <span>, so site.js swaps its text from data-en / data-bn
  out = out.replace(
    /\{\{opt:([a-z0-9_-]*)\|(.+?)\|\|(.+?)\}\}/g,
    (_, v, en, bn) =>
      `<option value="${v}" data-en="${quot(en)}" data-bn="${quot(bn)}">${pick(en, bn)}</option>`,
  );
  for (const [kind, attr] of [
    ["aria", "aria-label"],
    ["ph", "placeholder"],
    ["alt", "alt"],
  ]) {
    out = out.replace(
      new RegExp(`\\{\\{${kind}:(.+?)\\|\\|(.+?)\\}\\}`, "g"),
      (_, en, bn) =>
        `${attr}="${quot(pick(en, bn))}" data-${kind}-en="${quot(en)}" data-${kind}-bn="${quot(bn)}"`,
    );
  }
  out = out.replace(/\[\[([\s\S]+?)\|\|([\s\S]+?)\]\]/g, (m, en, bn) => {
    for (const part of [en, bn]) {
      if (part.includes("[[") || part.includes("]]") || part.includes("||")) {
        throw new Error(`${where}: malformed [[..||..]] — ${m.slice(0, 80)}`);
      }
    }
    return `<span lang="en">${en}</span><span lang="bn">${bn}</span>`;
  });

  const left = out.match(/\[\[|\]\]|\{\{\w+:/);
  if (left) {
    const i = left.index;
    throw new Error(
      `${where}: unexpanded design shorthand near …${out.slice(Math.max(0, i - 60), i + 60)}…`,
    );
  }
  return out;
}

/* ---------------------------------------------------------------- routes */
const ROUTES = {
  index: "/",
  product: "/products/",
  about: "/about-us/",
  pricing: "/pricing/",
  contact: "/contact/",
  portfolio: "/portfolio/",
  blog: "/blog/",
  education: "/education/",
  newsletter: "/newsletter/",
  privacy: "/privacy-policy/",
  terms: "/terms-condition/",
  refund: "/refund-policy/",
};

/** Route for a design file name without ".html" (e.g. "pricing", "case-retail-chain"). */
export function routeFor(name) {
  if (ROUTES[name]) return ROUTES[name];
  let m;
  if ((m = name.match(/^case-(.+)$/))) return `/portfolio/${m[1]}/`;
  if ((m = name.match(/^learn-(.+)$/))) return `/education/${m[1]}/`;
  // the design's sample blog posts and newsletter issues are replaced by the API
  if (name.startsWith("blog-")) return "/blog/";
  if (name.startsWith("newsletter-")) return "/newsletter/";
  return null;
}

export function rewriteLinks(html) {
  return html
    .replace(
      /\b(href|data-copy)="([a-z0-9-]+)\.html((?:[?#][^"]*)?)"/g,
      (m, attr, name, rest) => {
        const route = routeFor(name);
        return route ? `${attr}="${route}${rest}"` : m;
      },
    )
    .replace(/\b(src|href|srcset|data-[a-z-]+)="assets\//g, '$1="/assets/')
    .replace(/url\((['"]?)assets\//g, "url($1/assets/");
}

/* ---------------------------------------------------------------- partner logos */
const LOGOS = { basis: "BASIS", ecab: "e-CAB", sslcommerz: "SSLCOMMERZ" };
const IMG_DIR = path.join(process.cwd(), "public", "assets", "img");
let logoFiles = null;

/** Like build.py badges(): a basis-/ecab-/sslcommerz-logo.* in public/assets/img replaces the text badge. */
function badges(html) {
  if (!logoFiles) {
    logoFiles = {};
    const files = fs.existsSync(IMG_DIR) ? fs.readdirSync(IMG_DIR) : [];
    for (const key of Object.keys(LOGOS)) {
      const found = files.find((f) =>
        new RegExp(`^${key}-logo\\.(png|svg|jpe?g|webp)$`, "i").test(f),
      );
      if (found) logoFiles[key] = found;
    }
  }
  let out = html;
  for (const [key, alt] of Object.entries(LOGOS)) {
    if (!logoFiles[key]) continue;
    out = out.replace(
      new RegExp(`<span class="badge-slot" data-logo="${key}">[\\s\\S]*?</span>`, "g"),
      `<span class="badge-slot has-logo" data-logo="${key}"><img src="/assets/img/${logoFiles[key]}" alt="${alt}" height="30"></span>`,
    );
  }
  return out;
}

/** Full pipeline for any design HTML: shorthand → HTML, design links → routes, partner logos. */
export function render(html, where) {
  return badges(rewriteLinks(expand(html, where)));
}

/* ---------------------------------------------------------------- source files */
const DESIGN_DIR = path.join(process.cwd(), "src", "design");

export function readDesignFile(...parts) {
  return fs.readFileSync(path.join(DESIGN_DIR, ...parts), "utf8").replace(/\r\n/g, "\n");
}

export function readDesignJson(name) {
  return JSON.parse(readDesignFile("data", name));
}

/** Fill <!--@name--> placeholders (content.py fill()). */
export function fill(src, frags, where) {
  return src.replace(/<!--@([\w-]+)-->/g, (_, key) => {
    if (!(key in frags)) throw new Error(`${where}: no fragment named <!--@${key}-->`);
    return frags[key];
  });
}
