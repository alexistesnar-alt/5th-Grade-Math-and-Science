/* Builds search-index.js for the side menu's search box.
   Run from the repo root:  node _tools/search_index.js
   Entries: [title, description, path from the site root, keywords, tag]
   Sources: the hub pages (unit cards), every lesson in lessons/data, the arcade, labs, notebooks and practice pages. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const out = [];
function text(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
function cards(file, base, tag) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const re = /<a [^>]*href="([^"]+)"[^>]*class="(?:unit-card|feature-card)"[^>]*>([\s\S]*?)<\/a>|<a [^>]*class="(?:unit-card|feature-card)"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const href = m[1] || m[3], body = m[2] || m[4];
    if (/^(https?:|#|\.\.)/.test(href)) continue;
    const t = text((body.match(/class="(?:unit-card-title|ft)"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || (body.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || '');
    const d = text((body.match(/class="(?:unit-card-desc|fd|desc)"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || (body.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
    if (t) out.push([t, d, base + href, '', tag]);
  }
}
// hub pages
cards('index.html', '', '');
cards('math/index.html', 'math/', 'Math unit');
cards('science/index.html', 'science/', 'Science unit');
cards('arcade/index.html', 'arcade/', 'Game');
cards('lab/index.html', 'lab/', 'Virtual lab');
cards('notes/index.html', 'notes/', 'Notebook');
cards('practice/index.html', 'practice/', 'Practice');
cards('fluency-lab/index.html', 'fluency-lab/', 'Fluency');
cards('learning-lab/index.html', 'learning-lab/', 'Skill');
cards('projects/index.html', 'projects/', 'Project');
// lessons
const units = {};
const ctx = { LessonKit: { unit: u => { units[u.id] = u; }, extend: () => {} }, window: {}, document: {} };
vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(ROOT, 'lessons/data')).filter(f => f.endsWith('.js'))) {
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/data', f), 'utf8'), ctx, { filename: f }); } catch (e) { console.error('skip', f, e.message); }
}
for (const id of Object.keys(units)) {
  const U = units[id], m = id.match(/^(math|science)-u(.+)$/); if (!m) continue;
  const subj = m[1], un = m[2];
  for (const L of U.lessons) {
    const kw = [(L.vocab || []).map(v => text(v[0])).join(' '), (L.stds || []).map(s => s[0]).join(' '), text(L.goal)].join(' ');
    out.push([text(L.title), (subj === 'math' ? 'Math ' : 'Science ') + U.short + ' · ' + (U.word || 'Lesson') + ' ' + L.n + (L.goal ? ' · ' + text(L.goal) : ''), subj + '/unit' + un + '/lesson-' + L.n + '.html', kw, 'Lesson']);
  }
}
// hand entries
out.push(['Settings: Español, help me read, Digit', 'Spanish, bigger text, easy-read fonts, a reading ruler, tap to hear, the Digit helper', 'index.html#settings', 'spanish translate dyslexia font ruler read aloud', '']);
out.push(['Reset Room', 'Calm-down activities: Ripples and Drift', 'reset/index.html', 'calm break stress breathe relax', '']);
out.push(['Chill Math Music (Drift)', 'Focus music for work time; opens in its own tab', 'reset/drift.html', 'music lofi calm focus', '']);
out.push(['Ripples', 'Tap the water: soft notes, a breathing guide, a 1–3 minute timer', 'reset/ripples.html', 'calm breathe reset', '']);
out.push(['Vocabulary', 'Key words for every unit', 'vocabulary.html', 'words glossary', '']);
out.push(['Formula and Equation Sheet', 'Formulas for volume, area and more', 'formulas.html', 'formulas', '']);
const seen = new Set(); const uniq = out.filter(r => { const k = r[2]; if (seen.has(k)) return false; seen.add(k); return true; });
fs.writeFileSync(path.join(ROOT, 'search-index.js'), '/* Built by _tools/search_index.js — do not edit by hand. [title, description, path, keywords, tag] */\nwindow.SITE_SEARCH = ' + JSON.stringify(uniq) + ';\n');
console.log(uniq.length, 'entries');
