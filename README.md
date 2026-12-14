# بورتفوليو أحمد عاطف

موقع ستاتيك، عربي RTL، من غير أي build step. افتح `index.html` وهو شغال.

## الملفات

```
index.html              هيكل الصفحة
assets/css/style.css    كل التصميم
assets/js/app.js        السكرول، الكروت، العدادات، القائمة
assets/data/projects.js المحتوى كله (المشاريع + الأدوات)
assets/img/             الصور
```

## تعديل المحتوى

كل الكلام اللي بيتغير موجود في `assets/data/projects.js` وبس.

### كارت مشروع

```js
{
  id: "elmaslaha",            // ثابت، بيتستخدم في رابط السكشن (#p-elmaslaha). متغيّرهوش
  index: "02",                // الرقم اللي بيظهر فوق الكارت
  title: "المصلحة",           // اسم المشروع
  tag: "موقع لايف",           // التصنيف الصغير
  desc: "...",                // سطرين عن المشروع
  note: "...",                // جملة إضافية اختيارية (تقنية أو رقم)
  tech: ["Next.js 16", ...],  // الشرائح تحت
  image: "assets/img/x.png",  // صورة المشروع. سيبها فاضية لو مفيش صورة
  art: "asa",                 // رسمة بديلة بتظهر لو مفيش صورة (asa / oppbot / lisan / raddad / neno)
  live: "https://...",        // لينك الموقع الشغال. لو مفيش: null
  repo: "https://github.com/expandaa/x",
  private: true               // true = يظهر لوجو GitHub + شارة Private من غير لينك
}
```

قواعد اللينكات: لو `live` موجود، الكارت بيعرض "زيارة الموقع" ويفتحه. لو الريبو
خاص (`private: true`) بيظهر لوجو GitHub وشارة Private من غير أي لينك، عشان مفيش
زائر يتخبط في 404.

### كارت أداة

```js
{ id: "pharmacy", index: "01", name: "نظام صيدلية", desc: "...", note: "مشروع محلي" }
```

## تشغيل محلي

```bash
python3 -m http.server 8000
```

وبعدين افتح `http://localhost:8000`.

## النشر على GitHub Pages

```bash
git init && git add . && git commit -m "portfolio"
git remote add origin https://github.com/expandaa/portfolio-ahmed.git
git push -u origin main
```

من إعدادات الريبو: Settings > Pages > Source: Deploy from a branch > main / root.
اللينك بيطلع `https://expandaa.github.io/portfolio-ahmed/`.
