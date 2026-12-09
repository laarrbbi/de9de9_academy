# Brief: courses for De9De9 Academy

The brief the first wave of courses (December 2026) was written from, by five writers working in parallel; reuse it for the next waves. Read it whole, then the assignment: which shelves to map and which courses to write.

## The product

De9De9 Academy is a mobile app (French and Arabic, Arabic right to left) of short lessons on what the De9De9 shop sells: how to use it well, how to look after it, what a non-professional can do safely, and when to stop and call a professional. Readers are ordinary people in Algeria. The repo is `/home/user/de9de9_academy` (read `README.md` and `CLAUDE.md` there first).

- What the shop sells, shelf by shelf: ``content/research/catalogue-by-shelf.md``
- Example lessons to copy the format and tone from (read all four):
  - `content/lessons/fr/electricite/tableau-electrique.md` and `content/lessons/ar/electricite/tableau-electrique.md`
  - `content/lessons/fr/plomberie/deboucher-un-evier.md` and `content/lessons/ar/plomberie/deboucher-un-evier.md`

## Your job has two parts

### Part A: the course map (research, for your categories)

For EVERY sub-category (shelf) of your groups, search online for the courses, trainings ("formations"), tutorials and guides that exist on that subject. Good sources: big DIY and retail guides (Leroy Merlin, Castorama, ManoMano, Bricomarché, Boulanger, Darty, Decathlon, Norauto, Michelin), manufacturer manuals, public bodies (WHO/OMS, health ministries, NHS, HAS, ameli.fr, fire services, Protection civile, road-safety bodies), recognised trade schools and course sites (to see what a course on the subject usually contains). Look at what their content is, not just their titles.

Write your map to `content/research/<your-assignment-name>.md`, one section per shelf:

- **Courses that exist** on the subject: the usual topics and what they teach (a short bullet each), with source URLs.
- **Shop products** the topic uses (from the catalogue file).
- **Verdict** per topic: teachable to a non-professional / teachable with strict safety rules / do not teach (and why: law, professional-only work, medical act, danger).
- **Proposed lessons**: 3 to 6 lesson ideas for a future course on that shelf, each with a one-line content outline.

### Part B: write the lessons (for your assigned courses only)

Write 3 lessons for each course you are assigned, in French AND Arabic, at:

- `/home/user/de9de9_academy/content/lessons/fr/<course id>/<lesson-file>.md`
- `/home/user/de9de9_academy/content/lessons/ar/<course id>/<lesson-file>.md` (same file name)

The course ids are given in your assignment and already exist in `www/js/tracks.js`. File names: lowercase French words joined by hyphens, e.g. `prendre-sa-tension.md`. Lessons are numbered with `order: 1`, `2`, `3`, from the simplest to the most demanding.

In the research file, under a heading per lesson, list the facts each lesson relies on with the URL that supports each one. A fact you could not check in a reliable source does not go in the lesson.

## Hard rules (the build enforces some; reviewers check the rest)

1. **Facts must be checkable.** Every method, number, time, temperature, pressure or threshold comes from a reliable source you actually read. No invented statistics, no prices, no brand claims. If sources disagree, use the most careful official one, or leave the number out.
2. **Safety is data.** `risk` is `low`, `medium` or `high`. Anything above `low` MUST have a `safety` sentence (the one rule to respect before starting) and a `callAPro` list (signs that mean: stop, call a professional, a doctor or emergency services). Use `medium` or `high` for anything that can burn, cut, electrocute, poison, cause a fall or touch health.
3. **Never teach:** gas installations or appliances, refrigerant handling, work inside an electrical panel or new circuits, anything a law reserves to a licensed professional, medical diagnosis, treatment or medication doses, or chemical recipes beyond the label's own instructions. Health lessons teach how to measure correctly and when to see a doctor, using thresholds from official health bodies only, and say plainly that the reading is not a diagnosis.
4. **Tools.** Each lesson lists 2 to 6 tools. Give a tool `shelf: <key>` ONLY if that kind of product is in that shelf's list in the catalogue file. Otherwise list it with no shelf (a link to a shelf that doesn't sell the item is worse than no link). Same tools, same order, same shelves in both languages.
5. **Quiz.** 3 questions, each with 3 options (2 to 4 allowed), `answer` is the index of the right option from 0, and an `explanation`. Vary the position of the right answer. Same answers in both languages.
6. **Body.** Markdown, 400 to 600 words in French: 4 to 7 `##` sections, numbered steps where there is a method, one or two tips as a blockquote (`> **Astuce** : …` in French, `> **نصيحة**: …` in Arabic). A table only when it helps. No `#` heading (the app shows the title), no links, no images, no HTML.
7. **Both languages say the same thing**: same `order`, `minutes`, `level`, `risk`, safety present or not, tool shelves, number of `callAPro` items, quiz answers, and the same number of `##` sections, tips and tables. The build refuses a lesson whose two languages differ in any of these.
8. **Fields allowed**, exactly: `title`, `summary`, `order`, `minutes`, `level` (`beginner` or `intermediate`), `risk`, `safety`, `tools` (list of `name` and optional `shelf`), `callAPro`, `quiz`. Nothing else.

## Style

- French: plain, warm, direct, "vous", short sentences, concrete verbs. Typographic apostrophe ’ and French spacing before « : » as in the examples. Say what to do, in what order, and why.
- Arabic: clear Modern Standard Arabic that an Algerian reader understands at once, the same tone as the Arabic examples, Western digits (0-9) for numbers and units. Not a word-for-word translation: natural Arabic carrying the same content.
- Algeria context where it matters: 220 V / 50 Hz power, summer heat, the Protection civile, local habits. Emergency numbers only if you find them in an official Algerian source.
- Each lesson takes 10 to 30 minutes to read and do (`minutes`).

## Check your work

From `/home/user/de9de9_academy`, run:

```bash
node -e "import('./scripts/content.mjs').then(m=>{const l=m.loadLessons();const p=m.contentProblems(l);console.log(p.length?p.join('\n'):'OK '+l.fr.length+' fr, '+l.ar.length+' ar')}).catch(e=>{console.error(e.message);process.exit(1)})"
```

It must print `OK …`. It reports your lessons' problems, and those of other writers working at the same time: fix only yours. Do NOT run `npm run build` or `npm test`, and do not edit any file outside your own lesson folders and your research file. Do not commit, push or install anything.

## What to send back

A short report: the files you wrote, the check's result, the 3 to 5 facts you were least sure of and how you settled them, and anything you decided not to teach and why.
