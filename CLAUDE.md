# De9De9 Academy — agent guide

A Capacitor mobile app (iOS and Android) of bilingual (FR/AR, RTL) lessons
linked to the De9De9 store (`laarrbbi/de9de9`). Plain HTML, CSS and ES modules
in `www/`, no framework or bundler, like the sibling app De9De9 Play
(`laarrbbi/de9de9-games`). Read `README.md` first.

## Hard conventions

- **Every lesson exists in both languages**, at the same path under
  `content/lessons/fr/` and `ar/`. The build and `npm test` fail if the two
  drift (lessons, quiz answers, tool shelves, section, tip and table counts).
- **Safety is data, not prose.** A lesson with `risk: medium|high` must have
  `safety` and `callAPro` (enforced in `scripts/content.mjs`). Lessons teach
  what a non-professional can do safely and say plainly when to stop. Never
  teach refrigerant handling, work inside the electrical panel, gas, or new
  circuits.
- **Facts must be checkable.** Methods are verified before they are written
  (the card tricks were simulated). No invented statistics or prices. Every
  fact's source goes under its lesson in `content/research/<category>.md`
  (Part B); new courses follow `content/research/WRITING-BRIEF.md`, and the
  map of courses still to write is `content/research/README.md`.
- **Store links** go through `shelfUrl()` with a key from `www/js/shelves.js`,
  and only to a shelf that really sells that tool (check the store's
  `docs/catalog/catalogue-produits.xlsx`, sheet "Catalogue"). No link beats a
  link to a shelf without the item.
  Every store link renders only while `STORE_LIVE` (`www/js/config.js`) is
  true: the shop is not online yet, and de9de9.dz is the services site.
  The slugs mirror the store's importer
  (`apps/api/seeders/catalogue-import.ts` in `laarrbbi/de9de9`); the Arabic
  store needs the Arabic slug. Links out of the app use `target="_blank"` so
  Capacitor opens them in the phone's browser.
- **Design** follows the store's `docs/design/DESIGN-SYSTEM.md` (its
  `claude/elegant-bell-b983ax` branch has the 2026-11-09 update: Plus Jakarta
  Sans, the client's logo on a white tile over teal, the de9de9.dz elements);
  tokens live at the top of `www/css/style.css`. The screens follow
  de9de9.dz as the store copied it (`components/home/brand-site.tsx`,
  `category-band.tsx`, `category/category-hero.tsx`): white header, teal
  emoji band, roof and coral pill, arch with scene, pros band, coral ribbon,
  teal footer. Pictures are de9de9.dz's own, never redrawn or recoloured; a
  track shows its trade's sub-category emoji, or its group's, never a
  picture of something else. White text only on `--top` (brand-deep),
  `--accent-deep`, or `--accent` at large display sizes (≥24px bold); on the
  bright `--brand` it fails AA, so that teal carries no text. Use
  logical properties (`inline-start`, `margin-inline`) so RTL mirrors itself;
  direction-bearing icons get `.flip`.
- **Mobile platform layer:** never lock zoom; gate `:hover` behind
  `(hover: hover) and (pointer: fine)`; give every control `:active` feedback;
  read safe areas through `--sat` / `--sab`.
- **Navigation:** screens are hash routes (`www/js/routes.js`) pushed onto
  history, so Android's back button works through `@capacitor/app`. Keep it
  installed. Home → category (`#/g/`, the nine `GROUPS` of `tracks.js`, the
  shop's own) → track → lesson.
- Interface text goes in `www/js/i18n.js`, in both languages.
- `www/js/content.js` is generated: edit `content/lessons/`, never that file.
  `cap sync`/`cap copy` rebuild it through the `capacitor:copy:before` script.
- Never rename or move a published lesson file: progress is keyed by
  `<track>/<file name>`.
- `www/js/` can't call Capacitor plugins through `Capacitor.Plugins`: the
  app loads no `@capacitor/core` JavaScript. Set plugin behaviour in
  `capacitor.config.json`, or vendor core first.
- `web/` is the parked website. Don't change it unless asked.

## Reviews

Code reviews follow `.claude/skills/code-review-pipeline/` (the same skill the
store uses): four phases, one at a time, stopping for a go-ahead between
phases. Reports go in `reports/`.

## Commands

- `npm start` (build lessons + serve `www/` on :5174) · `npm run watch`
- `npm test` · `npm run build`
- `npm run android` / `npm run ios` · `python3 scripts/app-icons.py`
