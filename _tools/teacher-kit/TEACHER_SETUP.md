# Connect the website to your own Google Sheet (about 10 minutes)

When this is set up, students can tap **Send my work** on any lesson or practice page, the Arcade keeps
**High Scores**, and the hub pages show a **Top Students** line. Until then, everything still works —
nothing is sent and none of those boxes show.

Everything goes to ONE Google Sheet that only you can see. The website only ever gets back High Scores
and the Top Students line, and only as "First L." for students who are on your Roster tab.

## One small step at a time

1. In your BCS Google account, make a new Google Sheet. Name it **5th Grade Class Tracker**.
2. In the Sheet: **Extensions → Apps Script**. A code window opens.
3. Delete everything in the code window. Open `ClassTracker.gs` (this folder), copy ALL of it, paste it in. Click **Save** (the disk icon).
4. Near the top of the code, find `var CLASS_CODE = 'tesnar-5th';`. Leave it, or change it to your own short code (letters, numbers, dashes).
5. At the top, in the function drop-down, choose **setup** and press **Run**. Allow the permissions when asked (Review permissions → your account → Advanced → Go to … → Allow). The Sheet gets its tabs.
6. **Deploy → New deployment**. Click the gear → **Web app**. Execute as: **Me**. Who has access: **Anyone**. Press **Deploy**. Copy the **Web app URL** (ends in `/exec`).
7. On the website (GitHub), open `tracker-config.js` and put the URL in `ENDPOINT` and your code in `CLASS_CODE`. Save (commit) — the site updates in about 2 minutes.
8. On the Sheet's **Roster** tab, type each student: first and last name, period, and any other way they type their name.

Tell me "done" after each step and I will walk you through the next one.

## After any later change to ClassTracker.gs
Deploy → Manage deployments → pencil → Version: **New version** → Deploy. The URL stays the same.

## What the tabs are
- **Notes Practice / Tutorials / Pre-Tests**: one row per "Send my work" (questions, right on the first try, missed, minutes working)
- **Responses**: one row per question (standard, right on the first try or not) → feeds **Reteach** and **By Standard**
- **Arcade**: one row per game visit (minutes, rounds, score)
- **Reteach, By Standard, By Student, Arcade by Student, Arcade by Game**: formulas, they update by themselves
- **Roster**: your students (never on the website)

Check from the editor: run **checkHighScores** or **checkTopStudents** to see what the website will show.
