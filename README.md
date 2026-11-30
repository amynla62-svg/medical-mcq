# بنك أسئلة MCQ الطبي

## محتويات المشروع
- `index.html`: واجهة الموقع والتصميم.
- `questions.js`: اسم المادة والمحاضرات والأسئلة والإجابات والتفسيرات.
- `app.js`: منطق الاختبار، خلط الأسئلة، المؤقت، التصحيح والنتيجة.

## إضافة أسئلتك
افتح `questions.js` بمحرر نصوص، وعدّل:
- `subject`: اسم المادة.
- `lectures`: قائمة المحاضرات.
- `title`: اسم المحاضرة.
- `subtitle`: اسم الدكتور أو وصف المحاضرة.
- `questions`: الأسئلة.

مثال سؤال:
```js
{
  question: "What is the main function of ...?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correct: 2,
  explanation: "Explanation of the correct answer."
}
```
مهم: `correct` يبدأ من الصفر: 0 للأول، 1 للثاني، 2 للثالث، 3 للرابع.

## تجربة الموقع على جهازك
افتح `index.html` بالمتصفح. يلزم اتصال إنترنت لتحميل خط Cairo، لكن الموقع يعمل أيضاً بخط بديل إذا لم يتوفر.

## النشر مجاناً باستخدام GitHub Pages
1. أنشئ حساباً في https://github.com إذا لم يكن لديك حساب.
2. أنشئ مستودعاً جديداً (New repository)، وسمّه مثلاً `medical-mcq`.
3. اجعل المستودع Public ثم اضغط Create repository.
4. اختر Add file ثم Upload files.
5. ارفع الملفات الثلاثة: `index.html` و`questions.js` و`app.js`، ثم اضغط Commit changes.
6. افتح Settings داخل المستودع.
7. من القائمة اختر Pages.
8. في Build and deployment اختر Deploy from a branch.
9. اختر Branch: `main` والمجلد `/ (root)` ثم Save.
10. انتظر قليلاً، وسيظهر رابط الموقع في صفحة Pages، عادةً بالشكل:
   `https://YOUR-USERNAME.github.io/medical-mcq/`

## ملاحظات مهمة
- هذه نسخة أولية ثابتة لا تحتاج قاعدة بيانات أو خادماً.
- النتائج لا تُحفظ بعد إغلاق الصفحة أو تحديثها.
- لا يوجد تسجيل دخول أو لوحة إدارة؛ تعديل الأسئلة يتم من ملف `questions.js`.
- لا تضع بيانات شخصية أو أسئلة خاصة غير مصرح بنشرها في مستودع عام.
