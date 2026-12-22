# NG7 FITNESS — Web App (PWA)

**Train Smarter. Build Strength.** Trilingual (Arabic/English/French, full RTL for Arabic) Liquid Glass
workout tracker. Local-first: no account, no server, your data stays on your device,
works offline after first load.

## Install on POCO X7 Pro (Chrome)

Option A — single file (simplest, no hosting):
1. Download `NG7-FITNESS.html` to the phone.
2. Open it with Chrome (Files app → tap the file → Chrome).
3. Optional: Chrome menu ⋮ → **Add to Home screen** to get an icon.
   Note: as a local file it cannot use a service worker, so notifications may be
   limited; everything else (tracking, timers, export/import) works.

Option B — hosted PWA (full install + offline + notifications):
1. Put this `web/` folder on any static HTTPS host (or open it from a local server
   on the same Wi-Fi for testing; install prompts require HTTPS or localhost).
2. Open the URL in Chrome on the phone.
3. Chrome menu ⋮ → **Install app** (or the in-app Install button when shown).
4. Open NG7 FITNESS from the home screen like a normal app.

## Notifications

- Enable them in **Profile → Notifications**, then tap **Send test notification**
  to verify on HyperOS. If nothing arrives: Settings → Apps → NG7 FITNESS (or
  Chrome) → Notifications → allow; also allow autostart if HyperOS asks.
- Honest limitation: browsers cannot guarantee exact background reminders like a
  native app. Workout reminders fire while the app is open (checked every
  30 seconds) or recently used/installed. The rest-timer notification fires when
  the timer finishes while the app is open.

## Your data

- Stored only on the device (localStorage), versioned JSON.
- **Profile → Export backup (JSON)** saves a backup file.
- **Profile → Import backup (JSON)** restores it (also moves data between the
  single-file and hosted versions).
- **Delete all data** wipes everything on the device after confirmation.
- Clearing Chrome site data also deletes app data — export a backup first.

## Features

Onboarding (language/units/experience/goal), editable weekly program
(Mon Push, Tue Pull, Wed Recovery, Thu Legs, Fri Upper, Sat Grip optional,
Sun Rest), weekly calendar with status colors and week navigation, exercise
detail with instructions/mistakes/safety/favorite + Watch Exercise Video
(YouTube search for the exact exercise), live workout logging with session
timer, set editing, skip, notes, explicit finish, rest timer with
vibration/sound/notification, Tendon & Grip section, progress analytics
(summary, activity bars, muscle-focus donut, strength line chart, PRs,
week/month/year/all filters), full settings, custom exercises,
add/remove/replace/reorder plan editing, motivational celebrations.
History starts empty — only your real recorded training is shown.

## Files

`index.html`, `styles.css`, `app.js` (vanilla JS, no build step, no CDN),
`manifest.webmanifest`, `sw.js` (cache-first app shell), `icons/`, `favicon.png`.
Serve the folder with any static server, e.g. `python3 -m http.server`.

---

# NG7 FITNESS — تطبيق ويب

**تدرّب بذكاء. ابنِ القوة.** متتبع تمرين ثنائي اللغة (عربي/إنجليزي مع RTL كامل)
بتصميم Liquid Glass. محلي بالكامل: بدون حساب، بدون خادم، بياناتك تبقى على
جهازك، ويعمل دون إنترنت بعد أول تحميل.

## التثبيت على POCO X7 Pro (Chrome)

الخيار أ — ملف واحد (الأسهل، بدون استضافة):
1. نزّل ملف `NG7-FITNESS.html` على الهاتف.
2. افتحه بـ Chrome (تطبيق الملفات ← اضغط الملف ← Chrome).
3. اختياري: قائمة Chrome ⋮ ← **إضافة إلى الشاشة الرئيسية** للحصول على أيقونة.
   ملاحظة: كملف محلي لا يمكنه استخدام Service Worker، فقد تكون الإشعارات
   محدودة؛ كل شيء آخر (التتبع، المؤقتات، التصدير/الاستيراد) يعمل.

الخيار ب — PWA مستضاف (تثبيت كامل + دون إنترنت + إشعارات):
1. ضع مجلد `web/` على أي استضافة HTTPS ثابتة.
2. افتح الرابط في Chrome على الهاتف.
3. قائمة Chrome ⋮ ← **تثبيت التطبيق** (أو زر التثبيت داخل التطبيق عند ظهوره).
4. افتح NG7 FITNESS من الشاشة الرئيسية كتطبيق عادي.

## الإشعارات

- فعّلها من **الملف ← الإشعارات** ثم اضغط **إرسال إشعار اختبار** للتحقق على
  HyperOS. إن لم يصل شيء: الإعدادات ← التطبيقات ← NG7 FITNESS (أو Chrome) ←
  الإشعارات ← السماح؛ واسمح بالتشغيل التلقائي إن طلب HyperOS ذلك.
- قيد صريح: المتصفحات لا تضمن تذكيرات خلفية دقيقة مثل التطبيقات الأصلية.
  تذكيرات التمرين تصل أثناء فتح التطبيق (يُفحص كل 30 ثانية) أو بعد استخدامه
  مؤخرًا/تثبيته. إشعار مؤقت الراحة يصل عند انتهاء المؤقت أثناء فتح التطبيق.

## بياناتك

- تُحفظ على الجهاز فقط (localStorage) بصيغة JSON.
- **الملف ← تصدير نسخة احتياطية (JSON)** يحفظ ملف نسخة احتياطية.
- **الملف ← استيراد نسخة احتياطية (JSON)** يستعيدها (وينقل البيانات بين
  نسخة الملف الواحد والنسخة المستضافة).
- **حذف كل البيانات** يمسح كل شيء على الجهاز بعد التأكيد.
- مسح بيانات موقع Chrome يحذف بيانات التطبيق أيضًا — صدّر نسخة احتياطية أولًا.

## What's new in v2 (2026-12-22)

- **Liquid Glass sliding pill** bottom navigation (iOS-style): the glass capsule
  glides to the tapped tab with a spring + stretch morph; same treatment on the
  Progress segmented control. RTL-correct, respects reduced-motion.
- **Exercise pictures** in rows, detail hero and live workout (19 of 25 exercises;
  the rest use a generated glass illustration). Pictures need one online load,
  then the service worker caches them for offline use.
  Image credits: wger.de contributors (Everkinetic, Franpol, carlos3c, 54str,
  clafal, Workout Guru and others), Creative Commons CC-BY-SA 3.0/4.0.
  Note: free-exercise-db was rejected for images because its README warns the
  images may not be public domain despite the Unlicense dataset.
- **Workout time control**: Training / Searching for machine / Machine busy
  (waiting) / Paused / Resting states with big buttons. Searching and waiting
  never count as training time. Timestamp-based, so closing the app mid-wait
  keeps exact times. Breakdown shown live, on completion, in day history and
  Progress totals.
- **Smart Queue**: machine busy → do the next exercise and come back later
  (badge + last-one reminder), or one-tap same-muscle alternative swap.
- **Smart suggestion** (+2.5 kg / +1 rep from last session), **warm-up ramp
  generator**, **plate calculator**, per-set **effort** (easy/good/hard),
  and a 3-tap **readiness check** (sleep/soreness/energy) that adjusts the
  day's intensity note. No fabricated health metrics.
- v1 data migrates automatically (same localStorage key, schema v2).
