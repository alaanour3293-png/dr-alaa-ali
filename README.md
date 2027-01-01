<div dir="rtl">

# موقع الاستوديو — صفحة واحدة بلغتين، من نفس النظام اللي بنسلّمه

**النسخة المباشرة:** https://dr-alaa-ali.pages.dev

موقع مَدار نفسه: صفحة واحدة فيها اللي بنعمله، طريقة الشغل، الأعمال، الباقات، والتواصل. مَدار استوديو برمجي مصري أسسه علاء علي، بيصمّم ويبني ويسلّم أنظمة جاهزة للشركات الصغيرة والمتوسطة.

## إيه اللي جواه

- صفحة واحدة: مقدمة، الأعمال، اللي بنعمله، طريقة الشغل، الباقات، تواصل.
- عشر بطاقات أعمال، كل واحدة بصورة من الموبايل ولينك مباشر بيفتح النموذج.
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

![موقع مَدار على الموبايل](preview.png)

</div>

---

## English

# The studio site — one page in two languages, built on the system we hand over

**Live:** https://dr-alaa-ali.pages.dev

The Madar site itself: one page with what we do, how we work, the work, the packages and the contact. Founded by Alaa Ali. Madar is a software studio that designs, builds and delivers ready business systems for small and mid-sized companies.

### What is in it

- One page: intro, work, what we do, how we work, packages, contact.
- Ten work cards, each with a phone screenshot and a direct link that opens the demo.
- A WhatsApp button with the message already written, and click-to-call.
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

![The Madar site on a phone](preview.png)

---

Pages: صفحتان (عربي + إنجليزي) · Arabic first with an English toggle · Built by [Alaa Ali](https://dr-alaa-ali.pages.dev)

## What it does not do

This is a demo with sample data. There is no database, no login and no payments; the data resets when you reload.
