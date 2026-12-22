import fs from 'node:fs';
import cfg from './site.config.js';
import { esc, t, waLink, write, copyAssets, themeCSS, favicon, page, sitemap, robots, headersFile } from './engine/common.mjs';

const DIST = 'dist';
const P = (lang, path) => (lang === 'ar' ? path : `/en${path}`);
const wa = (lang) => waLink(cfg, t(cfg.waMessages.header, lang));

const WORK = [
  { tag: { ar: 'متجر', en: 'Store' }, title: { ar: 'متجر الواحة', en: 'Al Waha Store' }, line: { ar: 'منتجات وسلة وطلب على واتساب', en: 'Products, cart and WhatsApp ordering' }, url: 'https://waha-store-demo.pages.dev', shot: 'store.png' },
  { tag: { ar: 'مطعم', en: 'Restaurant' }, title: { ar: 'مطعم النخيل', en: 'Al Nakheel Restaurant' }, line: { ar: 'منيو وتوصيل وطلب أونلاين', en: 'Menu, delivery and online ordering' }, url: 'https://nakheel-restaurant-demo.pages.dev', shot: 'restaurant.png' },
  { tag: { ar: 'عقارات', en: 'Real estate' }, title: { ar: 'مكتب الديار العقاري', en: 'Al Diyar Real Estate' }, line: { ar: 'وحدات بفلتر وصفحة لكل وحدة', en: 'Listings with filters, a page each' }, url: 'https://diyar-realestate-demo.pages.dev', shot: 'estate.png' },
  { tag: { ar: 'معرض سيارات', en: 'Car showroom' }, title: { ar: 'معرض الطريق للسيارات', en: 'Al Tareeq Motors' }, line: { ar: 'جديد ومستعمل وفلتر واستيراد بالطلب', en: 'New, used, filters and import orders' }, url: 'https://tareeq-motors-demo.pages.dev', shot: 'cars.png' },
  { tag: { ar: 'جيم ولياقة', en: 'Gym' }, title: { ar: 'جيم نبض', en: 'Nabd Fitness' }, line: { ar: 'حصص وجدول واشتراكات وحجز تجريبي', en: 'Classes, schedule, plans and trial booking' }, url: 'https://nabd-gym-demo.pages.dev', shot: 'gym.png' },
  { tag: { ar: 'عيادة', en: 'Clinic' }, title: { ar: 'عيادة جلدية', en: 'Dermatology clinic' }, line: { ar: 'خدمات وحجز على واتساب', en: 'Services and WhatsApp booking' }, url: 'https://ehab-clinic-demo.pages.dev', shot: 'clinic.png' },
  { tag: { ar: 'منصة تعليمية', en: 'Course platform' }, title: { ar: 'أكاديمية المسار', en: 'Al Masar Academy' }, line: { ar: 'كورسات ومحاضرات وتفعيل بعد الدفع', en: 'Courses, lectures, activation after payment' }, url: 'https://platform-kit-demo.pages.dev', shot: 'kit.png' },
];

const SERVICES = [
  { h: { ar: 'موقع كامل باسمك في ٢٤ ساعة', en: 'A complete site under your name in 24 hours' }, p: { ar: 'صفحة لكل خدمة أو منتج، عربي وإنجليزي، طلب على واتساب، وتهيئة لمحركات البحث. بتبعت البيانات وأنا أرجعلك الموقع على دومينك.', en: 'A page per service or product, Arabic and English, WhatsApp ordering and search setup. You send the details and get the site on your domain.' } },
  { h: { ar: 'مراجعة كود وتقرير أخطاء', en: 'Code review and a bug report' }, p: { ar: 'بقرأ الكود وأطلعلك مكان الخطأ وسببه والإصلاح، بالملف والسطر. الكود بيتسلم بعد مراجعة كاملة.', en: 'I read the code and report where it breaks, why, and the fix, by file and line. Code is handed over after a full review.' } },
  { h: { ar: 'منصات ولوحات تحكم', en: 'Platforms and admin panels' }, p: { ar: 'كورسات، امتحانات، عضوية، وتفعيل بعد الدفع، بلوحة تحكم تضيف بيها المحتوى من غير مبرمج.', en: 'Courses, exams, memberships and activation after payment, with an admin panel you add content from without a developer.' } },
];

const CV = [
  { h: { ar: 'الخبرة', en: 'Experience' }, p: { ar: 'مدرس فيزياء للثانوية العامة من ٢٠١٥ — شرح أونلاين وفي سناتر، ومحتوى تعليمي على فيسبوك ويوتيوب.', en: 'Thanaweya Amma physics teacher since 2015 — online and in-centre teaching, with educational content on Facebook and YouTube.' } },
  { h: { ar: 'التعليم', en: 'Education' }, p: { ar: 'طالب في كلية الطب البيطري، جامعة كفر الشيخ (متوقع التخرج ٢٠٣١).', en: 'Veterinary medicine student, Kafr El Sheikh University (expected graduation 2031).' } },
  { h: { ar: 'المهارات', en: 'Skills' }, p: { ar: 'بناء مواقع سريعة، HTML وCSS وJavaScript وNode، Python، تحليل الكود، وكتابة محتوى تعليمي عربي.', en: 'Fast static sites, HTML, CSS, JavaScript and Node, Python, code analysis, and Arabic educational content.' } },
];

function workCard(w, lang) {
  return `<article class="pcard">
  <a class="pcard-shot" href="${w.url}" target="_blank" rel="noopener" aria-label="${esc(t(w.title, lang))}">
    <div class="shot-frame"><img src="/assets/shots/${w.shot}" alt="${esc(t(w.title, lang))}" loading="lazy" width="780" height="1488"></div>
  </a>
  <div class="pcard-body">
    <span class="pcard-tag">${esc(t(w.tag, lang))}</span>
    <h3>${esc(t(w.title, lang))}</h3>
    <p class="pcard-line">${esc(t(w.line, lang))}</p>
    <div class="pcard-foot"><a class="btn btn-ghost btn-sm" href="${w.url}" target="_blank" rel="noopener">${esc(t({ ar: 'افتح', en: 'Open' }, lang))}</a></div>
  </div>
</article>`;
}
function homeBody(lang) {
  const cards = WORK.map((w) => workCard(w, lang)).join('');
  const services = SERVICES.map((s) => `<article class="what-item"><h3>${esc(t(s.h, lang))}</h3><p>${esc(t(s.p, lang))}</p></article>`).join('');
  const cv = CV.map((c) => `<article class="what-item"><h3>${esc(t(c.h, lang))}</h3><p>${esc(t(c.p, lang))}</p></article>`).join('');
  return `<section class="hero hero--hub">
  <div class="container hero-inner">
    <div>
      <span class="kicker">${esc(t({ ar: 'كفر الشيخ، مصر', en: 'Kafr El Sheikh, Egypt' }, lang))}</span>
      <h1>${esc(t({ ar: 'د. علاء علي — ببني المواقع والمنصات اللي بتشتغل', en: 'Dr Alaa Ali — I build websites and platforms that work' }, lang))}</h1>
      <p class="lead">${esc(t({ ar: 'مدرس فيزياء من ٢٠١٥، وببني مواقع ومنصات كاملة للشركات والعيادات والمطاعم والمتاجر. بسلّم الموقع في ٢٤ ساعة، والكود بعد مراجعة كاملة. النماذج تحت كلها شغل حقيقي، افتحها وجرّبها.', en: 'Physics teacher since 2015, and I build complete websites and platforms for companies, clinics, restaurants and shops. Sites are delivered in 24 hours, and the code after a full review. Every demo below is real work you can open and try.' }, lang))}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#work">${esc(t({ ar: 'شوف الأعمال', en: 'See the work' }, lang))}</a>
        <a class="btn btn-wa btn-lg" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(cfg.ctaWhatsApp, lang))}</a>
      </div>
      <ul class="proof">
        <li>${esc(t({ ar: 'تسليم ٢٤ ساعة', en: '24-hour delivery' }, lang))}</li>
        <li>${esc(t({ ar: 'عربي + إنجليزي', en: 'Arabic + English' }, lang))}</li>
        <li>${esc(t({ ar: 'مراجعة كود', en: 'Code review' }, lang))}</li>
        <li>${esc(t({ ar: 'على دومينك', en: 'On your domain' }, lang))}</li>
      </ul>
    </div>
  </div>
</section>
<section class="section" id="work">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t({ ar: 'أعمال حقيقية', en: 'Real work' }, lang))}</h2><p>${esc(t({ ar: 'كل واحد منها موقع كامل بلغتين، وكل صفحة فيها عنوان ووصف خاص بيها.', en: 'Each one is a complete site in two languages, with a title and description on every page.' }, lang))}</p></div></div>
    <div class="work-grid">${cards}</div>
  </div>
</section>
<section class="section section--tint" id="services">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t({ ar: 'اللي بقدمه', en: 'What I do' }, lang))}</h2></div></div>
    <div class="what-grid">${services}</div>
  </div>
</section>
<section class="section" id="cv">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t({ ar: 'السيرة', en: 'CV' }, lang))}</h2></div></div>
    <div class="what-grid">${cv}</div>
  </div>
</section>
<section class="section section--tint" id="contact">
  <div class="container">
    <div class="band">
      <div><h2>${esc(t({ ar: 'عندك مشروع؟ كلمني', en: 'Got a project? Message me' }, lang))}</h2><p>${esc(t({ ar: 'ابعتلي على واتساب: نوع النشاط، والاسم، وأنا أرد عليك بنموذج مناسب وميعاد التسليم.', en: 'Send me a WhatsApp message with your business type and name, and I reply with a matching demo and a delivery date.' }, lang))}</p></div>
      <a class="btn btn-wa btn-lg" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(cfg.ctaWhatsApp, lang))}</a>
    </div>
  </div>
</section>`;
}

const pages = [
  {
    key: 'home', pathAr: '/', pathEn: '/en/',
    title: { ar: 'د. علاء علي — مواقع ومنصات جاهزة في ٢٤ ساعة', en: 'Dr Alaa Ali — websites and platforms ready in 24 hours' },
    desc: {
      ar: 'د. علاء علي، كفر الشيخ: ببني مواقع ومنصات كاملة للشركات والعيادات والمطاعم والمتاجر، وأراجع الكود وأطلع الأخطاء. نماذج حقيقية تقدر تفتحها.',
      en: 'Dr Alaa Ali, Kafr El Sheikh: complete websites and platforms for companies, clinics, restaurants and shops, plus code review and bug reports. Real demos you can open.',
    },
    body: homeBody,
  },
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
copyAssets('assets', DIST);
write(DIST, 'assets/theme.css', themeCSS(cfg));
write(DIST, 'favicon.svg', favicon(cfg));
write(DIST, 'robots.txt', robots(cfg));
write(DIST, 'sitemap.xml', sitemap(cfg, pages));
write(DIST, '_headers', headersFile());
let n = 0;
for (const pg of pages) {
  for (const lang of ['ar', 'en']) {
    write(DIST, (lang === 'ar' ? pg.pathAr.slice(1) : pg.pathEn.slice(1)) + 'index.html', page(cfg, lang, pg, pg.body(lang)));
    n++;
  }
}
console.log('built ' + n + ' pages -> dist');
