/* =====================================================================
   ERP17 প্রাইসিং পেজ — দুই ভাষা (বাংলা / English)

   দাম বদলাতে শুধু নিচের ডেটা অংশে সংখ্যা বদলান — পুরো পেজ (এক নজরে বোর্ড,
   কার্ড, তুলনা টেবিল, অর্ডার পপআপ) নিজে থেকে আপডেট হবে।
   প্রতিটি লেখা { bn:'বাংলা', en:'English' } আকারে; দুটোই বদলাতে হবে।

   সরাসরি লিংক: /pricing/#crm , #hr , #accounts , #vat , #pos , #email , #sms ,
                #club , #gamezone , #ecom , #erp , #addons , #glance
   বিলিং ঠিক করে দিতে: ?billing=monthly | half | annual     ভাষা: ?lang=en | bn
   উদাহরণ (Facebook বিজ্ঞাপন): erp17.com/pricing/?billing=monthly#crm
   ফর্মের endpoint ও WhatsApp নম্বর: assets/js/site.js-এর SITE অংশে।
   ===================================================================== */
/* site.js (Lang, SITE, postForm) আগে চালু হতে হবে — নিচে দেখুন */
function erp17Pricing() {
'use strict';

const CONFIG = {
  // Self-serve প্ল্যানের রেজিস্ট্রেশন/পেমেন্ট পেজ। ফাঁকা রাখলে অর্ডারের সারাংশসহ ফর্ম খুলবে।
  // লিংকের শেষে ?plan=crm&billing=monthly&addons=...&modules=...&total=... যোগ হয়ে যাবে।
  signupUrl: '',
  defaultBilling: 'monthly'   // monthly · half · annual
};

/* বিলিং: f = কত মাসের দাম নেওয়া হয়, months = কত মাস ব্যবহার */
const PERIODS = {
  monthly: { f: 1,   months: 1,  per: { bn: '/মাস',   en: '/month' },    label: { bn: 'মাসিক',  en: 'monthly' } },
  half:    { f: 5.5, months: 6,  per: { bn: '/৬ মাস', en: '/6 months' }, label: { bn: '৬ মাস',  en: '6-monthly' } },
  annual:  { f: 10,  months: 12, per: { bn: '/বছর',  en: '/year' },     label: { bn: 'বার্ষিক', en: 'yearly' } }
};

/* =====================================================================
   প্যাকেজ — দাম সব মাসিক (৳)। ৬ মাস = × ৫.৫, বার্ষিক = × ১০ নিজে থেকে হিসাব হয়।
   m: 0 হলে "ফ্রি" দেখাবে। impl = এককালীন ইমপ্লিমেন্টেশন।
   implHalf = বার্ষিক অগ্রিমে ইমপ্লিমেন্টেশনে ৫০% ছাড়। self = অনলাইনে নিজে চালু করা যায়।
   icon = assets/js/site.js-এর আইকনের নাম।
   ===================================================================== */
const SOLUTIONS = [
  { id: 'crm', icon: 'crm', name: 'CRM',
    tagline: { bn: 'লিড, ফলো-আপ ও সেলস পাইপলাইন', en: 'Leads, follow-ups & sales pipeline' },
    ideal: { bn: 'সেলস টিম, এজেন্সি, ট্রেডিং ও সার্ভিস ব্যবসা', en: 'Sales teams, agencies, trading and service businesses' },
    plans: [
      { id: 'starter', name: { bn: 'Starter', en: 'Starter' }, who: { bn: '৩ ইউজার · ১ ব্রাঞ্চ', en: '3 users · 1 branch' }, m: 1500, self: true,
        f: [{ bn: '৩ ইউজার ও ১ ব্রাঞ্চ', en: '3 users & 1 branch' }, { bn: '২ GB ফাইল স্টোরেজ', en: '2 GB file storage' }, { bn: 'Email ও SMS মডিউল', en: 'Email & SMS module' }, { bn: '১ ঘণ্টা ফ্রি কনসালটেন্সি', en: '1 hour of free consultancy' }] }] },
  { id: 'hr', icon: 'hr', name: 'HRM',
    tagline: { bn: 'হাজিরা, ছুটি, বেতন ও পে-স্লিপ', en: 'Attendance, leave, salary & pay slips' },
    ideal: { bn: 'যেকোনো প্রতিষ্ঠান — কর্মী সংখ্যা অনুযায়ী', en: 'Any organisation, scaled to your headcount' },
    plans: [
      { id: 'payroll', name: { bn: 'Attendance, HR & Payroll', en: 'Attendance, HR & Payroll' }, who: { bn: '৩ ইউজার · ১ ব্রাঞ্চ · ২৫ জন কর্মী পর্যন্ত', en: '3 users · 1 branch · up to 25 employees' }, m: 1500,
        f: [{ bn: '৩ ইউজার ও ১ ব্রাঞ্চ', en: '3 users & 1 branch' }, { bn: '২৫ জন কর্মী পর্যন্ত', en: 'Up to 25 employees' }, { bn: 'Employee Mobile App', en: 'Employee mobile app' }, { bn: '২ GB ফাইল স্টোরেজ', en: '2 GB file storage' }, { bn: 'Email ও SMS মডিউল', en: 'Email & SMS module' }, { bn: '১ ঘণ্টা ফ্রি কনসালটেন্সি', en: '1 hour of free consultancy' }] }] },
  { id: 'accounts', icon: 'acc', name: 'Accounts',
    tagline: { bn: 'হিসাবরক্ষণ ও Inventory', en: 'Accounting & Inventory' },
    ideal: { bn: 'ট্রেডিং, ডিস্ট্রিবিউশন, সার্ভিস ও উৎপাদন প্রতিষ্ঠান', en: 'Trading, distribution, service and manufacturing businesses' },
    plans: [
      { id: 'base', name: { bn: 'Accounts', en: 'Accounts' }, who: { bn: '৩ ইউজার · ১ ব্রাঞ্চ · Inventory সহ', en: '3 users · 1 branch · with Inventory' }, m: 3000,
        f: [{ bn: '৩ ইউজার ও ১ ব্রাঞ্চ', en: '3 users & 1 branch' }, { bn: 'Inventory মডিউল', en: 'Inventory module' }, { bn: '২ GB ফাইল স্টোরেজ', en: '2 GB file storage' }, { bn: 'Email ও SMS মডিউল', en: 'Email & SMS module' }, { bn: '১ ঘণ্টা ফ্রি কনসালটেন্সি', en: '1 hour of free consultancy' }] }] },
  { id: 'vat', icon: 'vat', name: 'VAT',
    tagline: { bn: 'মূসক (VAT) রিপোর্ট ও হিসাব', en: 'Mushak (VAT) reports & records' },
    ideal: { bn: 'VAT-নিবন্ধিত ট্রেডিং, উৎপাদন ও সার্ভিস প্রতিষ্ঠান', en: 'VAT-registered trading, manufacturing and service businesses' },
    plans: [
      { id: 'base', name: { bn: 'VAT', en: 'VAT' }, who: { bn: '৩ ইউজার · ১ ব্রাঞ্চ · মূসক রিপোর্ট', en: '3 users · 1 branch · Mushak reports' }, m: 3000,
        f: [{ bn: '৩ ইউজার ও ১ ব্রাঞ্চ', en: '3 users & 1 branch' }, { bn: 'মূসক রিপোর্ট', en: 'Mushak reports' }, { bn: '২ GB ফাইল স্টোরেজ', en: '2 GB file storage' }, { bn: 'Email ও SMS মডিউল', en: 'Email & SMS module' }, { bn: '১ ঘণ্টা ফ্রি কনসালটেন্সি', en: '1 hour of free consultancy' }] }] },
  { id: 'pos', icon: 'pos', name: 'Point of Sale',
    tagline: { bn: 'রিটেইল ও রেস্টুরেন্ট বিলিং', en: 'Retail & restaurant billing' },
    ideal: { bn: 'রিটেইল শপ, সুপারশপ, ফার্মেসি, রেস্টুরেন্ট, ক্যাফে ও ফুড কোর্ট', en: 'Retail shops, superstores, pharmacies, restaurants, cafés and food courts' },
    defaultPlan: 'retail',
    plans: [
      { id: 'retail', name: { bn: 'Retail POS', en: 'Retail POS' }, who: { bn: '৩ ইউজার · ১ আউটলেট · ২ কাউন্টার', en: '3 users · 1 outlet · 2 counters' }, m: 1000, self: true,
        f: [{ bn: '৩ ইউজার', en: '3 users' }, { bn: '১ আউটলেট ও ২ কাউন্টার', en: '1 outlet & 2 counters' }, { bn: 'স্টক ম্যানেজমেন্ট ও বারকোড', en: 'Stock management & barcode' }, { bn: 'কাস্টমার বাকি ও বকেয়া হিসাব', en: 'Customer credit & dues tracking' }] },
      { id: 'resto', name: { bn: 'Restaurant POS', en: 'Restaurant POS' }, who: { bn: '৩ ইউজার · ১ আউটলেট · KDS ও QR অর্ডার', en: '3 users · 1 outlet · KDS & QR ordering' }, m: 1500,
        f: [{ bn: '৩ ইউজার', en: '3 users' }, { bn: '১ আউটলেট', en: '1 outlet' }, { bn: 'KDS ও QR কোডে অর্ডার', en: 'KDS & QR-code ordering' }, { bn: 'মেনু ও টেবিলভিত্তিক বিল', en: 'Menu & table-wise billing' }] }] },
  { id: 'email', icon: 'mail', name: 'Business Email',
    tagline: { bn: 'কর্পোরেট ইমেইল হোস্টিং', en: 'Corporate email hosting' },
    ideal: { bn: 'নিজস্ব ডোমেইনে অফিসিয়াল ইমেইল চান এমন যেকোনো প্রতিষ্ঠান', en: 'Any organisation that wants official email on its own domain' },
    plans: [
      { id: 'base', name: { bn: 'Business Email', en: 'Business Email' }, who: { bn: '১ ইউজার · ৫টি ইমেইল · ১০ GB', en: '1 user · 5 mailboxes · 10 GB' }, m: 0, self: true,
        f: [{ bn: '১ ইউজার', en: '1 user' }, { bn: '৫টি ইমেইল অ্যাকাউন্ট ও ১০ GB স্টোরেজ', en: '5 email accounts & 10 GB storage' }, { bn: 'মাসে ২৫০ ইমেইল', en: '250 emails a month' }, { bn: 'ওয়েবমেইল ও মোবাইল অ্যাপ', en: 'Webmail & mobile app' }] }] },
  { id: 'sms', icon: 'sms', name: 'SMS Portal', isNew: true,
    tagline: { bn: 'ওয়েব থেকে SMS পাঠানোর পোর্টাল', en: 'Send SMS from the web' },
    ideal: { bn: 'কাস্টমারকে অফার, নোটিস বা রিমাইন্ডার SMS পাঠাতে চান এমন প্রতিষ্ঠান', en: 'Businesses that send offers, notices or reminders by SMS' },
    plans: [
      { id: 'base', name: { bn: 'SMS Portal', en: 'SMS Portal' }, who: { bn: '১ ইউজার · মাসে ১০০ SMS', en: '1 user · 100 SMS a month' }, m: 0,
        f: [{ bn: '১ ইউজার', en: '1 user' }, { bn: 'মাসে ১০০ SMS', en: '100 SMS a month' }] }] },
  { id: 'club', icon: 'club', name: 'Club Management',
    tagline: { bn: 'ক্লাব ও সোসাইটি সফটওয়্যার', en: 'Club & society software' },
    ideal: { bn: 'ক্লাব, অ্যাসোসিয়েশন, সমিতি ও ইউনিয়ন', en: 'Clubs, associations, societies and unions' },
    plans: [
      { id: 'plus', name: { bn: 'Club Plus', en: 'Club Plus' }, who: { bn: '৫ ইউজার · ২০০ সদস্য পর্যন্ত', en: '5 users · up to 200 members' }, m: 5000, impl: 60000,
        f: [{ bn: '৫ ইউজার', en: '5 users' }, { bn: '২০০ সদস্য পর্যন্ত', en: 'Up to 200 members' }, { bn: 'Accounts, F&B POS ও HR একসাথে', en: 'Accounts, F&B POS and HR together' }, { bn: 'সদস্য ডেটা আমদানি, কার্ড ও ট্রেনিং ইমপ্লিমেন্টেশনে', en: 'Member data import, cards and training during implementation' }] }] },
  { id: 'gamezone', icon: 'game', name: 'Gamezone',
    tagline: { bn: 'ইনডোর গেমজোন ও পার্ক', en: 'Indoor game zones & parks' },
    ideal: { bn: 'গেমিং জোন, কিডস জোন ও বিনোদন কেন্দ্র', en: 'Gaming zones, kids zones and entertainment centres' },
    note: { bn: 'কার্ড রিডার, RFID কার্ড ও টপ-আপ কাউন্টারের হার্ডওয়্যার আলাদা কোটেশনে।', en: 'Card readers, RFID cards and top-up counter hardware are quoted separately.' },
    plans: [
      { id: 'base', name: { bn: 'Gamezone', en: 'Gamezone' }, who: { bn: '১ ব্রাঞ্চ', en: '1 branch' }, m: 3000,
        f: [{ bn: '১ ব্রাঞ্চ', en: '1 branch' }, { bn: 'কার্ড/টোকেন রিচার্জ ও মেশিনভিত্তিক আয়', en: 'Card/token recharge & income per machine' }, { bn: 'ইন-হাউস ফুড কোর্ট POS', en: 'In-house food court POS' }] }] },
  { id: 'ecom', icon: 'shop', name: 'E-Commerce', isNew: true,
    tagline: { bn: 'অনলাইন শপ ও ওয়েবসাইট', en: 'Online shop & website' },
    ideal: { bn: 'অনলাইনে পণ্য বিক্রি করতে চান এমন রিটেইলার, ব্র্যান্ড ও ডিস্ট্রিবিউটর', en: 'Retailers, brands and distributors selling online' },
    plans: [
      { id: 'base', name: { bn: 'E-Commerce', en: 'E-Commerce' }, who: { bn: '৩ ইউজার · ২ GB স্পেস', en: '3 users · 2 GB space' }, m: 3000,
        f: [{ bn: '৩ ইউজার', en: '3 users' }, { bn: 'Website Management ও Inventory', en: 'Website management & Inventory' }, { bn: 'Payment Gateway ও Courier API ইন্টিগ্রেশন', en: 'Payment gateway & courier API integration' }, { bn: '২ GB স্পেস', en: '2 GB space' }, { bn: 'নির্বাচিত টেমপ্লেট (কাস্টম টেমপ্লেটে আলাদা চার্জ)', en: 'Choice of ready templates (custom templates cost extra)' }] }] }
];

/* scope = এক নজরে বোর্ডে এক লাইনে যা দেখায় */
const TIERS = [
  { id: 'growth', name: 'ERP Growth', m: 5000, impl: 30000, implHalf: true,
    tag: { bn: 'কাস্টম ৩-মডিউল প্যাক', en: 'Custom 3-module pack' },
    for: { bn: 'ছোট ও বাড়তে থাকা ব্যবসা — পছন্দের ৩টি মডিউল', en: 'Small and growing businesses, with 3 modules of your choice' },
    scope: [{ bn: 'যেকোনো ৩টি মডিউল', en: 'Any 3 modules' }, { bn: '৫ + ৫ ফুল + লাইট ইউজার', en: '5 + 5 full + light users' }, { bn: '১ কোম্পানি / ১ ব্রাঞ্চ', en: '1 company / 1 branch' }, { bn: '৫ GB স্টোরেজ', en: '5 GB storage' }],
    kv: [[{ bn: '৫ + ৫', en: '5 + 5' }, { bn: 'ফুল + লাইট ইউজার', en: 'full + light users' }], [{ bn: '১ / ১', en: '1 / 1' }, { bn: 'কোম্পানি / ব্রাঞ্চ', en: 'company / branch' }], [{ bn: '৫ GB', en: '5 GB' }, { bn: 'স্টোরেজ', en: 'storage' }]],
    options: [[{ bn: 'যেকোনো ৩টি মডিউল', en: 'Any 3 modules' }, { bn: 'নিজের পছন্দে বেছে নিন — যেমন Accounts + POS + HRM', en: 'your choice, e.g. Accounts + POS + HRM' }]],
    f: [{ bn: 'HRM থাকলে ২৫ জন কর্মী পর্যন্ত; POS থাকলে ১ আউটলেট ও ২ কাউন্টার', en: 'With HRM: up to 25 employees; with POS: 1 outlet & 2 counters' }, { bn: 'স্ট্যান্ডার্ড সাপোর্ট', en: 'Standard support' }, { bn: 'বাড়লে ইউজার, ব্রাঞ্চ বা স্ল্যাব আর টাইম ট্র্যাকিং, SMS, AI-এর মতো অ্যাড-অন যোগ করুন', en: 'As you grow, add users, branches or slabs, and add-ons like time tracking, SMS and AI' }] },
  { id: 'business', name: 'ERP Business', m: 10000, pop: true, impl: 50000, implHalf: true, perUser: 15,
    tag: { bn: 'অল-মডিউল প্যাক', en: 'All-module pack' },
    for: { bn: 'মাঝারি ও বহু-শাখার প্রতিষ্ঠান — সব মডিউল একসাথে', en: 'Mid-sized and multi-branch businesses, with every module' },
    scope: [{ bn: 'সব ১০টি মডিউল', en: 'All 10 modules' }, { bn: '১৫ ইউজার', en: '15 users' }, { bn: '২ কোম্পানি / ৬ ব্রাঞ্চ', en: '2 companies / 6 branches' }, { bn: '১০ GB স্টোরেজ', en: '10 GB storage' }],
    kv: [[{ bn: '১৫', en: '15' }, { bn: 'ইউজার', en: 'users' }], [{ bn: '২ / ৬', en: '2 / 6' }, { bn: 'কোম্পানি / ব্রাঞ্চ', en: 'companies / branches' }], [{ bn: '১০ GB', en: '10 GB' }, { bn: 'স্টোরেজ', en: 'storage' }]],
    f: [{ bn: 'সব ১০টি মডিউল — CRM, HRM, Accounts, VAT, POS, E-Commerce…', en: 'All 10 modules: CRM, HRM, Accounts, VAT, POS, E-Commerce…' }, { bn: '২-লেভেল ওয়ার্কফ্লো অ্যাপ্রুভাল', en: '2-level workflow approval' }, { bn: 'প্রায়োরিটি সাপোর্ট (৪ ঘণ্টায় সাড়া)', en: 'Priority support (reply within 4 hours)' }, { bn: 'বাড়লে ব্রাঞ্চ, কোম্পানি বা স্ল্যাব যোগ করুন', en: 'Add branches, companies or slabs as you grow' }] },
  { id: 'enterprise', name: 'ERP Enterprise', custom: true,
    tag: { bn: 'ফুললি কাস্টমাইজড', en: 'Fully customised' },
    for: { bn: 'বড় কর্পোরেট ও গ্রুপ অব কোম্পানিজ', en: 'Large corporates and groups of companies' },
    scope: [{ bn: 'সব মডিউল + কাস্টম মডিউল', en: 'All modules + custom modules' }, { bn: 'আনলিমিটেড ইউজার ও স্টোরেজ', en: 'Unlimited users & storage' }, { bn: 'মাল্টি কোম্পানি ও ব্রাঞ্চ', en: 'Multi-company & multi-branch' }],
    kv: [[{ bn: 'আনলিমিটেড', en: 'Unlimited' }, { bn: 'ইউজার', en: 'users' }], [{ bn: 'মাল্টি', en: 'Multi' }, { bn: 'কোম্পানি ও ব্রাঞ্চ', en: 'company & branch' }], [{ bn: 'আনলিমিটেড', en: 'Unlimited' }, { bn: 'স্টোরেজ', en: 'storage' }]],
    f: [{ bn: 'সব মডিউল + কাস্টম মডিউল ডেভেলপমেন্ট', en: 'All modules + custom module development' }, { bn: 'কোনো সিস্টেম সীমা নেই', en: 'No system limits' }, { bn: 'ফুল API ও থার্ড-পার্টি ইন্টিগ্রেশন', en: 'Full API & third-party integrations' }, { bn: 'ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার ও SLA', en: 'Dedicated account manager & SLA' }, { bn: 'অন-সাইট ইমপ্লিমেন্টেশন', en: 'On-site implementation' }],
    cta: { bn: 'কোটেশন চান', en: 'Request a quote' } }
];

/* তুলনা টেবিল */
const Y = '✓', N = '—';
const ADDABLE = { bn: 'যোগ করা যায়', en: 'Available' };
const COMPARE = [
  ['grp', { bn: 'ইউজার ও পরিধি', en: 'Users & scope' }],
  [{ bn: 'ইউজার', en: 'Users' }, { bn: '৫ ফুল + ৫ লাইট', en: '5 full + 5 light' }, { bn: '১৫', en: '15' }, { bn: 'আনলিমিটেড', en: 'Unlimited' }],
  [{ bn: 'কোম্পানি', en: 'Companies' }, { bn: '১', en: '1' }, { bn: '২', en: '2' }, { bn: 'মাল্টি-কোম্পানি', en: 'Multi-company' }],
  [{ bn: 'ব্রাঞ্চ', en: 'Branches' }, { bn: '১', en: '1' }, { bn: '৬', en: '6' }, { bn: 'মাল্টি-ব্রাঞ্চ', en: 'Multi-branch' }],
  [{ bn: 'ক্লাউড স্টোরেজ', en: 'Cloud storage' }, { bn: '৫ GB', en: '5 GB' }, { bn: '১০ GB', en: '10 GB' }, { bn: 'আনলিমিটেড', en: 'Unlimited' }],
  ['grp', { bn: 'মডিউল', en: 'Modules' }],
  [{ bn: 'মডিউল', en: 'Modules' }, { bn: 'যেকোনো ৩টি', en: 'Any 3' }, { bn: 'সব ১০টি', en: 'All 10' }, { bn: 'সব + কাস্টম', en: 'All + custom' }],
  [{ bn: 'কাস্টম মডিউল ডেভেলপমেন্ট', en: 'Custom module development' }, N, N, Y],
  ['grp', { bn: 'সুবিধা', en: 'Features' }],
  [{ bn: 'ওয়ার্কফ্লো অ্যাপ্রুভাল', en: 'Workflow approval' }, N, { bn: '২-লেভেল', en: '2-level' }, Y],
  [{ bn: 'API ও থার্ড-পার্টি ইন্টিগ্রেশন', en: 'API & third-party integrations' }, N, N, Y],
  [{ bn: 'অ্যাড-অন (টাইম ট্র্যাকিং, SMS, AI টোকেন, Google API…)', en: 'Add-ons (time tracking, SMS, AI tokens, Google APIs…)' }, ADDABLE, ADDABLE, ADDABLE],
  ['grp', { bn: 'সাপোর্ট', en: 'Support' }],
  [{ bn: 'সাপোর্ট', en: 'Support' }, { bn: 'স্ট্যান্ডার্ড', en: 'Standard' }, { bn: 'প্রায়োরিটি (৪ ঘণ্টা)', en: 'Priority (4 hours)' }, { bn: 'SLA', en: 'SLA' }],
  [{ bn: 'ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার', en: 'Dedicated account manager' }, N, N, Y]
];

/* =====================================================================
   অ্যাড-অন ক্যাটালগ — দাম মাসিক (m), প্রিপেইড (price) অথবা quote (দাম যোগাযোগে)
   cat : কোন ধরনের (নিচের CATS) · short : ছোট নাম · type : 'qty' সংখ্যা বাড়ানো যায় / 'one' শুধু টিক
   for : কোন প্যাকেজের অর্ডারে দেখাবে — crm, hr, accounts, vat, pos, email, sms, club,
         gamezone, ecom, growth, business
   নতুন অ্যাড-অন যোগ করতে এখানে একটি লাইন যোগ করুন।
   ===================================================================== */
const ALL = ['crm', 'hr', 'accounts', 'vat', 'pos', 'sms', 'club', 'gamezone', 'ecom', 'growth', 'business'];   // Business Email ছাড়া সব
const U = { user: { bn: 'ইউজার', en: 'user' }, slab: { bn: 'স্ল্যাব', en: 'slab' }, pack: { bn: 'প্যাক', en: 'pack' } };
const CATS = [
  ['scale', { bn: 'ইউজার, ব্রাঞ্চ ও স্টোরেজ', en: 'Users, branches & storage' }],
  ['slab', { bn: 'মডিউলের স্ল্যাব', en: 'Module slabs' }],
  ['time', { bn: 'কর্মী ও সময়', en: 'People & time' }],
  ['msg', { bn: 'SMS', en: 'SMS' }],
  ['ai', { bn: 'AI ও Google', en: 'AI & Google' }]
];
const ADD = {
  user:      { cat: 'scale', m: 250, unit: U.user, type: 'qty', for: ['crm', 'accounts', 'vat', 'club'],
               name: { bn: 'অতিরিক্ত ইউজার', en: 'Extra user' }, short: { bn: 'অতিরিক্ত ইউজার', en: 'Extra users' }, d: { bn: 'সব ফিচারে পূর্ণ অ্যাক্সেস', en: 'Full access to every feature' } },
  light:     { cat: 'scale', m: 150, unit: U.user, type: 'qty', for: ['hr', 'pos', 'gamezone', 'growth', 'business'],
               name: { bn: 'লাইট ইউজার', en: 'Light user' }, short: { bn: 'লাইট ইউজার', en: 'Light users' }, d: { bn: 'POS কাউন্টার, কর্মীর সেলফ-সার্ভিস বা ড্রাইভার', en: 'POS counter, employee self-service or driver' } },
  branch:    { cat: 'scale', m: 1000, unit: { bn: 'ব্রাঞ্চ', en: 'branch' }, type: 'qty', for: ['accounts', 'vat', 'growth', 'business'],
               name: { bn: 'অতিরিক্ত ব্রাঞ্চ', en: 'Extra branch' }, short: { bn: 'ব্রাঞ্চ', en: 'Branches' }, d: { bn: 'নতুন শাখা সংযোজন', en: 'Add a new branch' } },
  company:   { cat: 'scale', m: 2500, unit: { bn: 'কোম্পানি', en: 'company' }, type: 'qty', for: ['accounts', 'vat', 'growth', 'business'],
               name: { bn: 'অতিরিক্ত কোম্পানি', en: 'Extra company' }, short: { bn: 'কোম্পানি', en: 'Companies' }, d: { bn: 'আলাদা আইনি সত্তা ও লেজার', en: 'Separate legal entity and ledger' } },
  storage:   { cat: 'scale', m: 500, unit: { bn: '১০ GB', en: '10 GB' }, type: 'qty', for: ALL,
               name: { bn: 'অতিরিক্ত ক্লাউড স্টোরেজ', en: 'Extra cloud storage' }, short: { bn: 'স্টোরেজ', en: 'Storage' }, d: { bn: 'প্রতি ইউনিটে ১০ GB', en: '10 GB per unit' } },
  hrslab:    { cat: 'slab', m: 400, unit: U.slab, type: 'qty', for: ['hr', 'growth', 'business'],
               name: { bn: 'অতিরিক্ত কর্মী স্ল্যাব', en: 'Extra employee slab' }, short: { bn: 'কর্মী স্ল্যাব', en: 'Employee slabs' }, d: { bn: 'প্রতি স্ল্যাবে আরও ১০ জন কর্মী (১০০ কর্মী পর্যন্ত)', en: '10 more employees per slab (up to 100 employees)' } },
  vehicle:   { cat: 'slab', m: 500, unit: U.slab, type: 'qty', for: ['growth', 'business'],
               name: { bn: 'অতিরিক্ত গাড়ির স্ল্যাব', en: 'Extra vehicle slab' }, short: { bn: 'গাড়ির স্ল্যাব', en: 'Vehicle slabs' }, d: { bn: 'প্রতি স্ল্যাবে আরও ৫টি গাড়ি', en: '5 more vehicles per slab' } },
  member:    { cat: 'slab', m: 1000, unit: U.slab, type: 'qty', for: ['club', 'growth', 'business'],
               name: { bn: 'অতিরিক্ত সদস্য স্ল্যাব', en: 'Extra member slab' }, short: { bn: 'সদস্য স্ল্যাব', en: 'Member slabs' }, d: { bn: 'প্রতি স্ল্যাবে আরও ২০০ সদস্য', en: '200 more members per slab' } },
  mailacc:   { cat: 'slab', m: 300, unit: { bn: 'অ্যাকাউন্ট', en: 'account' }, type: 'qty', for: ['email'],
               name: { bn: 'অতিরিক্ত ইমেইল অ্যাকাউন্ট', en: 'Extra email account' }, short: { bn: 'ইমেইল অ্যাকাউন্ট', en: 'Email accounts' }, d: { bn: 'নতুন কর্পোরেট ইমেইল', en: 'Another corporate mailbox' } },
  timetrack: { cat: 'time', m: 100, unit: U.user, type: 'qty', for: ['hr', 'growth', 'business'],
               name: { bn: 'টাইম ট্র্যাকিং', en: 'Time tracking' }, short: { bn: 'টাইম ট্র্যাকিং', en: 'Time tracking' }, d: { bn: 'কে কোন কাজ বা প্রজেক্টে কত সময় দিল, টাইমশিটসহ', en: 'Who spent how long on which task or project, with timesheets' } },
  sms5k:     { cat: 'msg', price: 2250, unit: U.pack, type: 'qty', prepaid: true, for: ALL,
               name: { bn: '৫,০০০ SMS প্যাক', en: '5,000 SMS pack' }, short: { bn: 'SMS প্যাক', en: 'SMS packs' }, d: { bn: 'নন-মাস্কিং SMS, একবার পরিশোধ', en: 'Non-masking SMS, paid once' } },
  smsmask:   { cat: 'msg', quote: true, type: 'one', for: ALL,
               name: { bn: '১,০০০ মাস্কিং SMS', en: '1,000 masking SMS' }, short: { bn: 'মাস্কিং SMS', en: 'Masking SMS' }, d: { bn: 'SMS যাবে আপনার প্রতিষ্ঠানের নামে; সেন্ডার আইডি রেজিস্ট্রেশন লাগবে', en: 'SMS sent under your business name; needs sender ID registration' } },
  ai1m:      { cat: 'ai', price: 800, unit: U.pack, type: 'qty', prepaid: true, for: ALL,
               name: { bn: 'AI টোকেন — ১০ লাখ', en: 'AI tokens — 1 million' }, short: { bn: 'AI টোকেন', en: 'AI tokens' }, d: { bn: 'AI দিয়ে উত্তর লেখা, রিপোর্টের সারাংশ ও চ্যাটবট', en: 'AI-written replies, report summaries and chatbots' } },
  ai5m:      { cat: 'ai', price: 3500, unit: U.pack, type: 'qty', prepaid: true, for: ALL,
               name: { bn: 'AI টোকেন — ৫০ লাখ', en: 'AI tokens — 5 million' }, short: { bn: 'AI টোকেন', en: 'AI tokens' }, d: { bn: 'বেশি ব্যবহারের জন্য সাশ্রয়ী প্যাক', en: 'Better value for heavy use' } },
  gmaps:     { cat: 'ai', m: 500, type: 'one', for: ['crm', 'pos', 'growth', 'business'],
               name: { bn: 'Google Maps API', en: 'Google Maps API' }, short: { bn: 'Google Maps', en: 'Google Maps' }, d: { bn: 'ঠিকানা খোঁজা, ম্যাপে লোকেশন ও দূরত্ব (খুব বেশি ব্যবহারে Google-এর চার্জ আলাদা)', en: 'Address search, map locations and distances (very heavy use adds Google charges)' } },
  gws:       { cat: 'ai', m: 300, type: 'one', for: ['crm', 'hr', 'accounts', 'vat', 'growth', 'business'],
               name: { bn: 'Google Sheets, Drive ও Calendar', en: 'Google Sheets, Drive & Calendar' }, short: { bn: 'Google Sheets/Drive', en: 'Google Sheets/Drive' }, d: { bn: 'রিপোর্ট Sheets-এ, ফাইল Drive-এ, মিটিং Calendar-এ', en: 'Reports to Sheets, files to Drive, meetings to Calendar' } }
};

/* কোন প্যাকেজের অর্ডারে কোন অ্যাড-অন "প্রস্তাবিত" হিসেবে আগে দেখাবে।
   কী = মডিউল id, অথবা "মডিউল:প্ল্যান" (যেমন pos:resto)। বাকি প্রযোজ্যগুলো "আরও অ্যাড-অন"-এ যায়। */
const SUGGEST = {
  'crm':        ['user', 'sms5k', 'gmaps', 'gws', 'ai1m'],
  'hr':         ['hrslab', 'timetrack', 'light', 'sms5k', 'gws'],
  'accounts':   ['user', 'branch', 'company', 'gws', 'ai1m'],
  'vat':        ['user', 'branch', 'company', 'gws', 'sms5k'],
  'pos:retail': ['light', 'sms5k', 'gmaps', 'storage'],
  'pos:resto':  ['light', 'sms5k', 'gmaps', 'storage'],
  'email':      ['mailacc'],
  'sms':        ['sms5k', 'smsmask'],
  'club':       ['member', 'user', 'sms5k', 'smsmask'],
  'gamezone':   ['light', 'sms5k', 'storage'],
  'ecom':       ['sms5k', 'storage', 'ai1m'],
  'growth':     ['light', 'hrslab', 'timetrack', 'branch', 'sms5k'],
  'business':   ['branch', 'company', 'hrslab', 'timetrack', 'gmaps']
};
/* অ্যাড-অন অংশের "জনপ্রিয়" ট্যাবে যেগুলো দেখাবে */
const FEATURED = ['user', 'light', 'storage', 'hrslab', 'timetrack', 'sms5k', 'ai1m', 'gmaps'];

/* অর্ডারে মডিউল বাছাই — growth: ঠিক ৩টি (ফ্রি মডিউল বাদে) · business: সব আগে থেকে বাছাই, দাম একই */
const MODULE_PICKS = {
  growth:   { max: 3, list: ['CRM', 'HRM', 'Accounts', 'VAT', 'POS', 'Club Management', 'Gamezone', 'E-Commerce'] },
  business: { all: true, list: ['CRM', 'HRM', 'Accounts', 'VAT', 'POS', 'Business Email', 'SMS Portal', 'Club Management', 'Gamezone', 'E-Commerce'] }
};
const FREE_MODULES = ['Business Email', 'SMS Portal'];

/* এককালীন সেবা — [নাম, বিবরণ, দাম, ছোট নোট] */
const SERVICES = [
  [{ bn: 'Self-Serve অনবোর্ডিং', en: 'Self-serve onboarding' }, { bn: 'CRM, Retail POS ও Business Email — ভিডিও টিউটোরিয়াল ও WhatsApp সাপোর্ট', en: 'CRM, Retail POS & Business Email, with video tutorials and WhatsApp support' }, { bn: 'ফ্রি', en: 'Free' }],
  [{ bn: 'ট্রেনিং ও কনসালটেন্সি', en: 'Training & consultancy' }, { bn: 'HR, Accounts ও টেকনিক্যাল কনসালট্যান্টের মাধ্যমে রিমোট সেটআপ ও ট্রেনিং', en: 'Remote setup and training by HR, accounts and technical consultants' }, { bn: '৳২,০০০/ঘণ্টা', en: '৳2,000/hour' }, { bn: 'বার্ষিকে ফ্রি', en: 'Free with yearly billing' }],
  [{ bn: 'Excel থেকে ডেটা আপলোড', en: 'Data upload from Excel' }, { bn: 'আমাদের টেমপ্লেটে নিজে আপলোড করলে', en: 'When you upload it yourself using our template' }, { bn: 'ফ্রি', en: 'Free' }],
  [{ bn: 'Tally, Zoho Books বা Excel থেকে মাইগ্রেশন (Accounts)', en: 'Migration from Tally, Zoho Books or Excel (Accounts)' }, { bn: 'চার্ট অব অ্যাকাউন্টস, পার্টি ও ওপেনিং ব্যালেন্স স্থানান্তর', en: 'Chart of accounts, parties and opening balances moved over' }, { bn: 'ফ্রি', en: 'Free' }],
  [{ bn: 'অন্য সফটওয়্যার থেকে বড় মাইগ্রেশন (ERP)', en: 'Large migration from other software (ERP)' }, { bn: 'মাস্টার ডেটা, লেনদেনের ইতিহাস ও স্টক স্থানান্তর', en: 'Master data, transaction history and stock moved over' }, { bn: 'কোটেশন অনুযায়ী', en: 'As quoted' }],
  [{ bn: 'WhatsApp API সেটআপ', en: 'WhatsApp API setup' }, { bn: 'WhatsApp Business API সংযোগ ও সেটআপ (Meta-র মেসেজ চার্জ আলাদা)', en: 'WhatsApp Business API connection and setup (Meta message charges are extra)' }, { bn: '৳৩,০০০', en: '৳3,000' }, { bn: 'এককালীন', en: 'one-time' }],
  [{ bn: 'Facebook ইন্টিগ্রেশন', en: 'Facebook integration' }, { bn: 'Facebook API ডেভেলপমেন্ট', en: 'Facebook API development' }, { bn: '৳১০,০০০', en: '৳10,000' }]
];

const FAQ = [
  [{ bn: 'দামের সাথে কি VAT যুক্ত?', en: 'Do prices include VAT?' },
   { bn: 'না, তালিকার সব দাম VAT ব্যতীত। অনলাইনে কেনার সময় প্রযোজ্য VAT যুক্ত হবে। কর্পোরেট কোটেশনে "+ প্রযোজ্য VAT" উল্লেখ থাকবে এবং পেমেন্টের পর মূসক ৬.৩ চালান দেওয়া হবে।',
     en: 'No. All listed prices exclude VAT, and applicable VAT is added when you buy online. Corporate quotations state "+ applicable VAT", and a Mushak 6.3 invoice is issued after payment.' }],
  [{ bn: 'Business Email আর SMS Portal কি সত্যিই ফ্রি?', en: 'Are Business Email and SMS Portal really free?' },
   { bn: 'হ্যাঁ, এ দুটোর কোনো মাসিক চার্জ নেই। Business Email-এ ১ ইউজার, ৫টি ইমেইল অ্যাকাউন্ট, ১০ GB স্টোরেজ আর মাসে ২৫০ ইমেইল; SMS Portal-এ মাসে ১০০ SMS। বেশি লাগলে অতিরিক্ত ইমেইল অ্যাকাউন্ট (৳৩০০/মাস) বা SMS প্যাক নিন।',
     en: 'Yes, neither has a monthly charge. Business Email includes 1 user, 5 email accounts, 10 GB storage and 250 emails a month; SMS Portal includes 100 SMS a month. Need more? Add extra email accounts (৳300/month) or an SMS pack.' }],
  [{ bn: 'স্ল্যাব কী? কীভাবে কাজ করে?', en: 'What is a slab, and how does it work?' },
   { bn: 'প্রতিটি প্যাকেজে একটি নির্দিষ্ট সীমা থাকে — যেমন HRM-এ ২৫ জন কর্মী, Club Plus-এ ২০০ সদস্য। কর্মী বা সদস্য বাড়লে পুরো প্যাকেজ বদলাতে হয় না; প্রতি ১০ জন কর্মী বা ২০০ সদস্যের জন্য একটি ছোট স্ল্যাব যোগ করলেই হয়।',
     en: 'Every package has a set limit, for example 25 employees in HRM or 200 members in Club Plus. When you grow past it you don\'t change the whole package; just add a small slab for every 10 more employees or 200 more members.' }],
  [{ bn: 'Accounts আর VAT মডিউলের পার্থক্য কী?', en: 'What is the difference between Accounts and VAT?' },
   { bn: 'Accounts-এ হিসাবরক্ষণ আর Inventory, VAT মডিউলে মূসক রিপোর্ট। VAT-নিবন্ধিত প্রতিষ্ঠান দুটো একসাথে নিতে পারে, অথবা ERP Growth-এ ৩টি মডিউলের মধ্যে দুটো হিসেবে বেছে নিতে পারে।',
     en: 'Accounts covers bookkeeping and inventory; the VAT module produces Mushak reports. VAT-registered businesses can take both, or pick them as two of the three modules in ERP Growth.' }],
  [{ bn: 'রেস্টুরেন্টের জন্য কোন প্ল্যান নেব?', en: 'Which plan suits a restaurant?' },
   { bn: 'রেস্টুরেন্ট, ক্যাফে বা ফুড কোর্টে Restaurant POS নিন — এতে KDS ও QR কোডে অর্ডারের সুবিধা আছে। মুদি দোকান, সুপারশপ বা ফার্মেসিতে Retail POS-ই যথেষ্ট।',
     en: 'For restaurants, cafés and food courts, choose Restaurant POS: it includes KDS and QR-code ordering. For grocery shops, superstores and pharmacies, Retail POS is enough.' }],
  [{ bn: 'অ্যাড-অনগুলো প্যাকেজে ধরা নেই কেন?', en: 'Why aren\'t add-ons included in the packages?' },
   { bn: 'টাইম ট্র্যাকিং, SMS, AI টোকেন বা Google API সবার লাগে না, আর প্রতিটির পেছনে আমাদের আলাদা খরচ আছে। প্যাকেজে ঢুকিয়ে দিলে যাদের লাগে না তাদেরও বাড়তি দাম দিতে হতো। তাই প্যাকেজের দাম কম রেখে যার যা লাগে, শুধু সেটুকু যোগ করার ব্যবস্থা রেখেছি।',
     en: 'Not everyone needs time tracking, SMS, AI tokens or Google APIs, and each has its own running cost for us. Bundling them would make everyone pay for things they don\'t use. So we keep package prices low and let you add only what you need.' }],
  [{ bn: 'অ্যাড-অনের দাম কোথায় দেখব?', en: 'Where can I see add-on prices?' },
   { bn: 'এই পেজের "অ্যাড-অন" অংশে সব অ্যাড-অনের দাম আছে। "অর্ডার করুন" চাপলে আপনার প্যাকেজের জন্য প্রস্তাবিত অ্যাড-অন আগে দেখাবে, বাকিগুলো "আরও অ্যাড-অন"-এ পাবেন। যা লাগবে তাতে টিক দিলেই মোট খরচ সাথে সাথে হিসাব হয়ে যায়। কিছু না লাগলে "অ্যাড-অন ছাড়া এগিয়ে যান" চাপুন।',
     en: 'Every add-on price is in the Add-ons section of this page. Press "Order now" and the add-ons suggested for your package appear first; the rest are under "More add-ons". Tick what you need and the total updates instantly. Need nothing extra? Press "Continue without add-ons".' }],
  [{ bn: 'AI টোকেন কী? কীভাবে খরচ হয়?', en: 'What are AI tokens, and how are they used?' },
   { bn: 'AI যত লেখা পড়ে আর লেখে, তা টোকেন দিয়ে মাপা হয়। AI দিয়ে কাস্টমারের উত্তর লেখা, রিপোর্টের সারাংশ বা চ্যাটবট চালালে টোকেন খরচ হয়। প্যাক প্রিপেইড — শেষ হলে আবার কিনে নিন।',
     en: 'Everything the AI reads and writes is measured in tokens. Writing customer replies, summarising reports or running a chatbot uses tokens. Packs are prepaid: buy another when one runs out.' }],
  [{ bn: 'WhatsApp বা Google API-র খরচ কেমন?', en: 'What do WhatsApp and Google APIs cost?' },
   { bn: 'WhatsApp API সংযোগের এককালীন সেটআপ চার্জ ৳৩,০০০; মেসেজ পাঠালে Meta-র মেসেজ চার্জ আলাদা লাগে। Google Maps অ্যাড-অনের মাসিক ফি-তে সংযোগ ও রক্ষণাবেক্ষণ ধরা আছে, তবে খুব বেশি ব্যবহার হলে Google-এর চার্জ আলাদা যোগ হয়।',
     en: 'Connecting the WhatsApp API has a one-time setup charge of ৳3,000; Meta\'s message charges apply separately when you send messages. The Google Maps add-on\'s monthly fee covers connection and maintenance, but very heavy use adds Google\'s own charges.' }],
  [{ bn: 'একটি সিঙ্গেল মডিউল নেওয়ার পর কি Complete ERP-তে যাওয়া যাবে?', en: 'Can I move from a single module to Complete ERP later?' },
   { bn: 'অবশ্যই। যেকোনো একটি সিঙ্গেল মডিউল দিয়ে শুরু করে পরে বিদ্যমান ডেটা অক্ষুণ্ণ রেখেই ERP Growth বা ERP Business-এ আপগ্রেড করতে পারবেন।',
     en: 'Of course. Start with any single module and upgrade to ERP Growth or ERP Business later, keeping all your existing data.' }],
  [{ bn: 'ইমপ্লিমেন্টেশন ও ট্রেনিং চার্জ কেমন?', en: 'What do implementation and training cost?' },
   { bn: 'Self-Serve মডিউলের অনবোর্ডিং ফ্রি। CRM, HRM, Accounts ও VAT-এ ১ ঘণ্টা ফ্রি কনসালটেন্সি থাকে; এর বেশি ট্রেনিং বা কনসালটেন্সি ৳২,০০০/ঘণ্টা। Complete ERP-এর এককালীন ইমপ্লিমেন্টেশন Growth-এ ৳৩০,০০০ আর Business-এ ৳৫০,০০০ — বার্ষিক অগ্রিমে ৫০% ছাড়। Club Plus-এর এককালীন ইমপ্লিমেন্টেশন ৳৬০,০০০। Tally, Zoho Books বা Excel থেকে Accounts-এর ডেটা মাইগ্রেশন ফ্রি।',
     en: 'Onboarding for self-serve modules is free. CRM, HRM, Accounts and VAT include 1 hour of free consultancy; more training or consultancy is ৳2,000/hour. One-time Complete ERP implementation is ৳30,000 for Growth and ৳50,000 for Business, with 50% off when you pay a year in advance. Club Plus implementation is ৳60,000 one-time. Migrating Accounts data from Tally, Zoho Books or Excel is free.' }],
  [{ bn: 'ফ্রি ট্রায়াল কীভাবে নেব?', en: 'How do I get a free trial?' },
   { bn: 'সব সিঙ্গেল মডিউলে কোনো পেমেন্ট ছাড়াই ১৪ দিনের ফ্রি ট্রায়াল। Complete ERP-এর ক্ষেত্রে আমাদের টিম গাইডেড ডেমো দেখাবে এবং ১৪ দিনের স্যান্ডবক্স অ্যাক্সেস দেবে।',
     en: 'Every single module has a 14-day free trial with no payment needed. For Complete ERP, our team gives you a guided demo and 14 days of sandbox access.' }],
  [{ bn: 'পেমেন্ট কীভাবে করব? বিল বকেয়া হলে কী হবে?', en: 'How do I pay, and what happens if a bill is overdue?' },
   { bn: 'SSLCOMMERZ-এর মাধ্যমে bKash, Nagad বা যেকোনো কার্ডে পেমেন্ট করা যায় — মাসিক, ৬ মাস বা বার্ষিক। নির্ধারিত তারিখের পর ৭ দিন গ্রেস পিরিয়ড; এরপর অ্যাকাউন্ট সাময়িকভাবে Read-Only মোডে থাকে এবং সব ডেটা ৯০ দিন পর্যন্ত ক্লাউডে সুরক্ষিত থাকে।',
     en: 'Pay with bKash, Nagad or any card through SSLCOMMERZ: monthly, every 6 months or yearly. There is a 7-day grace period after the due date; after that the account is read-only for a while, and all your data stays safe in the cloud for up to 90 days.' }],
  [{ bn: '২ বছরের অগ্রিম পেমেন্টে কী সুবিধা?', en: 'What do I get for paying 2 years in advance?' },
   { bn: '২৫% ছাড়, সাথে প্রাইস লক — আগামী ২ বছর কোনো মূল্যবৃদ্ধি আপনার ওপর প্রযোজ্য হবে না।',
     en: '25% off, plus a price lock: no price increase applies to you for the next 2 years.' }]
];

/* পেজের স্থির বাটন থেকে ফর্ম খোলার নাম (data-lead="advice") */
const LEADS = {
  demo:   { bn: 'ফ্রি ডেমো', en: 'Free demo' },
  advice: { bn: 'প্যাকেজ বাছাইয়ে পরামর্শ', en: 'Help choosing a package' }
};

/* =====================================================================
   API — নির্দিষ্ট প্যাকেজের অর্ডার/ডেমো যায় CRM-এর website-leads API-তে
   (modules_needed-এ আগের "Get a Quote" ফর্মের মডিউলের নাম), আর সাধারণ পরামর্শ
   ("ফ্রি পরামর্শ নিন") যায় expert-sessions API-তে। URL: src/lib/api-config.js
   ===================================================================== */
const CRM_MODULES = {
  crm: ['clienthub'], hr: ['hrm', 'attendance', 'payroll'], accounts: ['accounts', 'inventory'],
  vat: ['taxease'], pos: ['pos'], resto: ['restaurant'], email: ['emails'], sms: ['notify'],
  club: ['accounts', 'pos', 'hrm'], gamezone: ['game_zone'], ecom: ['ecommerce'], hotel: ['hotel']
};
/* MODULE_PICKS-এর নাম → উপরের key */
const PICK_KEYS = {
  'CRM': 'crm', 'HRM': 'hr', 'Accounts': 'accounts', 'VAT': 'vat', 'POS': 'pos', 'Business Email': 'email',
  'SMS Portal': 'sms', 'Club Management': 'club', 'Gamezone': 'gamezone', 'E-Commerce': 'ecom'
};
const crmModules = keys => [...new Set(keys.flatMap(k => CRM_MODULES[k] || []))];
const pickModules = names => crmModules(names.map(m => PICK_KEYS[m]));
const tierModules = id => pickModules((MODULE_PICKS[id] || MODULE_PICKS.business).list);

/* =====================================================================
   লজিক
   ===================================================================== */
const SITE = window.SITE || {};
const L = () => (window.Lang ? window.Lang.get() : 'bn');
const T = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[L()] != null ? v[L()] : v.bn) : (v == null ? '' : v);
const tx = (bn, en) => (L() === 'en' ? en : bn);
const BND = '০১২৩৪৫৬৭৮৯';
const n = x => { const s = Math.round(x).toLocaleString('en-IN'); return L() === 'bn' ? s.replace(/\d/g, d => BND[d]) : s; };
const tk = x => '৳' + n(x);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = k => `<svg class="i" aria-hidden="true"><use href="#i-${k}"></use></svg>`;
const $ = id => document.getElementById(id);

let billing = CONFIG.defaultBilling;
let addFilter = 'popular';
let addsOpen = !window.matchMedia('(max-width:720px)').matches;   // মোবাইলে বোর্ডের অ্যাড-অন অংশ বন্ধ থাকে
const selected = {};

const P = () => PERIODS[billing] || PERIODS.monthly;
const amt = m => Math.round(m * P().f);
const per = () => T(P().per);
const eff = m => m * P().f / P().months;   // মাসপ্রতি কার্যকর দাম
const FREE = { bn: 'ফ্রি', en: 'Free' };
const QUOTE = { bn: 'কোটেশন অনুযায়ী', en: 'Custom quote' };
const freeDays = () => (billing === 'half' ? tx('১৫ দিন', '15 days') : tx('২ মাস', '2 months'));
const altLine = m => billing === 'monthly'
  ? tx(`বার্ষিকে ${tk(m * 10)} — ২ মাস ফ্রি`, `${tk(m * 10)} yearly, 2 months free`)
  : tx(`মাসে ${tk(eff(m))} পড়ে — ${freeDays()} ফ্রি`, `Works out to ${tk(eff(m))}/month, ${freeDays()} free`);
const halfImpl = x => billing === 'annual' && !!x.implHalf;   // বার্ষিকে ইমপ্লিমেন্টেশনে ৫০% ছাড় (শুধু Complete ERP)
const implFee = x => (halfImpl(x) ? x.impl / 2 : x.impl);
const implAmt = x => `${halfImpl(x) ? `<s>${tk(x.impl)}</s> ` : ''}${x.implFrom ? tx('', 'from ') : ''}${tk(implFee(x))}${x.implFrom ? tx(' থেকে', '') : ''}`;
const implLine = x => `<div class="setup"><span>${tx('এককালীন ইমপ্লিমেন্টেশন', 'One-time implementation')}</span><b class="num">${implAmt(x)}</b></div>`;

/* অ্যাড-অন কোন অর্ডারে প্রযোজ্য */
const modOf = key => key.split(':')[0];
const applies = (k, key) => ADD[k].for.includes(modOf(key)) && !(ADD[k].not || []).includes(key);
const applicableFor = key => Object.keys(ADD).filter(k => applies(k, key));
const suggestedFor = key => (SUGGEST[key] || SUGGEST[modOf(key)] || []).filter(k => ADD[k] && applies(k, key));
const unitTxt = a => (a.unit ? tx(' / ', ' per ') + T(a.unit) : '');
const addPrice = a => a.quote
  ? `${tx('যোগাযোগ করুন', 'Contact us')}<small>${tx('দাম আমাদের টিম জানাবে', 'Our team will quote')}</small>`
  : a.prepaid
    ? `${tk(a.price)}<small>${a.once ? tx('এককালীন', 'one-time') : tx('প্রিপেইড', 'prepaid')}${unitTxt(a)}</small>`
    : `${tk(amt(a.m))}<small>${per()}${unitTxt(a)}</small>`;

function growHint(key) {
  const first = [...new Set(suggestedFor(key).map(k => T(ADD[k].short)))].slice(0, 4);
  const rest = new Set(applicableFor(key).map(k => T(ADD[k].short)));
  first.forEach(x => rest.delete(x));
  if (!first.length) return '';
  const more = rest.size ? tx(` ও আরও ${n(rest.size)}টি অ্যাড-অন`, ` and ${n(rest.size)} more add-ons`) : '';
  return `<div class="grow-hint"><b>${tx('প্রয়োজনমতো যোগ করুন:', 'Add as needed:')}</b> ${first.join(', ')}${more}${tx(' — অর্ডারের সময় বেছে নিন', ', chosen when you order')}</div>`;
}

/* ---------- এক নজরে সব দাম ---------- */
function renderBoard() {
  const addCount = Object.keys(ADD).length;
  $('glance-sub').textContent = tx(
    `${n(SOLUTIONS.length)}টি মডিউল, ${n(TIERS.length)}টি ERP প্যাকেজ আর ${n(addCount)}টি অ্যাড-অন — সব এক জায়গায়। কোনো মডিউলে চাপ দিলে তার বিস্তারিত আর অর্ডারের অপশন দেখাবে।`,
    `${n(SOLUTIONS.length)} modules, ${n(TIERS.length)} ERP packages and ${n(addCount)} add-ons in one place. Tap a module to see its details and order.`);

  const rows = [];
  SOLUTIONS.forEach(s => s.plans.forEach(p => {
    const multi = s.plans.length > 1;
    const pname = T(p.name);
    const price = p.m
      ? `<span class="bd-price"><b class="num">${tk(amt(p.m))}</b><small>${per()}</small></span>`
      : `<span class="bd-free">${T(FREE)}</span>`;
    rows.push(`<button type="button" class="bd-row" data-go="${s.id}"${multi ? ` data-gplan="${p.id}"` : ''}>
      <span class="bd-line"><span class="bd-name">${s.name}</span>${pname !== s.name ? `<span class="bd-plan">${esc(pname)}</span>` : ''}<span class="bd-dots" aria-hidden="true"></span>${price}</span>
      <span class="bd-desc">${T(multi ? p.who : s.tagline)}</span></button>`);
  }));

  const tiers = TIERS.map(t => {
    const price = t.custom
      ? `<span class="bd-quote">${T(QUOTE)}</span>`
      : `<span class="bd-price"><b class="num">${tk(amt(t.m))}</b><small>${per()}</small></span>`;
    const act = t.custom
      ? `<button type="button" class="linkbtn" data-lplan="${t.id}" data-lead="${esc(`${t.name} — ${tx('কাস্টম কোটেশন', 'custom quote')}`)}">${T(t.cta)}</button>`
      : `<span>${tx('এককালীন ইমপ্লিমেন্টেশন', 'One-time implementation')} <b class="num">${implAmt(t)}</b></span><button type="button" class="linkbtn" data-order="${t.id}">${tx('অর্ডার করুন', 'Order now')}</button>`;
    return `<div class="bd-tier${t.pop ? ' pop' : ''}">
      <div class="bd-line"><span class="bd-name">${t.name}</span>${t.pop ? `<span class="bd-pop">${tx('জনপ্রিয়', 'Popular')}</span>` : ''}<span class="bd-dots" aria-hidden="true"></span>${price}</div>
      <p>${t.scope.map(T).join(' · ')}</p>
      <div class="bd-act">${act}</div></div>`;
  }).join('');

  const adds = CATS.map(([cid, label]) => {
    const ks = Object.keys(ADD).filter(k => ADD[k].cat === cid);
    return `<p class="bd-grp">${T(label)}</p>` + ks.map(k => {
      const a = ADD[k];
      const price = a.quote
        ? `<span class="bd-ask">${tx('যোগাযোগ করুন', 'Contact us')}</span>`
        : a.prepaid
          ? `<span class="bd-price"><b class="num">${tk(a.price)}</b><span class="bd-pre">${tx('প্রিপেইড', 'prepaid')}</span></span>`
          : `<span class="bd-price"><b class="num">${tk(amt(a.m))}</b><small>${per()}${unitTxt(a)}</small></span>`;
      return `<div class="bd-add"><span class="n">${T(a.name)}</span><span class="bd-dots" aria-hidden="true"></span>${price}</div>`;
    }).join('');
  }).join('');

  $('board').innerHTML = `
    <section class="bd-col" aria-labelledby="bd-mod-h">
      <div class="bd-h"><h3 id="bd-mod-h">${tx('একক মডিউল', 'Single modules')}</h3><span class="cnt">${tx(`${n(SOLUTIONS.length)}টি · আলাদা করে নিন`, `${n(SOLUTIONS.length)} · take any one`)}</span></div>
      ${rows.join('')}
    </section>
    <section class="bd-col" aria-labelledby="bd-erp-h">
      <div class="bd-h"><h3 id="bd-erp-h">Complete ERP</h3><span class="cnt">${tx('একাধিক মডিউল একসাথে', 'Several modules together')}</span></div>
      <div class="bd-tiers">${tiers}</div>
      <p class="bd-note">${tx('বার্ষিক অগ্রিমে Complete ERP-এর ইমপ্লিমেন্টেশন ফি ৫০% কম।', 'Pay a year in advance and Complete ERP implementation is 50% off.')}</p>
    </section>
    <details class="bd-col adds"${addsOpen ? ' open' : ''}>
      <summary class="bd-h"><h3>${tx('অ্যাড-অন', 'Add-ons')}</h3><span class="cnt">${tx(`${n(addCount)}টি · যার যা লাগে`, `${n(addCount)} · add what you need`)} ${svg('chev')}</span></summary>
      ${adds}
    </details>`;
}

/* ---------- সিঙ্গেল সলিউশন কার্ড ---------- */
function renderSolutions() {
  $('sol-grid').innerHTML = SOLUTIONS.map(s => {
    const sel = selected[s.id] || s.defaultPlan || s.plans[0].id;
    selected[s.id] = sel;
    const plan = s.plans.find(p => p.id === sel);
    const multi = s.plans.length > 1;
    const key = multi ? `${s.id}:${plan.id}` : s.id;
    const min = Math.min(...s.plans.map(p => p.m));
    const selfBadge = `<span class="badge-ss">${tx('অনলাইনে চালু', 'Activate online')}</span>`;
    const rows = multi ? `<div class="plans" role="radiogroup" aria-label="${esc(s.name + tx(' প্ল্যান', ' plans'))}">${s.plans.map(p => `
        <button type="button" class="plan" role="radio" aria-checked="${p.id === sel}" data-sol="${s.id}" data-plan="${p.id}">
          <span class="radio"></span>
          <span><span class="pname">${T(p.name)}${p.self ? selfBadge : ''}</span><span class="pwho">${T(p.who)}</span></span>
          <span class="pprice num">${p.m ? `${tk(amt(p.m))}<small>${per()}</small>` : T(FREE)}</span>
        </button>`).join('')}</div>` : '';
    const pname = !multi && T(plan.name) !== s.name ? `<b>${T(plan.name)}</b> · ` : '';
    const single = !multi ? `<div class="pwho" style="font-size:13.5px">${pname}${T(plan.who)}${plan.self ? selfBadge : ''}</div>` : '';
    const free = !plan.m;
    const cta = `<button type="button" class="btn btn-primary btn-block" data-order="${s.id}" data-oplan="${plan.id}">${free ? tx('ফ্রি চালু করুন', 'Activate free') : tx('অর্ডার করুন', 'Order now')}</button><p class="trial-note">${free ? tx('কোনো মাসিক চার্জ নেই', 'No monthly charge') : tx('১৪ দিন ফ্রি ট্রায়াল · কোনো পেমেন্ট লাগবে না', '14-day free trial · no payment needed')}</p>`;
    const priceBlock = min
      ? `<div class="from">${multi ? `<span class="lbl">${tx('শুরু', 'From')}</span>` : ''}<span class="amt num">${tk(amt(min))}</span><span class="per">${per()}</span></div><div class="alt">${altLine(min)}</div>`
      : `<div class="from"><span class="amt">${T(FREE)}</span></div><div class="alt">${tx('কোনো মাসিক চার্জ নেই', 'No monthly charge')}</div>`;
    return `<article class="sol" id="${s.id}">
      ${s.isNew ? `<span class="newb">${tx('নতুন', 'New')}</span>` : ''}
      <div class="sol-h"><span class="ic">${svg(s.icon)}</span><div><h3>${s.name}</h3><p>${T(s.tagline)}</p></div></div>
      <div class="ideal"><b>${tx('যাদের জন্য:', 'Ideal for:')}</b> ${T(s.ideal)}</div>
      <div>${priceBlock}${single}</div>
      ${rows}
      <div><div class="minilbl">${tx('বেসে অন্তর্ভুক্ত', 'Included in the base price')}</div><ul class="feat">${plan.f.map(x => `<li>${svg('check')}<span>${T(x)}</span></li>`).join('')}</ul></div>
      ${plan.impl ? implLine(plan) : ''}
      ${s.note ? `<div class="note">${T(s.note)}</div>` : ''}
      ${growHint(key)}
      ${cta}
    </article>`;
  }).join('');
}

/* ---------- Complete ERP কার্ড ও তুলনা টেবিল ---------- */
function renderTiers() {
  $('tiers').innerHTML = TIERS.map(t => {
    let priceHtml;
    if (t.custom) {
      priceHtml = `<div class="big"><span class="amt quote">${T(QUOTE)}</span></div><div class="alt">${tx('প্রতিষ্ঠানের চাহিদা ও আকার অনুযায়ী নির্ধারিত', 'Priced to your organisation\'s needs and size')}</div>`;
    } else {
      let alt = altLine(t.m);
      if (t.perUser) alt += tx(` · প্রতি ইউজার ~${tk(eff(t.m) / t.perUser)}/মাস`, ` · ~${tk(eff(t.m) / t.perUser)} per user/month`);
      priceHtml = `<div class="big"><span class="amt num">${tk(amt(t.m))}</span><span class="per">${per()}</span></div><div class="alt">${alt}</div>`;
    }
    const setup = t.impl ? implLine(t) : `<div class="setup"><span>${tx('ইমপ্লিমেন্টেশন', 'Implementation')}</span><b>${T(QUOTE)}</b></div>`;
    return `<article class="tier${t.pop ? ' pop' : ''}" id="${t.id}">
      ${t.pop ? `<span class="pop-badge">${tx('সবচেয়ে জনপ্রিয়', 'Most popular')}</span>` : ''}
      <div class="tier-h"><h3>${t.name}</h3><span class="tag">${T(t.tag)}</span></div>
      <p class="for">${T(t.for)}</p>
      ${priceHtml}
      <div class="kv">${t.kv.map(([b, s]) => `<div><b class="num">${T(b)}</b><span>${T(s)}</span></div>`).join('')}</div>
      ${(t.options || []).map(([h, d]) => `<div class="opt"><b>${T(h)}:</b> ${T(d)}</div>`).join('')}
      <ul class="feat">${t.f.map(x => `<li>${svg('check')}<span>${T(x)}</span></li>`).join('')}</ul>
      ${setup}
      ${t.custom
        ? `<button type="button" class="btn btn-outline btn-block" data-lplan="${t.id}" data-lead="${esc(`${t.name} — ${tx('কাস্টম কোটেশন', 'custom quote')}`)}">${T(t.cta)}</button>`
        : `<button type="button" class="btn ${t.pop ? 'btn-primary' : 'btn-outline'} btn-block" data-order="${t.id}">${tx('অর্ডার করুন', 'Order now')}</button><button type="button" class="linkbtn" style="justify-self:center" data-lplan="${t.id}" data-lead="${esc(`${t.name} — ${tx('ফ্রি ডেমো', 'free demo')}`)}">${tx('অথবা ফ্রি ডেমো বুক করুন', 'or book a free demo')}</button>`}
    </article>`;
  }).join('');

  const head = `<thead><tr><th scope="col">${tx('বৈশিষ্ট্য', 'Feature')}</th>${TIERS.map(x => `<th scope="col" class="${x.pop ? 'hl' : ''}">${x.name}<br><span class="num" style="font-weight:600;color:var(--muted);font-size:13px">${x.custom ? T(QUOTE) : `${tk(amt(x.m))}${per()}`}</span></th>`).join('')}</tr></thead>`;
  const cell = (v, i) => `<td class="${TIERS[i].pop ? 'hl' : ''}">${v === Y ? `<span class="yes" role="img" aria-label="${tx('আছে', 'Included')}">✓</span>` : v === N ? `<span class="no" role="img" aria-label="${tx('নেই', 'Not included')}">—</span>` : T(v)}</td>`;
  const body = COMPARE.map(r => r[0] === 'grp'
    ? `<tr class="grp"><td colspan="4">${T(r[1])}</td></tr>`
    : `<tr><td>${T(r[0])}</td>${r.slice(1).map(cell).join('')}</tr>`).join('');
  const impl = `<tr><td>${tx('এককালীন ইমপ্লিমেন্টেশন', 'One-time implementation')}</td>${TIERS.map((x, i) => cell(x.impl ? implAmt(x) : QUOTE, i)).join('')}</tr>`;
  $('cmp-table').innerHTML = head + `<tbody>${body}${impl}</tbody>`;
}

/* ---------- অ্যাড-অন অংশ ---------- */
function renderAddonSection() {
  const tabs = [['popular', { bn: 'জনপ্রিয়', en: 'Popular' }], ...CATS, ['all', { bn: 'সব', en: 'All' }]];
  $('add-filter').innerHTML = tabs.map(([id, label]) =>
    `<button type="button" class="pk" data-afilter="${id}" aria-pressed="${addFilter === id}">${T(label)}</button>`).join('');
  const keys = addFilter === 'popular' ? FEATURED
    : Object.keys(ADD).filter(k => addFilter === 'all' || ADD[k].cat === addFilter);
  $('addon-grid').innerHTML = keys.map(k => {
    const a = ADD[k];
    return `<div class="addon"><div><h4>${T(a.name)}</h4><p>${T(a.d)}</p></div><div class="r num">${addPrice(a)}</div></div>`;
  }).join('');
}

/* ---------- সেবা, সাধারণ জিজ্ঞাসা, WhatsApp ---------- */
function renderStatic() {
  $('svc').innerHTML = SERVICES.map(([h, d, p, s]) =>
    `<div class="svc-row"><h4>${T(h)}</h4><p>${T(d)}</p><div class="r num">${T(p)}${s ? `<small>${T(s)}</small>` : ''}</div></div>`).join('');
  const open = [...document.querySelectorAll('#faq-list details')].map(d => d.open);
  $('faq-list').innerHTML = FAQ.map(([q, a], i) =>
    `<details${open[i] ? ' open' : ''}><summary>${T(q)}${svg('chev')}</summary><div class="a">${T(a)}</div></details>`).join('');
  const wa = document.querySelector('a.wa');
  if (wa) wa.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(tx('আসসালামু আলাইকুম, ERP17-এর প্যাকেজ সম্পর্কে জানতে চাই।', 'Hello, I\'d like to know more about ERP17 packages.'))}`;
}

function renderAll() { renderBoard(); renderSolutions(); renderTiers(); renderAddonSection(); }

function setBilling(mode) {
  billing = PERIODS[mode] ? mode : 'monthly';
  document.querySelectorAll('[data-bill]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bill === billing)));
  renderAll();
}

function goTo(id) {
  const el = $(id);
  if (!el) return;
  if (el.tagName === 'DETAILS') el.open = true;
  el.scrollIntoView({ block: 'start' });
  if (el.classList.contains('sol') || el.classList.contains('tier')) {
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 2200);
  }
  if (history.replaceState) history.replaceState(null, '', '#' + id);
}

/* ===== ডেমো / ট্রায়ালের ফর্ম ===== */
const dlg = $('lead');
const submitBtn = $('f-submit');
const submitHTML = submitBtn.innerHTML;
/* ctx = { plan, modules } হলে CRM lead; null হলে সাধারণ পরামর্শ (expert session) */
let leadCtx = null;
function openLead(planName, ctx = null) {
  leadCtx = ctx;
  const name = LEADS[planName] ? T(LEADS[planName]) : planName;
  $('f-plan').value = tx(`${name} (${T(P().label)} বিলিং)`, `${name} (${T(P().label)} billing)`);
  $('lead-form-view').hidden = false;
  $('lead-ok').hidden = true;
  $('f-err').hidden = true;
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  setTimeout(() => $('f-name').focus(), 50);
}
function closeLead() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }

async function submitLead(e) {
  e.preventDefault();
  const f = e.target;
  const phone = f.phone.value.replace(/[০-৯]/g, c => BND.indexOf(c)).replace(/[\s-]/g, '');
  const data = {
    plan: f.plan.value.trim(), name: f.name.value.trim(),
    company: f.company.value.trim(), designation: f.designation.value.trim(),
    email: f.email.value.trim(), phone
  };
  const err = $('f-err');
  const phoneOk = /^(\+?88)?01[3-9]\d{8}$/.test(phone);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email);
  if (!data.name || !data.company || !data.designation || !phoneOk || !emailOk) {
    err.textContent = !phoneOk && phone
      ? tx('সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।', 'Enter a valid mobile number (e.g. 01XXXXXXXXX).')
      : !emailOk && data.email
        ? tx('সঠিক ইমেইল ঠিকানা দিন, যেমন name@company.com।', 'Enter a valid email address, e.g. name@company.com.')
        : tx('তারকা চিহ্নিত সব ঘর পূরণ করুন।', 'Please fill in every field marked *.');
    err.hidden = false;
    return;
  }
  err.hidden = true;
  submitBtn.disabled = true;
  submitBtn.textContent = tx('পাঠানো হচ্ছে…', 'Sending…');
  const API = SITE.api || {};
  const res = leadCtx
    ? await window.postForm(API.websiteLeadsUrl, {
        name: data.name,
        designation: data.designation,
        company_name: data.company,
        employee_count: 0,
        plan_name: leadCtx.plan,
        modules_needed: leadCtx.modules,
        email: data.email,
        mobile_no: phone,
        address: '',
        description: data.plan,   // প্যাকেজ, অ্যাড-অন, দাম ও বিলিং — ফর্মের "নির্বাচিত প্যাকেজ" ঘর
        organization_id: API.organizationId || '',
        company_id: API.companyId || '',
        branch_id: API.branchId || ''
      })
    : await window.postForm(API.expertSessionsUrl, {
        name: data.name,
        company_name: data.company,
        designation: data.designation,
        mobile: phone,
        email: data.email,
        topic: 'pricing',
        message: data.plan
      });
  submitBtn.disabled = false;
  submitBtn.innerHTML = submitHTML;
  if (res.invalid) {
    err.textContent = res.message || tx('তথ্যগুলো দেখে আবার চেষ্টা করুন।', 'Please check your details and try again.');
    err.hidden = false;
    return;
  }
  if (res.ok) {
    $('ok-h').textContent = tx('ধন্যবাদ! অনুরোধ পেয়েছি', 'Thank you! We\'ve got your request');
    $('ok-msg').textContent = tx(
      `${data.name}, আপনার "${data.plan}" অনুরোধ পেয়েছি। আমাদের প্রতিনিধি শীঘ্রই ${data.phone} নম্বরে যোগাযোগ করবেন।`,
      `${data.name}, we've received your request for "${data.plan}". Our team will call you on ${data.phone} shortly.`);
  } else {
    // API-তে পৌঁছানো না গেলে WhatsApp-এ পাঠানোর ব্যবস্থা
    const text = tx(
      `ERP17 ডেমো/ট্রায়াল অনুরোধ\nপ্যাকেজ: ${data.plan}\nনাম: ${data.name}\nপ্রতিষ্ঠান: ${data.company}\nপদবি: ${data.designation}\nমোবাইল: ${data.phone}\nEmail: ${data.email}`,
      `ERP17 demo/trial request\nPackage: ${data.plan}\nName: ${data.name}\nCompany: ${data.company}\nDesignation: ${data.designation}\nMobile: ${data.phone}\nEmail: ${data.email}`);
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    $('ok-h').textContent = tx('প্রায় শেষ — WhatsApp-এ পাঠিয়ে দিন', 'Almost done: send it on WhatsApp');
    $('ok-msg').textContent = tx(
      'WhatsApp-এ আপনার তথ্যসহ একটি মেসেজ তৈরি হয়েছে — "Send" চাপলেই আমরা পেয়ে যাব। অথবা সরাসরি কল করুন ০১৯৮২-২১১০০০।',
      'A WhatsApp message with your details is ready. Press "Send" and it reaches us. Or call us directly on 01982-211000.');
  }
  $('lead-form-view').hidden = true;
  $('lead-ok').hidden = false;
  f.reset();
}

/* ===== ক্লিক ===== */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-plan],[data-go],[data-lead],[data-signup],[data-close],[data-order],[data-bill],[data-afilter]');
  if (!t) return;
  if (t.dataset.bill) { setBilling(t.dataset.bill); return; }
  if (t.dataset.afilter) { addFilter = t.dataset.afilter; renderAddonSection(); document.querySelector(`[data-afilter="${addFilter}"]`)?.focus(); return; }
  if (t.dataset.plan) { selected[t.dataset.sol] = t.dataset.plan; renderSolutions(); document.querySelector(`[data-sol="${t.dataset.sol}"][data-plan="${t.dataset.plan}"]`)?.focus(); return; }
  if (t.dataset.go) {
    if (t.dataset.gplan) { selected[t.dataset.go] = t.dataset.gplan; renderSolutions(); }
    goTo(t.dataset.go);
    return;
  }
  if (t.dataset.order) {
    const id = t.dataset.order, tier = TIERS.find(x => x.id === id);
    if (tier) {
      openOrder({ key: id, name: tier.name, who: tier.kv.map(([b, l]) => `${T(b)} ${T(l)}`).join(' · '), m: tier.m, impl: tier.impl || 0, implFrom: !!tier.implFrom, implHalf: !!tier.implHalf });
    } else {
      const sol = SOLUTIONS.find(x => x.id === id), pl = sol.plans.find(x => x.id === t.dataset.oplan) || sol.plans[0];
      openOrder({ key: sol.plans.length > 1 ? `${id}:${pl.id}` : id, sol: id, plan: pl.id, m: pl.m, impl: pl.impl || 0, implFrom: !!pl.implFrom, implHalf: !!pl.implHalf });
    }
    return;
  }
  if (t.dataset.lead) {
    openLead(t.dataset.lead, t.dataset.lplan ? { plan: t.dataset.lplan, modules: tierModules(t.dataset.lplan) } : null);
    return;
  }
  if (t.dataset.signup) {
    if (CONFIG.signupUrl) location.href = `${CONFIG.signupUrl}${CONFIG.signupUrl.includes('?') ? '&' : '?'}plan=${t.dataset.signup}&billing=${billing}`;
    else openLead(`${t.dataset.name} — ${tx('১৪ দিন ফ্রি ট্রায়াল', '14-day free trial')}`, { plan: t.dataset.signup, modules: crmModules([t.dataset.signup]) });
    return;
  }
  if (t.hasAttribute('data-close')) closeLead();
});
dlg.addEventListener('click', e => { if (e.target === dlg) closeLead(); });
$('lead-form').addEventListener('submit', submitLead);

/* ===== অর্ডার পপআপ ===== */
const odlg = $('order');
const order = { key: '', name: '', who: '', m: 0, impl: 0, implFrom: false, implHalf: false, qty: {}, picks: [], q: '' };

/* সলিউশনের নাম ও বিবরণ ভাষা বদলালে আবার তৈরি হয় */
function orderLabels() {
  if (!order.sol) return;
  const sol = SOLUTIONS.find(x => x.id === order.sol), pl = sol.plans.find(x => x.id === order.plan);
  order.name = T(pl.name) === sol.name ? sol.name : `${sol.name} — ${T(pl.name)}`;
  order.who = T(pl.who);
}
function tierLabels() {
  const tier = TIERS.find(x => x.id === order.key);
  if (tier) order.who = tier.kv.map(([b, l]) => `${T(b)} ${T(l)}`).join(' · ');
}

function openOrder(o) {
  Object.assign(order, { sol: '', plan: '', impl: 0, implFrom: false, implHalf: false, qty: {}, picks: [], q: '' }, o);
  orderLabels();
  if (MODULE_PICKS[order.key]?.all) order.picks = [...MODULE_PICKS[order.key].list];   // Business: সব আগে থেকে বাছাই
  $('o-search').value = '';
  $('o-more').open = false;
  renderOrder();
  if (odlg.showModal) odlg.showModal(); else odlg.setAttribute('open', '');
}
const closeOrder = () => (odlg.close ? odlg.close() : odlg.removeAttribute('open'));

function orderTotals() {
  let monthly = order.m, prepaid = 0;
  const lines = [], quotes = [];
  applicableFor(order.key).forEach(k => {
    const q = order.qty[k] || 0;
    if (!q) return;
    const a = ADD[k], nm = T(a.name);
    if (a.quote) { quotes.push(nm); lines.push(tx(`${nm} (দাম পরে জানানো হবে)`, `${nm} (price to be confirmed)`)); }
    else if (a.prepaid) { prepaid += a.price * q; lines.push(`${nm} × ${n(q)}`); }
    else { monthly += a.m * q; lines.push(a.type === 'one' ? nm : `${nm} × ${n(q)}`); }
  });
  return { monthly, prepaid, lines, quotes };
}

function itemHTML(k) {
  const a = ADD[k], q = order.qty[k] || 0, on = q > 0, nm = T(a.name);
  const qtyRow = on && a.type === 'qty'
    ? `<div class="o-qty"><span>${tx('সংখ্যা', 'Quantity')}</span><div class="stp"><button type="button" data-oq="${k}" data-d="-1" aria-label="${esc(tx(`${nm} কমান`, `Fewer ${nm}`))}" ${q <= 1 ? 'disabled' : ''}>−</button><output class="num">${n(q)}</output><button type="button" data-oq="${k}" data-d="1" aria-label="${esc(tx(`${nm} বাড়ান`, `More ${nm}`))}">+</button></div></div>` : '';
  return `<div class="o-item${on ? ' on' : ''}">
      <input type="checkbox" id="oa-${k}" data-ochk="${k}" ${on ? 'checked' : ''}>
      <label for="oa-${k}"><b>${nm}</b><span>${T(a.d)}</span></label>
      <div class="p num">${addPrice(a)}</div>
      ${qtyRow}
    </div>`;
}

function renderOrder() {
  orderLabels(); tierLabels();
  $('o-title').textContent = order.name;
  $('o-sub').textContent = order.who;
  document.querySelectorAll('[data-obill]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.obill === billing)));
  $('o-base').innerHTML = `<div><b>${tx('বেস প্যাকেজ', 'Base package')}</b><small>${esc(order.who)}</small></div><div class="p num">${order.m ? `${tk(amt(order.m))}<small style="display:inline;font-weight:500;font-size:13px;color:var(--brand-800)">${per()}</small>` : T(FREE)}</div>`;

  const pc = MODULE_PICKS[order.key];
  $('o-picks-sec').hidden = !pc;
  if (pc) {
    const cnt = order.picks.length, total = pc.list.length;
    const full = pc.max && cnt >= pc.max;
    $('o-picks-h').textContent = pc.max
      ? tx(`আপনার ${n(pc.max)}টি মডিউল বেছে নিন`, `Choose your ${n(pc.max)} modules`)
      : tx('কোন মডিউলগুলো চালু করবেন?', 'Which modules should we switch on?');
    $('o-picks').innerHTML = pc.list.map(m => {
      const on = order.picks.includes(m);
      const lock = pc.all && on && cnt === 1;   // অন্তত ১টি থাকতে হবে
      return `<button type="button" class="pk" aria-pressed="${on}" data-opick="${esc(m)}" ${(!on && full) || lock ? 'disabled' : ''}>${m}</button>`;
    }).join('');
    let note;
    if (pc.max) {
      note = full
        ? tx(`বাছাই সম্পূর্ণ (${n(pc.max)}/${n(pc.max)})। বদলাতে আগে একটি বাদ দিন।`, `Selection complete (${n(pc.max)}/${n(pc.max)}). To change, remove one first.`)
        : tx(`আরও ${n(pc.max - cnt)}টি বেছে নিন (${n(cnt)}/${n(pc.max)})। চাইলে পরে আমাদের টিমের সাথে ঠিক করতে পারবেন।`, `Pick ${n(pc.max - cnt)} more (${n(cnt)}/${n(pc.max)}). You can also finalise this later with our team.`);
    } else {
      note = tx(`প্যাকেজে সব ${n(total)}টি মডিউল আছে। যেগুলো এখন লাগবে না, চাপ দিয়ে বাদ দিন (${n(cnt)}/${n(total)} বাছাই করা) — দাম একই থাকবে।`,
                `All ${n(total)} modules are included. Tap any you don't need right now to switch it off (${n(cnt)}/${n(total)} selected); the price stays the same.`);
      const paid = order.picks.filter(m => !FREE_MODULES.includes(m)).length;
      const g = TIERS.find(x => x.id === 'growth');
      if (paid <= 3) note += tx(` ৩টি বা তার কম মডিউল লাগলে ${g.name} (${tk(amt(g.m))}${per()}) সাশ্রয়ী।`, ` If you need 3 modules or fewer, ${g.name} (${tk(amt(g.m))}${per()}) costs less.`);
    }
    $('o-picks-note').textContent = note;
  }

  // প্রস্তাবিত অ্যাড-অন
  const sug = suggestedFor(order.key);
  const more = applicableFor(order.key).filter(k => !sug.includes(k));
  $('o-sug-sec').hidden = !sug.length;
  $('o-sug').innerHTML = sug.map(itemHTML).join('');

  // আরও অ্যাড-অন (ধরন অনুযায়ী, খোঁজার সুবিধাসহ — দুই ভাষাতেই খোঁজা যায়)
  $('o-more').hidden = !more.length;
  const picked = more.filter(k => order.qty[k]).length;
  $('o-more-label').innerHTML = `${sug.length ? tx('আরও অ্যাড-অন', 'More add-ons') : tx('অ্যাড-অন', 'Add-ons')} (${n(more.length)})${picked ? `<span class="o-count">${tx(`${n(picked)}টি নেওয়া`, `${n(picked)} added`)}</span>` : ''}`;
  $('o-search').hidden = more.length <= 6;
  const q = order.q.trim().toLowerCase();
  const hay = k => [ADD[k].name, ADD[k].short, ADD[k].d].map(v => `${v.bn} ${v.en}`).join(' ').toLowerCase();
  const shown = q ? more.filter(k => hay(k).includes(q)) : more;
  $('o-more-list').innerHTML = CATS.map(([cid, label]) => {
    const ks = shown.filter(k => ADD[k].cat === cid);
    return ks.length ? `<div class="o-grp"><h5>${T(label)}</h5><div class="o-list">${ks.map(itemHTML).join('')}</div></div>` : '';
  }).join('') || `<p class="o-empty">${esc(tx(`"${order.q}" মেলে এমন কোনো অ্যাড-অন নেই।`, `No add-ons match "${order.q}".`))}</p>`;

  // মোট
  const { monthly, prepaid, lines, quotes } = orderTotals();
  $('o-total').innerHTML = monthly
    ? `${tk(amt(monthly))}<small> ${per()} · ${tx('VAT ব্যতীত', 'excl. VAT')}</small>`
    : `${T(FREE)}<small> · ${tx('কোনো মাসিক চার্জ নেই', 'no monthly charge')}</small>`;
  const meta = [];
  if (monthly) {
    if (billing === 'monthly') meta.push(tx(`বার্ষিক নিলে ${tk(monthly * 10)}/বছর — <span class="g">${tk(monthly * 2)} সাশ্রয়</span>`, `Yearly: ${tk(monthly * 10)}/year, <span class="g">you save ${tk(monthly * 2)}</span>`));
    else meta.push(`<span class="g">${tx(`মাসিকের তুলনায় ${tk(monthly * P().months - amt(monthly))} সাশ্রয় (${freeDays()} ফ্রি)`, `You save ${tk(monthly * P().months - amt(monthly))} vs monthly (${freeDays()} free)`)}</span>`);
  }
  if (prepaid) meta.push(tx(`+ প্রিপেইড (SMS, AI টোকেন): ${tk(prepaid)}`, `+ Prepaid (SMS, AI tokens): ${tk(prepaid)}`));
  if (quotes.length) meta.push(tx(`+ ${quotes.join(', ')}: দাম আমাদের টিম জানাবে`, `+ ${quotes.join(', ')}: our team will confirm the price`));
  if (order.impl) meta.push(`+ ${tx('এককালীন ইমপ্লিমেন্টেশন', 'One-time implementation')}: ${tk(implFee(order))}${halfImpl(order) ? tx(' (বার্ষিকে ৫০% ছাড়)', ' (50% off with yearly billing)') : ''}`);
  $('o-meta').innerHTML = meta.map(x => `<span>${x}</span>`).join('');
  $('o-go').textContent = lines.length ? tx('অ্যাড-অনসহ এগিয়ে যান', 'Continue with add-ons') : tx('এগিয়ে যান', 'Continue');
}

function proceedOrder(withAddons) {
  const { monthly, prepaid, lines } = withAddons ? orderTotals() : { monthly: order.m, prepaid: 0, lines: [] };
  const addons = withAddons ? applicableFor(order.key).filter(k => order.qty[k]).map(k => `${k}:${order.qty[k]}`).join(',') : '';
  const pc = MODULE_PICKS[order.key];
  const picks = pc ? order.picks.join('|') : '';
  const pickTxt = !pc || !order.picks.length ? ''
    : pc.all && order.picks.length === pc.list.length ? tx(` (সব ${n(pc.list.length)}টি মডিউল)`, ` (all ${n(pc.list.length)} modules)`) : ` (${order.picks.join(', ')})`;
  if (CONFIG.signupUrl) {
    const u = new URL(CONFIG.signupUrl, location.href);
    u.searchParams.set('plan', order.key);
    u.searchParams.set('billing', billing);
    if (addons) u.searchParams.set('addons', addons);
    if (picks) u.searchParams.set('modules', picks);
    u.searchParams.set('total', String(amt(monthly)));
    if (prepaid) u.searchParams.set('prepaid', String(prepaid));
    u.searchParams.set('lang', L());
    location.href = u.toString();
    return;
  }
  // রেজিস্ট্রেশন লিংক সেট করা না থাকলে: অর্ডারের সারাংশসহ ফর্ম
  closeOrder();
  const price = monthly ? `${tk(amt(monthly))}${per()}` : T(FREE);
  const impl = order.impl ? tx(` + এককালীন ইমপ্লিমেন্টেশন ${tk(implFee(order))}`, ` + one-time implementation ${tk(implFee(order))}`) : '';
  const pre = prepaid ? tx(` + প্রিপেইড ${tk(prepaid)}`, ` + prepaid ${tk(prepaid)}`) : '';
  // CRM-এর জন্য: কোন প্যাকেজ আর কোন মডিউলগুলো
  let modules;
  if (order.sol) modules = crmModules([order.sol === 'pos' && order.plan === 'resto' ? 'resto' : order.sol]);
  else modules = order.picks.length ? pickModules(order.picks) : tierModules(order.key);
  openLead(`${order.name}${pickTxt}${lines.length ? ' + ' + lines.join(', ') : ''} — ${price}${pre}${impl}`, { plan: order.key, modules });
}

odlg.addEventListener('click', e => {
  if (e.target === odlg) { closeOrder(); return; }
  const t = e.target.closest('[data-oclose],[data-obill],[data-oq],[data-opick]');
  if (!t) return;
  if ('oclose' in t.dataset) { closeOrder(); return; }
  if (t.dataset.obill) { setBilling(t.dataset.obill); renderOrder(); return; }
  if (t.dataset.oq) {
    const k = t.dataset.oq;
    order.qty[k] = Math.max(1, (order.qty[k] || 1) + Number(t.dataset.d));
    renderOrder();
    document.querySelector(`[data-oq="${k}"][data-d="${t.dataset.d}"]`)?.focus();
    return;
  }
  if (t.dataset.opick) {
    const m = t.dataset.opick, i = order.picks.indexOf(m), pc = MODULE_PICKS[order.key] || {};
    if (i >= 0) { if (!(pc.all && order.picks.length === 1)) order.picks.splice(i, 1); }
    else if (!pc.max || order.picks.length < pc.max) order.picks.push(m);
    renderOrder();
    document.querySelector(`[data-opick="${CSS.escape(m)}"]`)?.focus();
  }
});
odlg.addEventListener('change', e => {
  const k = e.target.dataset.ochk;
  if (!k) return;
  order.qty[k] = e.target.checked ? 1 : 0;
  renderOrder();
  $('oa-' + k)?.focus();
});
$('o-search').addEventListener('input', e => { order.q = e.target.value; renderOrder(); });
$('o-skip').addEventListener('click', () => proceedOrder(false));
$('o-go').addEventListener('click', () => proceedOrder(true));
$('board').addEventListener('toggle', e => { if (e.target.matches && e.target.matches('details.adds')) addsOpen = e.target.open; }, true);

/* ভাষা বদলালে পুরো পেজ নতুন ভাষায় আঁকা হয় */
document.addEventListener('langchange', () => {
  renderStatic();
  renderAll();
  if (odlg.open) renderOrder();
});

/* ===== শুরু ===== */
const qs = new URLSearchParams(location.search);
billing = PERIODS[qs.get('billing')] ? qs.get('billing') : CONFIG.defaultBilling;
renderStatic();
setBilling(billing);
if (location.hash.length > 1) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id === 'compare') $('compare').open = true;
  setTimeout(() => goTo(id), 150);
}
}
if (window.__siteReady) erp17Pricing();
else document.addEventListener('site:ready', erp17Pricing, { once: true });
