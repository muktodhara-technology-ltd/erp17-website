# ERP17 website

Next.js 15 static export (`npm run build` → `out/`) of the ERP17 website, in the bilingual
(English / বাংলা) ERP17 design.

```bash
npm run dev        # http://localhost:3000
npm run build      # static site in out/ (fetches blogs, educations and newsletters from the API)
npm run preview    # serve out/ on :3000
```

## How the pages are made

Every page is HTML in the design's own markup, rendered to static HTML at build time by
`src/components/site/DesignPage.js`. `public/assets/js/site.js` makes it interactive (language
switch, menus, filters, video popup, forms); the pricing page also loads `public/assets/js/pricing.js`.

| What | Where |
|---|---|
| Page text (home, products, about, pricing, contact, portfolio, policies, 404) | `src/design/pages/*.html` |
| Header, menus, footer, closing CTA | `src/lib/design/shell.js` |
| Case studies (portfolio) and written guides (education) | `src/design/content/cases/`, `src/design/content/learn/` |
| Clients, testimonials, video stories / education topics and "Start here" steps | `src/design/data/portfolio.json`, `education.json` |
| Page titles and descriptions | `src/lib/design/pages.js` |
| Prices, packages, add-ons | `public/assets/js/pricing.js` (data at the top) |
| Colours, fonts, layout | `src/app/globals.css` |
| Icons | `src/lib/design/icons.js` |
| Images | `public/assets/img/` |

Markup in the page files:

| Write | Result |
|---|---|
| `[[Free Demo\|\|ফ্রি ডেমো]]` | text in both languages |
| `{{i:crm}}` | icon |
| `{{ph:Your name\|\|আপনার নাম}}` / `{{aria:…}}` / `{{alt:…}}` | placeholder / aria-label / alt in both languages |
| `{{opt:demo\|Free demo\|\|ফ্রি ডেমো}}` | `<option>` in both languages |
| `href="pricing.html#crm"` | the design's file names; turned into this site's routes (`/pricing/#crm`) |

The first language for new visitors is `DEFAULT_LANG` in `src/lib/design/markup.js`;
`?lang=en` or `?lang=bn` on any URL sets it.

## APIs

| Page / form | API | Code |
|---|---|---|
| `/blog/`, `/blog/<id>/` | `GET /api/blogs`, `/api/blogs/<id>` | `src/lib/blogs-api.js` → `src/lib/design/blog.js` |
| `/education/` (videos) | `GET /api/educations` | `src/lib/educations-api.js` → `src/lib/design/education.js` |
| `/newsletter/`, `/newsletter/<slug>/` | `GET /api/newsletters`, `/api/newsletters/<id>` | `src/lib/newsletters.js` → `src/lib/design/newsletter.js` |
| Contact form; "Get free advice" on pricing | `POST /api/expert-sessions` | `public/assets/js/site.js`, `pricing.js` |
| Pricing order / package demo | `POST <leads host>/api/crm/website-leads` | `public/assets/js/pricing.js` |

Hosts and CRM ids come from `src/lib/api-config.js` (`NEXT_PUBLIC_API_BASE_URL`,
`NEXT_PUBLIC_WEBSITE_LEADS_API_BASE_URL`, `NEXT_PUBLIC_ERP17_ORGANIZATION_ID`, `…_COMPANY_ID`,
`…_BRANCH_ID`). API content is fetched at build time, so rebuild to publish new posts.
If a form cannot reach the API, the visitor gets a WhatsApp message with their details instead.

## Old URLs

Pages of the previous design (`/products/<module>/`, `/plans/`, `/get-quote/`, `/choose-apps/`,
`/devices/…`, `/core-hr/`) redirect to their new place: `src/lib/design/legacy.js` (static
redirect pages) and the matching 301 rules in `public/.htaccess`.
