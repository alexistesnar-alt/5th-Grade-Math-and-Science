# Ms. Tesnar's Math Review Arcade — teacher setup
© 2026 Alexis Tesnar. All rights reserved.

**What it is:** ONE Google link for students. It opens a home page with:
- the **Top Students** line: most time and most activities, this week and this year, **first names only**
- **Cafeteria Food Fight**, **Squeaky Cheeks (classic)** and **Squeaky Cheeks: The Mansion** (the new version). No contest between classes.
- the **Reset Room**: Ripples (the calm pond) and Chill Music

**How the counting works** (the same as the class website)
- **Most time** = active minutes in the games (the tab is open and the student touched something in the last 90 seconds).
  60 minutes max per game per day.
- **Most activities** = rounds finished: a Food Fight lunch period or a Squeaky Cheeks room. 20 max per game per day.
- This week = since Monday. This year = since Aug 1. Top 5 of each.

**Privacy**
- Students type their first and last name once. Only the first name (or the "Show as" name) ever shows.
- Only students on your **Roster** tab can show.
- The Reset Room pages save and send nothing.
- Your Sheet is private to you.

---

## Already set up? Add Squeaky Cheeks: The Mansion (about 5 minutes)
Your student link stays the same.
1. Open your **Math Review Arcade** Sheet. Click **Extensions → Apps Script**.
2. Click **Code.gs**. Press **Ctrl+A**, then Delete. Paste the new Code.gs (link in Part A, step 5). Click **Save** (💾).
3. Click **Home**. Press **Ctrl+A**, then Delete. Paste the new Home file (link in Part A, step 5). Click **Save**.
4. Click **+** next to Files → **HTML**. Type `Mansion` and press Enter. Delete what is in it. Paste the Mansion file (link in Part A, step 5). Click **Save**.
5. Click **Deploy → Manage deployments**. Click the pencil ✏️. Under **Version**, choose **New version**. Click **Deploy**.
6. Open your student link. You should see both Squeaky Cheeks games.

## Part A — Make the Sheet and the script (about 15 minutes)
Use a teacher computer, signed in to your BCS Google account.

1. Go to **sheets.google.com** and make a **Blank** spreadsheet. Name it **Math Review Arcade**.
2. Click **Extensions → Apps Script**. A new tab opens.
3. Click **Untitled project** at the top and name it **Math Review Arcade**.
4. In **Code.gs**, delete everything. Paste the code from **Code.gs** (link below). Click **Save** (💾).
5. Add 6 HTML files. For each one:
   - Click **+** next to Files → **HTML**, type the name exactly, and press Enter.
   - Delete what is in it. Paste that file's text from its link. Click **Save**.

   | Name to type | Paste this |
   |---|---|
   | `Home` | https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/Home.html |
   | `FoodFight` | https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/FoodFight.html |
   | `Squeaky` | https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/Squeaky.html |
   | `Mansion` | https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/Mansion.html |
   | `Ripples` | https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/Ripples.html |
   | `Music` | https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/Music.html |

   Code.gs: https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/class-hub/Code.gs
   (On each link page, press **Ctrl+A**, then **Ctrl+C**. In the Apps Script file, press **Ctrl+V**.)
6. At the top, choose **setup** in the function menu and press **Run**.
   - Allow the permissions: **Review permissions → your account → Advanced → Go to Math Review Arcade → Allow**.
   - It makes the tabs Read Me, Roster, Plays and Hide from ticker.
7. **Deploy → New deployment →** gear ⚙ **→ Web app.**
   - **Description:** Math Review Arcade
   - **Execute as: Me**
   - **Who has access: Anyone** (not "Anyone within Buncombe County Schools": that blocked students before)
   - Click **Deploy**.
8. Copy the **Web app URL** (it ends in `/exec`). **This is the one link for everything.**

## Part B — Roster (so names can show)
1. In the Sheet, open the **Roster** tab. Type each student's first and last name in column A.
2. **Show as** (column B) is optional. Leave it blank to show the first name.
   - For two students with the same first name, type something like "Maya B" and "Maya T."
3. **Also typed as** (column C): any other spelling a student types, with commas.
4. If a name on the **Plays** tab has an empty "Student" column, the student typed a name that is not on the Roster.
   Add that spelling to "Also typed as."

## Part C — Test, then post
1. Open the link in a new tab.
   - Type a name from your Roster.
   - Play one Food Fight lunch period (10 splats) and open Ripples and Chill Music.
2. In Apps Script, run **checkTopStudents**. Open the Execution log: your test should be listed.
   - The website keeps a saved copy for 5 minutes, so the line can take up to 5 minutes to change.
3. Delete your test rows from the **Plays** tab.
4. In Google Classroom: **Classwork → Create → Material → Link**, paste the URL, and title it "Ms. Tesnar's Math Review Arcade."
5. Have one student open it on a school laptop first.

## Troubleshooting
| Problem | Fix |
|---|---|
| "Sorry, unable to open the file" | Deploy → Manage deployments → pencil ✏ → Who has access: **Anyone** → Version: **New version** → Deploy. |
| "No HTML file named …" | A file name is wrong. It must be exactly Home, FoodFight, Squeaky, Mansion, Ripples or Music. |
| No Top Students line | Nobody on the Roster has played yet. Check the Roster spelling and the Plays tab. |
| A student's name never shows | Add their typed spelling to "Also typed as" on the Roster. |

## Update later
Paste the new file text and click Save. Then **Deploy → Manage deployments → pencil ✏ → Version: New version → Deploy**.
The link stays the same. Never choose "New deployment."

## Files (`class-hub/` in the repository)
- `Code.gs`: the script.
- `Home.html`, `FoodFight.html`, `Squeaky.html`, `Mansion.html`, `Ripples.html`, `Music.html`: the pages, built by
  `python3 class-hub/source/build.py` from:
  - `source/home.html`
  - `source/tc.js` (time and rounds tracker)
  - the Food Fight and Squeaky Cheeks games (classic and The Mansion)
  - `source/ripples-original.html` and `music-original.html` (the
    "Generation Alpha hits" joke music style is left out)
- Tests:
  - `node class-hub/source/test/test_code.js` runs the script on a fake Sheet.
  - The page tests use Playwright with a pretend Google connection.
