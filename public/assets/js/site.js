/* =====================================================================
   ERP17 ওয়েবসাইট — সাধারণ স্ক্রিপ্ট
   ভাষা বদল, হেডার মেনু, মোবাইল মেনু, ট্যাব ও যোগাযোগ ফর্ম
   ===================================================================== */
window.SITE = {
  // প্রথমবার কোন ভাষায় খুলবে তা src/lib/design/markup.js-এর DEFAULT_LANG-এ ঠিক করা হয়
  whatsapp: '8801982211000',         // WhatsApp নম্বর (দেশের কোডসহ)
  newsletterEndpoint: '',            // নিউজলেটার সাবস্ক্রিপশন যে URL-এ POST (JSON: email, edition) হবে; ফাঁকা থাকলে WhatsApp
  // API: যোগাযোগ ফর্ম → expert-sessions, প্রাইসিংয়ের অর্ডার/ডেমো ফর্ম → CRM website-leads।
  // URL ও আইডি আসে src/lib/api-config.js থেকে (window.ERP17_API, app/layout.js বসায়)।
  api: window.ERP17_API || {}
};

/* ---------- API-তে ফর্ম পাঠানো ----------
   ফল: { ok, invalid, message }
   invalid = সার্ভার তথ্য গ্রহণ করেনি (400/422) — ব্যবহারকারীকে ঠিক করতে বলুন;
   ok ও invalid দুটোই false = নেটওয়ার্ক/সার্ভারের সমস্যা — WhatsApp-এ পাঠানোর ব্যবস্থা। */
window.postForm = async function (url, payload) {
  if (!url) return { ok: false, invalid: false, message: '' };
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const text = await r.text();
    let body = {};
    try { body = text ? JSON.parse(text) : {}; } catch (e) { body = {}; }
    const first = body && body.errors ? (Object.values(body.errors)[0] || [])[0] : '';
    return {
      ok: r.ok,
      invalid: r.status === 422 || r.status === 400,
      message: (r.ok ? body.message : first || body.message) || ''
    };
  } catch (err) {
    return { ok: false, invalid: false, message: '' };
  }
};

/* ---------- আইকন ----------
   আইকনের SVG sprite সার্ভারেই বসানো হয় (src/lib/design/icons.js → app/layout.js);
   পেজে <svg class="i"><use href="#i-..."></use></svg> দিয়ে ব্যবহার হয়। */

/* ---------- ভাষা ---------- */
const Lang = (() => {
  const root = document.documentElement;
  const get = () => root.getAttribute('data-lang') || 'bn';
  let titleEn = '';
  function apply(l) {
    root.setAttribute('data-lang', l);
    root.lang = l;
    document.querySelectorAll('[data-ph-en]').forEach(el => { el.placeholder = el.getAttribute('data-ph-' + l) || el.placeholder; });
    document.querySelectorAll('[data-alt-en]').forEach(el => { el.alt = el.getAttribute('data-alt-' + l) || el.alt; });
    document.querySelectorAll('[data-aria-en]').forEach(el => { el.setAttribute('aria-label', el.getAttribute('data-aria-' + l)); });
    document.querySelectorAll('option[data-en]').forEach(o => { o.textContent = o.getAttribute('data-' + l); });
    // পেজের বাংলা শিরোনাম <meta name="title-bn">-এ (src/lib/design/pages.js), ইংরেজিটি <title>-এ
    if (!titleEn) titleEn = document.title;
    const tb = document.querySelector('meta[name="title-bn"]');
    document.title = l === 'bn' && tb && tb.content ? tb.content : titleEn;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === l)));
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  }
  function set(l) {
    try { localStorage.setItem('erp17-lang', l); } catch (e) {}
    apply(l);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set-lang]');
    if (b) set(b.dataset.setLang);
  });
  apply(get());
  return { get, set, t: (en, bn) => (get() === 'bn' ? bn : en) };
})();
window.Lang = Lang;

/* ---------- হেডার: Products ও Resources মেনু (একটি খুললে অন্যটি বন্ধ) ---------- */
document.querySelectorAll('.menu .dd').forEach(dd => {
  const btn = dd.querySelector('button');
  const open = v => {
    if (v) document.querySelectorAll('.menu .dd.open').forEach(o => {
      if (o !== dd) { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); }
    });
    dd.classList.toggle('open', v);
    btn.setAttribute('aria-expanded', String(v));
  };
  const hover = () => window.matchMedia('(hover:hover)').matches;
  let viaHover = false;   // মাউস রাখলেই খোলে; তখন প্রথম ক্লিকে বন্ধ না হয়ে খোলা থাকে
  btn.addEventListener('click', () => {
    if (viaHover) { viaHover = false; open(true); return; }
    open(!dd.classList.contains('open'));
  });
  dd.addEventListener('mouseenter', () => { if (hover()) { viaHover = !dd.classList.contains('open'); open(true); } });
  dd.addEventListener('mouseleave', () => { if (hover()) { viaHover = false; open(false); } });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('open')) { open(false); btn.focus(); } });
  dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) open(false); });
});

/* ---------- মোবাইল মেনু ---------- */
(function () {
  const b = document.querySelector('.burger'), m = document.querySelector('.m-menu');
  if (!b || !m) return;
  const set = v => {
    m.classList.toggle('open', v);
    b.setAttribute('aria-expanded', String(v));
    b.querySelector('use').setAttribute('href', v ? '#i-x' : '#i-menu');
    document.body.style.overflow = v ? 'hidden' : '';
  };
  b.addEventListener('click', () => set(!m.classList.contains('open')));
  // লিংকে চাপলে বা প্যানেলের বাইরের ছায়ায় চাপলে বন্ধ
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('a')) set(false); });
  // Products / Resources — একটি খুললে অন্যটি বন্ধ
  const groups = [...m.querySelectorAll('details')];
  groups.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) groups.forEach(o => { if (o !== d) o.open = false; });
  }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); b.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 1080) set(false); });
})();

/* ---------- ট্যাব (হোমের মডিউল অংশ) ---------- */
document.querySelectorAll('[data-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const show = t => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      show(n); n.focus();
    });
  });
});

/* ---------- যোগাযোগ ফর্ম ---------- */
(function () {
  const f = document.getElementById('contact-form');
  if (!f) return;
  const msg = document.getElementById('form-msg');
  // contact.html#demo বা ?topic=quote দিয়ে এলে বিষয় আগে থেকে বাছাই
  const want = new URLSearchParams(location.search).get('topic') || (location.hash === '#demo' ? 'demo' : '');
  if (want && f.topic.querySelector(`option[value="${want}"]`)) f.topic.value = want;
  const prod = new URLSearchParams(location.search).get('product');
  if (prod && f.product.querySelector(`option[value="${prod}"]`)) f.product.value = prod;

  const btn = f.querySelector('button[type="submit"]');
  const btnHTML = btn.innerHTML;
  const bad = (en, bn, field) => {
    msg.className = 'form-msg is-bad';
    msg.textContent = Lang.t(en, bn);
    msg.hidden = false;
    if (field) field.focus();
  };

  f.addEventListener('submit', async e => {
    e.preventDefault();
    msg.hidden = true;
    const d = Object.fromEntries(new FormData(f).entries());
    Object.keys(d).forEach(k => { d[k] = String(d[k]).trim(); });
    // বাংলা কিবোর্ডে লেখা নম্বরও চলবে (০১৭… → 017…)
    d.phone = d.phone.replace(/[০-৯]/g, c => '০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[\s-]/g, '');
    const empty = ['name', 'company', 'designation'].find(k => !d[k]);
    if (empty) return bad('Please fill in every field marked *.', 'তারকা চিহ্নিত সব ঘর পূরণ করুন।', f[empty]);
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(d.phone)) return bad('Please enter a valid mobile number (e.g. 01XXXXXXXXX).', 'সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।', f.phone);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return bad('Please enter a valid email address, e.g. name@company.com.', 'সঠিক ইমেইল ঠিকানা দিন, যেমন name@company.com।', f.email);

    const topic = f.topic.selectedOptions[0].textContent.trim();
    const product = f.product.selectedOptions[0].textContent.trim();
    btn.disabled = true;
    btn.textContent = Lang.t('Sending…', 'পাঠানো হচ্ছে…');
    // expert-sessions API (আগের সাইটের মতো একই ঘর) + বিষয়, প্রোডাক্ট ও বার্তা
    const res = await window.postForm(SITE.api.expertSessionsUrl, {
      name: d.name,
      company_name: d.company,
      designation: d.designation,
      mobile: d.phone,
      email: d.email,
      topic: d.topic,
      product: d.product,
      message: d.message || ''
    });
    btn.disabled = false;
    btn.innerHTML = btnHTML;

    if (res.invalid) return bad(res.message || 'Please check your details and try again.', res.message || 'তথ্যগুলো দেখে আবার চেষ্টা করুন।');
    if (!res.ok) {
      // API কাজ না করলে WhatsApp-এ তথ্যসহ মেসেজ
      const text = `ERP17 — ${topic}\n${Lang.t('Name', 'নাম')}: ${d.name}\n${Lang.t('Company', 'প্রতিষ্ঠান')}: ${d.company}\n${Lang.t('Designation', 'পদবি')}: ${d.designation}\n${Lang.t('Mobile', 'মোবাইল')}: ${d.phone}\nEmail: ${d.email}\n${Lang.t('Product', 'প্রোডাক্ট')}: ${product}\n${d.message || ''}`;
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    msg.className = 'form-msg is-ok';
    msg.textContent = res.ok
      ? (Lang.get() === 'en' && res.message) || Lang.t('Thank you! Our team will call you shortly.', 'ধন্যবাদ! আমাদের টিম শিগগিরই আপনাকে কল করবে।')
      : Lang.t('We could not reach our server, so your message is ready in WhatsApp — just press send.', 'সার্ভারে পৌঁছানো যায়নি, তাই আপনার মেসেজ WhatsApp-এ তৈরি — শুধু পাঠান চাপুন।');
    msg.hidden = false;
    if (res.ok) f.reset();
  });
})();

/* ---------- পেজের ভেতরের মেনু: আরও আছে বোঝাতে ডান কিনারা আবছা ---------- */
document.querySelectorAll('.subnav .wrap').forEach(w => {
  const upd = () => w.classList.toggle('fade', w.scrollLeft + w.clientWidth < w.scrollWidth - 4);
  w.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('resize', upd);
  document.addEventListener('langchange', upd);
  upd();
});

/* ---------- বছর ---------- */
document.querySelectorAll('[data-year]').forEach(el => {
  const y = String(new Date().getFullYear());
  el.textContent = el.closest('[lang="bn"]') ? y.replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]) : y;
});

/* =====================================================================
   রিসোর্স পেজ — ব্লগ, এডুকেশন, নিউজলেটার, পোর্টফোলিও
   ===================================================================== */
const bnNum = n => String(n).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]);

/* ---------- তালিকা ফিল্টার: ক্যাটাগরি বাটন, সার্চ, "আরও দেখুন" ----------
   [data-flist="9"]          আইটেমের তালিকা (সংখ্যা = একবারে কয়টি দেখাবে, 0 = সব)
   [data-item]               প্রতিটি আইটেম; data-cat="hrm", data-type="video" ইত্যাদি
   [data-f="cat"][data-v=""] ফিল্টার বাটন (একই গ্রুপের সব বাটন একসাথে চলে)
   [data-fsearch]            সার্চ ইনপুট;  [data-fq="payroll"] জনপ্রিয় সার্চ
   [data-fdefault]           শুধু ফিল্টার ছাড়া অবস্থায় দেখায় (যেমন ফিচার্ড পোস্ট)
   [data-fhide]              ফিল্টার ছাড়া অবস্থায় তালিকায় লুকানো (ফিচার্ডটির দ্বিতীয় কপি)
   [data-fsection]           ভেতরে কিছু না থাকলে পুরো অংশ লুকায় (যেমন বছরের গ্রুপ)
   [data-fempty] [data-fcount] [data-fmore] [data-fclear] */
(function () {
  const list = document.querySelector('[data-flist]');
  if (!list) return;
  const items = [...document.querySelectorAll('[data-item]')];
  const btns = [...document.querySelectorAll('[data-f]')];
  const inputs = [...document.querySelectorAll('[data-fsearch]')];
  const size = parseInt(list.dataset.flist, 10) || 0;
  const groups = [...new Set(btns.map(b => b.dataset.f))];
  const state = { q: '' };
  groups.forEach(g => { state[g] = 'all'; });
  let limit = size;
  const norm = s => (s || '').toLowerCase().replace(/[০-৯]/g, c => '০১২৩৪৫৬৭৮৯'.indexOf(c)).trim();
  const hay = new Map(items.map(el => [el, norm((el.dataset.search || '') + ' ' + el.textContent).replace(/\s+/g, ' ')]));

  const P = new URLSearchParams(location.search);
  groups.forEach(g => {
    const v = P.get(g);
    if (v && btns.some(b => b.dataset.f === g && b.dataset.v === v)) state[g] = v;
  });
  state.q = P.get('q') || '';

  function apply(syncUrl) {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    const plain = !words.length && groups.every(g => state[g] === 'all');
    let total = 0;
    items.forEach(el => {
      let ok = groups.every(g => state[g] === 'all' || (el.dataset[g] || '').split(' ').includes(state[g]));
      if (ok && words.length) ok = words.every(w => hay.get(el).includes(w));
      if (ok && plain && el.hasAttribute('data-fhide')) ok = false;
      if (ok) total++;
      el.hidden = !(ok && (!limit || total <= limit));
    });
    document.querySelectorAll('[data-fdefault]').forEach(el => { el.hidden = !plain; });
    document.querySelectorAll('[data-fsection]').forEach(s => { s.hidden = !s.querySelector('[data-item]:not([hidden])'); });
    document.querySelectorAll('[data-fempty]').forEach(el => { el.hidden = total > 0; });
    document.querySelectorAll('[data-fmore]').forEach(el => { el.hidden = !limit || total <= limit; });
    document.querySelectorAll('[data-fclear]').forEach(el => { el.hidden = plain; });
    btns.forEach(b => b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v)));
    inputs.forEach(i => { if (i.value !== state.q) i.value = state.q; });
    document.querySelectorAll('[data-fcount]').forEach(el => {
      el.textContent = Lang.t(`${total} ${total === 1 ? el.dataset.one : el.dataset.many}`, `${bnNum(total)}টি ${el.dataset.bn}`);
    });
    if (syncUrl) {
      const u = new URL(location.href);
      groups.forEach(g => { if (state[g] === 'all') u.searchParams.delete(g); else u.searchParams.set(g, state[g]); });
      if (state.q.trim()) u.searchParams.set('q', state.q.trim()); else u.searchParams.delete('q');
      history.replaceState(null, '', u);
    }
  }
  const toList = () => {
    const top = list.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) (document.querySelector('[data-fanchor]') || list).scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  btns.forEach(b => b.addEventListener('click', () => {
    const g = b.dataset.f;
    state[g] = (state[g] === b.dataset.v && b.dataset.v !== 'all') ? 'all' : b.dataset.v;
    limit = size;
    apply(true);
    if (b.hasAttribute('data-fscroll')) toList();
  }));
  inputs.forEach(i => {
    i.addEventListener('input', () => { state.q = i.value; limit = size; apply(true); });
    const f = i.closest('form');
    if (f) f.addEventListener('submit', e => { e.preventDefault(); state.q = i.value; apply(true); toList(); });
  });
  document.querySelectorAll('[data-fq]').forEach(b => b.addEventListener('click', () => {
    state.q = b.dataset.fq; limit = size; apply(true); toList();
  }));
  document.querySelectorAll('[data-fmore]').forEach(b => b.addEventListener('click', () => { limit += size; apply(false); }));
  document.querySelectorAll('[data-fclear]').forEach(b => b.addEventListener('click', () => {
    groups.forEach(g => { state[g] = 'all'; });
    state.q = ''; limit = size; apply(true);
  }));
  document.addEventListener('langchange', () => apply(false));
  apply(false);
})();

/* ---------- ভিডিও পপআপ: [data-video="YouTube ID"] — ID না থাকলে "শিগগিরই আসছে" ---------- */
(function () {
  if (!document.querySelector('[data-video]')) return;
  const ico = k => `<svg class="i" aria-hidden="true"><use href="#i-${k}"></use></svg>`;
  const d = document.createElement('dialog');
  d.className = 'vdlg';
  d.setAttribute('aria-labelledby', 'vd-t');
  d.innerHTML = `<div class="vd-h"><h3 id="vd-t"></h3><button class="x" type="button" data-close>${ico('x')}<span class="sr"><span lang="en">Close</span><span lang="bn">বন্ধ করুন</span></span></button></div><div class="vd-b"></div>`;
  document.body.appendChild(d);
  const title = d.querySelector('#vd-t'), body = d.querySelector('.vd-b');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const two = (en, bn) => `<span lang="en">${en}</span><span lang="bn">${bn}</span>`;
  let last = null;

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-video]');
    if (!t) return;
    e.preventDefault();
    last = t;
    const id = (t.dataset.video || '').trim();
    const en = esc(t.dataset.ten || ''), bn = esc(t.dataset.tbn || t.dataset.ten || '');
    title.innerHTML = two(en, bn);
    if (/^[\w-]{11}$/.test(id)) {
      body.innerHTML = `<div class="vd-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${Lang.t(en, bn)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    } else {
      body.innerHTML = `<div class="vd-soon"><span class="ic-tile">${ico('video')}</span>
        <b>${two('This video is coming soon', 'ভিডিওটি শিগগিরই আসছে')}</b>
        <p>${two('We are recording it now. Want to see ERP17 in action today? Book a free live demo.', 'ভিডিওটি তৈরি হচ্ছে। আজই ERP17 চালিয়ে দেখতে চাইলে ফ্রি লাইভ ডেমো বুক করুন।')}</p>
        <div class="btns"><a class="btn btn-primary" href="/contact/?topic=demo#form">${two('Book a Free Demo', 'ফ্রি ডেমো বুক করুন')}</a>
        <a class="btn btn-outline" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">${ico('wa')} WhatsApp</a></div></div>`;
    }
    d.showModal();
  });
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => { body.innerHTML = ''; if (last) last.focus(); });
})();

/* ---------- নিউজলেটার সাবস্ক্রাইব ফর্ম (form[data-subscribe]) ---------- */
(function () {
  document.querySelectorAll('form[data-subscribe]').forEach(f => {
    const msg = f.querySelector('.form-msg');
    const pickEdition = () => {
      if (f.dataset.touched) return;
      const r = f.querySelector(`input[name="edition"][value="${Lang.get()}"]`);
      if (r) r.checked = true;
    };
    pickEdition();
    document.addEventListener('langchange', pickEdition);
    f.addEventListener('change', e => { if (e.target.name === 'edition') f.dataset.touched = '1'; });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = f.email.value.trim();
      const show = (ok, en, bn) => { msg.className = 'form-msg ' + (ok ? 'is-ok' : 'is-bad'); msg.textContent = Lang.t(en, bn); msg.hidden = false; };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        show(false, 'Please enter a valid email address, e.g. name@company.com.', 'সঠিক ইমেইল ঠিকানা দিন, যেমন name@company.com।');
        f.email.focus();
        return;
      }
      const ed = (f.querySelector('input[name="edition"]:checked') || {}).value || Lang.get();
      let sent = false;
      if (SITE.newsletterEndpoint) {
        try {
          const r = await fetch(SITE.newsletterEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, edition: ed, lang: Lang.get(), source: location.pathname }) });
          sent = r.ok;
        } catch (err) { sent = false; }
      }
      if (!sent) {
        const text = `ERP17 Digest — ${Lang.t('please subscribe me', 'আমাকে সাবস্ক্রাইব করুন')}\nEmail: ${email}\n${Lang.t('Edition', 'সংস্করণ')}: ${ed === 'bn' ? 'বাংলা' : 'English'}`;
        window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
      if (sent) {
        show(true, "You're subscribed! The next issue will reach your inbox.", 'সাবস্ক্রাইব হয়েছে! পরের সংখ্যাটি আপনার ইনবক্সে পৌঁছে যাবে।');
        f.reset(); delete f.dataset.touched; pickEdition();
      } else {
        show(true, 'Almost done: send the WhatsApp message that just opened, and we will add you to the list.', 'প্রায় শেষ: যে WhatsApp মেসেজটি খুলেছে সেটি পাঠান, আমরা আপনাকে তালিকায় যোগ করে নেব।');
      }
    });
  });
})();

/* ---------- লেখা শেয়ার: লিংক কপি ---------- */
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const done = () => {
    b.classList.add('done');
    const s = b.querySelector('.sr');
    if (s) s.textContent = Lang.t('Link copied', 'লিংক কপি হয়েছে');
    setTimeout(() => { b.classList.remove('done'); if (s) s.textContent = Lang.t('Copy link', 'লিংক কপি করুন'); }, 2200);
  };
  try { await navigator.clipboard.writeText(b.dataset.copy); done(); }
  catch (e) { window.prompt(Lang.t('Copy this link', 'লিংকটি কপি করুন'), b.dataset.copy); }
}));

/* ---------- প্রস্তুত: pricing.js এর অপেক্ষায় থাকে (Next.js স্ক্রিপ্টগুলো আলাদাভাবে লোড করে) ---------- */
window.__siteReady = true;
document.dispatchEvent(new Event('site:ready'));
