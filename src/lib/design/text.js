/* Bilingual text helpers (port of the design's src/content.py helpers). */

export const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const MONTHS_BN = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];

/** 2026 → ২০২৬ */
export const bn = (x) => String(x).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

/** [[en||bn]] */
export const two = (en, bnText) => `[[${en}||${bnText}]]`;

function parts(value) {
  if (!value) return null;
  const m = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return { y: +m[1], m: +m[2], d: +m[3] };
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

/** ISO yyyy-mm-dd for <time datetime>, or "" */
export function isoDate(value) {
  const p = parts(value);
  if (!p) return "";
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}

export function dateLong(value) {
  const p = parts(value);
  if (!p) return "";
  return two(`${p.d} ${MONTHS_EN[p.m - 1]} ${p.y}`, `${bn(p.d)} ${MONTHS_BN[p.m - 1]} ${bn(p.y)}`);
}

export function dateShort(value) {
  const p = parts(value);
  if (!p) return "";
  return two(`${p.d} ${MONTHS_EN[p.m - 1].slice(0, 3)} ${p.y}`, `${bn(p.d)} ${MONTHS_BN[p.m - 1]} ${bn(p.y)}`);
}

export function monthYear(value) {
  const p = parts(value);
  if (!p) return "";
  return two(`${MONTHS_EN[p.m - 1]} ${p.y}`, `${MONTHS_BN[p.m - 1]} ${bn(p.y)}`);
}

export function monthName(value) {
  const p = parts(value);
  if (!p) return "";
  return two(MONTHS_EN[p.m - 1], MONTHS_BN[p.m - 1]);
}

export function yearOf(value) {
  const p = parts(value);
  return p ? String(p.y) : "";
}

export const readTime = (n) => two(`${n} min read`, `পড়তে ${bn(n)} মিনিট`);

/** Reading time in minutes for plain text (≈200 words a minute, at least 1). */
export function minutesToRead(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const yes = (v) => ["yes", "true", "1", "হ্যাঁ"].includes(String(v ?? "").trim().toLowerCase());

/** "Human Resources & Payroll" → "human-resources-payroll" (stable filter values for API categories) */
export function slug(value) {
  return (
    String(value || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9ঀ-৿]+/g, "-")
      .replace(/^-+|-+$/g, "") || "general"
  );
}

/** Strip tags for search text / reading time. */
export function plain(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-z]+;|&#\d+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const TILES =
  '<div class="tiles" aria-hidden="true"><i></i><i class="g"></i><i></i><i class="o"></i><i></i>' +
  '<i class="g"></i><i class="o"></i><i></i><i class="g"></i><i class="d"></i><i></i><i></i><i></i>' +
  '<i class="g"></i><i></i><i></i><i class="o"></i><i class="g"></i></div>';

export const SAMPLE = '<span class="sample">[[Sample||নমুনা]]</span>';
