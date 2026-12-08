# Mrs. Tesnar's 5th Grade Math & Science — site notes and rules

Public GitHub Pages site for Alexis Tesnar's 5th grade math and science classes (Buncombe County Schools, NC).
Built from the look of Mr. Allen's 8th grade site. Pushing to `main` publishes in about 2 minutes.

**© 2026 Alexis Tesnar. All rights reserved** (see LICENSE). Every page carries the notice in its footer and
`<meta name="robots" content="noai, noimageai">` + a copyright meta tag (added Dec 8, 2026, her request: no copying and
no feeding the arcade into AI tools). Keep both on any new page. Do not name the tools used to build the site anywhere
in the site's files or change notes (her request, Dec 8, 2026; Mr. Allen agreed).

## Standing rules
- **Audience:** 5th graders, many below grade level. Short sentences, kind and specific feedback that names the mistake.
- **Privacy:** the site is public. Never commit student names, grades, rosters or answer keys.
- **Look:** Source Serif 4 headings, Inter body, JetBrains Mono numbers; navy #1E2D4F, gold #FFC107/#E0A800, off-white #F7F7F4.
  Shared top bar = `site-bar.js` (teacher name and links at the top of the file); hub styles = `site.css`; fonts = `brand.js`.
- **Math** follows Illustrative Mathematics (Kendall Hunt) and the 26-27 BCS 5th Grade Curriculum Map. Use IM's structure:
  warm-up routine → "Let's …" activities → lesson synthesis → cool-down. Write original problems; don't copy IM.
- **Science** follows the BCS 5th Grade Science Curriculum (NC 2023 science standards): each unit starts from a phenomenon.
- **Standards:** always cite NC codes (NC.5.xxx for math; LS/ESS/PS.5.x.x for science).
- **Math correctness:** compute answers in code with exact arithmetic (fractions as n/d with gcd, decimals as scaled integers);
  pages self-test on load. Mixed numbers are typed "2 1/3" like the NC EOG.
- **NC.5.MD.2** is NC's version (categorical / numerical / changes over time, line graphs) — not the Common Core line-plots-with-fractions standard.
- **Edits to existing material:** discuss first; correct in place; don't delete pages without approval.

## Ms. Tesnar's classroom reality (Nov 21, 2026) — read this first
- **BCS blocks GitHub (and most sites) for STUDENTS.** This website does not open for students at school.
  She asked BCS to unblock it; no answer yet. Mr. Allen's school does not block it.
- **What students CAN use:** Google (Classroom, Forms, Slides, Docs, Apps Script links from her BCS account),
  plus Boddle and Prodigy (the only sites BCS offers; students find them boring).
- **Delivery = Google Apps Script web apps in her BCS account**, posted as links in Google Classroom
  (Who has access: **Anyone**, Execute as Me; "Anyone within Buncombe County Schools" gave students "Sorry, unable to open
  the file" on Squeaky Cheeks, and switching to Anyone fixed it, Nov 2026). Never load anything from GitHub at run time.
  Every new game = one more Game file she pastes, or a new Apps Script project; walk her through ONE SMALL STEP
  AT A TIME and wait for "done" before the next step.
- **Devices:** Dell laptops (Windows), not Chromebooks. Links may open in Edge: students must be signed in
  with their @bcsemail.org Google account. Only **two tables may use tech each day**, so plan stations where
  some tables work digitally and the others use the same task on paper.
- **Her daily Google Classroom post (Math):** today's lesson slides + worksheet (IM Unit 3 Lesson N), a "Cool Down"
  exit quiz in the slides, small groups (9:05 and 2:05), Doodle/Freckle-type assignment, a partner center
  (e.g. Rolling for Fractions), and "When finished" work, plus the learning goal.
- **Squeaky Cheeks: Class Cup is live** in her Classroom for Mon Nov 23, 2026 (pasted version WITHOUT the review
  gate and WITHOUT "missed problems return with new numbers"). She does NOT want it changed for Monday.
  The saved copy here has the new-numbers fix; the separate warm-up review gate was built and then turned off
  (`REVIEW_GATE = False` in `source/build.py`), because she prefers review INSIDE the games, not before them.
- **Where the class is (Nov 21, 2026):** Math = end of IM Unit 3 (volume, order of operations, fractions as
  division, multiplying fractions, dividing fractions by FLIP THE SECOND FRACTION AND MULTIPLY). Science = done with
  body systems and genetics (traits, inherited vs. learned), now basic ecosystems (biotic/abiotic, producers/
  consumers/decomposers, food chains, rivers, estuaries, forests). Keep science basic, vocabulary level.
- **Anti-cheat rules for anything students do** (her students noticed an escape room always had the answer in the
  same spot): shuffle choice positions every time, prefer typed answers, no skip/Next past a question, a miss gives
  a NEW problem with new numbers, and never leave answers readable on the page.
- **Ideas she liked / next up:**
  1. 5th grade **Nitro Numbers** and **Laser Vault** (math Units 1–3 + PEMDAS + basic science built into the games).
  2. A Class Cup link that opens one room (`?room=5`) for her daily "When finished" line.
  3. Self-checking **Google Forms** Cool Downs (shuffled questions/choices).
  4. Digital **Rolling for Fractions** center.
  5. A way for students to **submit work digitally** from each math and science lesson (Google-only).
  6. **Digital group stations** for the two tech tables, matched with paper versions for the other tables.
- Today's IM lesson goal (3-15) used diagrams for unit fraction ÷ whole number; the game's division room has no
  pictures by her choice. Ask before adding pictures back.

## Where things live
| Path | What |
|---|---|
| `index.html` | Home |
| `math/`, `science/` | Year at a glance + one page per unit (standards, targets, vocabulary, links) |
| `fluency-lab/` | Fluency Lab: 10 modules, leveled Practice + Skill Check (`fl.js` holds every generator, self-tests on load) |
| `learning-lab/` | Fluency practice (`ll.js` holds every skill generator) |
| `arcade/` | Math games (`arcade.js` shared helper; answer peek only with `?test=1`) |
| `lab/` | Virtual science lab activities (`lab.js`, `lab.css`) |
| `notes/` | Interactive science notebooks; lesson content is data inside each `science-unitN.html` |
| `practice/` | IM-style extra math practice per unit (`practice.js` engine + self-test) |
| `lessons/` | Lesson engine (`lesson.js`, `lesson.css`) + one data file per unit in `lessons/data/` |
| `math/unitN/lesson-K.html`, `science/unitN/lesson-K.html` | Per-lesson pages (tiny stubs). Regenerate with `python3 _tools/make_lesson_pages.py` |
| `squeaky-cheeks-class-cup/` | **Squeaky Cheeks: Class Cup** (Nov 2026): Ms. Tesnar vs. Ms. Covalt homerooms; NC.5.NF.4, NC.5.NF.7 + NC.5.MD.4–5 only (6 rooms; Room 5 Pizza Parlor = dividing fractions taught as FLIP THE SECOND FRACTION AND MULTIPLY, all kinds incl. fraction ÷ fraction and mixed numbers, no pictures for division — Ms. Tesnar's choice, Nov 21, 2026); class totals only. `index.html` = the game (practice copy here; the contest runs when it is pasted as `Game` into the teacher's Apps Script project with `Code.gs`). Steps: `TEACHER_SETUP.md`. Built by `source/build.py` from Mr. Allen's 8th grade game; keep identical to `grade5/squeaky-cheeks-class-cup/` in his repo. Separate from the older `arcade/squeaky-cheeks.html` (facts + adding fractions), which was not changed. |
| `food-fight/` | **Cafeteria Food Fight** (Nov 28, 2026; Ms. Tesnar: "the students liked [Squeaky Cheeks]… build another one", mixed review so far, NO class competition or scoreboard, NEW questions, must open for students through Google Classroom). Answer → food loads on the spoon (streak 3/5/8 = DOUBLE/MEGA/FOOD TORNADO splats nearby kids too) → tap a kid at the lunch table; kids duck or hold up a tray; the lunch lady turns around now and then (green/yellow/red pill) and takes food thrown while she watches (no math penalty). 10 splats clear a lunch period; stars from first-try accuracy (localStorage `ff5-cleared`, wrapped in try/catch). Six periods: Pudding = volume MD.4–5, Spaghetti = order of operations OA.2, Taco = fractions as division NF.3, Meatball = multiply fractions NF.4, Jello = divide fractions by FLIP THE SECOND FRACTION AND MULTIPLY (no pictures) NF.7 (+6.NS.1), Mystery Meat = line graphs + kinds of data MD.2 + mixed review. One typed box (whole, 3/4 or 2 1/3; any equal value is right, simplest form shown); wrong = named mistake + answer + Next problem, and that kind returns 3 problems later with new numbers. Built by `source/build.py` from `source/game.html` + `source/questions.js` (never edit `index.html` by hand); `node food-fight/source/test_questions.js` must say 0 failures (recomputes every answer from the problem's own numbers). Delivery: `Code.gs` (doGet only, no Sheet) + `index.html` pasted as `Game` in a standalone Apps Script project in her BCS account; steps in `TEACHER_SETUP.md`. Test hook `__FF` only on localhost with `?test=1`. Canvas art and Web Audio are original; only outside request = Google Fonts. |
| `class-hub/` | **Ms. Tesnar's Math Review Arcade** (Dec 8, 2026, her request: "build all of it. count the same as mr allens website"; first names only). ONE Apps Script web app inside her "Math Review Arcade" Google Sheet; `?p=` picks the page: Home (Top Students line + games + Reset Room), FoodFight, Squeaky (Squeaky Cheeks with the Class Cup removed), Ripples, Music (Mr. Allen's calm pond and music, used with permission; no data sent; "Generation Alpha hits" style left out). `Code.gs`: `doGet` swaps `%%APP_URL%%` for the web app address (plain /macros/ form), `logPlay` (google.script.run; caps 15 min / 5 rounds per send; unknown games refused) → Plays tab, `getTopStudents` (Mr. Allen's counting: most time = active minutes, most activities = rounds finished (a lunch period or a room); 60 min / 20 rounds per student per game per day; week since Monday, year since Aug 1; top 5; Roster names only, shown as first name or "Show as"; Hide from ticker tab; cached 5 min), `checkTopStudents`. `source/tc.js` = the tracker in the games (name typed once, `tc-name` in localStorage; active time = tab showing + input in the last 90 s; sends every 3 active minutes, after each round and when hidden; its name box stops key events so T does not toot). Built by `python3 class-hub/source/build.py`; tests `node class-hub/source/test/test_code.js` (fake Sheet). Steps: `class-hub/TEACHER_SETUP.md`. |
| `vocabulary.html`, `formulas.html` | Reference pages |
| `HOW_TO_UPDATE.txt` | Plain-language guide for Mrs. Tesnar |

## Checking work
Serve locally with `python3 -m http.server 8765 --bind 127.0.0.1`, test with Playwright (phone 390px and desktop 1100px,
no console errors, no horizontal scroll). Stop the server by PID.
