# Classroom Kit: which file does what

## In use
| Piece | Code here | Runs in her Google account as |
|---|---|---|
| Classroom App + teacher dashboard | `classroom-app/classroom-app.gs` (built) | project "5th Grade Classroom App" |
| Website files for the app | `classroom-app/site-files.json`, `app-version.json` (built) | downloaded by the dashboard's Update now button |
| Quiz Sync | `quiz-sync/quiz-sync.gs` (built) | project "Fix Quiz Answes" (finds the Forms in the Drive folder "5th Grade Quizzes") |
| Website App | `WebsiteApp.gs` | project "Class Website" (Standards Trackers link to it; reads the live site) |
| Class Tracker | `../teacher-kit/ClassTracker.gs` | inside the "5th Grade Class Tracker" Sheet |

## After any website change (from the repo root)
1. `python3 _tools/classroom-kit/classroom-app/bundle.py .` (also rebuilds the dashboard's unit names, dates and links from the site)
2. Add a line to `changes` in `classroom-app/file_guide.json` before step 1 if teachers should see it under What changed.
3. Commit and push. Her dashboard shows "A website update is ready"; she clicks Update now.
4. Quiz questions changed? She runs syncQuizzes. It opens only the quizzes that changed.

## After changing the app code
Edit `WebsiteApp.gs`, `classroom-app/storage.gs`, `classroom-app/links2.gs`, `dashboard/dash_code.gs` or `dashboard/page.html`, then
`python3 _tools/classroom-kit/classroom-app/build_app.py`, `node _tools/classroom-kit/classroom-app/test_dashboard.js`.
She pastes the new code, Save, Manage deployments, pencil, New version (never New deployment).

New quizzes: run `openQuizzes` once in the Classroom App editor, or students see "request access".

## Retired (kept for history, not updated, do not hand out)
`setup-helper/`, `dashboard/teacher-dashboard.gs`, `dashboard/build_dash.py`, `classroom-app/test_install.js`.
The 20 unit apps were deleted on Dec 29, 2026 (old pages and old answer keys). The dashboard replaces them.

Permissions: Apps Script reads the code as text to decide what to ask for. A function named `show(` made Google ask for a pop-up permission, so the dashboard page uses `paint(`. Do not add calls that need a new permission without telling her first.
