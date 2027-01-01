/* Quiz Sync: keeps your Google Form quizzes the same as the class website.
   (c) 2026 Alexis Tesnar. All rights reserved.

   checkQuizzes : looks and tells you what is different. Changes nothing.
   syncQuizzes  : fixes what is different (question words, choices, right answers, answer spots).

   It opens only the quizzes whose questions changed on the website, so it is usually quick.
   If it says "Not finished yet", click Run again. Student links never change.

   saveScores   : reads who missed what on this unit's math quizzes, for the Small Groups page of the teacher
                  dashboard. A timer runs it every 5 minutes on school days. Changes nothing in the quizzes. */

var QUIZ_FOLDER = '5th Grade Quizzes';
var SITES = ['https://alexistesnar-alt.github.io/5th-Grade-Math-and-Science/', 'https://raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/'];
var UNIT_FILES = { 'Math Launch': 'math-u0', 'Math Unit 1': 'math-u1', 'Math MiniUnit Order of Operations': 'math-u1a', 'Math Unit 2': 'math-u2', 'Math Unit 3': 'math-u3',
  'Math Unit 4': 'math-u4', 'Math Unit 5': 'math-u5', 'Math Unit 6': 'math-u6', 'Math Unit 7': 'math-u7', 'Math MiniUnit Measurement': 'math-u7a', 'Math Unit 8': 'math-u8',
  'Science Unit 0': 'science-u0', 'Science Unit 1': 'science-u1', 'Science Unit 2': 'science-u2', 'Science Unit 3': 'science-u3', 'Science Unit 4': 'science-u4',
  'Science Unit 5': 'science-u5', 'Science Unit 6': 'science-u6', 'Science Unit 7': 'science-u7', 'Science Unit 8': 'science-u8' };

/* Quizzes already checked against the website (question by question) on December 28, 2026. */
var CHECKED = {"math-u0|pre":"ycfo1j1uol6mj","math-u0|1":"mvxuk6gi5xba","math-u0|2":"uedi6e95faic","math-u0|3":"fp30bb1u7vrep","math-u1|pre":"hctar4uh1yk4","math-u1|1":"p8twfv3dln6f",
  "math-u1|2":"6xat4t1v997qz","math-u1|3":"13lfsza81ajae","math-u1|4":"1g7obw1szk6pu","math-u1|5":"1f32gr71pf2y5z","math-u1|6":"gxndlmotz7me","math-u1|7":"133tgi0z0la5e",
  "math-u1|8":"a4zuxi1no2u3e","math-u1|9":"1ium8e77275wh","math-u1|10":"1xdmyyb1iv9y8j","math-u1|11":"2u75881awb9xo","math-u1a|pre":"lnysxy1pepqvm","math-u1a|1":"j0joebt2njax",
  "math-u1a|2":"90mvzp18onibb","math-u1a|3":"230np5jeahyh","math-u2|1":"jxp6xufv40xk","math-u2|2":"9clhzg1e8kypu","math-u2|3":"3g4yetkn6tgr","math-u2|4":"1qulqtc1oehia",
  "math-u2|5":"8y8sq41hj8o3k","math-u2|6":"y5xhlwnayuh6","math-u2|7":"125p8gmjt5jac","math-u2|8":"tswl5017cdf0k","math-u2|9":"1sqalzij5gz2a","math-u2|10":"gm2hdj4t2br3",
  "math-u2|11":"t2kwnx1v0kuq7","math-u2|12":"17tq28k1ejp8v2","math-u2|13":"k6wry68nl1aw","math-u2|14":"1xbzkm8klgu2m","math-u2|15":"qc4v611rmfx71","math-u2|16":"fw08ex1lp5a1p",
  "math-u2|17":"jde8a5dgh0en","math-u2|18":"1h1e5tt6vkvid","math-u2|19":"10vnvmi4wyryy","math-u2|20":"1yct9ud8ul9d7","math-u3|pre":"7q2whx1aenmx3","math-u3|1":"ry6amkxs4nvo",
  "math-u3|2":"187u1fpqogzpz","math-u3|3":"1quulgfqkkby","math-u3|4":"d58sl56b3895","math-u3|5":"1482qnix8s7b","math-u3|6":"kfs5znc9kk6n","math-u3|7":"175rhcl8dclx3",
  "math-u3|8":"yz6tj11knidqh","math-u3|9":"13bl9wcmt7mii","math-u3|10":"1n67xj7t8161z","math-u3|11":"b42k6y1yidsv2","math-u3|12":"r7q1qwvljxei","math-u3|13":"dlce6612gdyhq",
  "math-u3|14":"1i8dv3u41un5","math-u3|15":"10t3tefvo1ev7","math-u3|16":"1oltps81d2t6xa","math-u3|17":"17d7eat11lb8c9","math-u3|18":"ahb50ksvz4ce","math-u3|19":"1j5dyx1a90y9d",
  "math-u4|pre":"1t0v6x2a010uo","math-u4|1":"1azuspvfovkzn","math-u4|2":"y5lfbh1dxig9x","math-u4|3":"1fpd55n15stwbn","math-u4|4":"beyliu1onna0s","math-u4|5":"1vhp82o9qqsby",
  "math-u4|6":"r43hwdxwhn6h","math-u4|7":"1iiv13n3ullmn","math-u4|8":"wbyk14bzks2s","math-u4|9":"gx9wfwv0jpgw","math-u4|10":"161fszysma78o","math-u4|11":"17vdhjc18tyr8m",
  "math-u4|12":"3vbj1k154i7r2","math-u4|13":"1xooagnehdbl1","math-u4|14":"grz1cy1iiyies","math-u4|15":"3od6tc1eg3hqa","math-u4|16":"1iajkcl1mna4u1","math-u4|17":"1qubitp13t6bur",
  "math-u5|pre":"17x6fxv1vbwc2h","math-u5|1":"1pcx1gs1j27hfk","math-u5|2":"1jajw6o1jrm9zw","math-u5|3":"nm1lxy1l2b70k","math-u5|4":"y70axy1gppfpy","math-u5|5":"1ptiynw1j2nh3s",
  "math-u5|6":"120se2k1gnbboo","math-u5|7":"vfzvunifm0bl","math-u5|8":"2y3cbo10lvd0y","math-u5|9":"1oth6f594f62x","math-u5|10":"15i0fw83i0m8g","math-u5|11":"1j2zupapx6hvq",
  "math-u5|12":"nyoq3lc42v1z","math-u5|13":"1o2z3f621kzc8","math-u5|14":"1a4ce241fekj50","math-u5|15":"m1thidm4a8rh","math-u5|16":"ybf5407xzphe","math-u5|17":"1ui04aoo1q3vi",
  "math-u5|18":"18zosux1iuj6kb","math-u5|19":"n442ae1rnqwsa","math-u6|pre":"8eglj4c4cbng","math-u6|1":"1np1wqq1q9fz7m","math-u6|2":"2w9w7p1437vgx","math-u6|4":"4koifm1t0i8hw",
  "math-u6|5":"bfjstz1p688v3","math-u6|6":"bmg67gsww1py","math-u6|7":"1cki75w1uk43yk","math-u6|8":"u2vxir3vb07h","math-u6|9":"filo3vq95oo5","math-u6|10":"37mnqheoz7a7",
  "math-u6|11":"1lb1dr2npo978","math-u6|12":"jzjavl1r2sjd7","math-u7|pre":"plhob2lwln0s","math-u7|1":"t2n3tp1cm1wyt","math-u7|2":"49akny13qdkqs","math-u7|3":"jknsou1dtsus2",
  "math-u7|4":"1yvatxh17ubfb3","math-u7|5":"psltch1yzfkqf","math-u7|6":"1erraxnegmue5","math-u7|7":"zt93lh1mra9rt","math-u7|8":"15hxc9dtvp4kf","math-u7|9":"vt6uoyowjdnm",
  "math-u8|pre":"1klwxee15tj33g","math-u8|1":"1725v9nexcshx","math-u8|2":"1ciie3n1q6ta3b","math-u8|3":"1oydz51ti5tm7","math-u8|5":"1pmaz311flvrit","math-u8|6":"1whodor1q016rl",
  "math-u8|7":"rywr14ounkcc","science-u0|pre":"do4wi41h8u5v8","science-u0|1":"1wqgvb1ceppaj","science-u0|2":"5j3c0d1fdxjz7","science-u0|3":"13tq6c31sg3f4d","science-u0|4":"1gx1mcy1qohyv0",
  "science-u1|pre":"1uycim6wxjg8m","science-u1|1":"nuepyz3lzod7","science-u1|2":"fsdgc81rmthgq","science-u1|3":"ko1av8owfvj2","science-u1|4":"1q4prdgjkx9iq","science-u1|5":"115zn9z1ugbo8f",
  "science-u1|6":"v3x3pl1ncn03t","science-u1|7":"jfzo7b19g0bsh","science-u1|8":"1jlr7rc1totx94","science-u1|9":"za22eh1igd1qd","science-u1|10":"1ekvuaeg3wtyc","science-u1|11":"12vgoya13c3wu0",
  "science-u1|12":"19vqchbor3gtd","science-u1|13":"1xk7lanr8a1ij","science-u1|14":"57yjz7nvlq2r","science-u1|15":"18fhmu01nxt4r6","science-u1|16":"1wihb28178m1xk","science-u1|17":"4tmkfd1og5olh",
  "science-u2|pre":"hemgqe11kegjw","science-u2|1":"8hsjfxmtbw77","science-u2|2":"1jzd63hsne50v","science-u2|3":"jj3lap14vfv4x","science-u2|4":"mwivsb1ezvlyd","science-u2|5":"38h32tajj2vr",
  "science-u2|6":"zqtew9tojm1d","science-u2|7":"1vosej3t0y17x","science-u2|8":"iaar56112lvec","science-u2|9":"1bkfye57iorb7","science-u2|10":"aklkrn17qhzgl","science-u2|11":"4efrmd131o7o7",
  "science-u3|pre":"1nh57mmt6gdiw","science-u3|1":"28t0051jfghdz","science-u3|2":"1ghz6ml1dwbei7","science-u3|3":"1d0x1606vegw4","science-u3|4":"18j5wlgjzcpsw","science-u3|5":"1uc15jq1up3188",
  "science-u3|6":"10wvw8vzdq1dj","science-u3|7":"85xd6m2x4ypw","science-u3|8":"1ji3ckwcy3lnm","science-u3|9":"lfrio15741ou","science-u3|10":"1v982k31fhof9x","science-u3|11":"14gwghu1gfben8",
  "science-u3|12":"1kpufjeymvsuk","science-u3|13":"jnnk1wv07rja","science-u3|14":"12uex1b3mez9","science-u4|pre":"1ky7q221613g2e","science-u4|1":"156tme81sj6vk8","science-u4|2":"g40arh1uuq04v",
  "science-u4|3":"yf3q261t1iz82","science-u4|4":"evgh2f1lnjlov","science-u4|5":"nvp7x0iysoqw","science-u4|6":"19c2zl6mjvg0i","science-u4|7":"tomnmu1kc7yj8","science-u4|8":"1sld3s4idzg64",
  "science-u4|9":"1afg4buq9z0","science-u4|10":"rhs02t1jeuevt","science-u4|11":"w6x6b41r42kju","science-u4|12":"z4axfe1n0yyx6","science-u4|13":"6ris381mjwufq","science-u4|14":"1tuoanqipovyy",
  "science-u4|15":"1uq4hen1khjfvr","science-u4|16":"ezqkqnw5vmtb","science-u5|pre":"mof3h52e17n9","science-u5|1":"1g5x3dj1p7sb65","science-u5|2":"5qbz6abnk3a0","science-u5|3":"12f1xy41nf722u",
  "science-u5|4":"1gwclfh18svg5h","science-u5|5":"u6fim11olfv4x","science-u5|6":"xl2jb61e18bpm","science-u5|7":"1n0ul7h1lkdfel","science-u5|8":"cnnqr31dgzyul","science-u5|9":"16eserl98t2x1",
  "science-u5|10":"1x0mzc1xu14j4","science-u5|11":"9ro2fw1pk914q","science-u5|12":"7ksbev2s8ul9","science-u5|13":"1c7q67y1asjkd2","science-u6|pre":"mj296z1tsvlid","science-u6|1":"1qpo82rq8fv3n",
  "science-u6|2":"ock93912ot0xj","science-u6|3":"11uy0u71523655","science-u6|4":"1m1ewpy1qnfim0","science-u6|5":"c992wb1mja9h9","science-u6|6":"1w01f6y1280z7s","science-u6|7":"tapwpzgjotv",
  "science-u6|8":"144ujwn18xzmi5","science-u6|9":"1x6k8u4qx4pdc","science-u7|pre":"5q9j1cov3sh2","science-u7|1":"1xxo1nfxtswir","science-u7|2":"kefzua10qodom","science-u7|3":"skuf59efcz2t",
  "science-u7|4":"1yhucxn15owki1","science-u7|5":"zc24o61utw7ko","science-u7|6":"11vrtfn1cmtejh","science-u7|7":"19ub1id1tdtmwr","science-u7|8":"5mr7nd1y2ogih","science-u7|9":"30g6q8atzd5o",
  "science-u7|10":"pa2snim5izf2","science-u7|11":"zykcu915u2dbr","science-u7|12":"1yit9ag14fmdr4","science-u8|pre":"1pjcswc6tot7y","science-u8|1":"5fcc9emm1xu","science-u8|2":"t250n0rpsyju",
  "science-u8|3":"zc3u26w5tiqm","science-u8|4":"uqlxzkeyn7i4","science-u8|5":"e4goxbnin66l","science-u8|6":"1w5ra8k167nu4a","science-u8|7":"13ihz241xg9zk","science-u8|8":"gmu3skozotrs",
  "science-u8|9":"1gdr0ai43ul8u"};

function checkQuizzes() { run_(false); }
function syncQuizzes() { run_(true); }
/* Use this only if you changed a quiz by hand and want every quiz compared again. */
function recheckEverything() { PropertiesService.getScriptProperties().setProperty('all', '1'); PropertiesService.getScriptProperties().deleteProperty('synced'); Logger.log('OK. The next run compares all quizzes. That takes a few runs.'); }

/* English only (December 29, 2026): takes the Spanish out of quiz names, directions and the name question.
   Questions, choices, right answers, links and student work stay the same. englishTest does the first quiz only. */
function englishTest() { english_(1); }
function englishOnly() { english_(1000); }
function eng_(t) { return String(t || '').replace(/ \/ (Prueba previa|Prueba|Nombre y apellido|Imagen para la pregunta \d+)/g, '').replace(/ \/ Escribe tu nombre[\s\S]*$/, ''); }
function english_(max) {
  var start = new Date().getTime(), props = PropertiesService.getScriptProperties(), n = 0, left = 0, bad = [], rows = quizzes_();
  var done = JSON.parse(props.getProperty('english') || '{}');
  for (var i = 0; i < rows.length; i++) {
    var id = rows[i][2]; if (done[id.slice(0, 12)]) continue;
    if (n >= max || new Date().getTime() - start > 4.5 * 60 * 1000) { left++; continue; }
    try {
      var form = FormApp.openById(id), put = function (x, get, set) { var a = x[get]() || '', b = eng_(a); if (a !== b) x[set](b); };
      put(form, 'getTitle', 'setTitle'); put(form, 'getDescription', 'setDescription');
      form.getItems().forEach(function (it) { put(it, 'getTitle', 'setTitle'); put(it, 'getHelpText', 'setHelpText'); });
      var name = eng_(rows[i][1]); if (name !== rows[i][1]) DriveApp.getFileById(id).setName(name);
      done[id.slice(0, 12)] = 1; n++; if (n % 10 === 0) props.setProperty('english', JSON.stringify(done));
    } catch (e) { bad.push(rows[i][1] + ': ' + e.message); }
  }
  props.setProperty('english', JSON.stringify(done));
  bad.forEach(function (b) { Logger.log('NEEDS A LOOK: ' + b); });
  Logger.log('English only: ' + n + ' done this time, ' + left + ' left, ' + bad.length + ' problems.' + (left ? ' Click Run again.' : ' ALL DONE.'));
}

/* Pictures that printed the answer (December 29, 2026). 0 = take the picture out. A name = put in the new picture from kits/img/quiz. */
var PICTURES = {'math-u7|pre': {'9': 'math-u7-pre-9'}, 'math-u7|7': {'2': 'math-u7-7-2', '5': 'math-u7-7-5'}, 'math-u7|9': {'3': 'math-u7-9-3'},
  'science-u1|4': {'1': 0}, 'science-u1|16': {'2': 0}, 'science-u2|pre': {'1': 0},
  'science-u2|1': {'5': 0}, 'science-u2|5': {'3': 0}, 'science-u2|11': {'5': 0},
  'science-u3|pre': {'6': 0}, 'science-u3|7': {'1': 0}, 'science-u3|10': {'2': 0},
  'science-u3|11': {'3': 0}, 'science-u3|12': {'2': 0}, 'science-u3|14': {'1': 0},
  'science-u4|pre': {'2': 0}, 'science-u4|1': {'5': 0}, 'science-u4|4': {'4': 0},
  'science-u4|9': {'1': 0}, 'science-u4|11': {'4': 0}, 'science-u4|14': {'4': 0},
  'science-u4|16': {'4': 0}, 'science-u5|4': {'3': 0}, 'science-u5|6': {'5': 0},
  'science-u5|7': {'2': 0}, 'science-u5|10': {'5': 0}, 'science-u5|11': {'4': 0},
  'science-u6|3': {'4': 0}, 'science-u6|4': {'5': 0}, 'science-u6|5': {'1': 0},
  'science-u6|7': {'4': 0}, 'science-u6|8': {'2': 0}, 'science-u6|9': {'2': 0},
  'science-u7|1': {'4': 0}, 'science-u7|2': {'1': 0}, 'science-u7|4': {'4': 0},
  'science-u7|6': {'3': 'skater-graph'}, 'science-u7|7': {'5': 'skater-graph'}, 'science-u7|8': {'4': 0},
  'science-u7|9': {'4': 0}, 'science-u7|10': {'4': 0}, 'science-u7|11': {'5': 'skater-graph'},
  'science-u8|pre': {'9': 'skater-graph', '12': 0}, 'science-u8|1': {'3': 0}, 'science-u8|2': {'5': 0}};
function picturesCheck() { pictures_(false); }
function picturesFix() { pictures_(true); }
function pictures_(doIt) {
  var rows = quizzes_(), n = 0, bad = [], seen = {};
  rows.forEach(function (r) {
    var uid = UNIT_FILES[r[0]], pre = /pre-?test/i.test(r[1]), m = /(?:Lesson|Task|Day) (\d+)/.exec(r[1]), id = uid + '|' + (pre ? 'pre' : (m ? m[1] : '?')), P = PICTURES[id];
    if (!P) return; seen[id] = 1;
    try {
      var form = FormApp.openById(r[2]), items = form.getItems(FormApp.ItemType.IMAGE);
      Object.keys(P).forEach(function (k) {
        var hit = items.filter(function (it) { return new RegExp('^Picture for question ' + k + '(?!\\d)').test(it.getTitle()); });
        if (!hit.length) hit = items.filter(function (it) { var nx = form.getItems()[it.getIndex() + 1]; return !it.getTitle() && nx && nx.getTitle().indexOf(k + '. ') === 0; }); // a picture with no name
        if (!hit.length && !P[k]) { n++; return; } // already taken out
        if (hit.length !== 1) { bad.push(r[1] + ': question ' + k + ' has ' + hit.length + ' pictures'); return; }
        if (doIt) { if (P[k]) hit[0].asImageItem().setImage(UrlFetchApp.fetch(SITES[1] + 'kits/img/quiz/' + P[k] + '.png').getBlob()); else form.deleteItem(hit[0]); }
        n++;
      });
    } catch (e) { bad.push(r[1] + ': ' + e.message); }
  });
  Object.keys(PICTURES).forEach(function (k) { if (!seen[k]) bad.push('No quiz found for ' + k); });
  bad.forEach(function (b) { Logger.log('NEEDS A LOOK: ' + b); });
  Logger.log((doIt ? 'Fixed ' : 'Found ') + n + ' pictures. Problems: ' + bad.length + '.');
}

/* Lists your other quizzes from this school year that are not in the quiz folder, and shows any Spanish in them. Changes nothing. */
function otherQuizzes() {
  var inn = {}, it = DriveApp.searchFiles('mimeType = "application/vnd.google-apps.form" and "me" in owners and trashed = false and modifiedDate > "2026-08-01"'), n = 0;
  quizzes_().forEach(function (r) { inn[r[2]] = 1; });
  while (it.hasNext()) {
    var f = it.next(); if (inn[f.getId()]) continue; n++;
    var form = FormApp.openById(f.getId()), t = [form.getTitle(), form.getDescription()], es = 0, first = '';
    form.getItems().forEach(function (x) { t.push(x.getTitle(), x.getHelpText()); });
    t.forEach(function (x) { if (/[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\u00bf\u00a1]|\b(Prueba|Nombre|Escribe)\b/.test(x || '')) { es++; first = first || x; } });
    Logger.log(f.getName() + ' | made ' + f.getDateCreated().toDateString() + ' | answers in: ' + form.getResponses().length + ' | Spanish lines: ' + es + ' of ' + t.length + (first ? ' | ' + String(first).slice(0, 90) : '') + ' | ' + f.getId());
  }
  Logger.log('Other quizzes: ' + n);
}

/* ---------- scores for the Small Groups page ----------
   Saved in one private file in your own Google Drive. Quizzes with no answers in the last 60 days are dropped from it. */
var SCORES_FILE = 'Quiz scores for Small Groups (private)';
/* Math units by month and day, so this works again next year. A quiz counts from 10 days before its unit to 10 days after. */
var SCORE_DATES = [['Math Launch', '08-20', '08-31'], ['Math Unit 1', '08-31', '09-17'], ['Math MiniUnit Order of Operations', '09-18', '09-22'], ['Math Unit 2', '09-23', '10-23'], ['Math Unit 3', '10-26', '12-04'],
  ['Math Unit 4', '12-07', '01-15'], ['Math Unit 5', '01-20', '03-09'], ['Math Unit 6', '03-10', '04-06'], ['Math Unit 7', '04-07', '05-13'], ['Math MiniUnit Measurement', '04-20', '05-13'], ['Math Unit 8', '05-14', '06-10']];
function saveScores() {
  var now = new Date(), tz = Session.getScriptTimeZone(), hour = Number(Utilities.formatDate(now, tz, 'H')), day = Utilities.formatDate(now, tz, 'u');
  var file = scoresFile_(), D = file ? JSON.parse(file.getBlob().getDataAsString('UTF-8')) : { quizzes: {} };
  if (file && (day > 5 || hour < 7 || hour > 16)) return; // school hours only, after the first run
  var units = scoreUnits_(now), top = DriveApp.getFoldersByName(QUIZ_FOLDER), n = 0, bad = [];
  if (!top.hasNext()) throw new Error('Could not find the folder "' + QUIZ_FOLDER + '" in your Drive.');
  var dirs = top.next().getFolders();
  while (dirs.hasNext()) {
    var d = dirs.next(), unit = d.getName().replace(/\s*Quizzes\s*$/i, '').trim(); if (units.indexOf(unit) < 0) continue;
    var files = d.getFilesByType(MimeType.GOOGLE_FORMS);
    while (files.hasNext()) {
      var f = files.next(); if (f.isTrashed()) continue;
      try { var q = scoresOf_(f, unit, D.quizzes[f.getId()], tz); if (q) { D.quizzes[f.getId()] = q; n++; } } catch (e) { bad.push(f.getName() + ': ' + e.message); }
    }
  }
  Object.keys(D.quizzes).forEach(function (k) { if (now.getTime() - D.quizzes[k].last > 60 * 24 * 3600 * 1000) delete D.quizzes[k]; });
  D.updated = now.getTime(); D.day = Utilities.formatDate(now, tz, 'yyyy-MM-dd'); D.time = Utilities.formatDate(now, tz, 'MMM d, h:mm a');
  var text = JSON.stringify(D); if (file) file.setContent(text); else DriveApp.createFile(SCORES_FILE, text, 'application/json');
  bad.forEach(function (b) { Logger.log('NEEDS A LOOK: ' + b); });
  Logger.log('Units: ' + units.join(', ') + '. Quizzes with answers: ' + n + '. Problems: ' + bad.length + '.');
}
function scoresFile_() { var it = DriveApp.getFilesByName(SCORES_FILE); while (it.hasNext()) { var f = it.next(); if (!f.isTrashed()) return f; } return null; }
function scoreUnits_(now) {
  var n = function (s) { return Math.round((Date.UTC(2001, Number(s.slice(0, 2)) - 1, Number(s.slice(3))) - Date.UTC(2001, 0, 1)) / 864e5); }, t = n(Utilities.formatDate(now, Session.getScriptTimeZone(), 'MM-dd'));
  return SCORE_DATES.filter(function (u) { var a = n(u[1]) - 10, len = (n(u[2]) - n(u[1]) + 365) % 365 + 20; return (t - a + 730) % 365 <= len; }).map(function (u) { return u[0]; });
}
/* One quiz: every student's newest try, how many right, and which questions were missed. */
function scoresOf_(f, unit, old, tz) {
  var form = FormApp.openById(f.getId()), since = old ? form.getResponses(new Date(old.last + 1)) : form.getResponses();
  if (!since.length) return old || null;
  var qs = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).map(function (it) {
    var right = ''; it.asMultipleChoiceItem().getChoices().forEach(function (c) { if (c.isCorrectAnswer()) right = c.getValue(); });
    return { id: it.getId(), t: plain_(it.getTitle()), right: right };
  }).filter(function (q) { return q.right !== ''; });
  if (!qs.length) return null;
  var out = { unit: unit, title: f.getName(), qs: qs.map(function (q) { return q.t; }), last: old ? old.last : 0, who: old ? old.who : {} };
  since.forEach(function (r) {
    var got = {}, name = '', t = r.getTimestamp().getTime();
    r.getItemResponses().forEach(function (a) { var it = a.getItem(), v = a.getResponse(); if (!name && it.getType() === FormApp.ItemType.TEXT) name = String(v); else got[it.getId()] = v; });
    name = name.replace(/\s+/g, ' ').trim(); if (t > out.last) out.last = t; if (!name) return;
    var miss = []; qs.forEach(function (q, i) { if (got[q.id] !== q.right) miss.push(i + 1); });
    out.who[name.toLowerCase()] = { n: name, day: Utilities.formatDate(new Date(t), tz, 'yyyy-MM-dd'), am: Number(Utilities.formatDate(new Date(t), tz, 'H')) < 12, miss: miss };
  });
  return out;
}

function run_(doIt) {
  var start = new Date().getTime(), props = PropertiesService.getScriptProperties();
  var synced = JSON.parse(props.getProperty('synced') || '{}'), all = props.getProperty('all') === '1';
  var rows = quizzes_();
  var kits = {}, todo = [], problems = [];
  rows.forEach(function (r) {
    var uid = UNIT_FILES[r[0]]; if (!uid) { problems.push('Unit not known: ' + r[1]); return; }
    if (!kits[uid]) kits[uid] = kit_(uid);
    var pre = /pre-?test/i.test(r[1]), m = /(?:Lesson|Task|Day) (\d+)/.exec(r[1]);
    var list = pre ? kits[uid].pretest : (m ? kits[uid].quiz[m[1]] : null), id = uid + '|' + (pre ? 'pre' : (m ? m[1] : '?'));
    if (!list) { problems.push('Not on the website: ' + r[1]); return; }
    var h = hash_(list);
    if (synced[id] === h || (!all && !synced[id] && CHECKED[id] === h)) return;
    todo.push({ id: id, h: h, title: String(r[1]), fid: r[2], list: list.filter(formable_) });
  });
  Logger.log('Quizzes: ' + rows.length + '. Changed on the website since the last sync: ' + todo.length + '.');
  var fixed = 0, stopped = false;
  for (var i = 0; i < todo.length; i++) {
    if (new Date().getTime() - start > 4.3 * 60 * 1000) { stopped = true; break; }
    var T = todo[i], res;
    try { res = one_(T, doIt); } catch (e) { problems.push(T.title + ': ' + e.message); continue; }
    if (res.problem) { problems.push(T.title + ': ' + res.problem); continue; }
    fixed += res.n;
    Logger.log((doIt ? 'Synced: ' : 'Different: ') + T.title + ' (' + res.n + (res.n === 1 ? ' question' : ' questions') + ')' + (res.notes.length ? '\n    ' + res.notes.join('\n    ') : ''));
    if (doIt) { synced[T.id] = T.h; props.setProperty('synced', JSON.stringify(synced)); }
  }
  problems.forEach(function (p) { Logger.log('NEEDS A LOOK: ' + p); });
  if (stopped) { Logger.log('Not finished yet. Click Run again.'); return; }
  if (doIt) props.deleteProperty('all');
  Logger.log('ALL DONE. Questions ' + (doIt ? 'updated: ' : 'that are different: ') + fixed + '. Problems: ' + problems.length + '.');
}

/* Every quiz in the quiz folder in Drive: [unit, quiz name, id]. Each unit has its own folder, like "Math Unit 2 Quizzes". */
function quizzes_() {
  var top = DriveApp.getFoldersByName(QUIZ_FOLDER), out = [];
  if (!top.hasNext()) throw new Error('Could not find the folder "' + QUIZ_FOLDER + '" in your Drive.');
  var units = top.next().getFolders();
  while (units.hasNext()) {
    var d = units.next(), unit = d.getName().replace(/\s*Quizzes\s*$/i, '').trim(), files = d.getFilesByType(MimeType.GOOGLE_FORMS);
    while (files.hasNext()) { var f = files.next(); if (!f.isTrashed()) out.push([unit, f.getName(), f.getId()]); }
  }
  return out.sort(function (a, b) { return a[1] < b[1] ? -1 : 1; });
}

/* One quiz. The website's questions and the Form's questions are in the same order. */
function one_(T, doIt) {
  var form = FormApp.openById(T.fid), notes = [], n = 0;
  var items = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).filter(function (x) { return /^\s*\d+\./.test(x.getTitle()); });
  if (items.length !== T.list.length) return { problem: 'the Form has ' + items.length + ' questions and the website has ' + T.list.length + '. Nothing was changed.' };
  var spots = [];
  items.forEach(function (it, i) {
    var q = T.list[i], mc = it.asMultipleChoiceItem(), ch = mc.getChoices(), old = null, vals = [];
    ch.forEach(function (c) { vals.push(c.getValue()); if (c.isCorrectAnswer()) old = c.getValue(); });
    var right = plain_(q.choices ? q.choices[q.answer] : q.answer), title = (i + 1) + '. ' + plain_(q.q) + (q.unit ? ' (' + q.unit + ')' : '');
    var badTitle = norm_(it.getTitle()) !== norm_(title), badRight = old === null || norm_(old) !== norm_(right);
    var want = q.choices ? q.choices.map(plain_) : null;
    var badList = !!want && want.map(norm_).sort().join('|') !== vals.map(norm_).sort().join('|');
    var at = vals.map(norm_).indexOf(norm_(right));
    if (badTitle || badRight || badList) {
      n++;
      if (badRight) notes.push('Question ' + (i + 1) + ': right answer ' + old + ' -> ' + right);
      if (badTitle) notes.push('Question ' + (i + 1) + ': words updated');
      if (badTitle && q.fig) notes.push('Question ' + (i + 1) + ' has a picture. Open the quiz and check that it still fits.');
    }
    if (badRight || badList) {
      var wrong = want ? want.filter(function (x, k) { return k !== q.answer; }) : wrongs_(q, right, vals, Math.max(3, vals.length));
      at = spot_(spots, wrong.length + 1); wrong = shuffle_(wrong); wrong.splice(at, 0, right);
      if (doIt) mc.setChoices(wrong.map(function (x) { return mc.createChoice(x, x === right); }));
    } else if (spots.length > 1 && at === spots[spots.length - 1] && at === spots[spots.length - 2]) {
      at = spot_(spots, vals.length); var others = vals.filter(function (x) { return x !== old; }); others.splice(at, 0, old);
      n++; notes.push('Question ' + (i + 1) + ': right answer moved to a new spot (it was the same spot 3 times in a row)');
      if (doIt) mc.setChoices(others.map(function (x) { return mc.createChoice(x, x === old); }));
    }
    if (doIt && badTitle) it.setTitle(title);
    if (doIt && (badTitle || badRight || badList) && q.why) mc.setFeedbackForIncorrect(FormApp.createFeedback().setText(plain_(q.why)).build());
    spots.push(at);
  });
  return { n: n, notes: notes };
}

/* The least used spot so far, never the same spot 3 times in a row. */
function spot_(spots, size) {
  var best = [], low = 1e9, k = spots.length;
  for (var s = 0; s < size; s++) {
    if (k > 1 && spots[k - 1] === s && spots[k - 2] === s) continue;
    var c = spots.filter(function (x) { return x === s; }).length;
    if (c < low) { low = c; best = [s]; } else if (c === low) best.push(s);
  }
  return best[Math.floor(Math.random() * best.length)];
}

/* Wrong choices: the ones already there, then common mistakes from the website, then near numbers. */
function wrongs_(q, right, have, size) {
  var out = [], rv = val_(right);
  var add = function (x) {
    x = plain_(x); var v = val_(x);
    if (!x || out.length >= size - 1 || norm_(x) === norm_(right) || (v !== null && rv !== null && Math.abs(v - rv) < 1e-9)) return;
    if (out.some(function (y) { var w = val_(y); return norm_(y) === norm_(x) || (v !== null && w !== null && Math.abs(v - w) < 1e-9); })) return;
    out.push(x);
  };
  Object.keys(q.miss || {}).slice(0, 2).forEach(add); have.forEach(add); Object.keys(q.miss || {}).forEach(add);
  for (var k = 1; k < 12 && out.length < size - 1; k++) {
    var m = /^(\d+)\/(\d+)$/.exec(right), x = /^(\d+) (\d+\/\d+)$/.exec(right);
    if (m) add((Number(m[1]) + k) + '/' + m[2]); else if (x) add((Number(x[1]) + k) + ' ' + x[2]); else if (rv !== null) add(String(Math.round((rv + k * (rv % 1 ? 0.1 : 1)) * 1000) / 1000)); else break;
  }
  if (out.length < size - 1) throw new Error('could not make enough wrong choices for "' + right + '"');
  return out;
}

function formable_(q) { return !(q.type === 'text' || (!q.choices && q.answer === undefined)); }
function kit_(uid) {
  for (var i = 0; i < SITES.length; i++) {
    try {
      var r = UrlFetchApp.fetch(SITES[i] + 'kits/data/' + uid + '.js', { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) continue;
      var s = r.getContentText('UTF-8'), a = s.indexOf('window.KitData["'), b = s.indexOf('] = ', a);
      return JSON.parse(s.slice(b + 4).trim().replace(/;\s*$/, ''));
    } catch (e) {}
  }
  throw new Error('Could not read the website (' + uid + '). Wait a few minutes and run again.');
}
function hash_(list) {
  var s = JSON.stringify(list.map(function (q) { return [q.q, q.answer === undefined ? null : q.answer, q.choices || null, q.unit || null, q.type || null]; })), a = 5381, b = 52711;
  for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = (a * 33 + c) % 4294967296; b = (b * 31 + c) % 4294967296; }
  return a.toString(36) + b.toString(36);
}
function plain_(s) {
  return String(s === undefined || s === null ? '' : s).replace(/(\d)?\s*<span class="fx"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, function (m, w, a, b) { return (w ? w + ' ' : ' ') + a + '/' + b; })
    .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/\s+([.?!,])/g, '$1').trim();
}
function norm_(s) { return plain_(s).toLowerCase().replace(/^\s*\d+\.\s/, '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, '').replace(/(\d),(\d{3})/g, '$1$2').replace(/[.]+$/, ''); }
function val_(s) {
  s = plain_(s).replace(/[,$]/g, ''); var m = /^(\d+)\s+(\d+)\/(\d+)$/.exec(s); if (m) return Number(m[1]) + m[2] / m[3];
  m = /^(\d+)\/(\d+)$/.exec(s); if (m) return m[1] / m[2]; return /^-?\d*\.?\d+$/.test(s) ? Number(s) : null;
}
function shuffle_(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
