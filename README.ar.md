<p align="center">
  <a href="./README.md">English</a> · <strong>العربية</strong>
</p>

<div dir="rtl">

# WatsCRM — قالب CRM متكامل لواتساب

> نظام إدارة علاقات عملاء (CRM) مفتوح ومُستضاف ذاتياً لواتساب® — صندوق وارد مشترك، جهات اتصال، مسارات مبيعات، حملات جماعية، تدفقات مرئية، مساعد ذكاء اصطناعي للردود، وأتمتة بدون كود مبني على واجهة **WhatsApp Business Cloud API** الرسمية.

**التواصل — SAMER IBRAHIM:**
[Facebook](https://www.facebook.com/samibra11/) ·
[Instagram](https://www.instagram.com/sam_ibra1) ·
[Samquta3@gmail.com](mailto:Samquta3@gmail.com)

**التوثيق:** [فهرس التوثيق](./docs/README.md) ·
[برومت التشغيل الذكي من A إلى Z (لغير التقنيين)](./AI_SETUP_PROMPT.md) ·
[البداية السريعة](./docs/getting-started.md) ·
[إعداد Supabase](./docs/supabase-setup.md) ·
[إعداد واتساب](./docs/whatsapp-setup.md) ·
[واجهة البرمجة Public API](./docs/public-api.md) ·
[خادم MCP](./docs/mcp.md)

</div>

<p align="center">
  <a href="https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83">
    <img src="./.github/assets/hostinger-deploy.png" alt="انشر تطبيق Node.js بنقرة واحدة — النشر على Hostinger" width="900">
  </a>
</p>

<p align="center">
  <a href="https://github.com/samerquta/WatsCRM/actions/workflows/ci.yml"><img src="https://github.com/samerquta/WatsCRM/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" alt="Next.js 16"></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19"></a>
  <a href="https://supabase.com"><img src="https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase" alt="Supabase"></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-Strict-3178c6?logo=typescript" alt="TypeScript"></a>
  <a href="https://github.com/samerquta/WatsCRM/stargazers"><img src="https://img.shields.io/github/stars/samerquta/WatsCRM?style=social" alt="Stars"></a>
</p>

<div dir="rtl">

## ماذا تحصل عليه جاهزاً من البداية؟

- **صندوق وارد مشترك** على واجهة WhatsApp Business API الرسمية — عدة موظفين يعملون على رقم واحد، إسناد المحادثات، تتبع الحالة، دعم الوسائط والرسائل الصوتية، التفاعلات، والملاحظات الداخلية.
- **جهات الاتصال + الوسوم + الحقول المخصصة** — استيراد ملفات CSV، منع تكرار أرقام الهواتف، والتصفية حسب الوسوم.
- **مسارات المبيعات (Kanban)** — إدارة الصفقات وربطها مباشرة بمحادثات واتساب مع عملة افتراضية قابلة للتخصيص لكل حساب.
- **الحملات الجماعية (Broadcasts)** — إرسال قوالب معتمدة من Meta مع تتبع التوصيل والقراءة، استبدال المتغيرات لكل مستلم، وإمكانية استئناف الإرسال.
- **الأتمتة بدون كود والتدفقات المرئية (Flows)** — مشغّلات على الرسائل الواردة أو جهات الاتصال الجديدة أو الكلمات المفتاحية أو الجداول الزمنية؛ تفرعات شرطية، خطوات انتظار، وسوم، روابط Webhook، وتدفقات تفاعلية بالأزرار والقوائم.
- **مساعد الذكاء الاصطناعي للردود** — استخدم مفتاحك الخاص من OpenAI أو Anthropic أو أي مزود متوافق مع OpenAI (يُحفظ مشفراً بـ AES-256-GCM؛ بدون رسوم ذكاء اصطناعي لكل موظف وبياناتك تبقى ملكك بالكامل). يشمل صياغة الردود بنقرة واحدة داخل صندوق الوارد، وبوت رد تلقائي اختياري مع التحويل السلس للموظف البشري وتتبع الاستهلاك، بالإضافة إلى **قاعدة معرفة** ببحث هجين (بحث نصي كامل في Postgres + بحث دلالي اختياري عبر `pgvector`).
- **لوحة تحكم لحظية** — أوقات الاستجابة، حجم الرسائل اليومي، قيمة مسار المبيعات، صحة رقم واتساب، وسجل النشاط المباشر.
- **حسابات الفرق والصلاحيات (RBAC)** — دعوة أعضاء الفريق عبر رابط لمرة واحدة، صلاحيات مبنية على الأدوار (`owner` / `admin` / `agent` / `viewer`)، مؤشرات التواجد، ونقل الملكية. كما يعمل للاستخدام الفردي مباشرة دون إعداد إضافي.
- **واجهة برمجية عامة (`/api/v1`)** — مفاتيح API بنطاقات صلاحيات محددة وقابلة للإلغاء (`watscrm_live_...`)، وإشعارات Webhook صادرة وموقّعة (`X-WatsCRM-Signature`). راجع [docs/public-api.md](./docs/public-api.md).
- **خادم MCP** — تحكّم بنظام الـ CRM مباشرة من Claude أو Cursor أو أي مساعد ذكاء اصطناعي يدعم [Model Context Protocol](https://modelcontextprotocol.io). يعمل بوضع القراءة فقط افتراضياً مع صلاحيات كتابة اختيارية. راجع [docs/mcp.md](./docs/mcp.md) ومجلد [`mcp-server/`](./mcp-server).

## لماذا WatsCRM؟

- **ملكية كاملة 100%** — الكود لك، مشروع Supabase لك، الدومين لك، وبياناتك لك. لا قيود SaaS ولا رسوم شهرية لكل موظف.
- **سهولة التخصيص** — مبني بتقنيات حديثة وواضحة (Next.js + Supabase + Tailwind CSS) لتتمكن من إضافة الحقول أو الوحدات أو تعديل الهوية بسهولة.
- **نشر سريع خلال دقائق** — انشره بسهولة على استضافة [Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) لـ Node.js ([التفاصيل بالأسفل ↓](#-النشر-على-hostinger-موصى-به))، أو شغّله في أي مكان عبر Docker أو Node.js 22+.
- **أمان مدمج من الأساس** — تشفير AES-256-GCM لبيانات الاعتماد، سياسات أمان الصفوف (RLS) على كل جدول، التحقق من توقيع HMAC-SHA256 للـ Webhooks، حماية SSRF، ترويسات أمان HTTP، وتحديد معدل الطلبات (Rate Limiting).

## البداية السريعة

> **لست مبرمجاً؟** افتح هذا المشروع في **Antigravity** أو **Claude Code** والصق برومت التشغيل الجاهز الموجود في [`AI_SETUP_PROMPT.md`](./AI_SETUP_PROMPT.md) — وسيتولى المساعد الذكي التثبيت والإعداد والتشغيل بالكامل من A إلى Z نيابةً عنك.

</div>

```bash
git clone https://github.com/samerquta/WatsCRM.git
cd WatsCRM
npm install
cp .env.local.example .env.local   # أضف بيانات Supabase و Meta
npm run dev
```

<div dir="rtl">

طبّق ملفات المايجريشن في `supabase/migrations/` (راجع [docs/supabase-setup.md](./docs/supabase-setup.md))، ثم افتح <http://localhost:3000> ليتم توجيهك إلى `/login` (أو `/dashboard` إذا كنت مسجّل الدخول بالفعل).

الواجهة تدعم **العربية (مع RTL كامل وخط Cairo وأرقام لاتينية)**، والإنجليزية، والكورية، والبرتغالية البرازيلية، والإسبانية — عيّن المتغير `NEXT_PUBLIC_APP_LOCALE` في `.env.local` إلى `ar` أو `en` أو `ko` أو `pt` أو `es` (ملفات الترجمة داخل `messages/`).

تفضّل التشغيل عبر الحاويات؟ راجع [docs/docker.md](./docs/docker.md) لإعداد `Dockerfile` و`docker-compose.yml`.

## 🚀 النشر على Hostinger (موصى به)

</div>

<p align="center">
  <a href="https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83">
    <img src="./.github/assets/hostinger-deploy.png" alt="انشر تطبيق Node.js بنقرة واحدة — النشر على Hostinger" width="1000">
  </a>
</p>
<p align="center">
  <a href="./docs/deployment-hostinger.md">
    <img src="https://img.shields.io/badge/Step--by--step_guide-docs%2Fdeployment--hostinger.md-111?style=for-the-badge" alt="دليل النشر على Hostinger خطوة بخطوة" height="44">
  </a>
</p>

<div dir="rtl">

**نظام WatsCRM جاهز للعمل مباشرة على [Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83).**
إنها أسرع طريقة لإطلاق نظام WhatsApp CRM إنتاجي بدون الحاجة لإدارة خادم VPS أو Kubernetes.

### لماذا Hostinger؟

| الميزة | التفاصيل |
| --- | --- |
| **نشر مباشر من Git بنقرة واحدة** | اربط مستودعك على GitHub، وعند كل `push` إلى `main` يقوم Hostinger بالبناء والنشر تلقائياً. |
| **Node.js مُدار بالكامل** | يعمل Next.js 16 مباشرة على [خطط استضافة Hostinger](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) بدون إدارة يدوية للعمليات أو الـ Reverse Proxy. |
| **شهادة SSL مجانية ودومين مخصص** | تفعيل HTTPS تلقائي عبر Let's Encrypt — وهو شرط أساسي من Meta لاستقبال WhatsApp Webhook. |
| **شبكة CDN عالمية وLiteSpeed** | أداء سريع للأصول الثابتة واستجابة ممتازة للوحة التحكم بأقل إعداد ممكن. |
| **متغيرات البيئة والسجلات في hPanel** | اضبط `SUPABASE_*` و`META_APP_SECRET` و`ENCRYPTION_KEY` مباشرة من لوحة hPanel مع متابعة السجلات الحية. |
| **حماية DDoS ونسخ احتياطي** | حماية مدمجة ونسخ احتياطي تلقائي لنقطة استقبال الـ Webhook. |
| **تكلفة اقتصادية** | يعمل بجانب Supabase دون الحاجة لفريق بنية تحتية مخصص. |
| **دعم فني 24/7** | دعم مباشر على مدار الساعة متى احتاج فريقك للمساعدة. |

### الملخص في 60 ثانية

1. ارفع مستودع **WatsCRM** إلى GitHub.
2. في **[Hostinger hPanel](https://www.hostinger.com?REFERRALCODE=1SAMERABUQU83) ← Websites ← Add Website** اختر **Node.js Web App** واربط المستودع.
3. أضف متغيرات البيئة لـ Supabase وMeta داخل hPanel (واضبط `NEXT_PUBLIC_APP_LOCALE=ar` للواجهة العربية).
4. انشر فرع `main` وسيقوم Hostinger ببناء التطبيق وتشغيله عبر HTTPS تلقائياً.

الدليل التفصيلي خطوة بخطوة: **[docs/deployment-hostinger.md](./docs/deployment-hostinger.md)**.

> _ملاحظة: يعمل WatsCRM على أي استضافة تدعم Node.js 22+ (Docker، VPS، Vercel، Railway). Hostinger خيار موصى به وليس إجبارياً._

## التوثيق المحلي

جميع صفحات التوثيق محفوظة محلياً داخل هذا المستودع في مجلد [`docs/`](./docs/README.md):

- [فهرس التوثيق](./docs/README.md)
- [برومت التشغيل الذكي من A إلى Z (لغير التقنيين)](./AI_SETUP_PROMPT.md)
- [البداية السريعة](./docs/getting-started.md)
- [إعداد Supabase](./docs/supabase-setup.md)
- [إعداد WhatsApp Business API](./docs/whatsapp-setup.md)
- [مرجع متغيرات البيئة](./docs/environment-variables.md)
- [دليل النشر على Hostinger](./docs/deployment-hostinger.md)
- [النشر باستخدام Docker](./docs/docker.md)
- [البنية المعمارية والأمان](./docs/architecture.md)
- [الأتمتة وجدولة Cron](./docs/automations-and-cron.md)
- [واجهة البرمجة العامة (`/api/v1`)](./docs/public-api.md)
- [خادم MCP](./docs/mcp.md)
- [استكشاف الأخطاء العام](./docs/troubleshooting.md)
- [استكشاف أخطاء ربط واتساب](./docs/whatsapp-connection-troubleshooting.md)
- [تشغيل عدة حسابات WABA على نشر واحد](./docs/multi-waba.md)
- [إعداد إيميلات المصادقة والتأكيد](./docs/auth-emails.md)

## التقنيات المستخدمة

- **التطبيق** — Next.js 16 (App Router)، React 19، TypeScript، Tailwind CSS v4.
- **البيانات** — Supabase (Postgres + Auth + Realtime + Storage + RLS).
- **واتساب** — Meta Cloud API (واجهة WhatsApp Business API الرسمية).

## المساهمة والأمان

راجع [`CONTRIBUTING.md`](./CONTRIBUTING.md) لإرشادات التطوير والمساهمة، و[`.github/SECURITY.md`](./.github/SECURITY.md) للإبلاغ السري عن أي ثغرات أمنية.

</div>
