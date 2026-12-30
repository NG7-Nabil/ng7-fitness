# NG7 FITNESS — Complete Rebuild (web-rebuild/)

Premium athletic performance platform. Deep charcoal / rich black /
soft white / restrained electric blue. Trilingual Arabic (RTL) /
English / French, local-first, offline PWA, no account.

**Status: published.** Service worker is `ng7-fitness-v19` (barbell logo
with brand-new icon filenames so installed copies re-mint their icon,
entry animation, no baked-in personal name, safe-area
fix, empirical QA round: touch-drag, rest-sheet, clamps, blur),
so an installed copy picks the update up on its next online open.

## Run locally

Any static server, e.g. `python3 -m http.server -d web-rebuild 8080`,
then open `http://localhost:8080`. ES modules + service worker need
http(s), not `file://`.

## Architecture (vanilla ES modules, no build step)

| File | Role |
|---|---|
| `index.html` | Shell + barbell entry animation (tap to skip, setting + reduced-motion off) |
| `css/design.css` | Design tokens/components, RTL logical properties, responsive |
| `js/data.js` | Exact v17 program, 57-exercise library, licensed image map |
| `js/i18n.js` | 440 UI strings × AR/EN/FR |
| `js/store.js` | Seed, v10→rebuild migration, sanitize, export/import |
| `js/domain.js` | Pure logic: stats, PRs, readiness, boxing/rest math, nav geometry |
| `js/views.js` | Render functions per screen + sheets |
| `js/app.js` | Router, droplet nav, delegation, timers, boot, SW |
| `sw.js` | `ng7-fitness-v19`: network-first shell (all modules precached), cache-first exercise images |

## Program (exact, editable, resettable)

Expanded v17 program (2026-12-28): Mon Chest & Triceps (7 exercises,
target 60–75 min) · Tue Legs & Core (9, 60–75) · Wed **REST** ·
Thu Back & Biceps (8, 60–75) · Fri Shoulders & Upper Body (7, 60–75) ·
Sat Boxing Conditioning (7, 50–65: treadmill brisk walk 8 min, shadow
boxing 3 × 2 min, bike 10 min, rowing machine 8 min, lateral steps &
footwork 3 × 2 min, plank 2 × 20–30 s, cooldown stretching 5 min) ·
Sun **REST**. Rest is recovery, never shown as missed. Every exercise
has safe same-muscle backup alternatives if equipment is busy. The
session estimate includes warm-up, work, rest and transitions; the
target range is a guide — finish whenever the exercises are done.
Add/remove/replace/reorder exercises, edit sets/reps/rest/duration,
rename days (AR/EN/FR), change day type, reset to this default.

## Features

- **Onboarding**: language, units, level, goal, name. No account.
- **Home**: today hero (designed rest state + next workout), forgiving
  week strip (no streak guilt), readiness prompt, real stats only,
  resume banner for an interrupted session.
- **Week / day**: schedule, day detail, full program editing.
- **Library**: picture-first grid, search in any language, muscle
  filter, favorites, custom exercise create/edit/delete.
- **Exercise detail**: start/end image pair where genuinely available,
  credit + license, variant labels (band face pull, close-grip lat
  pulldown), start/end position, steps, muscles, equipment, breathing,
  mistakes, safety, sets/reps, rest, beginner guidance, alternatives,
  video = exact-exercise YouTube search (never an invented URL).
- **Live workout**: pre-filled set rows (weight + actual reps,
  steppers), previous performance inline, last-weight memory, smart
  double-progression suggestion, warm-up sets (excluded from PRs),
  plate calculator, effort chips, skip/replace with alternatives,
  machine-busy **Smart Queue** (do next, come back, last-one reminder),
  time buckets training/searching/waiting/paused/resting
  (timestamp-based; only training counts), interrupted-session
  recovery after refresh, notes, finish with real summary.
- **Rest timer**: timestamp-based (survives refresh/lock), presets,
  custom, +30 s, pause/resume/reset, vibration/sound per settings,
  auto-start after a set (toggleable).
- **Boxing round timer**: 3 × 2 min default, editable
  rounds/work/rest/prep, giant digits, 10 s warning (visual + beep +
  vibration), tap-anywhere pause, rotating technique/footwork
  reminders, rounds logged into the day's session.
- **Completion**: quiet premium summary — time breakdown, sets,
  volume, PR chips, weekly-goal note. No confetti storm.
- **History**: every session, reopen/edit, delete.
- **Progress**: week/month/year/all, volume/sets/time, activity bars,
  muscle distribution, strength chart per exercise, PRs, latest vs
  previous same-weekday session comparison. Shape first, real data only.
- **Readiness**: sleep/fatigue/soreness → banded vocabulary
  (Ready / Steady / Ease off — no fake %), contributors shown,
  optional session-only adaptation (−10% loads or one set less),
  never pressure, rest respected.
- **Profile/settings**: name, language AR/EN/FR instant, units kg/lb,
  level, goal, weekly goal, rest defaults, auto-rest, vibration /
  sound / haptics, reminders (honest web limitation stated in-app),
  export/import JSON backup, reset program, delete data with confirm.
- **Bottom menu**: liquid-glass droplet indicator — the one glass
  element. Slides and stretches between Home/Workouts/Progress/
  Profile, icons morph, settles exactly on the nearest. Tap glides
  from its current position (never teleports/centers on the finger);
  drag keeps the grab offset (no first-frame jump), tracks 1:1,
  `touch-action: pan-y` so scroll is never fought, RTL + LTR, release
  settles nearest with no rebound, drag-back is a no-op. Indicator
  and content share one 320 ms timeline/easing. Motion only — no
  sun/moon or day/night content.
- **Offline PWA**: installable, works offline after first open,
  update never reloads mid-workout.

## Data & migration

Same localStorage key as v10: `ng7fitness_v1`. On first open,
`programVersion` 3 → 4 (once, v17): program replaced with the expanded
v17 program, seed exercise content refreshed, new exercises added —
while **history sessions,
PRs, settings, profile, language, favorites and custom exercises are
preserved**. Later edits persist (version gate). Corrupted, partial
or wrong-type storage is sanitized or seeded; valid history is never
wiped. v10 exports and rebuild exports both import. Invalid/zero/
huge numeric input is clamped. Legacy v10 readiness
(`{sleep, soreness, energy}`) is normalised to
`{sleep, fatigue, soreness}`.

## Images & credits

33 of 38 program slots (31 of 35 unique exercises) have visually
verified, licensed demonstration images from
wger.de / Wikimedia Commons, credited in-app per image
(CC-BY-SA 3.0/4.0, one public-domain photo). Seven have separate
start/end images; several are composites showing both positions.
Variant labels: face pull photo is the resistance-band variant, lat
pulldown is close-grip, chest-supported row and calf raise are
dumbbell variants. Transparent line art sits on a light backdrop.

**Honest fallbacks** (original geometric illustration, never a wrong
photo): Abdominal Crunch Machine, Biceps Curl Machine, Reverse Pec
Deck, Lateral Steps & Footwork. No accurate licensed image of these
exact movements was found on wger/Commons (2026-12-28).

Icons: charcoal/electric-blue symmetric barbell mark
(`ng7-fitness-barbell.svg`); PNG icons + favicon regenerated from the same drawing,
so no stale v10 identity remains.

## Performance

Transform/opacity animation only; rAF for droplet and timers; paint
pauses when the tab is hidden (timestamps keep the truth);
`prefers-reduced-motion` respected; lazy images in fixed
aspect-ratio boxes (no layout shift); one delegated event listener
set; only the changed view re-renders; backdrop blur only on the nav
glass and sheet scrim; passive listeners where applicable.
90/120 Hz smoothness on the POCO X7 Pro remains a device check —
headless numbers are labelled as such in the build report, never
presented as phone measurements.

## Known limitations

- Web reminders can only fire while the app is open or recently used;
  browsers cannot guarantee background alarms (stated in Settings).
- No wearable data, so readiness is manual and banded — no invented
  scores, calories, or heart-rate.
- Exercise images need one online view each before they are cached
  for offline use.
- Three exercises have illustration fallbacks (above).
- Data lives on the device; export a backup before switching phones.

## Source of truth / sync

`web/` is the single source of truth: it is what gets published to
GitHub Pages and bundled into the APK (`android-app/build.sh` copies
it into `android-app/assets/`). `web-rebuild/` is the tree the
regression suite imports and must stay byte-identical to `web/`.
Edit `web/`, then run `bash ../sync-web.sh` (copies code files;
icon assets are regenerated into both trees by
`android-app/gen-icons.py`). `bash ../sync-web.sh --check` lists any
divergence, and the regression suite asserts parity file by file.
Never edit `web-rebuild/` directly.

## Tests

`node ../tests/regression-rebuild.mjs` — program exactness, v10
migration + gate, corrupted data, i18n completeness, exercise-field
completeness, image coverage/fallbacks, logging/PR/history math
(warm-ups excluded), readiness bands, boxing math, export/import
roundtrip, SW version + shell-vs-disk, droplet geometry
(tap/drag/settle/RTL/LTR, max per-frame displacement).
