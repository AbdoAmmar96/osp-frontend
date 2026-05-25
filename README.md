# OSP — Office of Soft Power (Frontend)

> منصة قوتنا الناعمة — موقع OSP بـ React + Vite + Tailwind  
> RTL Arabic. 8 صفحات كاملة من تصاميمك الأصلية.

---

## شغل المشروع محليًا

```bash
npm install
npm run dev        # يفتح http://localhost:5173
npm run build      # build للإنتاج
npm run preview    # preview على build بعد ما تعمله
```

## بنية المشروع

```
osp-frontend/
├── public/
│   └── images/                     ← كل الصور (66 ملف)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopBar.jsx          ← شريط البحث + اللغة + تواصل
│   │   │   ├── Header.jsx          ← الـ nav الرئيسي (8 لينكات)
│   │   │   ├── Newsletter.jsx      ← الـ box الأخضر للاشتراك
│   │   │   ├── Footer.jsx          ← الـ footer بنمط الهوية
│   │   │   └── Layout.jsx          ← الـ wrapper اللي بيلف كل الصفحات
│   │   └── ui/
│   │       ├── Logo.jsx
│   │       ├── PageHero.jsx
│   │       ├── SectionTitle.jsx
│   │       ├── PodcastCard.jsx
│   │       ├── NewsCard.jsx
│   │       ├── PartnerLogos.jsx
│   │       └── LatestNews.jsx
│   ├── pages/
│   │   ├── Home.jsx                ← الرئيسية (10 sections)
│   │   ├── About.jsx               ← عن قوتنا الناعمة
│   │   ├── Vision.jsx              ← الرؤية والاستراتيجية
│   │   ├── Impact.jsx              ← التأثير والرؤى
│   │   ├── Projects.jsx            ← المشاريع والمبادرات
│   │   ├── Media.jsx               ← الإعلام والمحتوى
│   │   ├── Partnerships.jsx        ← الشراكات
│   │   └── News.jsx                ← الأخبار
│   ├── data/
│   │   └── content.js              ← كل النصوص العربية مجمعة هنا
│   ├── App.jsx                     ← React Router (8 routes)
│   ├── main.jsx
│   └── index.css                   ← Tailwind + الـ design system
├── tailwind.config.js              ← OSP brand colors (green + lime)
├── vite.config.js
├── postcss.config.js
├── index.html                      ← RTL + Reem Kufi + Tajawal
└── package.json
```

## الـ Design System

- **اللون الأساسي:** `#2d5d31` (osp-green-800) — أخضر داكن
- **اللون المساعد:** `#a3cd34` (osp-lime-400) — أخضر ليموني للأزرار
- **خط العناوين:** Reem Kufi (Google Fonts)
- **خط النص:** Tajawal (Google Fonts)
- **الاتجاه:** RTL على مستوى الـ `<html>` كله

كل التصاميم متعملة بـ Tailwind utility classes فقط — مفيش CSS مخصص خارجي.  
لو حابب تغير الألوان كلها، عدل في `tailwind.config.js` بس.

## تعديل المحتوى

كل النصوص (العناوين، الفقرات، الـ CTAs، الـ tags) موجودة في **ملف واحد بس**:

```
src/data/content.js
```

تقدر تعدل أي نص من غير ما تلمس الـ components.

## استبدال الصور

كل الصور في `public/images/`. عندنا 66 صورة، فيها:
- Hero / banners (hero-riyadh, digital-map, leaders, …)
- Podcasts thumbnails (pod-kingdom, pod-desert, pod-sport, …)
- News thumbnails (news-expo, news-jeddah, …)
- Department cards (dept-media, dept-strategy, …)
- Projects (proj-youth, proj-media, …)
- Initiatives (init-football, init-expo, init-vision, …)
- Partners logos (partner-roh-saudia, partner-vision-2030, …)

لو عايز تستبدل صورة معينة، حط صورة بنفس الاسم في `public/images/` وخلاص.

## الـ Routing

- `/`              → الرئيسية
- `/about`         → عن قوتنا الناعمة
- `/vision`        → الرؤية والاستراتيجية
- `/impact`        → التأثير والرؤى
- `/projects`      → المشاريع والمبادرات
- `/media`         → الإعلام والمحتوى
- `/partnerships`  → الشراكات
- `/news`          → الأخبار

## الخطوة الجاية: Laravel Backend

بعد ما تجرب الـ frontend وتعتمده، نبدأ الـ backend:
- **Laravel 11 + Filament v3** للوحة الأدمن
- API endpoints لكل من: News, Events, Press, Podcasts, Projects, Initiatives, Partners, Subscribers
- File upload للصور والـ media
- Bilingual support (AR/EN) في الـ DB
- نشيل الـ `data/content.js` ونغذي من الـ API بـ `fetch` / `axios`

## Stack

- React 18.3
- Vite 5.4
- React Router DOM 6.26
- Tailwind CSS 3.4
- React Icons 5.3

---

© 2026 OSP — قواتنا الناعمة. جميع الحقوق محفوظة.
