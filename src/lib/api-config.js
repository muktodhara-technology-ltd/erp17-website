const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_LIVE_API_BASE_URL ||
  "https://service.erp17.com";
const API_PREFIX = `${API_BASE_URL}/api`;

/** Get a Quote / website leads only — separate from main API host */
const WEBSITE_LEADS_API_BASE_URL =
  process.env.NEXT_PUBLIC_WEBSITE_LEADS_API_BASE_URL ||
  "https://api.erp17.com";
const WEBSITE_LEADS_API_PREFIX = `${WEBSITE_LEADS_API_BASE_URL}/api`;

export function buildApiUrl(path = "") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_PREFIX}${normalizedPath}`;
}

export function buildWebsiteLeadsApiUrl(path = "") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${WEBSITE_LEADS_API_PREFIX}${normalizedPath}`;
}

/**
 * Endpoints and CRM ids used by the browser scripts in public/assets/js
 * (contact form → expert sessions, pricing order/demo form → CRM website leads).
 * Written into the page as window.ERP17_API by app/layout.js.
 */
export const browserApiConfig = {
  expertSessionsUrl: buildApiUrl("/expert-sessions"),
  websiteLeadsUrl: buildWebsiteLeadsApiUrl("/crm/website-leads"),
  organizationId:
    process.env.NEXT_PUBLIC_ERP17_ORGANIZATION_ID ||
    "4afeebf7-5427-4753-8ee3-2c9b2b3c2658",
  companyId: process.env.NEXT_PUBLIC_ERP17_COMPANY_ID || "",
  branchId: process.env.NEXT_PUBLIC_ERP17_BRANCH_ID || "",
};

export const apiConfig = {
  baseUrl: API_BASE_URL,
  apiPrefix: API_PREFIX,
  websiteLeadsBaseUrl: WEBSITE_LEADS_API_BASE_URL,
  websiteLeadsApiPrefix: WEBSITE_LEADS_API_PREFIX,
};
