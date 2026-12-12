/* Old URLs of the previous website design → where that content lives now.
   app/[...legacy]/page.js turns each into a small redirect page (static export has no
   server redirects); public/.htaccess sends the same paths with a 301 on Apache. */

const PRODUCT_ANCHORS = {
  accounts: "accounts",
  "attendance-management": "hrm",
  crm: "crm",
  "digital-notice-board": "hrm",
  distribution: "accounts",
  ecommerce: "ecommerce",
  "employee-management": "hrm",
  "employee-tracking": "hrm",
  "expense-management": "accounts",
  "face-recognition": "hardware",
  gamezone: "gamezone",
  "geo-fencing": "hrm",
  "hotel-booking": "hotel",
  hrm: "hrm",
  inventory: "inventory",
  invoicing: "accounts",
  "leaves-management": "hrm",
  notifications: "sms",
  payroll: "hrm",
  "point-of-sale": "pos",
  restaurant: "pos",
  security: "hrm",
  "shift-management": "hrm",
  "task-management": "hrm",
  "tax-management": "vat",
};

const DEVICE_SLUGS = [
  "tipsoi-tc-03-exit-reader", "tipsoi-rfid-card-reader", "tipsoi-tf-80",
  "tipsoi-fastface-5-lite", "tipsoi-fastface-5", "tipsoi-fastface-5-pro", "tipsoi-fastface-5-pro-fp",
  "tipsoi-fastface-7-lite", "tipsoi-fastface-8", "tipsoi-fastface-8-lite",
  "tipsoi-fastface-go-lite", "tipsoi-fastface-go",
  "tipsoi-prompt-p40", "tipsoi-prompt-p310", "tipsoi-prompt-p205",
];

export const LEGACY_REDIRECTS = {
  plans: "/pricing/#erp",
  "get-quote": "/contact/?topic=quote#form",
  "choose-apps": "/pricing/",
  "core-hr": "/products/#hrm",
  devices: "/products/#hardware",
  "devices/hardware": "/products/#hardware",
  ...Object.fromEntries(Object.entries(PRODUCT_ANCHORS).map(([k, a]) => [`products/${k}`, `/products/#${a}`])),
  ...Object.fromEntries(DEVICE_SLUGS.map((s) => [`devices/hardware/${s}`, "/products/#hardware"])),
  ...Object.fromEntries(DEVICE_SLUGS.map((s) => [`devices/${s}`, "/products/#hardware"])),
};
