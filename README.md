# فورم التوظيف - ابن الشام

صفحة التقديم على وظائف مطعم ابن الشام: كاشير، كول سنتر / خدمة عملاء، ومضيف / سيرفس.
صفحة واحدة عربي RTL بالذهبي والأسود، من غير أي مكتبات خارجية غير خطوط Google.

## مهم: الريبو ده الفرونت-إند بس

اللي هنا هو الصفحة (HTML/CSS/JS) بس. الجزء الخلفي اللي بيستقبل الطلبات ويسجلها في Google Sheet ويبعت إيميل التأكيد موجود جوه مشروع Google Apps Script، ومش موجود في الريبو ده. يعني المشروع هنا مش كامل لوحده، والصفحة مش هتبعت طلبات من غير الجزء الخلفي.

## اللي في المشروع

| الملف | إيه هو |
|---|---|
| `index.html` | الصفحة كلها: الهيدر، الوظائف، الفورم، الفوتر، ولوجو ابن الشام كـ SVG |
| `styles.css` | التصميم كامل |
| `script.js` | اختيار الوظيفة، إظهار حقول حسب الوظيفة، التحقق من البيانات، واقتراح تصحيح الإيميل |
| `preview.png` | صورة من الصفحة |

## إزاي الفورم بيبعت البيانات

`script.js` بيبعت البيانات بالدالة دي:

```js
google.script.run.submitApplication(payload)
```

يعني الصفحة محتاجة تشتغل جوه **Google Apps Script** (خدمة HtmlService)، مش كملف HTML عادي على أي سيرفر.
الجزء الخلفي (استقبال الطلب، تسجيله في Google Sheet، وإرسال إيميل التأكيد للمتقدم) موجود جوه مشروع Apps Script نفسه، ومش جزء من الريبو ده.

الصفحة الحالية شغالة على (ده اللينك العام اللي بيتنشر للناس، مفيش فيه أي بيانات خاصة):

https://script.google.com/macros/s/AKfycbwaRUCAuFIydoayKIkWx9A2QnE9Mt560IhTKsSYdd-UXLWh2V77y1FVVVG_dPCmDqUe/exec

## التشغيل محليًا

افتح `index.html` في المتصفح: التصميم والتحقق من البيانات شغالين عادي، لكن زرار الإرسال مش هيبعت حاجة لأن `google.script.run` مش موجود بره Apps Script (بيظهر رسالة بتقول كده).

## النشر على Google Apps Script

1. اعمل مشروع جديد على [script.google.com](https://script.google.com).
2. ضيف ملف HTML اسمه `index` وحط فيه محتوى `index.html`.
3. لو هتفضل الفايلات منفصلة، ضيف `styles.html` و `script.html` بالـ CSS والـ JS، وحط مكانهم في `index.html`:
   ```
   <style><?!= include('styles') ?></style>
   <script><?!= include('script') ?></script>
   ```
   مع دالة مساعدة في `Code.gs`:
   ```js
   function include(name) {
     return HtmlService.createHtmlOutputFromFile(name).getContent();
   }
   ```
   أو الأسهل: حط الـ CSS والـ JS جوه `index.html` نفسه في `<style>` و `<script>`.
4. في `Code.gs` خلي فيه دالة `submitApplication(data)` اللي بتستقبل بيانات الفورم.
5. Deploy → New deployment → Web app → Execute as: Me، Who has access: Anyone.

## ملاحظات

- الطلبات بتتجمع في Google Sheet، وكل متقدم بيوصله إيميل تأكيد تلقائي.
- الفورم بيطلب من المتقدم يوافق إن بياناته تستخدم لأغراض التوظيف فقط.
- رقم الخط الساخن للمطعم: 15155.

---

مطعم ابن الشام - التجمع الخامس / الرحاب
