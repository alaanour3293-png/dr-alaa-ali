<div dir="rtl">

# الموقع الشخصي — السيرة الذاتية والأعمال في لينك واحد بدل ملف PDF

**النموذج المباشر:** https://dr-alaa-ali.pages.dev

موقع شخصي بيلخّص السيرة والأعمال: مدرس فيزياء من ٢٠١٥، وبيبني مواقع ومنصات جاهزة في ٢٤ ساعة، مع مراجعة كود، والنماذج كلها قابلة للفتح.

## إيه اللي جواه

- السيرة والتعليم والمهارات والخدمات في صفحة واحدة.
- سبع بطاقات أعمال، كل واحدة بصورة ولينك مباشر للنموذج.
- زر واتساب جاهز برسالة مكتوبة، وزر اتصال.
- عربي/إنجليزي مع RTL وLTR وتهيئة كاملة للبحث.

## فكرة الملف الواحد

كل النصوص والأسعار والصور والألوان ورقم الواتساب في ملف واحد: `site.config.js`.
الهيدر والفوتر وعنوان الصفحة وOpen Graph وخريطة الموقع في `engine/common.mjs`، و`build.mjs` بيولّد الصفحات من الإعداد.
يعني نسخة باسم عميل تاني = تعديل ملف واحد وإعادة بناء.

## التشغيل

```bash
node build.mjs
```

بيطلع الموقع كامل في مجلد `dist/` من غير أي مكتبات خارجية — Node بس.

النشر على Cloudflare Pages:

```bash
npx wrangler pages deploy dist --project-name dr-alaa-ali
```

## صورة

![الموقع الشخصي على الموبايل](preview.png)

</div>

---

## English

# Personal site — CV and work in one link instead of a PDF

**Live demo:** https://dr-alaa-ali.pages.dev

A personal site that sums up the CV and the work: a physics teacher since 2015 who builds ready websites and platforms in 24 hours, with code review, and every demo openable.

### What is in it

- CV, education, skills and services on one page.
- Seven work cards, each with a screenshot and a direct link to the demo.
- A WhatsApp button with the message written, and click-to-call.
- Arabic/English with RTL and LTR, and full search setup.

### The one-config-file idea

All copy, prices, photos, colours and the WhatsApp number live in one file: `site.config.js`.
The header, footer, page head, Open Graph and sitemap live in `engine/common.mjs`, and `build.mjs` generates the pages from the config.
A version under a different client's name means editing one file and rebuilding.

### Run it

```bash
node build.mjs
```

This writes the whole site into `dist/` with no dependencies beyond Node.

Deploy to Cloudflare Pages:

```bash
npx wrangler pages deploy dist --project-name dr-alaa-ali
```

### Preview

![Personal site on a phone](preview.png)

---

Pages: صفحتان (عربي + إنجليزي) · Arabic first with an English toggle · Built by [Alaa Ali](https://dr-alaa-ali.pages.dev)
