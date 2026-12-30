/* Morning Escapes: the game.  (c) 2026 Alexis Tesnar. All rights reserved.
   Five rooms, then a chase. In each room: four things to search, a power box (match the wires, or sort the cards), and something hiding in the dark.
   Escaping takes at least 20 minutes of real work: the chase keeps going until then (idle time does not count).
   Every one opens with a short review card, then a problem.
   A right answer gives one number of the door code. No skipping: no Next button, no arrow keys, and nothing in the link.
   1st miss: the mistake is named, then a wait, then the same problem (choices mixed).
   2nd miss: the review card again, then a NEW problem of the same kind. The answer is never shown. */
(function () {
  'use strict';
  var ART = window.EscapeArt, UM = window.UnitMath, NOTE = window.ESCAPE_DATA.note, ID = document.body.dataset.escape, T = window.ESCAPE_DATA.list[ID], KEY = 'escape-' + ID, READ = 8, MIN = 20 * 60000, CHASE = 6;
  var HUNT = !!T.hunt, THINGS = window.ESCAPE_DATA.things;
  var $ = function (s) { return document.querySelector(s); }, ri = function (a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; };
  var shuf = function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = ri(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; };
  var store = { get: function () { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }, set: function (v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} } };
  var FAST = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]test=1/.test(location.search), SEC = FAST ? 12 : 1000;
  var S = null, open = null;
  document.documentElement.style.setProperty('--acc', T.color); document.title = T.title;
  var send = function (f) { try { if (window.ArcadeSend) f(window.ArcadeSend); } catch (e) {} };

  /* ---------- sound: soft, never loud ---------- */
  var ac = null, pad = null, snd = true; try { snd = localStorage.getItem('escape-sound') !== 'off'; } catch (e) {}
  function audio() { if (!snd) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } return ac; }
  function tone(f, at, len, vol, type) { var a = audio(); if (!a) return; var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + len + .05); }
  var SND = { tap: function () { tone(520, 0, .07, .04); }, yes: function () { [523, 659, 784].forEach(function (f, i) { tone(f, i * .09, .35, .07); }); }, no: function () { tone(196, 0, .3, .07, 'triangle'); tone(165, .14, .4, .06, 'triangle'); },
    door: function () { tone(98, 0, .7, .09, 'triangle'); tone(131, .2, .6, .07, 'triangle'); [392, 523, 659, 784].forEach(function (f, i) { tone(f, .45 + i * .11, .5, .06); }); }, win: function () { [392, 523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .14, .8, .07); }); }, boo: function () { tone(88, 0, 1.3, .06); tone(93, .1, 1.2, .05); } };
  function ambient(on) { var a = on ? audio() : ac; if (pad) { try { pad.g.gain.linearRampToValueAtTime(0, ac.currentTime + .6); pad.o.forEach(function (o) { o.stop(ac.currentTime + .7); }); } catch (e) {} pad = null; } if (!on || !a) return;
    var g = a.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(.022, a.currentTime + 3); g.connect(a.destination); pad = { g: g, o: [110, 164.8, 220.6].map(function (f) { var o = a.createOscillator(); o.frequency.value = f; o.connect(g); o.start(); return o; }) }; }
  function say(txt) { try { var u = new SpeechSynthesisUtterance(txt.replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g, ' $1 over $2 ').replace(/<[^>]+>/g, ' ').replace(/(\d) (\d+)\/(\d+)/g, '$1 and $2 over $3').replace(/(\d+)\/(\d+)/g, '$1 over $2').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/→/g, ', then ').replace(/= \?/g, 'equals what?')); u.lang = 'en-US'; u.rate = .92; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }

  /* ---------- answer spots: the right one never sits in one place 3 times in a row, and every place is used evenly ---------- */
  function deal(all, right) { var o = shuf(all), n = o.length, sp = S.spots, l = sp.length, ok = [], i;
    for (i = 0; i < n; i++) if (!(l > 1 && sp[l - 1] === i && sp[l - 2] === i)) ok.push(i);
    var use = function (x) { return sp.slice(-n * 3).filter(function (y) { return y === x; }).length; }, min = Math.min.apply(null, ok.map(use)), best = ok.filter(function (x) { return use(x) === min; }), at = best[ri(0, best.length - 1)], k = o.indexOf(right);
    o[k] = o[at]; o[at] = right; sp.push(at); S.spots = sp.slice(-30); return o; }

  /* ---------- the plan for one room ---------- */
  var GONE = [], SPOTS = [[115, 150], [310, 130], [345, 215], [55, 235], [130, 300], [225, 265], [330, 330], [60, 390], [185, 400], [300, 450], [95, 490], [390, 500], [620, 130], [700, 90], [810, 160], [900, 215], [640, 240], [745, 270], [860, 320], [625, 350], [735, 400], [900, 420], [655, 470], [560, 500], [835, 490]];
  /* escape room: got = 1 when the number is found.  scavenger hunt: got = 1 when the riddle is unlocked, 2 when the thing is found */
  function has(p, i) { return HUNT ? p.got[i] === 2 : !!p.got[i]; }
  function count(p) { return [0, 1, 2, 3].filter(function (i) { return has(p, i); }).length; }
  function plan(n) { var r = T.rooms[n], sy = shuf(ART.symbols).slice(0, 4), dg;
    do { dg = shuf([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4); } while (r.lock === 'oddeven' && dg.filter(function (d) { return d % 2; }).length !== 2);
    var kinds = r.math ? shuf(r.math) : shuf([Object.keys(r.cards)[0], Object.keys(r.cards)[0], Object.keys(r.cards)[1], Object.keys(r.cards)[1]]);
    var tg = null, objs = null; if (HUNT) { var no = S && S.gone || [], pool = shuf(Object.keys(THINGS).filter(function (x) { return no.indexOf(x) < 0 && !(x === 'mirror' && r.scene === 'mirrors'); })); tg = pool.slice(0, 4); if (S) S.gone = no.concat(tg); else GONE = tg;
      var sp = shuf(SPOTS); objs = shuf(tg.concat(shuf(pool.slice(4).concat(no)).slice(0, 10))).map(function (x, i) { return [x, sp[i][0] + ri(-7, 7), sp[i][1] + ri(-7, 7), ri(-22, 22), ri(86, 108) / 100]; }); }
    return { tg: tg, objs: objs, n: n, sy: sy, dg: dg, ord: shuf([0, 1, 2, 3]), kinds: kinds, power: 0, hunted: 0, star: ri(0, 5), got: [0, 0, 0, 0], q: [null, null, null, null], seen: {}, told: 0 }; }
  function fresh() { S = null; S = { v: 2, room: plan(0), gone: GONE, used: [], stars: 0, fin: null, items: 0, right: 0, first: 0, again: 0, ms: 0, spots: [], work: {}, done: 0, bonus: 0, scare: 0, start: Date.now() }; save(); }
  function save() { store.set(S); }
  function code() { var p = S.room, k = T.rooms[p.n].lock, d = p.dg.slice(); var seq = p.ord.map(function (i) { return p.dg[i]; });
    if (k === 'match') return seq; if (k === 'mirror') return seq.reverse(); if (k === 'up') return seq.map(function (x) { return x + 1; }); d.sort(function (a, b) { return b - a; }); if (k === 'sort') return d;
    d.reverse(); return d.filter(function (x) { return x % 2; }).concat(d.filter(function (x) { return !(x % 2); })); }
  var CLUE = { match: 'Type the number for each symbol in this order.', mirror: 'This lock is a mirror. Read the symbols from <b>right to left</b>. Type their numbers.', up: 'The dials are stuck one short. <b>Add 1</b> to each number. Then type them in this order.',
    sort: 'Type your four numbers from <b>greatest to least</b>.', oddeven: 'Type the <b>odd</b> numbers first, from least to greatest. Then type the <b>even</b> numbers, from least to greatest.' };

  /* ---------- questions ---------- */
  function mathQ(k, not) { var q, t = 0; do { q = UM.skill(k[0], k[1], k[2]); t++; } while (t < 40 && not && (q.q === not.q || UM.same(q.a, not.a)));
    return { t: 'm', k: k, q: q.q, a: q.a, d: q.d, h: q.h, why: q.why, mode: k[1] === 'est' ? 'pick' : 'type', miss: 0 }; }
  function sciQ(c, not) { var p = S, all = T.rooms.filter(function (r) { return r.cards && r.cards[c]; })[0].sci.filter(function (q) { return q.c === c; }), left = all.filter(function (q) { return p.used.indexOf(q.q) < 0; });
    if (!left.length) { p.used = p.used.filter(function (x) { return !all.some(function (q) { return q.q === x; }); }); left = all.filter(function (q) { return !not || q.q !== not.q; }); }
    var q = left[ri(0, left.length - 1)]; p.used.push(q.q); return { t: 's', k: c, q: q.q, a: q.a, d: q.d, h: q.h, mode: 'pick', miss: 0 }; }
  function newQ(kind, not) { return Array.isArray(kind) ? mathQ(kind, not) : sciQ(kind, not); }
  function topic(q) { if (q.t === 's') return (T.rooms.filter(function (r) { return r.cards && r.cards[q.k]; })[0].cards[q.k] || [''])[0]; return UM.unit(q.k[0]).skills.filter(function (s) { return s.id === q.k[1]; })[0].name; }
  /* a note names the mistake. Any sentence that says the answer is left out. */
  function hush(s, q) { var esc = String(q.a).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), re = new RegExp('(^|[^0-9a-z./,])' + esc + '(?![0-9a-z/]|[.,]\\d)', 'i'); return String(s || '').split(/(?<=[.!?]) (?=[A-Z0-9“])/).filter(function (x) { return !re.test(x) || re.test(q.q); }).join(' '); }

  /* ---------- the room on screen ---------- */
  var X = [125, 310, 650, 835];
  function draw() { var p = S.room, r = T.rooms[p.n], all = count(p) === 4 && p.power;
    $('#where').innerHTML = '<span class="map">' + T.rooms.map(function (x, i) { return '<i class="' + (i < p.n ? 'on' : i === p.n ? 'now' : '') + '"></i>'; }).join('') + '<i></i>&nbsp;' + (HUNT ? 'Place ' : 'Room ') + (p.n + 1) + ': ' + r.name + '</span>';
    var s = '<svg viewBox="0 0 960 540" role="group" aria-label="' + r.name + '">' + ART.defs + ART.scene(r.scene);
    s += '<g class="hot doorgo' + (all ? '' : ' done') + '" id="door" tabindex="' + (all ? 0 : -1) + '" role="button" aria-label="' + (all ? 'The way out' : 'The way out. It is locked.') + '">' + ART.door(ID) + '<rect class="ring" x="398" y="150" width="164" height="296" rx="18"/>' + (all ? '<circle class="spark" cx="480" cy="196" r="15" fill="#fff3c4"/>' : '') + '</g>';
    if (HUNT && !all) { var st = [null, [345, 424, .42], [628, 432, .62], [610, 470, .98]][count(p)]; if (st) s += '<g class="stalk" transform="translate(' + st[0] + ' ' + st[1] + ') scale(' + st[2] + ')"><g class="dim">' + ART.prop('ringmaster') + '</g><circle class="eye" cx="-7" cy="-160" r="4" fill="#ff3b52"/><circle class="eye" cx="7" cy="-160" r="4" fill="#ff3b52"/><circle cx="0" cy="-160" r="26" fill="#ff3b52" opacity=".16"/></g>'; }
    if (HUNT) p.objs.forEach(function (o, k) { s += '<g class="hot obj" data-o="' + k + '" tabindex="0" role="button" aria-label="Hidden thing ' + (k + 1) + '" transform="translate(' + o[1] + ' ' + o[2] + ')"><circle r="34" fill="transparent"/><g transform="rotate(' + o[3] + ') scale(' + o[4] + ')">' + ART.thing(o[0]) + '</g></g>'; });
    (r.props || []).forEach(function (n, i) { s += '<g class="hot' + (p.got[i] ? ' done' : '') + '" data-i="' + i + '" tabindex="' + (p.got[i] ? -1 : 0) + '" role="button" aria-label="' + (p.got[i] ? 'Searched' : 'Search here') + '" transform="translate(' + X[i] + ' 462)"><ellipse cx="0" cy="0" rx="74" ry="11" fill="rgba(0,0,0,.38)"/>' + ART.prop(n) + '<rect class="ring" x="-86" y="-216" width="172" height="224" rx="18"/>' +
      (p.got[i] ? '<g class="found" transform="translate(0 -236)"><circle r="25" fill="' + T.color + '" stroke="#17110a" stroke-width="3"/>' + ART.symbolG(p.sy[i]) + '</g>' : '<path class="spark" d="M0 -254 l5 13 l13 5 l-13 5 l-5 13 l-5 -13 l-13 -5 l13 -5z" fill="#fff3c4"/>') + '</g>'; });
    s += '<g class="hot fuse ' + (p.power ? 'on done' : 'off') + '" id="fuse" tabindex="' + (p.power ? -1 : 0) + '" role="button" aria-label="The ' + T.box + (p.power ? '. The power is on.' : '. The power is off.') + '" transform="translate(216 150)">' + ART.box(p.power) + '<rect class="ring" x="-46" y="-56" width="92" height="112" rx="12"/><path class="spark" d="M0 -72 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4z" fill="#fff3c4"/></g>';
    if (p.star >= 0) s += '<g class="hot star" id="star" tabindex="0" role="button" aria-label="Something shiny" transform="translate(' + STARS[p.star] + ')"><circle r="20" fill="transparent"/><path d="M0 -11 L3 -4 L11 -3 L5 2 L7 10 L0 6 L-7 10 L-5 2 L-11 -3 L-3 -4z" fill="#ffd75e"/></g>';
    s += '</svg><div class="dark"></div><div class="lurk" id="lurk"><i></i><i></i></div><div class="say" id="say">' + (HUNT ? (all ? 'You found everything here. Go out the gate!' : count(p) === 4 ? 'You found all four things. Now fix the ' + T.box + ' on the wall.' : p.got.indexOf(1) >= 0 ? 'Read your riddle. Find that thing and tap it.' : 'Unlock a riddle below. Then hunt for the thing it is about.') : (all ? 'You have the numbers and the power. Open the door!' : p.got.every(Boolean) ? 'You have the numbers. Now fix the ' + T.box + ' on the wall.' : p.power ? 'The power is on. Search for more numbers.' : 'Search four things. Fix the ' + T.box + '. Look for a hidden star.')) + '</div>';
    $('#stage').innerHTML = s; mood();
    $('#tray').innerHTML = (HUNT ? '<div class="clues">' + p.tg.map(function (x, i) { return p.got[i] === 2 ? '<div class="clu ok"><svg viewBox="-36 -40 72 80" width="46" height="50">' + ART.defs + ART.thing(x) + '</svg><span>Found it!</span></div>' : p.got[i] ? '<div class="clu open"><b>Riddle ' + (i + 1) + '</b>' + THINGS[x] + '</div>' : '<button type="button" class="clu" data-c="' + i + '"><b>Riddle ' + (i + 1) + '</b>Locked. Solve a problem.</button>'; }).join('') + '</div>' : '') + (HUNT ? [] : p.sy).map(function (y, i) { return '<div class="slot' + (p.got[i] ? ' on' : '') + '">' + (p.got[i] ? ART.symbol(y, 30) + '<span>' + p.dg[i] + '</span>' : '?') + '</div>'; }).join('') + batt() + '<b style="color:var(--acc)" title="Hidden stars">★ ' + S.stars + '</b>' + '<div class="items">' + T.item.slice(0, S.items).map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'; if (HUNT) cluesOn(); }
  var STARS = ['60 76', '905 96', '600 52', '222 512', '742 516', '400 100'], hunting = false;
  function batt() { var n = 5 - Math.min(5, S.scare); return '<div class="batt' + (n < 3 ? ' low' : '') + '" title="Flashlight battery" aria-label="Flashlight battery ' + n + ' of 5">' + [1, 2, 3, 4, 5].map(function (i) { return '<b class="' + (i <= n ? 'on' : '') + '"></b>'; }).join('') + '</div>'; }
  /* one quick scare in Places 2 and 4 (never with the lights on) */
  function scareNow() { if (document.body.classList.contains('bright') || !$('#over').hidden) return; var d = document.createElement('div'); d.className = 'boo'; d.innerHTML = ART.face() + '<b>FOUND YOU</b>'; document.body.appendChild(d); tone(70, 0, 1, .12, 'triangle'); tone(74, 0, 1, .1, 'triangle'); tone(622, 0, .5, .03); tone(659, 0, .5, .03); setTimeout(function () { d.remove(); }, FAST ? 500 : 1100); }
  /* a slow heartbeat when the flashlight is almost dead, and a sad music box in the carnival */
  setInterval(function () { if (!S || S.done || !snd || !ac || document.hidden || S.scare < 3 || document.body.classList.contains('bright')) return; tone(62, 0, .18, .09); tone(52, .22, .22, .07); }, 1300);
  var tune = [440, 523, 659, 0, 622, 523, 440, 523, 659, 0, 698, 659, 440, 523, 587, 0, 523, 494, 440, 415, 440, 0, 0, 0], beat = 0; if (HUNT) setInterval(function () { if (!pad || !snd || document.hidden || !S || S.done) return; var f = tune[beat++ % tune.length]; if (f) tone(f * (1 + (Math.random() - .5) * .012), 0, 1.1, .02); }, 620);
  function cluesOn() { Array.prototype.forEach.call(document.querySelectorAll('[data-c]'), function (b) { b.onclick = function () { if (!hunting && !frozen) search(+b.dataset.c); }; }); }
  var frozen = false;
  function mood() { $('#stage').style.setProperty('--dk', ((HUNT ? .7 : .56) + Math.min(5, S.scare) * .07).toFixed(2)); }
  /* something is in the room: find its eyes with the flashlight 4 times and it runs away */
  function hunt() { var l = $('#lurk'), n = 0, t = 0; if (!l) return; hunting = true; S.room.hunted = 1; save(); SND.boo(); var left = function () { return n >= 4 ? '' : ' ' + (4 - n) + ' more!'; };
    var move = function () { l.style.left = ri(4, 84) + '%'; l.style.top = ri(8, 74) + '%'; clearTimeout(t); t = setTimeout(move, FAST ? 400 : 2600); };
    l.className = 'lurk on hunt'; l.setAttribute('role', 'button'); l.tabIndex = 0; l.setAttribute('aria-label', 'Shine your light on it'); $('#say').textContent = T.shadow + ' Shine your light on its eyes! 4 times.'; move();
    var zap = function (e) { if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); e.stopPropagation(); if (!hunting) return; n++; tone(300 + n * 90, 0, .2, .07); if (n < 4) { $('#say').textContent = 'Got it!' + left(); move(); return; }
      clearTimeout(t); hunting = false; l.className = 'lurk'; S.scare = Math.max(0, S.scare - 1); save(); SND.yes(); draw(); $('#say').textContent = 'It ran away. Your flashlight got brighter. Keep searching!'; };
    l.addEventListener('pointerdown', zap); l.addEventListener('keydown', zap); }

  /* ---------- cards ---------- */
  function card(html, wide) { var o = $('#over'); o.innerHTML = '<div class="card' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true">' + html + '</div>'; o.hidden = false; o.scrollTop = 0; $('#wrap').inert = true; return o; }
  function close() { $('#over').hidden = true; $('#over').innerHTML = ''; $('#wrap').inert = false; open = null; try { speechSynthesis.cancel(); } catch (e) {} }
  function wait(btn, secs, label, then) { btn.disabled = true; (function tick() { if (!btn.isConnected) return; if (secs > 0) { btn.textContent = label + ' (' + secs + ')'; secs--; setTimeout(tick, SEC); return; } btn.disabled = false; btn.textContent = label; btn.focus({ preventScroll: true }); if (then) then(); })(); }
  function review(q, title, label, then) { var h = '<div class="eyebrow">' + title + '</div><h2>' + topic(q) + '</h2>', txt;
    if (q.t === 'm') { var full = UM.skill(q.k[0], q.k[1], q.k[2]), t = 0; while (t++ < 60 && (UM.same(full.a, q.a) || full.q === q.q)) full = UM.skill(q.k[0], q.k[1], q.k[2]);
      txt = NOTE[q.k[0] + '.' + q.k[1]]; h += '<div class="note">' + UM.html(txt) + '</div><div class="note ex"><small>Example with other numbers</small>' + UM.html(full.q) + '<br>' + UM.html(full.e) + '</div>'; txt += ' For example: ' + full.q + ' ' + full.e; }
    else { var c = T.rooms.filter(function (r) { return r.cards && r.cards[q.k]; })[0].cards[q.k]; txt = c[1]; h += '<div class="note">' + c[1] + '</div>'; }
    card(h + '<div class="row"><button class="btn go" id="rvGo" type="button"></button><button class="btn" id="rvSay" type="button">🔊 Read it to me</button></div>');
    $('#rvSay').onclick = function () { say(txt); }; wait($('#rvGo'), READ, label); $('#rvGo').onclick = then; }

  /* ---------- searching one object ---------- */
  function search(i) { var p = S.room; if (p.got[i]) return; SND.tap(); open = i; var q = p.q[i] || (p.q[i] = newQ(p.kinds[i])), id = Array.isArray(q.k) ? q.k.join('.') : q.k; save();
    if (!p.seen[id]) review(q, 'Review first', 'I read it. Show me the problem', function () { p.seen[id] = 1; save(); ask(i); }); else ask(i); }
  function pic(i) { return HUNT ? '' : '<svg class="pic" viewBox="-95 -222 190 232" aria-hidden="true">' + ART.defs + ART.prop(T.rooms[S.room.n].props[i]) + '</svg>'; }
  function askBox(q, head, img, onRight, onNew, stepBack) {
    var typed = q.mode === 'type', frac = typed && (/\//.test(q.a) || /\//.test(q.q)), two = q.t === 'm';
    card('<div class="eyebrow">' + head + '</div>' + (img || '') + '<div class="q ' + (q.t === 's' ? 'sci' : '') + '">' + (q.t === 'm' ? UM.html(q.q) : q.q) + '</div>' +
      (typed ? '<div class="typed"><div class="l"><input class="ans" id="ans" inputmode="none" autocomplete="off" spellcheck="false" maxlength="9" aria-label="Your answer"><div class="tip">' + (frac ? 'Type a whole number, a fraction like 4/11, or a mixed number like 7 4/11.' : 'Type a number. Use scratch paper.') + '</div><button class="btn go" id="chk" type="button">Try it</button></div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button type="button" data-k="' + n + '">' + n + '</button>'; }).join('') + (frac ? '<button type="button" data-k="/" aria-label="fraction bar">/</button><button type="button" data-k="0">0</button><button type="button" data-k="del" aria-label="Erase">⌫</button><button type="button" class="w" data-k=" ">space (for mixed numbers)</button>' : '<button type="button" data-k="C" aria-label="Clear">C</button><button type="button" data-k="0">0</button><button type="button" data-k="del" aria-label="Erase">⌫</button>') + '</div></div>' : '<div class="ch' + (two ? ' two' : '') + '" id="ch"></div>') +
      '<div id="fb"></div><div class="row"><button class="btn" id="sayQ" type="button">🔊 Read it to me</button><button class="btn" id="hint" type="button">Hint</button>' + (stepBack ? '<button class="btn" id="back" type="button">Step back</button>' : '') + '</div>');
    var fb = $('#fb'), busy = false;
    $('#sayQ').onclick = function () { say(q.q); }; $('#hint').onclick = function () { if (!busy) fb.innerHTML = '<div class="fb ok">' + UM.html(hush(q.h, q) || 'Go one step at a time.') + '</div>'; }; if (stepBack) $('#back').onclick = function () { close(); draw(); };
    function lay() { if (typed) { $('#ans').value = ''; $('#ans').disabled = false; $('#chk').disabled = false; if (window.matchMedia('(pointer:fine)').matches) $('#ans').focus({ preventScroll: true }); return; }
      $('#ch').innerHTML = deal([q.a].concat(q.d), q.a).map(function (c) { return '<button type="button">' + (q.t === 'm' ? UM.html(c) : c) + '</button>'; }).join('');
      Array.prototype.forEach.call($('#ch').children, function (b) { b.onclick = function () { if (!busy) check(b); }; }); save(); }
    function check(b) { var given, ok; if (typed) { given = $('#ans').value.trim().replace(/\s+/g, ' '); if (!given) return; if (UM.val(given) === null) { fb.innerHTML = '<div class="fb">I can’t read that number. Check how you typed it.</div>'; return; } ok = UM.same(given, q.a);
        if (ok && q.k && q.k[1] === 'mixed') { var need = / as a mixed number/.test(q.q) ? 'mixed' : 'one'; if (need === 'mixed' ? !/ /.test(given) : !/^\d+\/\d+$/.test(given)) { fb.innerHTML = '<div class="fb ok">That is the right size. Now write it the way the problem asks: ' + (need === 'mixed' ? 'a whole number, a space, and a fraction.' : 'one fraction, with no whole number in front.') + '</div>'; return; } } }
      else { given = b.textContent; ok = b.innerHTML === tmp(q.t === 'm' ? UM.html(q.a) : q.a); if (ok) b.classList.add('yes'); else b.classList.add('no'); }
      busy = true; send(function (A) { A.answer(ok); }); var w = S.work[topic(q)] = S.work[topic(q)] || [0, 0];
      if (ok) { S.right++; w[0]++; if (!q.miss && !q.re) S.first++; S.scare = Math.max(0, S.scare - 1); save(); SND.yes(); onRight(); return; }
      SND.no(); q.miss++; w[1]++; S.again++; S.scare = Math.min(5, S.scare + 1); save(); $('.card').classList.add('shake'); setTimeout(function () { var c = $('.card'); if (c) c.classList.remove('shake'); }, 450);
      if (typed) { $('#ans').disabled = true; $('#chk').disabled = true; } else Array.prototype.forEach.call($('#ch').children, function (x) { x.disabled = true; });
      var why = ''; if (q.why) for (var k in q.why) if (typed ? UM.same(k, given) : UM.html(k) === UM.html(given) || k === given) why = hush([].concat(q.why[k])[0], q);
      if (q.miss < 2) { fb.innerHTML = '<div class="fb"><b>Not yet.</b>' + UM.html(why || 'Go back and check your work.') + ' ' + UM.html(hush(q.h, q)) + '<div class="row"><button class="btn go" id="re" type="button"></button></div></div>'; wait($('#re'), 6, 'Try again'); $('#re').onclick = function () { fb.innerHTML = ''; busy = false; lay(); }; }
      else { fb.innerHTML = '<div class="fb"><b>Not yet.</b>' + UM.html(why || 'This one is tricky.') + ' Let’s look at the review card. Then you get a new problem.<div class="row"><button class="btn go" id="re" type="button"></button></div></div>'; wait($('#re'), 3, 'Show me the review card'); $('#re').onclick = function () { review(q, 'Review again', 'I read it. Give me a new problem', onNew); }; }
      missed(); var r = $('#re'); if (r) r.scrollIntoView({ block: 'nearest' }); }
    if (typed) { var inp = $('#ans'); $('#chk').onclick = function () { if (!busy) check(); }; inp.oninput = function () { inp.value = inp.value.replace(/[^0-9\/ ,.]/g, ''); }; inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); if (!busy) check(); } };
      Array.prototype.forEach.call(document.querySelectorAll('.keys button'), function (b) { b.onclick = function () { if (busy) return; var k = b.dataset.k; if (k === 'del') inp.value = inp.value.slice(0, -1); else if (k === 'C') inp.value = ''; else if (inp.value.length < 9) inp.value += k; SND.tap(); }; }); }
    lay(); }
  function tmp(h) { var d = document.createElement('div'); d.innerHTML = h; return d.innerHTML; }
  function ask(i) { var p = S.room, q = p.q[i];
    askBox(q, T.rooms[p.n].topic, pic(i), function () { p.got[i] = 1; p.q[i] = null; save(); if (HUNT) { setTimeout(function () { card('<div class="eyebrow">Riddle ' + (i + 1) + ' is unlocked</div><h2>What am I?</h2><div class="item">' + THINGS[p.tg[i]] + '</div><p>It is hidden somewhere in here. Find it and tap it.</p><div class="row"><button class="btn go" id="ok" type="button">Go find it</button><button class="btn" id="sy" type="button">🔊 Read it to me</button></div>'); $('#sy').onclick = function () { say(THINGS[p.tg[i]]); }; $('#ok').onclick = function () { close(); draw(); }; $('#ok').focus({ preventScroll: true }); }, FAST ? 10 : 750); return; }
      setTimeout(function () { card('<div class="eyebrow">You found something</div><h2>A number is scratched here.</h2><div class="lock"><div class="d on" style="color:var(--acc)">' + ART.symbol(p.sy[i], 48) + '</div><div class="d on">' + p.dg[i] + '</div></div><p>It goes with the door code.</p><div class="row"><button class="btn go" id="ok" type="button">Keep searching</button></div>'); $('#ok').onclick = function () { close(); draw(); if (p.got.filter(Boolean).length === 2 && !p.hunted) hunt(); }; $('#ok').focus({ preventScroll: true }); }, FAST ? 10 : 750); },
      function () { var n = newQ(q.k, q); n.re = 1; p.q[i] = n; save(); ask(i); }, true); }

  /* ---------- the door ---------- */
  function door() { var p = S.room, r = T.rooms[p.n]; if (count(p) < 4 || !p.power) return; SND.tap(); if (HUNT) { SND.door(); next(); return; } var typed = [], sy = r.lock === 'match' || r.lock === 'mirror' || r.lock === 'up';
    card('<div class="eyebrow">The door lock</div><h2>Crack the code</h2><p>' + CLUE[r.lock] + '</p>' + (sy ? '<div class="clue">' + p.ord.map(function (i) { return ART.symbol(p.sy[i], 46); }).join('') + '</div>' : '') +
      '<div class="tray">' + shuf([0, 1, 2, 3]).map(function (i) { return '<div class="slot on">' + ART.symbol(p.sy[i], 28) + '<span>' + p.dg[i] + '</span></div>'; }).join('') + '</div><div class="dials"><div><div class="lock" id="lk"></div><div id="fb"></div></div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button type="button" data-k="' + n + '">' + n + '</button>'; }).join('') + '<button type="button" class="w" data-k="del">⌫ Erase</button></div></div><div class="row"><button class="btn go" id="un" type="button">Turn the handle</button><button class="btn" id="back" type="button">Step back</button></div>');
    var busy = false; function show() { $('#lk').innerHTML = [0, 1, 2, 3].map(function (i) { return '<div class="d' + (typed[i] ? ' on' : '') + '">' + (typed[i] || '') + '</div>'; }).join(''); $('#un').disabled = typed.length < 4 || busy; }
    function key(k) { if (busy) return; if (k === 'del') typed.pop(); else if (typed.length < 4) typed.push(+k); SND.tap(); show(); }
    Array.prototype.forEach.call(document.querySelectorAll('.keys button'), function (b) { b.onclick = function () { key(b.dataset.k); }; });
    doorKey = function (e) { if (/^[1-9]$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('del'); else if (e.key === 'Enter' && typed.length === 4 && !busy && document.activeElement !== $('#un')) turn(); };
    $('#back').onclick = function () { doorKey = null; close(); draw(); }; $('#un').onclick = turn; show();
    function turn() { if (busy || typed.length < 4) return; if (typed.join() === code().join()) { doorKey = null; SND.door(); next(); return; }
      busy = true; SND.no(); show(); $('#fb').innerHTML = '<div class="fb"><b>The handle does not move.</b>Read the clue again. Check one number at a time.<div class="row"><button class="btn go" id="re" type="button"></button></div></div>'; wait($('#re'), 6, 'Try the lock again'); $('#re').onclick = function () { busy = false; typed = []; $('#fb').innerHTML = ''; show(); }; } }
  var doorKey = null; document.addEventListener('keydown', function (e) { if (doorKey) doorKey(e); });

  /* ---------- the power box: match the wires (math) or sort the cards (science) ---------- */
  function fuse() { var r = T.rooms[S.room.n]; SND.tap(); if (r.sort) sorter(r); else wires(r); }
  function powered() { S.room.power = 1; S.scare = Math.max(0, S.scare - 1); save(); SND.door(); setTimeout(function () { card('<div class="eyebrow">Click. Buzz. Hum.</div><h2>The power is on!</h2><p>' + (HUNT ? 'The gate lock is working now.' : 'The door lock is working now.') + (count(S.room) < 4 ? HUNT ? ' You still need to find all four things.' : ' You still need all four numbers.' : ' Go to the ' + (HUNT ? 'gate' : 'door') + '!') + '</p><div class="row"><button class="btn go" id="ok" type="button">Keep going</button></div>'); $('#ok').onclick = function () { close(); draw(); }; $('#ok').focus({ preventScroll: true }); }, FAST ? 10 : 700); }
  function wires(r) { var ks = r.math.filter(function (k) { return k[1] !== 'est'; }), P = [], t = 0;
    while (P.length < 4 && t++ < 400) { var k = ks[P.length % ks.length], q = UM.skill(k[0], k[1], 0); if (UM.short(q) && !P.some(function (x) { return UM.same(x.a, q.a); })) P.push(q); else if (t > 200) { q = UM.skill('u4', 'mult', 0); if (!P.some(function (x) { return UM.same(x.a, q.a); })) P.push(q); } }
    var ord = shuf([0, 1, 2, 3]), left = shuf([0, 1, 2, 3]), pick = null, done = {}, busy = false; while (ord.join() === left.join()) ord = shuf(ord);
    card('<div class="eyebrow">The ' + T.box + '</div><h2>Connect the wires</h2><p>Tap a problem. Then tap its answer. A wrong wire makes a spark!</p><div class="wires" id="wr"></div><div id="fb"></div><div class="row"><button class="btn" id="back" type="button">Step back</button></div>', true);
    $('#back').onclick = function () { close(); draw(); };
    function lay() { $('#wr').innerHTML = left.map(function (x, i) { var y = ord[i]; return '<button type="button" data-l="' + x + '" class="' + (done[x] ? 'ok' : pick === x ? 'sel' : '') + '"' + (done[x] ? ' disabled' : '') + '>' + UM.html(UM.short(P[x]) ? UM.short(P[x])[0] : P[x].q) + '</button><button type="button" data-r="' + y + '" class="' + (done[y] ? 'ok' : '') + '"' + (done[y] ? ' disabled' : '') + '>' + UM.html(P[y].a) + '</button>'; }).join('') + '<svg id="wl"></svg>'; lines();
      Array.prototype.forEach.call(document.querySelectorAll('#wr button'), function (b) { b.onclick = function () { if (busy) return; if (b.dataset.l != null) { pick = +b.dataset.l; SND.tap(); lay(); return; } if (pick === null) { $('#fb').innerHTML = '<div class="fb ok">Tap a problem on the left first.</div>'; return; } $('#fb').innerHTML = ''; join(+b.dataset.r); }; }); }
    function lines() { var b = $('#wr').getBoundingClientRect(), c = ['#ff6b5e', '#ffd75e', '#5fd0ff', '#74d790'], h = ''; Object.keys(done).forEach(function (x) { var A = $('#wr [data-l="' + x + '"]').getBoundingClientRect(), B = $('#wr [data-r="' + x + '"]').getBoundingClientRect(), x1 = A.right - b.left, y1 = A.top + A.height / 2 - b.top, x2 = B.left - b.left, y2 = B.top + B.height / 2 - b.top, m = (x1 + x2) / 2; h += '<path d="M' + x1 + ' ' + y1 + ' C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + c[x] + '" stroke-width="7" stroke-linecap="round"/>'; }); $('#wl').innerHTML = h; }
    function join(y) { var x = pick, ok = x === y, w = S.work[topic({ t: 'm', k: [P[x].unit, P[x].skill] })] || [0, 0]; S.work[topic({ t: 'm', k: [P[x].unit, P[x].skill] })] = w; send(function (A) { A.answer(ok); });
      if (ok) { done[x] = 1; pick = null; w[0]++; tone(440 + Object.keys(done).length * 90, 0, .25, .07); lay(); if (Object.keys(done).length === 4) powered(); return; }
      busy = true; w[1]++; S.scare = Math.min(5, S.scare + 1); save(); SND.no(); $('#wr [data-r="' + y + '"]').classList.add('no'); $('.card').classList.add('shake'); $('#fb').innerHTML = '<div class="fb"><b>Spark!</b>Work out the problem on your scratch paper first.<div class="row"><button class="btn go" id="re" type="button"></button></div></div>'; wait($('#re'), 4, 'Try again');
      $('#re').onclick = function () { busy = false; pick = null; $('#fb').innerHTML = ''; $('.card').classList.remove('shake'); ord = shuf(ord); lay(); }; }
    window.addEventListener('resize', function () { if ($('#wl')) lines(); }); lay(); }
  function sorter(r) { var a = shuf(r.sort.a), b = shuf(r.sort.b), n = ri(2, 4), L = shuf(a.slice(0, n).map(function (x) { return [x, 0]; }).concat(b.slice(0, 6 - n).map(function (x) { return [x, 1]; }))), side = shuf([0, 1]), got = 0, busy = false;
    card('<div class="eyebrow">The ' + T.box + '</div><h2>Sort the cards</h2><p>Put each card where it belongs to turn the power on.</p><div class="item" id="it"></div><div class="bins" id="bn">' + side.map(function (x) { return '<button type="button" data-b="' + x + '">' + r.sort.bins[x] + '</button>'; }).join('') + '</div><div class="left" id="lf" style="margin-top:12px"></div><div id="fb"></div><div class="row"><button class="btn" id="back" type="button">Step back</button><button class="btn" id="sayQ" type="button">🔊 Read it to me</button></div>');
    $('#back').onclick = function () { close(); draw(); }; $('#sayQ').onclick = function () { if (L.length) say(L[0][0] + '. Is it ' + r.sort.bins[side[0]] + ', or ' + r.sort.bins[side[1]] + '?'); };
    function lay() { $('#it').textContent = L[0][0]; $('#lf').innerHTML = [0, 1, 2, 3, 4, 5].map(function (i) { return '<i class="' + (i < got ? 'on' : '') + '"></i>'; }).join(''); }
    Array.prototype.forEach.call($('#bn').children, function (x) { x.onclick = function () { if (busy || !L.length) return; var ok = +x.dataset.b === L[0][1]; send(function (A) { A.answer(ok); });
      if (ok) { L.shift(); got++; tone(440 + got * 60, 0, .2, .07); if (!L.length) { busy = true; $('#it').textContent = 'All sorted!'; $('#lf').innerHTML = ''; powered(); } else lay(); return; }
      busy = true; SND.no(); S.scare = Math.min(5, S.scare + 1); save(); $('#fb').innerHTML = '<div class="fb"><b>Not that side.</b>Think about it. This card will come back.<div class="row"><button class="btn go" id="re" type="button"></button></div></div>'; wait($('#re'), 4, 'Next card'); $('#re').onclick = function () { busy = false; $('#fb').innerHTML = ''; var c = L.shift(); L.push(c); if (L.length > 1 && L[0][1] === c[1]) L.unshift(L.splice(ri(0, L.length - 2), 1)[0]); lay(); }; }; }); lay(); }

  /* ---------- the chase: it lasts until 20 minutes of real work are done ---------- */
  function clock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function chaseIntro() { draw(); $('#where').textContent = T.chase.name; card('<div class="eyebrow">You got the ' + T.item[4] + '. But it is not over.</div><h2>' + T.chase.name + '</h2><div class="run">' + ART.run(ID, T.beast) + '</div><p>' + T.chase.text + '</p><div class="row"><button class="btn go" id="ok" type="button">Run!</button></div>', true); place(); $('#ok').onclick = function () { chase(); }; $('#ok').focus({ preventScroll: true }); }
  function place() { var b = $('#beast'), f = S.fin; if (b && f) b.style.transform = 'translateX(' + (440 - Math.max(0, Math.min(100, f.gap)) * 3.7) + 'px)'; }
  function runTop() { return '<div class="run sm">' + ART.run(ID, T.beast, 1) + '</div><div class="bar"><span id="ck"></span><span id="gp"></span></div>'; }
  function tickRun() { var f = S && S.fin; if (!f || !$('#ck')) return; var left = MIN - S.ms, open = left <= 0 && f.right >= CHASE - 1; $('#ck').textContent = open ? T.chase.open : left > 0 ? T.chase.clock + ' ' + clock(left) : (CHASE - f.right) + ' more to go!'; $('#gp').textContent = f.gap > 65 ? 'Far ahead' : f.gap > 30 ? 'It is behind you' : 'It is close!'; place(); }
  setInterval(function () { var f = S && S.fin; if (!f || S.done || !$('#ck') || $('#rvGo') || document.hidden || Date.now() - touched > 20000) return; f.gap = Math.max(4, f.gap - .5); tickRun(); }, 1000);
  function chaseKind() { var ks = []; T.rooms.forEach(function (r) { (r.math || Object.keys(r.cards)).forEach(function (k) { ks.push(k); }); }); var hard = ks.filter(function (k) { var w = S.work[topic({ t: Array.isArray(k) ? 'm' : 's', k: k })]; return w && w[1]; }), last = S.fin.last, pool = hard.length && Math.random() < .5 ? hard : ks, k, t = 0; do { k = pool[ri(0, pool.length - 1)]; if (++t > 8) pool = ks; } while (String(k) === last && t < 30); S.fin.last = String(k); return k; }
  function chase(q) { var f = S.fin; q = q || f.q || newQ(chaseKind()); f.q = q; save();
    askBox(q, T.chase.name, runTop(), function () { f.right++; f.q = null; f.gap = Math.min(100, f.gap + 26); save(); tickRun(); if (S.ms >= MIN && f.right >= CHASE) { S.done = Date.now(); save(); SND.win(); setTimeout(win, FAST ? 10 : 900); return; } setTimeout(function () { chase(); }, FAST ? 10 : 900); },
      function () { var n = newQ(q.k, q); n.re = 1; f.q = n; save(); chase(n); }, false); tickRun(); }
  function missed() { var f = S.fin; if (!f || S.done || !$('#ck')) return; f.gap -= 18; if (f.gap <= 0) { f.gap = 45; f.caught++; $('#fb').insertAdjacentHTML('afterbegin', '<div class="fb" style="background:#3b1f4a"><b>Caught!</b>' + T.chase.caught + '</div>'); SND.boo(); } save(); tickRun(); }

  function next() { var n = S.room.n, it = T.item[S.items]; S.items = n + 1; send(function (A) { A.round({ level: T.rooms[n].name, score: S.right }); });
    if (n + 1 < T.rooms.length) { S.room = plan(n + 1); S.scare = Math.max(0, S.scare - 2); save(); draw(); card('<div class="eyebrow">Click. The ' + (HUNT ? 'gate' : 'door') + ' opens.</div><h2>You got the ' + it + '.</h2><p>' + (HUNT ? 'Place ' : 'Room ') + (n + 1) + ' of ' + T.rooms.length + ' is behind you.</p><div class="row"><button class="btn go" id="ok" type="button">' + (HUNT ? 'Go to the next place' : 'Walk through the door') + '</button></div>'); $('#ok').onclick = enter; $('#ok').focus({ preventScroll: true }); return; }
    S.fin = { gap: 60, right: 0, caught: 0 }; save(); chaseIntro(); }
  function enter() { var p = S.room, r = T.rooms[p.n]; draw(); if (p.told) { close(); return; }
    card('<div class="eyebrow">' + (HUNT ? 'Place ' : 'Room ') + (p.n + 1) + ' of ' + T.rooms.length + ' · ' + r.topic + '</div><h2>' + r.name + '</h2><p>' + r.intro + '</p>' + (r.note ? '<div class="scrawl">“' + r.note + '”</div>' : '') + '<p>' + (HUNT ? 'Unlock four riddles. Find four hidden things. Turn on the lights so the gate will open.' : 'Search four things to find four numbers. Turn on the power. Then crack the door code.') + '</p><div class="row"><button class="btn go" id="ok" type="button"></button><button class="btn" id="sy" type="button">🔊 Read it to me</button></div>');
    $('#sy').onclick = function () { say(r.name + '. ' + r.intro + (r.note ? ' A note says: ' + r.note : '')); }; wait($('#ok'), 3, 'Start searching'); $('#ok').onclick = function () { p.told = 1; save(); close(); }; }

  /* ---------- the end, and bonus searching ---------- */
  function win() { var m = Math.max(1, Math.round(S.ms / 60000)), more = Object.keys(S.work).filter(function (k) { return S.work[k][1] > 0; }).sort(function (a, b) { return S.work[b][1] - S.work[a][1]; }).slice(0, 3), d = new Date(S.done);
    send(function (A) { A.set({ level: 'Escaped', score: S.right, details: 'first try ' + S.first + ', misses ' + S.again + (more.length ? ', practice: ' + more.join('; ') : '') }); });
    $('#where').textContent = 'You escaped';
    var pc = S.first / Math.max(1, S.right), rank = pc >= .9 ? HUNT ? 'Master Hunter' : 'Master Escaper' : pc >= .7 ? 'Night Detective' : 'Brave Explorer';
    card('<div class="eyebrow">' + T.title + '</div><h2>You escaped! Rank: ' + rank + '</h2>' + T.win.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '<div class="stats"><div><b>' + S.right + '</b>right answers</div><div><b>' + S.first + '</b>on the first try</div><div><b>' + m + '</b>minutes of work</div><div><b>★ ' + S.stars + '</b>of 5 hidden stars</div>' + (S.bonus ? '<div><b>' + S.bonus + '</b>bonus finds</div>' : '') + '</div>' +
      '<div class="items">' + T.item.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' + (more.length ? '<p><b>Practice a little more:</b> ' + more.join(', ') + '</p>' : '<p><b>No misses at all. Wow.</b></p>') + '<p style="font-size:16px;color:var(--mut)">' + (HUNT ? 'Finished' : 'Escaped') + ' on ' + d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) + '</p>' +
      '<div class="row"><button class="btn go" id="bo" type="button">Time left? Hunt for bonus finds</button><button class="btn" id="ag" type="button">Play again with new problems</button></div>', true);
    $('#bo').onclick = function () { bonus(); }; $('#ag').onclick = function () { fresh(); intro(); }; }
  function bonus(kind, not) { var ks = []; T.rooms.forEach(function (r) { (r.math || []).forEach(function (k) { ks.push(k); }); }); var hard = ks.filter(function (k) { var w = S.work[topic({ t: 'm', k: k })]; return w && w[1]; }); var pool = hard.length && Math.random() < .5 ? hard : ks, k = kind || pool[ri(0, pool.length - 1)];
    var q = mathQ(k, not); if (not) q.re = 1; askBox(q, 'Bonus find ' + (S.bonus + 1), '', function () { S.bonus++; save(); setTimeout(function () { card('<div class="eyebrow">Bonus finds: ' + S.bonus + '</div><h2>Got it!</h2><div class="row"><button class="btn go" id="ok" type="button">Find another</button><button class="btn" id="st" type="button">Stop here</button></div>'); $('#ok').onclick = function () { bonus(); }; $('#st').onclick = win; $('#ok').focus({ preventScroll: true }); }, FAST ? 10 : 600); }, function () { bonus(k, q); }, false); }

  /* ---------- start ---------- */
  function intro() { draw(); var old = S.right > 0 || S.room.n > 0;
    card('<div class="eyebrow">' + T.tag + '</div><h2 style="font-size:38px;color:var(--acc)">' + T.title + '</h2>' + (old ? '<p>Welcome back. You are in ' + (HUNT ? 'Place ' : 'Room ') + (S.room.n + 1) + ': ' + T.rooms[S.room.n].name + '.</p>' : T.story.map(function (x) { return '<p>' + x + '</p>'; }).join('')) +
      (HUNT ? '<div class="note"><b>How to play</b><br>1. Solve a problem to unlock a riddle.<br>2. Find the hidden thing that the riddle is about. Tap it.<br>3. Turn on the lights to open the gate. Watch out for what is hiding in the dark. After Place 5, run!<br>4. Keep scratch paper and a pencil next to you. It takes about 20 to 30 minutes.</div>' : '<div class="note"><b>How to escape</b><br>1. Search four things in each room. Solve the problem. Get a number.<br>2. Turn on the power. Watch out for what is hiding in the dark.<br>3. Crack the code to open the door. After Room 5, run!<br>4. Keep scratch paper and a pencil next to you. It takes about 20 to 30 minutes.</div>') +
      '<div class="row"><button class="btn go" id="ok" type="button">' + (old ? 'Keep going' : 'Go inside') + '</button><button class="btn" id="sy" type="button">🔊 Read it to me</button>' + (old ? '<button class="btn" id="ov" type="button">Start over</button>' : '') + '</div>', true);
    $('#sy').onclick = function () { say(T.title + '. ' + (old ? 'Welcome back.' : T.story.join(' '))); };
    $('#ok').onclick = function () { ambient(snd); enter(); }; if (old) $('#ov').onclick = function () { fresh(); intro(); }; }
  /* time that counts: only while the page is showing and something was touched in the last minute */
  var touched = Date.now(); ['pointerdown', 'keydown', 'pointermove'].forEach(function (e) { document.addEventListener(e, function () { touched = Date.now(); }, { passive: true }); });
  setInterval(function () { if (S && !S.done && !document.hidden && Date.now() - touched < 60000) { S.ms += FAST ? 0 : 5000; save(); tickRun(); } }, 5000);

  $('#stage').addEventListener('pointermove', function (e) { var b = this.getBoundingClientRect(); this.style.setProperty('--mx', (e.clientX - b.left) / b.width * 100 + '%'); this.style.setProperty('--my', (e.clientY - b.top) / b.height * 100 + '%'); });
  /* scavenger hunt: tap a thing in the scene. A wrong grab freezes your hands for 3 seconds, so tapping everything does not work. */
  function grab(k, g) { var p = S.room, id = p.objs[k][0], i = p.tg.findIndex(function (x, j) { return x === id && p.got[j] === 1; });
    if (p.got.indexOf(1) < 0) { $('#say').textContent = 'Unlock a riddle first. Then you will know what to look for.'; SND.tap(); return; }
    if (i < 0) { frozen = true; S.scare = Math.min(5, S.scare + 1); save(); SND.no(); mood(); $('#say').textContent = 'That is not it. The Ringmaster heard you! Stay still for 3 seconds...'; setTimeout(function () { frozen = false; if ($('#say') && !hunting) $('#say').textContent = 'Try again. Read your riddle.'; }, 3 * SEC); return; }
    p.got[i] = 2; p.objs.splice(k, 1); S.scare = Math.max(0, S.scare - 1); save(); SND.yes(); draw(); $('#say').textContent = ['', 'You found it. Someone is standing in the dark...', 'You found it. He moved.', 'You found it. He is very close now.', 'You found all four. Where did he go?'][count(p)]; if (count(p) < 4) SND.boo(); if (count(p) === 4 && p.n % 2) setTimeout(scareNow, FAST ? 10 : 1500); if (count(p) === 2 && !p.hunted) setTimeout(hunt, FAST ? 10 : 900); }
  function hit(e) { var g = e.target.closest && e.target.closest('.hot'), p = S.room; if (!g || hunting || frozen) return;
    if (g.id === 'star') { S.stars++; p.star = -1; save(); SND.yes(); draw(); $('#say').textContent = 'You found a hidden star! ★ ' + S.stars + ' of 5'; return; }
    if (g.id === 'fuse') { if (!p.power) fuse(); return; }
    if (g.classList.contains('obj')) { grab(+g.dataset.o, g); return; }
    if (g.id === 'door') { var n = 4 - count(p); if (!n && p.power) door(); else { $('#say').textContent = 'Locked. You need ' + [n ? n + ' more ' + (HUNT ? n === 1 ? 'thing' : 'things' : n === 1 ? 'number' : 'numbers') : '', p.power ? '' : 'the power on'].filter(Boolean).join(' and ') + '.'; SND.tap(); } return; }
    if (!g.classList.contains('done')) search(+g.dataset.i); }
  $('#stage').addEventListener('click', hit); $('#stage').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(e); } });
  $('#bLight').onclick = function () { var b = document.body.classList.toggle('bright'); this.textContent = b ? 'Lights: on' : 'Lights: flashlight'; try { localStorage.setItem('escape-bright', b ? '1' : ''); } catch (e) {} };
  try { if (localStorage.getItem('escape-bright')) { document.body.classList.add('bright'); $('#bLight').textContent = 'Lights: on'; } } catch (e) {}
  $('#bSound').onclick = function () { snd = !snd; try { localStorage.setItem('escape-sound', snd ? 'on' : 'off'); } catch (e) {} this.textContent = snd ? 'Sound: on' : 'Sound: off'; ambient(snd); }; $('#bSound').textContent = snd ? 'Sound: on' : 'Sound: off';
  $('#logo').textContent = T.title;
  S = store.get(); if (!S || S.v !== 2 || !S.room || !T.rooms[S.room.n]) fresh();
  if (S.done) { draw(); win(); } else if (S.fin) chaseIntro(); else intro();
  if (FAST) window.__E = { hunt: function () { return hunting; }, plus: function (m) { S.ms += m; save(); }, get S() { return S; }, code: code, get open() { return open; }, T: T };
})();
