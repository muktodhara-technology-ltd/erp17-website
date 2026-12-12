/* Blog pages in the new design, filled from the blogs API (src/lib/blogs-api.js). */
import { esc, escText, fill, readDesignFile } from "./markup";
import { metaRow, shareRow, sideCta, subBand } from "./content";
import { TILES, dateLong, dateShort, isoDate, minutesToRead, plain, readTime, slug, two } from "./text";

const blogRoute = (b) => `/blog/${b.id}/`;
const categoryLink = (b) => `/blog/?cat=${slug(b.category)}`;

function blogCard(b, { hide = false } = {}) {
  return `<article class="card" data-item data-cat="${slug(b.category)}"${hide ? " data-fhide" : ""} data-search="${escText(`${b.title} ${b.category}`.toLowerCase())}">
  <div class="cover"><img src="${esc(b.image)}" alt="" width="1200" height="675" loading="lazy"></div>
  <div class="card-b">
    <a class="kicker" href="${categoryLink(b)}">${escText(b.category)}</a>
    <h3><a href="${blogRoute(b)}">${escText(b.title)}</a></h3>
    <p>${escText(b.excerpt)}</p>
    ${metaRow(`{{i:cal}} <time datetime="${isoDate(b.date)}">${dateShort(b.date)}</time>`)}
  </div>
</article>`;
}

const EMPTY = `<div class="empty">
      <b>[[New posts are on the way||নতুন পোস্ট শিগগিরই আসছে]]</b>
      <p>[[Subscribe to the ERP17 Digest and we will send them to your inbox.||ERP17 ডাইজেস্ট সাবস্ক্রাইব করুন, নতুন পোস্ট ইনবক্সে পৌঁছে যাবে।]]</p>
      <a class="btn btn-soft" href="newsletter.html">[[See the newsletter||নিউজলেটার দেখুন]]</a>
    </div>`;

/** /blog/ — blogs are the API list (newest first). */
export function blogListPage(blogs) {
  let src = readDesignFile("pages", "blog.html");
  const posts = [...blogs].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!posts.length) {
    src = src
      .replace(/<div class="fbar">[\s\S]*?<\/form>\s*<\/div>/, "")
      .replace(' data-flist="9"', "");
    return fill(src, { "blog-pills": "", "blog-featured": EMPTY, "blog-grid": "", "sub-band": subBand("sb-page") }, "blog.html");
  }

  const cats = [];
  for (const p of posts) if (!cats.some((c) => slug(c) === slug(p.category))) cats.push(p.category);
  const pills = [
    '<button type="button" data-f="cat" data-v="all">[[All||সব]]</button>',
    ...cats.map((c) => `<button type="button" data-f="cat" data-v="${slug(c)}">${escText(c)}</button>`),
  ];

  const feat = posts[0];
  const featured = `<article class="card top-post" data-fdefault>
  <div class="cover"><img src="${esc(feat.image)}" alt="" width="1200" height="675"></div>
  <div class="card-b">
    <span class="flag">[[Featured||ফিচার্ড]]</span>
    <a class="kicker" href="${categoryLink(feat)}">${escText(feat.category)}</a>
    <h3><a href="${blogRoute(feat)}">${escText(feat.title)}</a></h3>
    <p>${escText(feat.excerpt)}</p>
    ${metaRow(`{{i:cal}} <time datetime="${isoDate(feat.date)}">${dateShort(feat.date)}</time>`)}
  </div>
</article>`;

  return fill(
    src,
    {
      "blog-pills": pills.join("\n"),
      "blog-featured": featured,
      "blog-grid": posts.map((p) => blogCard(p, { hide: p === feat })).join("\n"),
      "sub-band": subBand("sb-page"),
    },
    "blog.html",
  );
}

/* ---------------------------------------------------------------- article */
const paragraphs = (text) =>
  String(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escText(p).replace(/\n/g, "<br>")}</p>`)
    .join("\n");

/** Blog blocks (image / description / point / h2 / h3 / h4) → article HTML + table of contents. */
function renderBlocks(blog) {
  let skippedCover = false;
  let skippedExcerpt = false;
  let n = 0;
  const toc = [];
  const words = [];
  const html = blog.blocks
    .map((block) => {
      if (block.type === "image" && block.image_url) {
        if (!skippedCover && block.image_url === blog.image) {
          skippedCover = true;
          return "";
        }
        return `<figure><img src="${esc(block.image_url)}" alt="" loading="lazy"></figure>`;
      }
      if (block.type === "description" && block.body) {
        words.push(block.body);
        if (!skippedExcerpt && block.body === blog.excerpt) {
          skippedExcerpt = true;
          return "";
        }
        return paragraphs(block.body);
      }
      if (block.type === "point") {
        const points = Array.isArray(block.points) ? block.points.filter(Boolean) : [];
        words.push(block.point_title || "", ...points);
        return [
          block.point_title ? `<h3>${escText(block.point_title)}</h3>` : "",
          points.length ? `<ul class="check">${points.map((p) => `<li>${escText(p)}</li>`).join("")}</ul>` : "",
        ].join("\n");
      }
      if (block.type === "h2" && block.text) {
        n += 1;
        toc.push(`<a href="#s${n}">${escText(block.text)}</a>`);
        words.push(block.text);
        return `<h2 id="s${n}">${escText(block.text)}</h2>`;
      }
      if ((block.type === "h3" || block.type === "h4") && block.text) {
        words.push(block.text);
        return `<${block.type}>${escText(block.text)}</${block.type}>`;
      }
      return "";
    })
    .filter(Boolean)
    .join("\n");
  return { html, toc, minutes: minutesToRead(plain(words.join(" "))) };
}

/** /blog/<id>/ */
export function blogArticlePage(blog, allBlogs) {
  const { html, toc, minutes } = renderBlocks(blog);
  const route = blogRoute(blog);

  const others = allBlogs.filter((b) => b.id !== blog.id);
  const rel = [
    ...others.filter((b) => slug(b.category) === slug(blog.category)),
    ...others.filter((b) => slug(b.category) !== slug(blog.category)),
  ].slice(0, 3);

  const side = [];
  if (toc.length >= 2) {
    side.push(`<div class="side-card toc"><h3>[[On this page||এই পেজে]]</h3><nav aria-label="On this page">${toc.join("")}</nav></div>`);
  }
  side.push(sideCta());

  return `<section class="p-hero art-hero">
  ${TILES}
  <div class="wrap">
    <p class="crumb"><a href="index.html">[[Home||হোম]]</a> / <a href="blog.html">[[Blog||ব্লগ]]</a> / <a href="${categoryLink(blog)}">${escText(blog.category)}</a></p>
    <h1>${escText(blog.title)}</h1>
    ${blog.excerpt ? `<p class="lede">${escText(blog.excerpt)}</p>` : ""}
    <div class="art-meta"><span>{{i:user}} ${two("ERP17 Team", "ERP17 টিম")}</span><span>{{i:cal}} <time datetime="${isoDate(blog.date)}">${dateLong(blog.date)}</time></span><span>{{i:clock}} ${readTime(minutes)}</span></div>
  </div>
</section>

<section class="band">
  <div class="wrap art-wrap">
    <article class="article">
      <img class="art-cover" src="${esc(blog.image)}" alt="" width="1200" height="675">
      <div class="art-body">
${html}
      </div>
      ${shareRow(route, blog.title)}
    </article>
    <aside class="art-side">
      ${side.join("")}
    </aside>
  </div>
</section>
${rel.length ? `
<section class="band soft tight">
  <div class="wrap">
    <div class="sec-head"><div><h2>[[Keep reading||আরও পড়ুন]]</h2></div><a class="link-arrow" href="blog.html">[[All posts||সব পোস্ট]] {{i:arrow}}</a></div>
    <div class="cards">
${rel.map((b) => blogCard(b)).join("\n")}
    </div>
  </div>
</section>` : ""}
${subBand(`sb-blog-${blog.id}`)}`;
}
