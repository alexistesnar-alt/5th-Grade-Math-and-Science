# Ms. Tesnar's 5th Grade Math & Science — site notes and rules

Public GitHub Pages site for Alexis Tesnar's 5th grade math and science classes (Buncombe County Schools, NC).
Built from the look of the 8th grade site. Pushing to `main` publishes in about 2 minutes.

**© 2026 Alexis Tesnar. All rights reserved** (see LICENSE). Every page carries the notice in its footer and
`<meta name="robots" content="noai, noimageai">` + a copyright meta tag (added Dec 8, 2026, her request: no copying and
no feeding the arcade into AI tools). Keep both on any new page. Do not name the tools used to build the site anywhere
in the site's files or change notes (her request, Dec 8, 2026).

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

## Her standing rules (from her Dec 8–17 working notes)
- Teacher name on every page: **Ms. Tesnar** (not "Mrs."). Footer: © 2026 Alexis Tesnar. All rights reserved.
- **Never mention the 8th grade teacher's name** anywhere in the site's files (pages, code notes, these notes, change notes). LICENSE is the only exception.
- Never mention AI or the tools used to build anything, in files or in change notes. Sign commits "Site update".
- Students are EC (special education); scaffold heavily. New student materials are **English only** (her rule from Dec 29, 2026; it replaced the older Spanish-with-English rule).
- Never store student names. The roster lives only in her Google Sheet.
- Google Form quizzes: first and last name only (no email), answer positions mixed, Responders = **Anyone with the link**. Only student (viewform) links go on the site, never edit links or answer keys.
- Plan: build on this website, then bundle pages for Google Classroom until BCS IT approves the site.

## Ms. Tesnar's classroom reality (Nov 21, 2026) — read this first
- **BCS blocks GitHub (and most sites) for STUDENTS.** This website does not open for students at school.
  She asked BCS to unblock it; no answer yet. Other districts' schools do not block it.
- **What students CAN use:** Google (Classroom, Forms, Slides, Docs, Apps Script links from her BCS account),
  plus Boddle and Prodigy (the only sites BCS offers; students find them boring).
- **Delivery = Google Apps Script web apps in her BCS account**, posted as links in Google Classroom
  (Who has access: **Anyone**, Execute as Me; "Anyone within Buncombe County Schools" gave students "Sorry, unable to open
  the file" on Squeaky Cheeks, and switching to Anyone fixed it, Nov 2026). Never load anything from GitHub at run time.
  Every new game = one more Game file she pastes, or a new Apps Script project; walk her through ONE SMALL STEP
  AT A TIME and wait for "done" before the next step.
- **Devices:** touchscreen Dell laptops (Windows), not Chromebooks. Always say "student laptop" on pages. Links may open in Edge.
  **Sign-in (Dec 17, 2026):** some students sign in with Google, others only through their Microsoft school account
  (k12bcs.org, through zScaler), so nothing a student uses may require a Google sign-in. Only **two tables may use tech each day**, so plan stations where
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

## Dec 16, 2026 rebuild — "follow the exact same designs and features of the 8th grade site, at a 5th grade level"
Requested: interactive notes, practice, projects, an online arcade, virtual experiments (like PhET),
plenty of easy-to-read visuals, ~4th grade reading level, pushed in stages. Every stage was checked in a
browser (every practice answer typed on every lesson; every lab exercised; a sweep of every page for errors and sideways scroll).

| What | Where / how |
|---|---|
| **Side menu** | `side-nav.js` (from the 8th grade site): Math, Science, Practice, Arcade, Class Info; ★ This unit links from `site-config.js` (`thisMathUnit`, `thisScienceUnit` — the ONE place to change what the class is on); search box over `search-index.js` (rebuild with `node _tools/search_index.js` after adding pages). `?nav=top` brings the old top bar back on that browser. Bump `side-nav.js?v=` in `site-bar.js` after a change. |
| **Settings** (gear on the rail) | `site-settings.js`: **Help me read** (Lexend / OpenDyslexic fonts, text size, roomy spacing, reading ruler, tap to hear, soft colors), **Digit helper** (`digit-helper.js`: the gold robot from the 8th grade site; tap = reads the problem, presses the page's own Hint; only on lesson/practice/notebook/lab pages). All saved in `localStorage ss:*`, device only. |
| **Fonts** | Self-hosted in `fonts/` (Inter, Source Serif 4, JetBrains Mono, Lexend, Nunito, OpenDyslexic; OFL). Every page loads `fonts/fonts.css`; nothing is requested from Google Fonts — except the Apps Script games (`class-hub/`, `food-fight/`, `squeaky-cheeks-class-cup/`), which run from Google and keep the Google Fonts link. |
| **Student look & feel** | `student-fx.js` (loaded by `lessons/lesson.js`, `practice/practice.js`, `notes/notes.js`): 🔊 Read on every question (device voice; math read in words), green/yellow/red flash + soft sounds on every check, streak chip, "Nice — 5 done!", "Stuck? Pick one: Hint · Review the notes" after a miss, Sound on/off at the bottom. |
| **Lesson engine** | `lessons/lesson.js`: Hint on every problem (`q.hint` or a plain one by type); **3 tries**: 1st miss = a note that NAMES the mistake (`q.wrong[k]` for a tapped choice, `q.miss = {'wrong value': note}` for a typed number), 2nd miss = the hint, 3rd miss = the answer; exit tickets unchanged (one check); `LessonKit.extend(id, data)` appends generated practice/exit questions, prepends a notes picture and fills in a missing lab; unit pages show **Started · n of N parts / ✓ Done** per lesson; `LABS.phet` embeds a PhET sim (new-tab fallback); new pictures `numline`, `dgrid`, `rect`, `pp` (partial products), `groups`, `shape`. `LessonKit._units` is exposed for page tests. |
| **Generated math content** | `python3 _tools/content/gen_math.py` → 780 problems between `/* BUILT:extra */` markers at the end of each `lessons/data/math-uN.js` (60 generators keyed to each lesson; exact answers with `fractions.Fraction`; every wrong tap / common wrong number carries a note; `--check` only checks). Hand-written problems stay first. Rerun after editing the generator; never edit the BUILT block by hand. |
| **Generated science content** | `python3 _tools/content/gen_science.py` → 508 questions + 18 original SVG diagrams (`FIGS`) + a virtual lab for every lesson that had none, in `lessons/data/science-uN.js`. Question banks by NC standard follow the BCS task list. |
| **Virtual experiments** | New original labs in `lab/`: `ecosystem-balance.html` (hemlocks / decomposers / drought over 8 seasons), `fronts.html` (4 air masses × 2 fronts), `change-lab.html` (physical vs chemical, open/closed jar, mass before/after), `motion-grapher.html` (live distance–time graph + 4 match challenges). `lab/phet.html` = 10 PhET sims (CC BY 4.0, embedded from phet.colorado.edu; needs that site unblocked). |
| **Projects** | `python3 _tools/content/projects.py` → `projects/index.html` + one page per unit (20): big question, steps with check-off boxes and a planning space (saved on the device), what to turn in, a 3-level rubric in student words, a link to the tool for the project. Each unit page has a Project card (the old "Add links here" placeholders are gone). Edit the project text in the script, then rerun. |
| **Arcade** | `arcade/nitro-numbers.html` (the 8th grade racer with 5th grade tracks: times tables, division facts, fractions, powers of 10, order of operations, volume, Grand Prix; `window.NITRO` for tests), `arcade/laser-vault.html` (original maze: 4 wings, laser fences with math locks, beam dial with a cloaked crystal, 3 misses → Show me, bonus crystals, stars per wing; `window.__LV` for tests). `arcade/arcade.js` now loads `arcade-send.js` for every shell game (answers + one round per game). |
| **Send my work / High Scores / Top Students** | `score-send.js` (Send my work panel at the end of every lesson and practice page), `arcade-send.js`, `ticker.js` (Top Students line on hub pages), High Scores board on `arcade/index.html`. All of it is **off until `tracker-config.js` has an ENDPOINT**. The Sheet script is `_tools/teacher-kit/ClassTracker.gs` (one Google Sheet: Notes Practice, Responses, Arcade, Reteach, By Standard, By Student, `?leaders=1`, `?ticker=1`; Roster names only, shown as "First L."); test it with `node _tools/teacher-kit/test_kit.js` (fake Sheet); steps for Ms. Tesnar in `_tools/teacher-kit/TEACHER_SETUP.md` (ONE small step at a time). |
| **Reset Room & Music** (Dec 17, 2026: "same everything except the Generation Alpha hits") | `reset/index.html` (Reset Room), `reset/ripples.html`, `reset/drift.html` copied from the 8th grade site with the names changed; Drift's "Generation Alpha hits" style button is removed and a saved `genalpha` style falls back to lo-fi. Menu section "Arcade, Music & Reset Room" + the ♪ Music button at the bottom of the rail (pop-out `reset/drift.html?mini=1`, named window `mathmusic`; site-bar.js draws no menu with `mini=1`). Cards on the home page and the arcade hub. |
| **Colors and fonts stay navy / gold / Source Serif 4 / Inter** (Dec 17, 2026): a kid-friendly recolor (ocean blue, orange, Nunito) was pushed and then reverted the same morning because Ms. Tesnar prefers the original look. Do not change the palette without asking her. |
| **NEW badges** | `site-bar.js` draws a gold NEW badge on any card with `data-new="YYYY-MM-DD"` for 14 days. |

**Page tests (scratch, Playwright + the local server):** `python3 -m http.server 8765 --bind 127.0.0.1` from the repo root; sweep every page for
console errors and sideways scroll; for every lesson, type each practice answer and the first listed miss value and check the feedback
(971 math + 504 science problems, 0 failures on Dec 16, 2026); play each lab and each new game by script.

## Dec 17, 2026 — our own versions of the PhET labs
PhET (phet.colorado.edu) may be blocked on student laptops at school, so the PhET sims the lessons used were rebuilt as original labs that run on this site (idea credit to PhET in each page footer; no PhET code or art copied):
| Lab | Replaces PhET | Linked from |
|---|---|---|
| `lab/states-of-matter.html` (particles + live heating curve) | States of Matter: Basics | Sci U4 L4, U6 L6; science unit 4, 6, 8 pages |
| `lab/heat-transfer.html` (metal/wood/foam block into water, graph) | Energy Forms and Changes | Sci U6 L2; science unit 6, 8 pages |
| `lab/forces-motion.html` (tug of war + push the box with friction/mass) | Forces and Motion: Basics | Sci U7 L2, L5; science unit 7, 8 pages |
| `lab/fraction-builder.html` (build + match, number line) | Fractions: Intro, Fraction Matcher | math unit 2, 6 pages |
| `lab/fraction-area.html` (rectangles with fraction sides) | Area Builder | math unit 2, 3 pages |
| `lab/area-model.html` (partial products) | Arithmetic / Area Model Multiplication | math unit 4 page |
| `lab/coordinate-grid.html` (plot, name, distance) | Number Line: Distance | math unit 7 page |
The science lesson links come from `LABS` in `_tools/content/gen_science.py` (no `PHET(...)` entries remain). `lab/index.html` is now "Virtual Labs": science by unit, a `#math` Math Labs section, and the PhET page last as "outside website". `lab/phet.html` lists our versions at the top. Density and Gravity Force Lab were not rebuilt (not in the 5th grade units).
Each lab exposes a small `window.__XX` hook for page tests (`__SOM`, `__HT`, `__FM`, `__FB`, `__FA`, `__AM`, `__CG`).

## Dec 17, 2026 — her materials from her other working thread
- `science/interactive/` = her 30-minute bilingual lessons, copied as-is plus a noai meta and a © line: Unit 3 Days 1–5 + Decomposer Detective; Unit 4 Water Days 1–4 (Day 4 = Tasks 13–15, air masses / fronts / clouds, built Dec 17 with her engine: Air Mass Mover + Front Maker experiments, practice bank = Days 1–4). Linked from `science/unit3.html` and `unit4.html` ("Interactive Lessons"). Keep them **ASCII-only with no `//` inside script code** (written as `https:\/\/`); they also run as Apps Script pages.
- `arcade/box-builder.html`, `math-dash.html`, `math-blaster.html`, `fraction-quest.html` = her arcade games, Games 11–14 on the arcade hub.
- **Arcade upgrades (Dec 17, her backlog):** Math Dash has U5/U6/U7 generators + "⚡ Challenge U5–7" topic (exact decimals as thousandths; 360,000 problems checked by an independent recompute); question banner wraps on phones. Math Blaster: canvas laser beam + aiming turret, 4 speeds, 4 themes, trophies (`mb_*` storage), best per speed, +1 shield every 2 waves. Box Builder: build-a-city, 6 ranks, 4 trophies, 4 themes (`bb_*`). Fraction Quest: title fixed (it said Unit 4 multiply/divide), stars saved (`fq_done`), endless Boss Rush with 3 hearts, 4 trophies, 4 themes. Squeaky Cheeks Class Cup (Game 9) = her newest version; it now posts arcade activity like her copy. Note: `squeaky-cheeks-class-cup/source/build.py` does not add that line yet.
- **New arcade games (Dec 17, her backlog item 4; her maze/vault idea = existing Laser Vault):** `arcade/math-solitaire.html` (Game 15: deals are built backwards so every table can be cleared in any order; 2,400 deals tested), `arcade/knockout.html` (Game 16: answer before the chaser's bar fills; rounds speed up; 3 speeds), `arcade/math-detective.html` (Game 17: 3 clue problems give greater-than / less-than / not clues; exactly one suspect fits and every clue is needed; 2,000 cases tested). All three embed a copy of Math Dash's MathGen (Units 1–7). If MathGen changes, re-copy it into these three files. Storage keys `sol_*`, `ko_*`, `det_*`. Sources of these pages are plain HTML; edit them directly.
- Quiz links: only Google Form **student (viewform)** links. So far only the Unit 3 Practice Test link is known. Ask her for the others (Form → Send → link icon).

## Dec 17, 2026 — lesson kits: pre-tests, quizzes, targeted practice, printables, recording
- **Data:** `python3 _tools/content/gen_kits.py` writes `kits/data/<unit>.js` (window.KitData): a 12-question **pre-test** per unit, a 5-question **quiz** and 8 **targeted practice** problems per lesson. Math problems are NEW (gen_math.py generators with new seeds, not the lesson-page ones; a generator that runs out may reuse a lesson problem). Science uses the lesson's own questions + its topic bank (sorting questions only in targeted practice). 3,183 questions; every answer re-checked; all 247 tests answered with the key in a browser = perfect.
- **Pages:** one page `kits/kit.html?k=pretest|quiz|targeted|packet&u=<unit>&n=<lesson>` (rendered by `renderKit` in lessons/lesson.js, same question engine: 3 tries + hints for targeted, answer-all-then-check for pre-test/quiz). `&paper=1` = printable copy with a Print / Save as PDF button; `packet` = the lesson's notes (all steps shown) + practice + quiz + targeted practice. Answer keys are only made by the PDF builder (`window.__KEY`), never by a URL.
- **Links:** every lesson page ends with "More for this lesson" (quiz, targeted practice, Skill Builder, printable packet); every unit page has "Start here" (pre-test, Skill Builders) and a table of quizzes / practice / printables.
- **PDFs:** not stored in the repo (size). `node ../build/kits/build_pdfs.js` (Playwright) makes student copies + teacher keys for the teacher bundle (Drive / Google Sites).
- **Recording:** score-send.js now offers **Tap your name** (ClassTracker.gs `?roster=1` returns only "First L." + row number; the page sends `rid`, the Sheet looks up the full name). Kinds: practice, pretest, quiz (tab Quizzes), targeted (tab Targeted Practice), skill (tab Skill Builders). The teacher must paste the updated ClassTracker.gs and deploy a new version.
- **Generator fixes found by the kit checks:** coord_read / coord_shape could show two identical choices ((7, 7) flipped); dec() printed 0.00005 as "5e-05"; pp_area / pp_2x2 could draw an empty 0 row. Fixed in gen_math.py and lessons regenerated (312,000 generated problems re-checked).

## Where things live
| Path | What |
|---|---|
| `index.html` | Home |
| `math/`, `science/` | Year at a glance + one page per unit (standards, targets, vocabulary, links) |
| `fluency-lab/` | Fluency Lab: 10 modules, leveled Practice + Skill Check (`fl.js` holds every generator, self-tests on load) |
| `learning-lab/` | Fluency practice (`ll.js` holds every skill generator) |
| `arcade/` | Math games. Shared files: `solve.js` (answer box), `kit.js` (game shell), `tasks.js` (hands-on math), `skins.js`, and one engine per kind of fight |
| `lab/` | Virtual labs, science and math (`lab.js`, `lab.css`); see the Dec 17 table above |
| `notes/` | Interactive science notebooks; lesson content is data inside each `science-unitN.html` |
| `practice/` | IM-style extra math practice per unit (`practice.js` engine + self-test) |
| `lessons/` | Lesson engine (`lesson.js`, `lesson.css`) + one data file per unit in `lessons/data/` |
| `math/unitN/lesson-K.html`, `science/unitN/lesson-K.html` | Per-lesson pages (tiny stubs). Regenerate with `python3 _tools/make_lesson_pages.py` |
| `squeaky-cheeks-class-cup/` | **Squeaky Cheeks: Class Cup** (Nov 2026): Ms. Tesnar vs. Ms. Covalt homerooms; NC.5.NF.4, NC.5.NF.7 + NC.5.MD.4–5 only (6 rooms; Room 5 Pizza Parlor = dividing fractions taught as FLIP THE SECOND FRACTION AND MULTIPLY, all kinds incl. fraction ÷ fraction and mixed numbers, no pictures for division — Ms. Tesnar's choice, Nov 21, 2026); class totals only. `index.html` = the game (practice copy here; the contest runs when it is pasted as `Game` into the teacher's Apps Script project with `Code.gs`). Steps: `TEACHER_SETUP.md`. Built by `source/build.py` from the 8th grade game; keep identical to `grade5/squeaky-cheeks-class-cup/` in his repo. Separate from the older `arcade/squeaky-cheeks.html` (facts + adding fractions), which was not changed. |
| `escape/` | **Morning Escapes** (Dec 29, 2026, for Mon–Wed morning work; the old ones were Google Slides students could arrow through, with answers in the same spot). `midnight-museum.html`, `station-13.html`, `last-train.html`: 5 rooms, 4 searches each (12 math from `arcade/unit-math.js` with new numbers, 8 science from `escape-data.js`), a review card (8 s) before each new skill, then a code puzzle on the door. 1st miss = note, 6 s wait, same problem with choices mixed; 2nd miss = review card, then a new problem of the same kind; the answer is never shown. **Always 20 minutes or more** (Dec 29, her rule): after Room 5 a chase keeps going until 20 minutes of active work and at least 6 more right answers (idle time over 1 minute does not count). Each room also has a power box (match the wires for math, sort the cards for science), a creature to scare off with the flashlight and a hidden star. Saved on the laptop; bonus finds after escaping. Second answer check: `node _tools/escape/check_answers.js`. `nightmare-carnival.html` and `hollow-hill.html` (Dec 30, for Fri Jan 15; reviews Unit 4 math, fractions, science Tasks 10–13) = scavenger hunts on the same engine (`hunt: true`): a right answer unlocks a riddle, the riddle names one of 14 hidden things (44 in all, new spots each play), a wrong grab freezes tapping for 3 s; the Ringmaster stands closer after each find, one quick scare in Places 2 and 4; Lights: on turns the scares off. Art is drawn in `escape-art.js`. Test: `node _tools/escape/test_escape.js` (server on 8765). |
| `food-fight/` | **Cafeteria Food Fight** (Nov 28, 2026; Ms. Tesnar: "the students liked [Squeaky Cheeks]… build another one", mixed review so far, NO class competition or scoreboard, NEW questions, must open for students through Google Classroom). Answer → food loads on the spoon (streak 3/5/8 = DOUBLE/MEGA/FOOD TORNADO splats nearby kids too) → tap a kid at the lunch table; kids duck or hold up a tray; the lunch lady turns around now and then (green/yellow/red pill) and takes food thrown while she watches (no math penalty). 10 splats clear a lunch period; stars from first-try accuracy (localStorage `ff5-cleared`, wrapped in try/catch). Six periods: Pudding = volume MD.4–5, Spaghetti = order of operations OA.2, Taco = fractions as division NF.3, Meatball = multiply fractions NF.4, Jello = divide fractions by FLIP THE SECOND FRACTION AND MULTIPLY (no pictures) NF.7 (+6.NS.1), Mystery Meat = line graphs + kinds of data MD.2 + mixed review. One typed box (whole, 3/4 or 2 1/3; any equal value is right, simplest form shown); wrong = named mistake + answer + Next problem, and that kind returns 3 problems later with new numbers. Built by `source/build.py` from `source/game.html` + `source/questions.js` (never edit `index.html` by hand); `node food-fight/source/test_questions.js` must say 0 failures (recomputes every answer from the problem's own numbers). Delivery: `Code.gs` (doGet only, no Sheet) + `index.html` pasted as `Game` in a standalone Apps Script project in her BCS account; steps in `TEACHER_SETUP.md`. Test hook `__FF` only on localhost with `?test=1`. Canvas art and Web Audio are original; only outside request = Google Fonts. |
| `class-hub/` | **Ms. Tesnar's Math Review Arcade** (Dec 8, 2026, her request: "build all of it. count the same as the 8th grade website"; first names only). ONE Apps Script web app inside her "Math Review Arcade" Google Sheet; `?p=` picks the page: Home (Top Students line + games + Reset Room), FoodFight, Squeaky (Squeaky Cheeks with the Class Cup removed), Ripples, Music (the 8th grade site's calm pond and music, used with permission; no data sent; "Generation Alpha hits" style left out). `Code.gs`: `doGet` swaps `%%APP_URL%%` for the web app address (plain /macros/ form), `logPlay` (google.script.run; caps 15 min / 5 rounds per send; unknown games refused) → Plays tab, `getTopStudents` (the 8th grade site's counting: most time = active minutes, most activities = rounds finished (a lunch period or a room); 60 min / 20 rounds per student per game per day; week since Monday, year since Aug 1; top 5; Roster names only, shown as first name or "Show as"; Hide from ticker tab; cached 5 min), `checkTopStudents`. `source/tc.js` = the tracker in the games (name typed once, `tc-name` in localStorage; active time = tab showing + input in the last 90 s; sends every 3 active minutes, after each round and when hidden; its name box stops key events so T does not toot). Built by `python3 class-hub/source/build.py`; tests `node class-hub/source/test/test_code.js` (fake Sheet). Steps: `class-hub/TEACHER_SETUP.md`. |
| `vocabulary.html`, `formulas.html` | Reference pages |
| `HOW_TO_UPDATE.txt` | Plain-language guide for Ms. Tesnar |

## Checking work
Serve locally with `python3 -m http.server 8765 --bind 127.0.0.1`, test with Playwright (phone 390px and desktop 1100px,
no console errors, no horizontal scroll). Stop the server by PID.

## Dec 17, 2026 — Skill Builders (every unit)
- `skill-builders/index.html` lists all 20 units. Each unit has `<unit>.html` (mini-lessons: Watch with an animation and a Digit video, Walk through, Quick check, Practice) and `<unit>-practice.html`. Lesson pages link to `skill-builders/index.html#<unit>-<lesson number>`, which opens the matching mini-lesson (each mini-lesson lists the lesson numbers it covers in `from`).
- Content: `skill-builders/skills/<unit>.js` (English only). Animation builders: `skills/sb5.js` (area model, cubes, fraction bars, sharing, fraction grid, number-line jumps, place value, common denominators, plotting, steps, cycle, chain, levels, sort, balance, forces). Engine: `sb.js`, `sbfig.js`, `sbvideo.js`, `sbcalc.js`, `sb.css`.
- Rebuild the pages after adding a unit file: `python3 _tools/content/gen_sb_pages.py`.
- Saved answers live on the laptop (`localStorage`, key `sb5:<page>:<question>`); the "Start over" link clears them. "Send my work" sends kind `skill` to the tracker.
- Printing: add `?paper=1` (teacher key: the PDF builder sets `window.__KEY`). Keys are never linked on the site.

## Dec 17, 2026 — Classroom Kit (website app for Google Classroom / Google Sites)
- `_tools/classroom-kit/WebsiteApp.gs`: one Apps Script web app (Execute as Me, Anyone) that shows the whole site through Google. Google's servers fetch pages from GitHub Pages, so students never contact GitHub. Pages: `…/exec/a/<path>`; teacher share mode without score sending: `…/exec/g/<path>`; links page `?links=1`; refresh `?flush=1`.
- How it works: scripts live at `…/exec/a/<path>` so each script's own address still gives the site root. Static scripts and CSS are put into the page; a small helper (`appClient_`) handles links (top-level navigation, hashes passed as `_h`), dynamic scripts and styles, `location.search/pathname`, and preloads the extra files each page was seen to load (learned per page, cached 6 hours), so most page views are one request.
- Settings at the top: `HOME`, `TRACKER_URL`, `CACHE_HOURS`. ASCII only, no double slashes in the code.
- Test locally: `node _tools/classroom-kit/test_emulator.js _tools/classroom-kit/WebsiteApp.gs` (stand-in for Google on ports 8899/8898; edit SITEDIR inside), then open `http://127.0.0.1:8899/macros/s/TEST/exec`. Dec 17: 160 pages, 0 errors; send + save tested.
- The kit zip (guide, app, tracker, Form scripts, student PDFs) and the separate Teacher Only keys zip are not in the repo.

## Dec 18, 2026: Unit apps + Teacher Dashboard (Classroom Kit folders 7 and 8)
- **Unit apps** (DELETED Dec 29, 2026; the dashboard replaces them): one Apps Script file per unit (20), with every page the unit needs packed inside (gzip + base64), so it works with no website or GitHub. Contents per unit: unit page, lessons, pre-test, each lesson's quiz / targeted practice / packet, Skill Builders (mini-lessons + practice), extra practice, notebook, project, labs (including ones added by lesson code), her interactive lessons, Fluency Lab modules, and games chosen by standard (Unit 8 gets every game; Math Dash, Solitaire and Knockout go in Units 1–8). Settings: `TRACKER_URL`, `FULL_SITE_URL` (pages from other units open in the full Website App). `?links=1` = link list; `?list=1` = JSON. 230–700 KB per file. Tested: all 1,178 pages in a Google stand-in, 0 errors, 0 website requests.
- **Teacher Dashboard** (`_tools/classroom-kit/dashboard/`): Sheet-bound script. `setup` makes Start Here (links in column C, named ranges WEBSITE_APP, TRACKER_APP, TRACKER_SHEET, QUIZ_SHEET, MATH_TRACKER, SCI_TRACKER, ARCADE_APP, UNIT_<uid>), one tab per unit (student link formula, Posted checkbox + date via onEdit, notes; setup again keeps marks), Quizzes (refreshQuizzes from the Quiz Links Sheet, student links only), Student Work (refreshStudentWork from the Class Tracker Sheet; unit codes M4 / Math 4 / S3 / Science 3 normalized; game minutes by unit game list). Web page (Execute as Me, Only myself): checklist, unit cards, Copy + Posted per item, quizzes, student list.
- School deployment links look like `script.google.com/a/macros/k12bcs.org/s/…/exec`: never strip `/a/` from them; only text after `/exec`.
- All 246 Form quizzes now come from one script (`ALL UNITS - Quizzes`), which restarts itself every 6 minutes and writes one "5th Grade - Quiz Links" Sheet (Progress + Quiz Links tabs).
- The Fractions Escape Room .pptx (Units 3 and 6) is too big for a script: kit folder "Extra - Activity Files"; unit apps show a "file your teacher shares in Classroom" note.

## BCS science materials (added Dec 19, 2026)
- **What:** the district's BCS 5th Grade Science slideshows, student pages and links, built into every science unit and task page.
- **Where:** `science/bcs/` — `slides/<deck>/NNN.webp` (slide pictures, t = thumbnail), `decks/` (PowerPoint and PDF downloads),
  `files/uN/` (student pages as PDFs or pictures), `bcs-data.js` (which slides, pages and links go with each task), `bcs.js` + `bcs.css`
  (the slide viewer), `slides.html` (all slideshows; `?d=deck&a=first&b=last` opens one).
- **Pages:** unit pages show the whole unit slideshow, more slides, student pages and labs/videos/websites (`<div data-bcs-unit="sci-uN">`).
  Task pages get section 2 "Lesson Slides and Pages" (only that day's slides). Hook in `lessons/lesson.js` (`hasBcs`).
- **Not on the public site (teacher only):** lesson plans, standards documents, assessments, answer keys, teacher guides, and articles from
  outside publishers (NSTA probes, Newsela, Discovery Education, KidsHealth, Project WET, AIMS, ACS, Utah Genetics, BirdBrain, a poem).
  Pages with an answer key on their last pages were cut so only the student pages show (Human Body Systems Notes p1-6,
  How Do the Systems Work Together p2-3, Decomposer Detective p1).
- **In the Classroom App:** slide pictures and downloads load from the GitHub site, then from jsDelivr if GitHub is blocked.
- **Labs:** PhET is assumed blocked at school. Every PhET card on `lab/phet.html` has "Our version". New: `lab/weight-gravity.html`
  (mass vs weight on 4 worlds, drop test; replaces PhET Gravity and the Weight and Mass Gizmo) and `lab/air-pressure.html`
  (particles, H/L, wind; replaces PhET Density and the Weather Maps air pressure Gizmo). Gold "Class lab" buttons on task pages
  point to our labs next to each Gizmo.
- **To change:** edit `_tools/bcs-science/manifest.py` (slide start per task, student pages, links, labs), then run `build.py`
  from the repo folder with the district files unzipped in `work/` (see the paths at the top of the script), then rebuild the
  Classroom App bundle.

## Standards review (Dec 19, 2026, second pass)
- **NC standards text:** `lessons/lesson.js` holds `NC_STD` (all 17 math and 16 science statements, NCDPI). Every lesson's NC Standards box shows the
  code and the full statement. Static standards lists on the math pages were corrected to the same wording.
- **Math kept inside NC limits** (NCDPI 5th grade unpacking, June 2025): no exponents (NBT.1); whole number ÷ decimal, never decimal ÷ decimal
  (NBT.7); add and subtract only related denominators: 2-4-8, 3-6-12, 5-10 (NF.1); area and length models with denominators 2, 3, 4 (NF.4);
  NF.3 and whole × fraction denominators 2, 3, 4, 5, 6, 8, 10, 12; parentheses only, two steps (OA.2); conversion fact given in the question (MD.1).
  Changed in: `_tools/content/gen_math.py` (generators), `lessons/data/math-*.js` and `kits/data/math-*.js` (229 questions replaced in place,
  61 conversion questions given their fact), Skill Builders u1a/u5/u6/u8, Fluency Lab, Learning Lab, Fraction Pop, Order of Ops Race,
  Knockout, Math Dash, Math Detective, Math Solitaire.
- **Left on purpose:** rounding decimals (IM "must do" lessons; tagged as support for estimating in NBT.7); line plots and bar graphs in Unit 0
  (tagged as 4th grade review); Unit 6 Lesson 2 uses the district area-model page; Cafeteria Food Fight period 5 teaches "flip and multiply"
  fraction division (beyond NC.5.NF.7; it is an Apps Script game and was not changed).
- **Out of date until rebuilt:** the Dec 18 Google Form quizzes, printables and answer keys for Math Units 2, 3, 5, 6, 8 (159 questions).
  The list is in the teacher-only PDF "Standards Update (changed math questions)".
- **Science visuals:** every Science Notebook lesson has a "Pictures and Diagrams" slide viewer (`slides: [deck, first, last]` in
  `notes/science-unitN.html`); science project pages show the unit title slide; Unit 4 Task 12 has a cloud-types diagram.
- **Labs:** `lab/phet.html` now really has an "Our version" button on every card (the Dec 19 first pass did not apply). Density, Number Line:
  Distance and Arithmetic cards were removed (no matching standard or lab). Lab codes fixed: Forces and Motion PS.5.2.1; States of Matter
  PS.5.1.3 · ESS.5.1.4; Area Builder NC.5.NF.4.
- **Small fixes:** Vocabulary doubled headings; Resources starter text; Laser Vault hint showed "NaN place(s)".

## Teacher decisions (Dec 22, 2026)
- Keep rounding decimals (Unit 5). Keep line plots and bar graphs (Unit 0). Food Fight and Class Cup never show the answer (Dec 29, 2026: a miss = note with the answer left out, wait, same problem; 3 misses = a new one like it).
- **Unit 6 Lesson 2 keeps thirds and fourths** (1/3 + 1/4 area model, as on the district page). Its lesson, quiz and targeted practice were
  put back to the Dec 18 versions, so they match the Dec 18 Google Form. Do not "fix" this lesson to related denominators.

## Answer-key fixes (Dec 28, 2026)
- Math Unit 2: "Write N/d as a mixed number" (4) showed a fraction that did not match the key; "write as an improper fraction" (13) keyed the mixed number; "which fraction with denominator D" (20) keyed the simplified fraction. Keys, steps and strip figures fixed in `lessons/data` and `kits/data`.
- Math Units 2, 3, 6: 12 "why" steps converted mixed numbers like 1 2/4 wrong (answers were right). Fixed.
- `gen_math.py` (`frac_mixed`, `frac_equiv`, `mixed_x`) fixed so the unsimplified numerator is kept; 9,000 generated questions checked.
- Science: graphs added to 9 kit questions and 2 Unit 7 exit questions that said "use the graph" without one (Distance-Time Graph: stopped 2-3 s); 2 targeted questions got their data in the question text; plant growth toward light is now "a built-in response", not an instinct.
- New quiz pictures: `kits/img/0ec5512c7c67.png`, `c9cec0bfec5a.png`, `2e3840e5eb56.png`. Google Forms are fixed with the teacher-run script "Fix Quiz Answers" (not in the repo), which also balances right-answer spots.

## Science Unit 4 Days 1-4 check (Dec 28, 2026)
- Standards and unit checked: Day 1 ESS.5.1.4 (water cycle), Day 2 ESS.5.1.1 (weather vs. climate), Days 3-4 ESS.5.1.2 (pressure, air masses, fronts, clouds); all on the Unit 4 page. Answers are shuffled at display.
- Fixed: Day 3 no longer says high pressure means "less fog" (clear, calm nights can bring valley fog); the fog question now asks about clouds and rain.
  Day 2 Singapore is rainy all year (wet/dry seasons are for "many places near the equator"). Day 1 tree transpiration "about 100 gallons" a day;
  added that trees also give off natural chemicals that make the haze look blue. Copies in later days' practice rounds were updated too.

## Math lined up with the 26-27 BCS Curriculum Map (Dec 28, 2026)
- Source: "26-27 BCS 5th Grade Curriculum Map" (teacher PDF). The linked district files were read through the teacher's
  BCS Google sign-in; they are teacher-only and are not copied to this public site.
- Dates now follow the 26-27 map: U3 Oct 26-Dec 4; U4 Dec 7-Jan 15 (her real pace: IM L12-15 = site L9-12 on Dec 14-17,
  site L13-14 remainder bonus Jan 5-6, L15-16 practice Jan 7-12, L17 review/test by Jan 15); U5 Part 1 Jan 20-Feb 9 (site L1-8),
  Part 2 Feb 10-Mar 9 (site L9-19; sections labeled "Part 1 ·"/"Part 2 ·"); U6 Mar 10-Apr 6 (header now NF.1, NF.4 only);
  U7 Apr 7-May 13 (measurement mini-unit May 3-7 inside it); U8 May 14-24, EOG window May 25-Jun 8.
- Unit 7 Lesson 3 now covers IM L4 and IM L5 Trapezoids (BCS edited). BCS uses the EXCLUSIVE definition:
  a trapezoid has exactly one pair of parallel sides, so a parallelogram is not a trapezoid. Vocabulary, Unit 7 lesson notes and
  Skill Builders were changed to match (the generated questions already used it).
- Dec 28 (later): all remaining map links read (Units 0-3 docs/slides, all Drive PDFs by title). They are workbook pages
  (Investigations SAB), assessment banks (Dr. Polly), "Next Steps" documents, number talks and checkpoints: extra resources,
  none change the lesson plan. NC unpacking (rev. June 2025) confirms the exclusive trapezoid definition and the NBT.7 limits
  the site already follows (decimals to hundredths in division; no decimal ÷ decimal; no fraction-division algorithm in NF.7).

## Teacher dashboard and scripts lined up with the site (Dec 28, 2026, evening)
- Which script does what, how to update, and what is retired: `_tools/classroom-kit/README.md`.
- The dashboard's unit names, dates and links now come from the site itself (`gen_units.py` → `app-units.json` inside the bundle), not from the app code.
- Dashboard: Update now button (`pageUpdate`, same as install), My files (`pageFiles`), Print / Answer key buttons. Answer key links carry a pass that expires after 6 hours (`_ak`); keys always match the site, so the Dec 22 PDF folders are only old copies.
- Live Forms were compared with the site question by question (246 quizzes, 1,364 questions). Different: Math Unit 2 Pre-Test Q1 and Q2 (wrong key), Measurement mini-unit (22 questions) and Math Unit 8 Lesson 4 (2) missing the conversion fact, Math Unit 6 Lesson 3 (right answer in the same spot 3 times in a row). `quiz-sync/` fixes these. Five typed "quotient and remainder" questions in Math Unit 4 are on the site only, on purpose.
- Dashboard page rebuilt (9 PM): tabs Today / All materials / Student work / My files / How to. Post to Classroom opens Google's share link (`classroom.google.com/share?url=&title=&itemtype=`). The Today page follows the math dates; Next/Previous are saved (`pageNow`, script property `NOW_math` / `NOW_science`); the science starting lesson is `now` in `file_guide.json`. Day lessons are tied to a lesson with `WITH` in `gen_units.py`.
- The public site is blocked on the school network, so every student link must be a Classroom App link, never a github.io link.

## Dec 29, 2026: arcade rebuilt around the math units
- **One math engine:** `arcade/unit-math.js` (`UnitMath`) has all 11 units in 26-27 map order (Launch, U1, order of operations, U2 to U7, measurement, U8), each with its skills in lesson order. `build()` = about 6 in 10 this skill, 2 in 10 earlier skills in the unit, 2 in 10 older skills it stands on. Every question has Spanish, a hint, an explanation and a note for common wrong answers. `choices()` never puts the right answer in one spot 3 times in a row.
- **Test after any change:** `node _tools/arcade/test_unit_math.js 20000` re-solves every question from its words with exact fractions (5,760,000 questions, 0 problems on Dec 29).
- **Games for every unit** (menu in the game, or `?unit=u4` in the link): nightfall-golf (new), order-of-the-fox, squeaky-mansion, squeaky-cheeks, nitro-numbers, laser-vault, math-blaster, math-dash, knockout, math-solitaire, math-detective. The old copies of MathGen are gone from all four files that had one.
- **Nightfall Golf** (`arcade/nightfall-golf.html`, `.js`, `-course.js`; rebuilt Dec 31 as an action game because the first one was slow): the ball is the weapon. 3 courses of 5 holes, 3 waves a hole, a boss on hole 5 (3 shields). Every wave needs a right answer; right on the first try = pick 1 of 3 powers (8 powers, 3 levels). A fast ball smashes, a slow ball gets bitten. No hearts left = one more problem to get up. Monsters come from `order-of-the-fox-art.js`. Tests: `_tools/arcade/test_nightfall_golf.js` (can every hole be finished) and `_tools/arcade/play_nightfall_golf.js [folder or -] [skill 0-1]` (plays all of it in a browser).
- **One-unit games:** volume-builder U1; order-of-ops-race mini-unit; fraction-quest U2, U3, U6 (16 levels in order); fraction-pop U2, U3, U6; fact-blaster, box-builder, remainder-rescue U4; decimal-dash U5; coordinate-quest U7. Food Fight and Class Cup were not changed (teacher decision).
- **Order of the Fox** (`arcade/order-of-the-fox.html`, `.js`, `-art.js`; replaced Grumble Halls the same day at the teacher's request): original rooms-and-battles game with a fox knight. 8 weapons with combos (sword, daggers, spear, axe, bow, flail, hammer, flame sword), 3 spells, 12 relics, 8 kinds of monsters, 11 bosses, freed villagers and a village on the map page. 11 halls = 11 units; one room per skill, then a boss. Each room = 4 chambers, 8 battles; every battle needs a right answer first. A boss shield has 3 rings and comes back twice, so a boss takes at least 9 right answers. First-try right = a spell; 3 in a row = Fury. Falling = one more question to get back up; progress is kept. Everything freezes while a question is open. Cartoon blood is always on (teacher approved it Dec 29 and asked for the button to go away). Each battle has 3 to 4 waves, about 45 seconds of fighting per question. First-try right answers also heal 3 hearts. Roll = R, the ROLL button, right click, or a double tap on an arrow key (never Shift: Windows opens Sticky Keys). Sound rule: nothing under about 95 Hz and no sawtooth or square waves, because small laptop speakers buzz. **English only.** Students are 10 and do not like babyish games: keep the tone serious (hooded fox, freed warriors, ranks, no cute animals or joke names). Scary by request: dark halls, glowing eyes, torches go out in battles 4 and 7, boss appears as eyes first. Map page buttons: Scary on/off (`sv.calm`) and Hard mode (`sv.hard`). Picture sharpness drops by itself on slow laptops. Test hooks with `?test=1` (`__OF`).
- **Test it:** `_tools/arcade/test_order_of_the_fox.js` plays every room, solves every question on the screen again with the separate solver, and counts the right-answer spots.
- **Not raceable:** a miss shows why, the button waits 4 to 8 seconds, then the same problem comes back with the answers mixed (small games give a new problem of the same kind).
- `arcade/index.html` lists games by unit and moves the unit in `site-config.js` to the top. The dashboard gets the same list from `gen_units.py` (`EVERY`, `ONE`).

## Math slides, lesson lineup and the calendar (Dec 29, 2026, evening)
- **Slides:** 76 of 122 math lesson pages have a "Lesson Slides" section (105 IM decks, 1,007 slides without the license slides). Lessons with no IM
  slides are the ones the BCS map fills with Investigations pages, district tasks, workshops or reviews. Which deck goes with which page:
  `_tools/math-slides/map.json`; then `make_data.py` writes `math/slides/im-data.js`. The viewer is the science one (`science/bcs/bcs.js`).
- **Where the pictures and PowerPoints are:** branch `math-slides`, folder `math-slides/` (pictures load from jsDelivr, so they work in the Classroom
  App at school; PowerPoints from raw.githubusercontent.com, because jsDelivr does not serve .pptx). Keep that branch.
- **License:** IM K-5 Math CC BY 4.0; Kendall Hunt slide decks CC BY-NC 4.0. Keep the credit line and the last slide. Never sell them.
- **Changed on purpose:** cool-down slides and teacher notes are out (the cool-down is the exit quiz). U3 L5 Activity 1 only; U4 L10 uses 704, not 4,704;
  U6 L8 number 3 is 2/3 + 5/12 (related denominators); U6 L17 Activity 2 only; U7 L3 warm-up and Activity 1; U7 L6 and L7 lose the diagrams that put
  parallelograms inside trapezoids (NC: exactly one pair of parallel sides); U7 L5 is the BCS edited deck. IM Unit 8 L10-11 are left out (unlike
  denominators that are not related).
- **Lineup fixes:** Unit 5 dates follow the map day by day (IM L5-6, 7-8, 9, 10; Section D is IM L22, 23, then 24, so site Lesson 16 comes before 15);
  Unit 8 section names were wrong (A = multiply and divide, B = volume, C = fraction and decimal games); measurement uses IM U6 L7 for customary and
  L1, 4, 5, 6 for metric; fall dates no longer land on days off.
- **Games:** every math lesson's "More for this lesson" has two games for its unit.
- **One calendar for every date:** `_tools/calendar/calendar.json`. For a new school year change it, then `calendar_tool.py apply`, `check`, and
  `bundle.py`. Lessons, slides, quizzes and games have no dates in them.
- **Test:** `node _tools/math-slides/test_slides.js` opens all 122 math lessons and every slide set (needs a copy of the slides in /tmp/im/slides).

## Student links without a sign-in (Dec 29, 2026)
- Google makes visitors sign in for `/exec/a/page.html` (any text after /exec) and for `/a/bcsemail.org/macros/...`. The Classroom App now gives links like
  `https://script.google.com/macros/s/<id>/exec?_p=a/math/unit4/lesson-14.html` (a page's own `?x=y` becomes `&x=y`). Old links still open for signed-in people. `pageLink_()` builds the link; `real()` in the page helper does the same in the browser.
- To see what a student without a Google login sees: paste the link into a Classroom draft. The card shows the page's name if it is open and "Sign in" if it is not.
- New Google Forms made by script are locked to BCS accounts. `openQuizzes` in the Classroom App code (run from the editor) opens every quiz in "5th Grade Quizzes" to anyone with the student link. `openOneQuiz` is the one-quiz test.
- **English only:** all Spanish came out of every page, game, lesson and setting on Dec 29, 2026 (her rule). `node _tools/arcade/test_unit_math.js` fails if any comes back in a game problem.

## No answers given away (Dec 29, 2026, her rule)
- The right choice is never the longest one (Dec 29: 343 questions reworded in kits, lessons, labs, notebooks, day lessons and Skill Builders). Check with `node _tools/content/test_no_answers.js "" longest` (must say 0). New questions: make the wrong choices about as long as the right one.
- A page never shows the answer to a problem a student can still answer. After a miss: a hint, a short reading pause ("Read it… 5"), then the choices come back mixed.
- Lessons, quizzes, targeted practice, Skill Builders and practice pages: no "Show me the answer". Quizzes mark what was missed, not the right choice.
- Games: when a problem has been explained (2nd miss), the next one is a new problem on the same skill (`UnitMath.again(q)`).
- The right answer is never in the same spot 3 times in a row and uses every spot evenly (`mixed()` in lesson.js, sb.js, lab.js, notes.js, practice.js; `spread()` in the science guides; `UnitMath.choices`).
- `quiet()` in lesson.js and sb.js leaves out any hint sentence that would say the answer.
- Pictures: a quiz or practice picture (and what the Read button says about it) never prints the answer. 47 pictures were taken out of the Google quizzes or redrawn (`picturesFix` in quiz-sync.gs; new ones in `kits/img/quiz`).
- Google quizzes: students never see right answers after submitting (grades released later, missed questions and correct answers off; checked on all 246).
- Answer keys: only from the teacher page (`_ak`), never from a student link.
- Tests: `node _tools/content/test_no_answers.js` (wording of about 7,000 questions), `node _tools/arcade/test_no_answers.js` (game hints), `node _tools/content/test_wrong_answers.js` (a robot answers wrong on purpose).

### Small groups page (Dec 30, 2026)
- Teacher dashboard tab "Small groups" (`dashboard/page.html` groups(), `dash_code.gs` pageGroups). Math only. Everyone who missed 2 or more goes in a group of up to 6 (her small-group spot is 6 desks pushed together) with students who missed the same question and about the same number of questions (lineUp()), and each group says what to work on. Empty desks go to students who missed only that question. There is no "Missed one" or "Got them all" list (Jan 1, 2027). Newest try counts, first class = sent before noon.
- Scores come from `saveScores` in `quiz-sync/quiz-sync.src.gs` (the "Fix Quiz Answers" script), run by a timer every 5 minutes, school days 7 am to 5 pm. It opens only the quizzes of the current math unit (SCORE_DATES, by month and day) and saves one private Drive file, "Quiz scores for Small Groups (private)". Student names never go in this repo or on the public site.
- The timer is set by hand in that script: Triggers, Add Trigger, saveScores, time-driven, minutes timer, every 5 minutes.

### Games must never get stuck (Jan 1, 2027, Ms. Tesnar's rule)
- She found Zombie School frozen: a walking zombie that was knocked back while biting tried to throw something, and the error stopped the picture loop.
- Every game loop now asks for the next picture first. `kit.js` also catches errors: 3 in a row start the wave again, 8 end it. 2 minutes of trying with nothing smashed ends the wave. Sounds can never break a game.
- Typing in the name box holds the game.
- Test after any game change: `node _tools/arcade/test_no_freeze.js`.

### Division numbers (Jan 1, 2027, Ms. Tesnar's rule)
- Students can not work out 20 × 17 in their heads. In every game, morning work and the fluency lab, 2-digit division uses tens (20, 30, 40, 50) or easy even numbers (12, 14, 16, 18, 22, 24). Students take out 10 groups at a time. No dividend over 999 (the guide says 3-digit dividends). Only the estimate problems go higher, and they round to tens.
- It is partial quotients, never "bring down" long division.
- **Reminder button:** `divide-help.js` puts "How do I take out groups?" on every 2-digit division problem in games, morning work, lessons and practice (example with other numbers, never on a quiz, never on "Multiply or divide?"). The teacher's version is `TEACH` in `dashboard/page.html`, on the Today page for Unit 4 Lessons 9 and up.
- Unit 4 lessons, practice, Skill Builder, targeted practice and quizzes use the same easy numbers. Google Form quizzes: run syncQuizzes after a kit change.
- Where: `nice()` and `parts()` in zombie-school.js, `NICE` in unit-math.js, `remainder()` in tasks.js, MODULES.divide in fluency-lab/fl.js.

### Timer and names page, and a shorter teacher page (Jan 1, 2027)
- New tab "Timer and names" (tools() in `dashboard/page.html`): a timer with a beep and a full-screen view, and a name picker. Who has had a turn is saved with that class's seats (`turn` in SEATS_1 and SEATS_2), so nobody is called twice until everyone has had a turn. "Not here today" lasts until the next day or a page reload.
- Seating and the name picker open on the class she has at that time of day (they change at 10:20).
- Taken off because she will not use them: the My files tab, the list of website changes, the Seats at the table choice, the Update the quizzes how-to, and the spreadsheet button on Student work. Her three sheets (Class Tracker, Math and Science Standards Trackers) are now buttons at the top of How to. `pageFiles` stays in the code but nothing uses it.

### Seating page (Jan 1, 2027)
- Teacher dashboard tab "Seating" (`dashboard/page.html` seats(), `dash_code.gs` pageSeats and pageSeatsSave). Names come from the Roster tab of the Class Tracker Sheet (period 2 = First class, 8:05; period 1 = Second class, 10:30). Seats are saved in the app's script properties (SEATS_room, SEATS_1, SEATS_2), never in this repo.
- "Pick who to keep apart" spreads those students out, front rows first. Show to class and Print never show who was picked. The two single desks stay empty unless there is no other seat.
- A change to the dashboard needs the app code pasted again and a New version of the same deployment.

## Arcade rebuild, Dec 31, 2026
- **Removed:** Math Solitaire, Math Detective, arcade.js, scene.js.
- **Every game uses `arcade/solve.js`** (the answer box). Students type the answer. A quick guess locks the box and brings a new problem. 1st real miss: the mistake and a hint. 2nd: the steps, then new numbers. The answer to the problem on the screen is never shown.
- **`arcade/kit.js`** = the shell (menu, hearts, powers, gems, bosses, sound). `Kit.game(cfg)` is a whole page. `Kit.mini(cfg)` is one short fight inside another page (morning work).
- **Engines:** `horde.js` (they come at you: Math Blaster, Fraction Pop, Remainder Rescue, Fact Blaster, morning work), `runner.js` (on foot: Math Dash, Decimal Dash; trucks: Nitro Numbers, Order of Ops Race), `punch.js` (Knockout, Fraction Quest), `beam.js` (Laser Vault, Coordinate Quest), `siege.js` (Box Builder, Volume Builder).
- **`arcade/tasks.js`** = boxes to build, grids to tap, decimals to order, bubbles to find, fact rounds.
- **Morning work (`escape/`):** 14 fights in each one. Wires have two fake answers and one spark burns out all of them. It still lasts 20 minutes or more.
- **Food Fight and Class Cup:** a miss on a question with choices brings a new problem, and the choices wait for reading time.
- **Test shortcuts (`?test=1`, `?debug`) work only on localhost.**
- **Tests:** `_tools/arcade/play_kit_games.js` (a player and a clicker in every game), `test_tasks.js`, `test_solve.js`, `test_order_of_the_fox.js`, `play_nightfall_golf.js`; `_tools/escape/test_escape.js`, `cheat_escape.js`.
- **Every answer is typed (her rule, Dec 31).** `UnitMath.typed(q)` turns math questions with choices into typed ones. `arcade/words.js` checks answers in words (spelling, plurals and other right ways are fine; close-but-wrong words are not). `escape/typed-science.js` holds the 100 morning work science questions. Questions with only two possible answers need two right in a row. Tests: `_tools/escape/test_words.js`, `_tools/arcade/test_solve.js`.
- **Zombie School (`arcade/zombie-school.js`, pages `arcade/zombie-jan-05.html` and so on):** one game for each math lesson. Review, lesson cards (8 seconds each), 2 problems before every fight, and a boss only after 15 minutes of active work, 6 lesson problems and 4 review problems. Progress is saved if the page closes. To add a night: add it to DAYS, make the page, add it to `arcade/index.html`, NIGHTS in gen_units.py and NIGHT in lesson.js. Test: `_tools/arcade/test_zombie_school.js` (math worked out again, a fast student, a steady student, a guesser).
- **Squeaky Cheeks has four versions (Dec 31, updated to match the newest 8th grade copy, her request):** `arcade/squeaky-cheeks.html` (classic), `squeaky-cartoon.html`, `first-person-pooter.html`, `squeaky-mansion.html` (now called First-Person Pooter: Retro; the file name stays so old links work). Shared cartoon code is in `arcade/squeaky/`. Only the math part differs: 5th grade problems, the Which math? menu, a hint after the first miss, and a new problem after the second. To update again: 3-way merge the newest copy onto these (base = the copy from Dec 31). Test: `_tools/arcade/test_squeaky.js`.
