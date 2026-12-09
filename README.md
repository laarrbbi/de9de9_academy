# De9De9 Academy

A mobile app of short lessons and tips on what De9De9 sells: unblock a sink,
read an electrical panel, look after an air conditioner, perform a first card
trick. Each lesson lists the tools it needs with a link to the right shelf of
the store, says when to stop and call a professional, and ends with a quiz.

French and Arabic (right to left), with the store's brand and design tokens
(`laarrbbi/de9de9`, `docs/design/DESIGN-SYSTEM.md`) and the look of
de9de9.dz, the client's services site, as the store took it: a white
header over the teal band of 3D emoji discs, the display title with the
logo's roof and the tilted coral pill, each track opening on a teal arch with
its 3D scene, « Pourquoi ? », the « Besoin d'un pro ? » band with the pros,
the coral ribbon, the ant mascot and the teal wave footer. Every picture is
de9de9.dz's own, copied from the store (`apps/storefront/src/assets/`). Built like De9De9 Play:
one web codebase (`www/`), wrapped for iOS and Android with Capacitor. All
lessons ship inside the app, so it works offline.

## Run it

```bash
npm install
npm start          # builds the lessons, serves the app at http://localhost:5174
npm test           # lesson rules, French/Arabic parity, routes, storage, links (fast)
npm run test:e2e   # the screens in a phone-sized Chromium (Playwright)
```

`npm run test:e2e` needs Playwright's Chromium once: `npx playwright install chromium`
(or `CHROMIUM_PATH=/path/to/chromium npm run test:e2e` to use one already installed).
It is the WebView's engine, not a phone: Android's back button, the status bar
and the notch still need a check on a real device.

Open it in a phone-sized browser window, or on your phone over Wi-Fi at
`http://<your computer's IP>:5174`.

Native builds (after changing anything in `www/` or `content/`):

```bash
npm run android    # syncs and opens Android Studio
npm run ios        # same, opens Xcode
python3 scripts/app-icons.py   # only when the logo changes (needs Pillow)
```

Every `cap sync` and `cap copy`, including a plain `npx cap sync`, builds the
lessons first (the `capacitor:copy:before` script), so the app never ships
without them.

## What's in it

14 courses of 3 lessons, in the nine categories of the De9De9 shop. Every
lesson is in French and Arabic.

| Category | Course | Store shelf | Lessons |
|---|---|---|---|
| Beauté | Coiffure | Coiffure | Drying without damage · Straightening · Curls and volume |
| Electronique | Wi-Fi et réseau | Réseau | Placing the box · Securing the Wi-Fi · Going wired |
| Santé | Suivi santé à la maison | Suivi santé maison | Blood pressure · Pulse oximeter · Temperature and pill box |
| Cours particuliers | Musique | Musique | Tuning a guitar · Tempo and first chords · First derbouka rhythm |
| Sport | Fitness à la maison | Fitness maison | Warm-up and basic moves · Bands and door pull-up bar · Kettlebell swing |
| Évènement | Magie de cartes | none (the store sells no playing cards) | The key card · The 21-card trick · The double lift |
| Évènement | Photo et vidéo au téléphone | Photo/Vidéo | Steady framing · Light · Clean sound and memory card |
| Maintenance domestique | Ménage | Ménage | Safe cleaning products · Steam cleaner · Looking after a vacuum |
| Travaux | Plomberie | Plomberie | Unblocking a sink · Dripping tap · Finding and fixing a leak |
| Travaux | Électricité | Électricité | The panel · Voltage tester and multimeter · Replacing a socket |
| Travaux | Climatisation | Climatisation | How an AC works · Maintenance you can do · Settings and faults |
| Travaux | Peinture | Peinture | Preparing the wall · Protecting the room · Painting with a roller |
| Travaux | Sécurité incendie | Anti-incendie | Smoke and CO detectors · Using an extinguisher · Pan fire and burns |
| Auto / Véhicule | Entretien de la voiture | Mécanicien / Diagnostic auto | Tyre pressure · Flat battery · Engine light and OBD2 |

42 lessons. The app opens in Arabic on an Arabic phone and in French
otherwise; the reader can switch on the home screen. Finished lessons are
kept on the phone and count in both languages.

The research behind the courses, the sources of every lesson, and the map of
the courses still to write for every shelf of the shop are in
[`content/research/`](content/research/README.md).

## Where things are

| Path | What |
|---|---|
| `content/lessons/<fr\|ar>/<track>/<lesson>.md` | The lessons, one file per language |
| `content/research/` | The course map for every shelf, the sources of each lesson, and the brief courses are written from |
| `scripts/content.mjs` | Lesson rules, Markdown to HTML, French/Arabic parity |
| `scripts/build-content.mjs` | Writes `www/js/content.js` (generated, not in git) |
| `www/js/main.js` | The screens: home, category, track, lesson, and navigation |
| `www/js/tracks.js` | The nine categories, and the tracks: names, taglines, category, shelf, emoji |
| `www/js/shelves.js` | Store shelf slugs (FR and AR) and the link builder |
| `www/js/config.js` | Store and services addresses, and the switch for store links |
| `www/js/i18n.js` | Interface text in both languages |
| `www/js/quiz.js` · `progress.js` · `routes.js` | Quiz, saved progress and language, screen addresses |
| `www/css/style.css` | Design tokens and styles |
| `www/assets/subcategory-emoji/`, `category-emoji/`, `category-scene/` | de9de9.dz's 3D emojis (sub-categories and groups) and group scenes, for the tracks |
| `www/assets/brand-site/` | de9de9.dz's landing art: ant, roofs, house, pros, phone, clock, lock, app badges, social icons |
| `www/assets/de9de9-logo.webp` | The client's logo |
| `www/assets/fonts/` | Plus Jakarta Sans (Latin) and Cairo (Arabic), the store's faces |
| `tests/*.test.mjs` | Unit tests (`node:test`): lessons, parity, routes, storage, links |
| `tests/e2e/` | Browser tests of the screens, and the small server they use |
| `reports/` | Code review reports (see `.claude/skills/code-review-pipeline/`) |
| `resources/logo.png` | Source of the app icons and launch screens |
| `android/`, `ios/` | Native projects generated by Capacitor |
| `web/` | The first version, a website. Parked; see below. |

## Write a lesson

1. Create `content/lessons/fr/<track>/<lesson>.md` and the same path under `ar/`.
2. Copy the frontmatter of an existing lesson and fill it in:
   - `risk`: `low`, `medium` or `high`. Anything above `low` must have a
     `safety` rule and a `callAPro` list; the build refuses it otherwise.
   - `tools`: add `shelf:` to link a tool to the store (keys in `www/js/shelves.js`),
     only when that shelf really sells the tool. Check the store's catalogue
     first; a link to a shelf without the item is worse than no link.
   - `quiz`: 1 to 5 questions; `answer` is the index of the right option, from 0.
   - Every fact must come from a reliable source you read: list it, with
     its URL, under the lesson in the category's file in `content/research/`
     (Part B). `content/research/WRITING-BRIEF.md` has the full method.
3. Write the body in Markdown: `##` sections, numbered steps, and a
   `> **Astuce** :` blockquote for a tip.
4. `npm run build` (or `npm run watch` while writing) checks the rules, and
   that both languages have the same lessons, quiz answers, tool links,
   sections, tips and tables.

Never rename or move a published lesson file: progress is saved under
`<track>/<file name>`, so readers would lose that lesson's progress.

`npm run watch` only watches `content/lessons/`. After editing
`www/js/tracks.js` or `www/js/shelves.js`, restart it.

To add a track: add it to `www/js/tracks.js` with its category (`group`, one
of the nine keys of `GROUPS`) and its emoji: the sub-category emoji of the
same trade from the store's `apps/storefront/src/assets/subcategory-emoji/`,
or its category's from `category-emoji/` when de9de9.dz has none, never a
picture of something else. Copy the emoji into `www/assets/`, then write its
lessons. A track's `shelf` can be `null` when no store shelf sells its
tools; the track screen then shows no shop button. A track or category with
no lessons yet stays hidden.

## How the app behaves

- **Screens:** home (with de9de9.dz's band of the nine categories) → a
  category (`#/g/<category>`) → a track (`#/t/<track>`) → a lesson. The home
  screen suggests the next lesson of the track you finished a lesson in last.
- **Back:** every screen is a history entry. The on-screen arrow and Android's
  back button (handled by `@capacitor/app`) go back one screen; opened
  straight onto a lesson, the arrow walks up: track, category, home. On the
  home screen, Android's back button leaves the app. A link to a screen that is
  already behind the current one ("Retour au parcours") goes back to it
  instead of stacking it again, and taps in the 300 ms after a screen change
  are ignored, so a double tap only moves one screen.
- **Links out:** store and "find a professional" links open in the phone's browser.
- **Store links are off until the shop is online.** de9de9.dz is the
  client's services site; the shop has no public address yet. While
  `STORE_LIVE` is `false` in `www/js/config.js`, the app shows no store link:
  tools keep their names, the track's shelf button and the store card go.
  "Find a professional" still opens de9de9.dz. The lessons keep their
  `shelf:`, so turning the switch on brings every link back.
- **Status bar:** dark icons on every screen, over the white header, set
  once in `capacitor.config.json` (`SystemBars.style: LIGHT`, i.e. for a
  light background), so the phone's dark mode does not change them. The app loads no `@capacitor/core`
  JavaScript, so plugins can't be called from `www/js/` without vendoring it.
- **Language:** the first launch follows the phone's language (Arabic phones
  get Arabic). On iOS this needs `CFBundleLocalizations` in `Info.plist`,
  which lists `fr` and `ar`.
- **If it can't start:** after 4 seconds without a screen, `js/boot.js` shows
  a short message in both languages instead of a blank page.
- **Safe areas:** screens pad themselves away from the notch and the gesture
  bar (`--safe-area-inset-*` from Capacitor on Android, `env()` on iOS).

## Not done yet

- **Never built on a phone.** The app was tested in a phone-sized browser
  (Chromium, touch, 390×844), not in the Android emulator, Xcode or on a real
  device. Build it once on each and check the back button, the status bar,
  the notch and the links out.
- **Content review.** Have the lessons reread by the team in both languages,
  and checked by a professional of each trade before publishing: an
  electrician and an AC technician for those courses, a doctor or pharmacist
  for Suivi santé, the Protection civile's advice for Sécurité incendie, a
  mechanic for the car. The first wave's facts were checked against search
  extracts of their sources, not full pages (see `content/research/`).
- **The other shelves.** `content/research/README.md` maps the courses still
  to write for every shelf of the shop; most need their sources searched
  first.
- **Missing products.** The store's catalogue has no playing cards, no
  two-pole voltage tester (VAT, only a non-contact one), no head torch, leak
  detector, wire strippers or mixer cartridges. Those tools have no store
  link until the store stocks them; the magic track has no shelf at all.
  When they arrive, add the `shelf:` back in both languages.
- **Addresses.** The day the shop is online, set `STORE_URL` to its address
  and `STORE_LIVE` to `true` in `www/js/config.js`, then run `npm run test:e2e`
  (it checks every store link with the switch on, whatever its value), or
  point them at the De9De9 app's deep links once they exist. "Find a
  professional" opens the services site's home page.
- **App icon.** It is the plain De9De9 logo, so on a home screen only the name
  tells it apart from the store app. An Academy variant is a design decision.
  `resources/logo.png` is still the Figma rendition of the logo; inside the
  app it is the client's artwork (the store's `docs/design/brand/logo-master.png`),
  which the icons should use when they are made again.
- **Progress is per phone.** It is not tied to De9De9 accounts.
- **Store listing.** App ID `com.avalonlbs.de9academy` (same owner as De9De9
  Play); no signing, store listing or screenshots yet.

## The parked website

`web/` holds the first version, an Astro website reading the same
`content/lessons/`. It is not maintained while the Academy is an app; delete
the folder if the website is not coming back.
`cd web && npm install && npm run build` still builds it.
