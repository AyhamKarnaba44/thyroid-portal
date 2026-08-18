# درقية — منصة صحة الغدة الدرقية

منصة تعليمية عربية (RTL) لصحة الغدة الدرقية، مبنية بالكامل كتطبيق **Frontend مستقل** بدون أي Backend حالياً.

## التقنيات المستخدمة

- React 19 + TypeScript
- Vite 8 (مع `@tailwindcss/vite`)
- Tailwind CSS v4 (نظام تصميم عبر `@theme` مطابق لـ `DESIGN.md` الأصلي من Google Stitch)
- React Router v7
- lucide-react للأيقونات

**لا يوجد** ASP.NET Core / SQL Server / Entity Framework / JWT حقيقي في هذه المرحلة. كل البيانات محاكاة (Mock).

## التشغيل محلياً

```bash
npm install
npm run dev
```

يعمل على `http://localhost:5173`.

## البناء للإنتاج

```bash
npm run build
npm run preview   # لمعاينة نسخة الإنتاج محلياً
```

## النشر على Vercel

المشروع جاهز للنشر مباشرة:

1. ادفع المشروع إلى مستودع GitHub.
2. اربط المستودع بـ Vercel (Framework Preset: **Vite**).
3. أوامر البناء الافتراضية تعمل مباشرة: `npm run build`, مخرجات في `dist/`.
4. ملف `vercel.json` موجود مسبقاً لضمان عمل مسارات React Router بشكل صحيح عند تحديث الصفحة (rewrite لكل المسارات إلى `index.html`). تم اختباره فعلياً عبر محاكاة deep-link مباشر لمسارات فرعية (`/diseases/hashimoto`, `/admin/articles`...) والتأكد من نجاحها.

## هيكلية المشروع

```
src/
├── types/              # كل الأنواع المشتركة (Article, Disease, Symptom...)
├── services/            # طبقة الخدمات — الواجهة البرمجية الوحيدة للبيانات
│   ├── articlesService.ts
│   ├── diseasesService.ts
│   ├── symptomsService.ts
│   ├── categoriesService.ts
│   ├── authorsService.ts
│   ├── faqService.ts
│   ├── authService.ts
│   └── mock/            # بيانات Mock فقط — لا تُستورد مباشرة خارج services/
├── context/              # AuthContext (جلسة الأدمن), ToastContext
├── hooks/                # useAsync — hook عام لأي طلب بيانات مع loading/error
├── lib/                   # دوال مساعدة (slugify, delay, iconMap, formatDate/formatNumber)
├── components/
│   ├── ui/               # عناصر أساسية: Button, Input, Select, Modal, Card...
│   ├── layout/            # Header, Footer, AdminSidebar (+ Mobile Drawer), AdminTopbar
│   ├── common/            # DiseaseCard, SymptomCard, MedicalDisclaimer, Logo
│   └── admin/             # نماذج خاصة بلوحة التحكم (ArticleFormModal)
└── pages/                 # صفحات الموقع العام + pages/admin/ للوحة التحكم
```

## طبقة الخدمات (Services Layer) — كيف تعمل ولماذا

كل ملف في `src/services/*.ts` يصدّر كائناً بدوال `async` (`list`, `getById`, `create`, `update`, `remove`...).
داخلياً تعمل هذه الدوال حالياً فوق مصفوفة في الذاكرة (تُهيَّأ من `services/mock/*.ts`) مع تأخير مصطنع (`delay()`)
لمحاكاة زمن استجابة شبكة حقيقي — لذلك كل صفحة في المشروع تتعامل بشكل صحيح مع حالات التحميل والخطأ من الآن.

عند إضافة Backend لاحقاً (Supabase أو ASP.NET Core): لا حاجة لتغيير أي مكوّن أو صفحة — فقط أعد كتابة جسم
الدوال داخل ملفات `services/*.ts` لتستدعي الـ API الحقيقي بدل المصفوفة المحلية. الأنواع في `src/types/index.ts`
هي العقد المشترك.

## بيانات الدخول التجريبية للوحة التحكم

المسار: `/admin/login`

```
البريد الإلكتروني: sara@daraqiya.example
كلمة المرور: demo1234
```

⚠️ تسجيل دخول تجريبي بالكامل (Mock) بدون أي تحقق حقيقي من الهوية؛ الجلسة تُحفظ في `localStorage` فقط لأغراض العرض.

## نتائج تدقيق الواجهة (UI/UX Audit) الأخير

تم إجراء تدقيق بصري كامل عبر لقطات شاشة آلية (Playwright) لكل صفحة على أبعاد Desktop وMobile، ومقارنتها مباشرة
بتصاميم Google Stitch الأصلية. أهم ما تم إصلاحه:

1. **خلل حرج في نظام التصميم**: تعريف مفاتيح `spacing` باسم `xs/sm/md/lg/xl` كان يصطدم مع نطاق التسمية
   الداخلي لـ Tailwind v4 (`--spacing-*`)، مما كان يكسر كل استخدامات `max-w-sm/md/lg/xl` في المشروع (صورة
   الـ Hero بالرئيسية، بطاقة تسجيل دخول الأدمن، الـ Modal، الفوتر...). تم إصلاحه بإزالة المفاتيح المتصادمة.
2. **الأرقام في لوحة التحكم**: كانت تُعرض بأرقام هندية شرقية قد تُقرأ خطأً (٥ يشبه بصرياً 0)، بينما تصميم
   Stitch الأصلي يستخدم أرقاماً لاتينية دائماً. تم توحيدها عبر `formatNumber`/`formatArabicDate`.
3. **تنقل الأدمن على الموبايل**: الشريط الجانبي كان مخفياً بالكامل دون أي بديل، ما يمنع الوصول لأي صفحة
   غير الرئيسية على الموبايل. تمت إضافة قائمة منسدلة (Drawer) قابلة للفتح من زر في الشريط العلوي.

## ما لم يُنفَّذ عمداً في هذه المرحلة

- لا يوجد Backend حقيقي أو قاعدة بيانات — كل عمليات الإضافة/التعديل/الحذف في لوحة التحكم تُحاكى داخل الذاكرة
  وتُفقد عند تحديث الصفحة (باستثناء جلسة تسجيل الدخول المحفوظة في `localStorage`).
- لا يوجد رفع ملفات/صور حقيقي، ولا بحث من جهة الخادم.
- جداول لوحة التحكم على الموبايل تُعرض بتمرير أفقي (نمط شائع لجداول البيانات الكثيفة) — لا يوجد مرجع Stitch
  لواجهة أدمن على الموبايل لمقارنته بها.
