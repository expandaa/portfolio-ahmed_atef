/* ==========================================================================
   بيانات الموقع · كل حاجة بتتغير من هنا.
   ---------------------------------------------------------------------------
   عشان تعدّل كارت مشروع: عدّل العنصر بتاعه في مصفوفة projects.
     id       معرّف ثابت (متغيّرهوش، بيستخدم في الـanchors)
     index    رقم الكارت اللي بيظهر ("01")
     title    اسم المشروع
     tag      التصنيف الصغير فوق (تطبيق ويندوز / موقع لايف / ...)
     desc     سطرين عن المشروع بيعمل إيه
     note     جملة إضافية اختيارية (تقنية أو رقم حقيقي)
     tech     التقنيات اللي بتظهر كشرائح صغيرة
     image    مسار صورة (اختياري). لو مش موجود، بيترسم شكل بديل من art
     art      مفتاح الشكل البديل: asa / oppbot / lisan / raddad / neno
     live     لينك لايف (اختياري)
     repo     لينك الريبو (اختياري)
     private  true لو الريبو خاص (بيظهر "ريبو خاص" بدل لينك)
   ========================================================================== */

window.PORTFOLIO = {
  meta: {
    name: "أحمد عاطف",
    role: "مطوّر برمجيات · القاهرة",
    whatsapp: "201125361945",
    email: "kedzzoy@gmail.com",
    github: "https://github.com/expandaa"
  },

  ticker: [
    "Python", "PySide6", "Next.js", "React", "TypeScript", "Tailwind",
    "Supabase", "Neon Postgres", "Drizzle", "Vite", "Gemini", "PWA", "RTL", "WhatsApp API"
  ],

  projects: [
    {
      id: "mirsad",
      index: "01",
      title: "مِرصاد",
      tag: "تطبيق ويندوز",
      desc: "برنامج ويندوز بالعربي فيه خمس أدوات في مكان واحد: الملفات الثقيلة، صحة الجهاز، الملفات المكررة، المنظّم، والاسترجاع. بيفرز وينقل ويمسح، وبيتعامل مع ملفات النظام المحمية من غير ما يبوّظ حاجة.",
      note: "بيجمّع المكرر ببصمة BLAKE2b قبل أي حذف، وبيوريك مكان النقل المقترح لكل ملف.",
      tech: ["Python", "PySide6", "BLAKE2b", "ويندوز"],
      image: "assets/img/mirsad-files.png",
      live: null,
      repo: null,
      private: false
    },
    {
      id: "elmaslaha",
      index: "02",
      title: "المصلحة",
      tag: "موقع لايف",
      desc: "موقع شغله في صيانة اللابتوب والكمبيوتر وبرمجة المواقع. عربي RTL، أسعار الخدمات، وحجز مباشر على واتساب برسالة جاهزة بتوصل له بالمشكلة من أول كلمة.",
      note: "Next.js 16 (App Router) وReact 19، والخطوط محمّلة محليًا فمفيش أي طلب لـGoogle Fonts وقت التشغيل.",
      tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind"],
      image: "assets/img/elmaslaha-desktop.png",
      live: "https://elmaslaha-tech.vercel.app/",
      repo: "https://github.com/expandaa/Elmaslaha.tech",
      private: false
    },
    {
      id: "asa",
      index: "03",
      title: "ASA · الفرقة الرابعة",
      tag: "منصة تعليمية",
      desc: "مكتبة محاضرات وكتب PDF، وامتحانات تفاعلية بتتصحّح على السيرفر، ونتايج وشارات ولوحة متصدرين، ولوحة تحكم للمالك.",
      note: "ملفات الـPDF محمية: الـmiddleware بيمنع فتحها من غير جلسة Supabase صالحة.",
      tech: ["React", "Vite", "TypeScript", "Supabase", "Vercel"],
      art: "asa",
      live: "https://asaexpandaasite.vercel.app/",
      repo: null,
      private: false
    },
    {
      id: "oppbot",
      index: "04",
      title: "فرص الطلاب",
      tag: "محرّك + بوت",
      desc: "بيقرا فرص الطلاب (تدريبات، كورسات، منح، مسابقات، انترنشبس) من مصادر RSS وAPIs، بيفهمها ويوحّدها في سجل واحد، وبيشيل المكرر والمنتهي والروابط الميتة، وبعدين بينشرها على قناة تليجرام.",
      note: "أول تشغيل حقيقي: ٩ مصادر اتقرت، ٨٥ فرصة، ٦١ اتقبلت و٢٤ اترمت.",
      tech: ["Next.js", "TypeScript", "RSS/JSON APIs", "Telegram", "Postgres"],
      art: "oppbot",
      live: null,
      repo: "https://github.com/expandaa/oppbot",
      private: true
    },
    {
      id: "lisan",
      index: "05",
      title: "لِسان",
      tag: "تطبيق ويب",
      desc: "دفتر كلمات إنجليزي-عربي: تسميع بالكتابة بدل الاختيار من متعدد، تصحيح بيعدّي فروق الحروف الصغيرة وأداة التعريف، ومراجعة متباعدة بنموذج SM-2 بأربع درجات.",
      note: "بيشتغل أوفلاين ويتثبّت كتطبيق (PWA)، والمزامنة السحابية اختيارية على Supabase.",
      tech: ["Vite", "JavaScript", "Supabase", "PWA", "SM-2"],
      art: "lisan",
      live: null,
      repo: "https://github.com/expandaa/Lisan-En",
      private: true
    },
    {
      id: "raddad",
      index: "06",
      title: "ردّاد",
      tag: "أتمتة واتساب",
      desc: "منصة أتمتة للكول سنتر: بتربط رقم واتساب حقيقي، وGemini بيرد على العملاء باللهجة المصرية من قاعدة معرفتك انت، من غير اختراع ولا حظر.",
      note: "بتتسطّب كتطبيق ويندوز (.exe) وبتفضل شغالة في الخلفية، وفيه نسخة Docker/Render للشغل ٢٤/٧.",
      tech: ["React", "Vite", "TypeScript", "Tailwind v4", "Gemini", "WhatsApp"],
      art: "raddad",
      live: null,
      repo: "https://github.com/expandaa/RADDAD",
      private: true
    },
    {
      id: "neno",
      index: "07",
      title: "Neno AI",
      tag: "مساعد محادثة",
      desc: "مساعد شات متعدد المزوّدين: Gemini أو أي مزوّد متوافق مع OpenAI، برد بيطلع حرف حرف، بحث في كل المحادثات، ومحرر رسائل، وواجهة عربية RTL.",
      note: "Next.js 16 + Neon Postgres + Drizzle، مع NextAuth وتخزين S3 وUpstash للحدود وInngest للمهام.",
      tech: ["Next.js 16", "React 19", "TypeScript", "Neon Postgres", "Drizzle", "NextAuth"],
      art: "neno",
      live: null,
      repo: "https://github.com/expandaa/Neno-Ai",
      private: true
    }
  ],

  tools: [
    { id: "pharmacy", index: "01", name: "نظام صيدلية", desc: "إدخال الدوا بالكاميرا، تعرّف على الباركود والصورة، كاشير وفواتير.", note: "مشروع محلي" },
    { id: "garage", index: "02", name: "نظام جراج ومغسلة", desc: "تتبّع كل عربية بالنمرة، دخول وخروج، واستنتاج نوع الغسيل من مسار العربية بين البايات بكاميرات.", note: "مشروع محلي" },
    { id: "parts", index: "03", name: "متتبع قطع الغيار", desc: "متابعة قطع الغيار وحركتها.", note: "مشروع محلي" },
    { id: "voice", index: "04", name: "مساعد صوتي", desc: "مساعد صوتي لـVS Code وويندوز.", note: "مشروع محلي" },
    { id: "calc", index: "05", name: "حاسبة أسعار الصيانة", desc: "حاسبة أسعار خدمات الصيانة.", note: "مشروع محلي" }
  ]
};
