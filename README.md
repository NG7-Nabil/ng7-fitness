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

Onboarding (language/units/experience/goal), editable weekly program —
Nabil's FINAL TRAINING PROGRAM (Mon Upper Body Strength, Tue Lower Body
Strength, Wed Rest, Thu Light Recovery & Mobility Support, Fri Full Body
Strength, Sat Athletic Conditioning, Sun Complete Rest; 2 hours reserved
per session, not continuous training; gym machines/dumbbells/cables/cardio
only, no home-exercise section), weekly calendar with status colors and week navigation, exercise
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

## Final Training Program (2026-12-23, SW ng7-fitness-v10)

The whole program was replaced with Nabil's FINAL TRAINING PROGRAM
(strength, kickboxing preparation, mobility): 5 gym days, Wednesday and
Sunday complete rest, general rules shown in-app, rest defaults 90–120s
main / 60–90s accessory, duration and per-side logging (bike, treadmill,
farmer's carry, Pallof/woodchop/external rotation), Thursday 1–2 set
ranges labelled honestly. A one-time migration replaces the old program on
installed copies while preserving history, PRs, settings, favorites and
custom exercises; later edits are never overwritten. Every program
exercise has a real instructional picture (wger.de / Wikimedia Commons,
Creative Commons, credits in-app) except Cable Woodchop, which uses the
glass fallback illustration — no licensed matching picture was found.
Close matches: Biceps Curl Machine (preacher-curl illustration), Reverse
Pec Deck (cable rear-delt fly), Assisted Pull-up (pull-up illustration),
Farmer's Carry (farmer's walk photo with strongman implements).
Home Back Mobility from the original spec was removed at Nabil's
correction («لا تحط تمارين البيت») — do not re-add home exercises.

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

## What's new in v3 (2026-12-23) — NG7 craft transferred into FITNESS

At Nabil's request («حط مميزات من NG7 في NG7 fitness»), the NG7 main site's
craft was adapted into FITNESS without changing the main site and without
recoloring FITNESS (navy/violet identity kept):

- Transparent liquid glass: the star field and glows show through cards;
  lighter blur on phone (6px cards / 10px nav) and no backdrop blur on the
  nav while scrolling, for smoothness.
- Still star field with depth: drawn once, sleeps when idle, only answers
  scroll with a small depth shift; fewer stars on phone.
- A soft silver star appears where you tap.
- Short cinematic entry (about 1s, tap to skip, off with reduced motion).
- Glassy NG7 logo (header pill + onboarding mark) compresses like a water
  droplet on tap — no show effects.
- Direct motion everywhere: every easing is now cubic-bezier(.22,1,.36,1);
  the old spring/overshoot pill, icon and celebration easings are gone.
  The liquid-glass sliding pill nav/segmented control remains, gliding
  directly to the tapped tab; subviews (day/live/library/tendon) now keep
  the correct parent tab lit.
- Luxury finish: thinner hairlines, softer shadows, tighter headline
  tracking, focus-visible outlines, aria-pressed/current/labels, dialog
  sheets with Escape to close.
- Deliberately NOT transferred: idle clock, galaxy/space mode, admin, QR,
  marquee/FAQ/showcase, and the personal water-droplet sound file.

### Full-code audit fixes in v3

- Sheet buttons were dead in a real browser: an inline
  `onclick="event.stopPropagation()"` on the sheet stopped every inner
  button click from reaching the delegated document handler. Removed
  (backdrop-click-to-close already checks the exact target).
- Personal records, strength history and "last set" no longer count
  warm-up sets.
- Onboarding name no longer wipes when tapping a language/units/goal chip;
  language choice persists immediately.
- A completed workout no longer offers "Start" again or opens a broken
  live timer state; it shows the day summary.
- Malformed storage/backup data is sanitized field-by-field instead of
  crashing views; import validates shape before replacing data.
- Imported exercise/program ids are escaped in attributes.
- Manifest now references the real PNG icons (192/512/maskable), the page
  links the PNG favicon + Apple touch icon, and notifications use the PNG
  icon. Service worker v6 is network-first for the app shell (published
  updates reach installed copies on the next online open, cache is the
  offline fallback), precaches the icons, and only caches OK responses.
- Dead code removed (unused helpers/action, idle floaty logo animation,
  huge blur-filter glows replaced with radial gradients).
- Regression suite: `../tests/regression.mjs` (not published) — 70 passed /
  28 failed before v3, 107 passed / 0 failed after. Covers first-launch
  language, all views in AR/EN/FR, nav mapping, workout buckets, Smart
  Queue, rest timer, finish, PR warm-up exclusion, helpers, v1 migration,
  malformed data, export/import round-trip, onboarding name, PWA/manifest/
  SW checks, and no-overshoot/no-parked-ideas guards.
- Still needs Nabil's phone check: real smoothness, entry/star feel,
  install update arriving, and offline restart on the POCO X7 Pro.
