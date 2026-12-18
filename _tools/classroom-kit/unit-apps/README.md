# Unit apps (one Apps Script per unit, pages packed inside)

Rebuild after the site changes (from the repo root, local server on 127.0.0.1:8765):
1. `python3 _tools/classroom-kit/unit-apps/plan.py` (unit pages, labs, Skill Builders, games by standard)
2. `node crawl.js` twice (second pass picks up pages found by the first), then `node titles.js`
3. `python3 mkcore.py` (unit app code from WebsiteApp.gs + tail.gs + links.gs), then `python3 gen.py`
4. Dashboard: `python3 ../dashboard/build_dash.py`, test with `node ../dashboard/mock.js`
Run from the repo root; work files go in ../build/.
Each unit file: settings TRACKER_URL, FULL_SITE_URL; FILES = gzip+base64 per path; ?links=1 lists every page; ?list=1 JSON.
Pages outside the unit open in the full Website App (FULL_SITE_URL) or show a friendly note. Binary files (the Escape Room .pptx) are not packed.
