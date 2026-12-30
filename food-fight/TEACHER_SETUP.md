# Cafeteria Food Fight — teacher setup (Ms. Tesnar)

**What it is:** a silly (PG) review game. Students answer a math problem to load food on their spoon, then tap a kid at the lunch table to fling it. If the lunch lady is looking, she takes the food. 10 splats clear a lunch period.

- **No competition and no scoreboard.** Nothing is saved to a Sheet. No names or emails are collected.
- **New questions** (not the Squeaky Cheeks: Class Cup questions). Mixed review of what the class has learned so far:

| Lunch period | Math | NC standard |
|---|---|---|
| 1. Pudding Period | Volume: layers, l × w × h, cubes, missing layers, stacked boxes, which box holds the most | NC.5.MD.4, NC.5.MD.5 |
| 2. Spaghetti Showdown | Order of operations with ( ) [ ] { }, words to expressions, where do the ( ) go, what comes first | NC.5.OA.2 |
| 3. Taco Tuesday | Fractions are division: sharing stories, a ÷ b as a mixed number, between which whole numbers | NC.5.NF.3 |
| 4. Meatball Madness | Multiplying fractions: fraction of a set, fraction of a fraction, area, groups, mixed number × whole | NC.5.NF.4 |
| 5. Jello Jamboree | Dividing fractions by **flip the second fraction and multiply** (no pictures), stories, fill the box | NC.5.NF.7 (+ NC.6.NS.1) |
| 6. Mystery Meat Mayhem | Line graphs (read, change, biggest change), categorical / numerical / changes over time, + mixed review | NC.5.MD.2 + review |

- Every problem except division shows a model. Most answers are **typed** (whole number, fraction like 3/4, or mixed number like 2 1/3, like the EOG). Tap choices are shuffled every time.
- **No skipping.** A wrong answer names the mistake but never shows the answer. The student waits, then tries again. Then a **new** problem of the same kind comes back a few problems later with **new numbers**, so copying an answer never helps.
- Streaks make bigger splats (3 in a row = DOUBLE, 5 = MEGA, 8 = FOOD TORNADO).

## Why it is a Google link

BCS blocks GitHub for students, so the class website does not open at school. Google Apps Script links from your BCS account **do** open. This game is one file with nothing loaded from GitHub. It runs completely inside Google.

---

## Part A — Make the game link (about 10 minutes)

Do these on a teacher computer, signed in to **your BCS Google account**.

1. Go to **script.google.com**. Click **New project** (top left).
2. Click **Untitled project** at the top. Name it **Cafeteria Food Fight**. Click **Rename**.
3. You are in a file called **Code.gs**. Delete everything in it. Paste in the code from **Code.gs** (sent with this guide; it is only 13 lines). Click **Save** (💾).
4. Next to **Files**, click **+ → HTML**. Type **Game** (capital G, nothing else) and press Enter.
5. Delete everything in the new Game file.
6. Open the file **Game_file_for_Apps_Script.txt** (sent with this guide). Press **Ctrl+A**, then **Ctrl+C**. Click in the Game file and press **Ctrl+V**. Click **Save** (💾).
   - Backup: open `https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/food-fight/index.html` on a teacher computer, press Ctrl+A, Ctrl+C, then paste.
7. Click **Deploy → New deployment**.
8. Click the gear ⚙ next to "Select type". Choose **Web app**.
9. Fill it in:
   - **Description:** Food Fight
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**. Do not pick "Anyone within Buncombe County Schools": that is what blocked students on Squeaky Cheeks ("Sorry, unable to open the file"). The game collects nothing, so Anyone is safe.
10. Click **Deploy**. If Google asks for permission: **Authorize access → your BCS account → Allow**. (If you see "Google hasn't verified this app," click **Advanced → Go to Cafeteria Food Fight**. It is your own script. It reads nothing.)
11. Copy the **Web app URL**. It ends in **/exec**. This is the game link.

## Part B — Test it (2 minutes)

1. Open the Web app URL in a new tab. You should see **CAFETERIA FOOD FIGHT!** Pick a lunch period and answer a few problems.
2. Best test: open the link on a student laptop while signed in with a **@bcsemail.org** student account.

## Part C — Post it in Google Classroom

1. **Classwork → Create → Material** (or Assignment). Click **Link** and paste the Web app URL. Title it "Cafeteria Food Fight."
2. Good spots: the "When finished" line, or a station for the two tech tables.
3. For the paper tables: any problem from the game can be copied onto the board. The game makes new numbers every time.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Student sees "You need access" or "Sorry, unable to open the file" | **Deploy → Manage deployments → pencil ✏ → Who has access: Anyone → Version: New version → Deploy.** Copy the Web app URL again and post that link. |
| Page says "Exception: No HTML file named Game" | The HTML file must be named exactly **Game** (no spaces, capital G). |
| Page is blank or shows code | The whole game was not pasted. Go back to Part A step 5 and paste it again. Then do "Update the game" below. |
| No sound | The "Sound" button is at the top right. Laptops on mute will not play sound. |

## Update the game (only when you have a new version)

1. Open your **Cafeteria Food Fight** project at script.google.com.
2. Click the **Game** file. Ctrl+A, Delete. Paste the new game. Click **Save**.
3. **Deploy → Manage deployments**. Click the pencil ✏ (Edit). Under **Version**, choose **New version**. Click **Deploy**.
   - Do **not** choose "New deployment". That makes a new link, and the Classroom link would still show the old game.

## Files

| File | What |
|---|---|
| `index.html` | The game (one file). Same text as **Game_file_for_Apps_Script.txt**. Paste it into the **Game** file. |
| `Code.gs` | The 13-line script that shows the game. |
| `source/` | How the game is built: `questions.js` (every question; answers computed with exact math), `game.html` (the game), `build.py` (joins them into `index.html`), `test_questions.js` (checks thousands of questions). |
