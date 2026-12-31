/* © 2026 Alexis Tesnar. All rights reserved. Nightfall Golf: a golf ball, a lot of monsters, and math in between.
   Right answers start the fight and give powers. A fast ball smashes monsters. A slow ball gets bitten. Clear the hole, then sink the ball.
   The holes and the ball are in nightfall-golf-course.js. The math is in unit-math.js. The monsters are drawn by order-of-the-fox-art.js. */
(function () {
'use strict';
const $ = s => document.querySelector(s), UM = window.UnitMath, GC = window.GolfCourse, FA = window.FoxArt, W = 1120, HH = 640, TAU = Math.PI * 2;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, TEST = /[?&]test=1/.test(location.search), SEC = TEST ? 15 : 1000;
const rf = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.floor(rf(a, b + 1)), pick = l => l[Math.floor(Math.random() * l.length)], cl = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
(function () { const s = document.createElement('script'); s.src = '../arcade-send.js?v=20261216a'; s.setAttribute('data-game', 'Nightfall Golf'); s.setAttribute('data-unit', 'mix'); document.head.appendChild(s); })();
const send = (k, v) => { try { if (window.ArcadeSend) ArcadeSend[k](v); } catch (e) {} };

/* ---------- saved on this device ---------- */
const KEY = 'math5-nightfall-golf'; let sv = {}; try { sv = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
sv.gems = sv.gems || 0; sv.own = sv.own || { moon: 1 }; sv.ball = sv.ball || 'moon'; sv.top = sv.top || {}; sv.unit = UM.asked() || sv.unit || UM.nowId(); sv.kills = sv.kills || 0;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(sv)); } catch (e) {} };

/* ---------- looks ---------- */
const COURSE = [
  { n: 'The Old Graveyard', d: 'Skeletons, bats and goblins. Then Grimgut the Gravedigger.', sky: ['#1c1838', '#0c0b1c'], a: '#3c7a4b', b: '#357044', edge: '#8b90a8', top: '#aeb3c9', side: '#50556e', glow: '#b9c6ff', pit: ['#120c0c', '#4b3323'] },
  { n: 'Lava Castle', d: 'Fire bombers, slimes and swinging blades. Then Cinderwing the dragon.', sky: ['#36131b', '#12060c'], a: '#6d5561', b: '#645058', edge: '#4a3a44', top: '#8d7683', side: '#33262f', glow: '#ff9a52', pit: ['#ff7a1f', '#7c1d10'] },
  { n: 'The Frozen Cave', d: 'Giant spiders on slippery ice. Then Frostfang. The hardest one.', sky: ['#12304a', '#07131f'], a: '#a7cbdc', b: '#9dc2d4', edge: '#5f8fae', top: '#d9f0fa', side: '#3f6c89', glow: '#a9ecff', pit: ['#0f4d73', '#0a2c46'] }
];
const BALLS = [['moon', 'Moon Ball', 0], ['pumpkin', 'Pumpkin', 9], ['eye', 'Eyeball', 15], ['slime', 'Slime', 20], ['skull', 'Skull', 25], ['disco', 'Disco Ball', 30], ['fire', 'Fireball', 35], ['ice', 'Ice Ball', 35], ['planet', 'Planet', 40], ['gold', 'Solid Gold', 60]];
const TRAIL = { moon: '#dfe6ff', pumpkin: '#ff9a3c', eye: '#ff6b7a', slime: '#8ef06a', skull: '#ffffff', disco: '#ff7bf0', fire: '#ff7a1f', ice: '#8fe6ff', planet: '#c79bff', gold: '#ffd24d' };
function drawBall(c, k, x, y, r, sp) {
  c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05), F = { moon: ['#fff', '#b9c0dc'], pumpkin: ['#ffb24d', '#c4570e'], eye: ['#fff', '#d9d3cf'], slime: ['#c9ff9a', '#3f9a35'], skull: ['#fff', '#c8c3b4'], disco: ['#ffd7fb', '#7b5bd1'], fire: ['#fff1a8', '#e2370c'], ice: ['#fff', '#5fbbe6'], planet: ['#ffd9a0', '#8652c9'], gold: ['#fff6c4', '#c98a10'] }[k];
  g.addColorStop(0, F[0]); g.addColorStop(1, F[1]); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.save(); c.clip(); c.rotate(sp || 0); c.lineWidth = r * .12;
  if (k === 'moon') { c.fillStyle = 'rgba(120,130,170,.4)';[[.3, .2, .24], [-.35, .35, .17], [-.1, -.45, .14]].forEach(q => { c.beginPath(); c.arc(q[0] * r, q[1] * r, q[2] * r, 0, TAU); c.fill(); }); }
  if (k === 'pumpkin') { c.strokeStyle = 'rgba(120,45,5,.55)';[-.5, 0, .5].forEach(q => { c.beginPath(); c.ellipse(q * r, 0, r * .28, r, 0, 0, TAU); c.stroke(); }); c.fillStyle = '#ffe46b';[[-.35], [.35]].forEach(q => { c.beginPath(); c.moveTo((q[0] - .18) * r, 0); c.lineTo((q[0] + .18) * r, 0); c.lineTo(q[0] * r, -.32 * r); c.fill(); }); }
  if (k === 'eye') { c.fillStyle = '#3fa564'; c.beginPath(); c.arc(0, 0, r * .52, 0, TAU); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(0, 0, r * .27, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-r * .15, -r * .17, r * .1, 0, TAU); c.fill(); }
  if (k === 'slime') { c.fillStyle = 'rgba(255,255,255,.5)';[[-.3, -.2, .16], [.3, .3, .2], [.25, -.4, .1]].forEach(q => { c.beginPath(); c.arc(q[0] * r, q[1] * r, q[2] * r, 0, TAU); c.fill(); }); }
  if (k === 'skull') { c.fillStyle = '#26222b';[[-.34, -.1, .24], [.34, -.1, .24]].forEach(q => { c.beginPath(); c.arc(q[0] * r, q[1] * r, q[2] * r, 0, TAU); c.fill(); }); c.fillRect(-.08 * r, .22 * r, .16 * r, .16 * r); c.fillRect(-.4 * r, .55 * r, .8 * r, .08 * r); }
  if (k === 'disco') { for (let i = -3; i < 4; i++) for (let j = -3; j < 4; j++) { c.fillStyle = ['#fff', '#8ff', '#f8f', '#ff9', '#a9f'][(i * 3 + j * 5 + 40) % 5]; c.fillRect((i * .3 - .12) * r, (j * .3 - .12) * r, r * .23, r * .23); } }
  if (k === 'fire') { c.fillStyle = 'rgba(255,240,150,.8)'; c.beginPath(); c.arc(-r * .1, r * .1, r * .4, 0, TAU); c.fill(); }
  if (k === 'ice') { c.strokeStyle = '#fff'; for (let i = 0; i < 3; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(-r * .8, 0); c.lineTo(r * .8, 0); c.stroke(); } }
  if (k === 'planet') { c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = r * .2;[-.5, 0, .45].forEach(q => { c.beginPath(); c.moveTo(-r, q * r); c.lineTo(r, (q + .12) * r); c.stroke(); }); }
  if (k === 'gold') { c.fillStyle = '#8a5a00'; c.font = '900 ' + r * 1.2 + 'px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('★', 0, r * .06); }
  c.restore(); c.strokeStyle = 'rgba(10,8,20,.6)'; c.lineWidth = Math.max(1, r * .1); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.restore();
}

/* ---------- sound and music (made in the browser) ---------- */
let AC=null,out=null,mus=null,nz=null;
function chain(C,end){const hp=C.createBiquadFilter(),hp2=C.createBiquadFilter(),lm=C.createDynamicsCompressor(),v=C.createGain();for(const h of [hp,hp2]){h.type='highpass';h.frequency.value=95;h.Q.value=.6}lm.threshold.value=-10;lm.knee.value=10;lm.ratio.value=8;lm.attack.value=.003;lm.release.value=.18;v.gain.value=.62;hp.connect(hp2).connect(lm).connect(v).connect(end);
  const o=C.createGain(),m=C.createGain(),lp=C.createBiquadFilter(),dl=C.createDelay(1),fb=C.createGain(),wet=C.createGain();o.gain.value=.42;o.connect(hp);m.gain.value=.3;lp.type='lowpass';lp.frequency.value=2400;m.connect(lp).connect(hp);dl.delayTime.value=.33;fb.gain.value=.32;wet.gain.value=.3;lp.connect(dl).connect(fb).connect(dl);dl.connect(wet).connect(hp);
  const n=C.createBuffer(1,C.sampleRate,C.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return{o,m,n}}
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const c=chain(AC,AC.destination);out=c.o;mus=c.m;nz=c.n}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume()}
const on=()=>AC&&!sv.mute&&AC.state==='running';
function tone(ty,f,dt,du,g,to,bus){if(!on())return;const t=(bus?dt:AC.currentTime+dt),o=AC.createOscillator(),a=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+du);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(g,t+Math.min(.012,du*.3));a.gain.exponentialRampToValueAtTime(.0001,t+du);o.connect(a).connect(bus||out);o.start(t);o.stop(t+du+.03)}
/* a long soft note that swells in and fades */
function pad(f,t,du,g){if(!on())return;for(const q of [1,1.004]){const o=AC.createOscillator(),a=AC.createGain();o.type='sine';o.frequency.value=f*q;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+du*.4);a.gain.linearRampToValueAtTime(0,t+du);o.connect(a).connect(mus);o.start(t);o.stop(t+du+.05)}}
function hiss(dt,du,g,ty,f,to,bus){if(!on())return;const t=(bus?dt:AC.currentTime+dt),s=AC.createBufferSource(),q=AC.createBiquadFilter(),a=AC.createGain();s.buffer=nz;q.type=ty;q.frequency.setValueAtTime(f,t);if(to)q.frequency.exponentialRampToValueAtTime(to,t+du);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+du);s.connect(q).connect(a).connect(bus||out);s.start(t,Math.random()*.5);s.stop(t+du)}
const FX = {
  right() { [523, 659, 784].forEach((f, i) => tone('triangle', f, i * .07, .16, .16)); }, wrong() { tone('triangle', 262, 0, .18, .13, 220); tone('triangle', 196, .17, .3, .13, 150); },
  hit(p) { hiss(0, .09, .3, 'highpass', 1500); tone('triangle', 260 + p * 160, 0, .12, .26, 120); hiss(.02, .2, .22 * p, 'bandpass', 700, 2400); }, wall(v) { tone('triangle', 330 + Math.min(v, 900) * .25, 0, .05, cl(v / 5000, .02, .12)); }, pop() { tone('triangle', 300, 0, .16, .14, 760); }, gate() { tone('sine', 300, 0, .28, .14, 1200); },
  cut() { hiss(0, .06, .4, 'highpass', 2600); tone('triangle', 240, 0, .09, .22, 120); }, splat() { hiss(0, .16, .42, 'lowpass', 1300, 200); tone('triangle', 200, 0, .14, .3, 95); hiss(.02, .1, .3, 'bandpass', 900, 300); }, crack() { hiss(0, .05, .35, 'highpass', 3000); tone('triangle', 900, 0, .06, .16, 380); hiss(.03, .16, .26, 'bandpass', 1600, 500); },
  boom() { tone('sine', 190, 0, .4, .45, 95); hiss(0, .36, .4, 'bandpass', 420, 160); }, zap() { tone('triangle', 1500, 0, .16, .13, 200); hiss(0, .16, .24, 'highpass', 1800); }, hurt() { tone('triangle', 300, 0, .24, .26, 130); hiss(0, .12, .32, 'lowpass', 800); }, bite() { hiss(0, .07, .4, 'bandpass', 900, 400); tone('triangle', 240, .02, .2, .22, 120); },
  roar() { tone('triangle', 250, 0, 1, .32, 115); tone('sine', 190, .04, 1, .26, 105); for (let i = 0; i < 5; i++) hiss(i * .15, .24, .34 - .05 * i, 'bandpass', 760 - i * 90, 300); }, gem() { tone('triangle', 1175, 0, .06, .09); tone('triangle', 1568, .05, .12, .09); }, combo(n) { [523, 659, 784, 988, 1175].slice(0, Math.min(5, 1 + Math.floor(n / 2))).forEach((f, i) => tone('triangle', f, i * .05, .12, .12)); },
  open() { [196, 294, 392, 587].forEach((f, i) => tone('triangle', f, i * .1, .4, .13)); }, sink() { [392, 523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, i * .09, .24, .15)); }, fall() { [330, 262, 196].forEach((f, i) => tone('triangle', f, i * .2, .32, .16)); }, splash() { hiss(0, .4, .34, 'lowpass', 1500, 250); tone('triangle', 260, 0, .4, .16, 100); }
};
/* music: soft pads while you think, drums and bass in a fight */
let mStep=0,mNext=0;const ROOT=[110,87.310,98,82.410],CH=[[0,3,7],[0,4,7],[0,4,7],[0,4,7]],ARP=[0,2,1,2,0,2,1,3],BS=[0,null,0,null,7,null,0,null,0,null,0,3,null,7,null,5];
function beat(s,t,hot,bs){const bar=(s/16|0)%4,root=ROOT[bar]*2,N=n=>Math.pow(2,n/12),q=s%16;
  if(q===0)for(const n of CH[bar])pad(root*N(n),t,60/112*4.200,hot?.07:.1);
  if(q%2===0&&(hot||q%4===0)){const k=ARP[q/2],n=k===3?12:CH[bar][k];tone('triangle',root*2*N(n),t,.42,hot?.11:.1,0,mus)}
  if(!hot&&s%64===40){tone('sine',root*4*N(1),t,1.400,.05,root*4*N(0),mus)}
  if(hot){if(BS[q]!==null){tone('triangle',root*N(BS[q]>=7?BS[q]-12+12:BS[q]),t,.2,.26,0,mus)}
    if(q%4===0||(bs&&q===14)){tone('sine',210,t,.13,.5,100,mus);hiss(t,.02,.12,'bandpass',1800,0,mus)}
    if(q===4||q===12)hiss(t,.1,.26,'bandpass',1900,1100,mus);if(q%2)hiss(t,.025,.07,'highpass',6500,0,mus);if(bs&&q>11)tone('sine',260-(q-12)*30,t,.12,.3,120,mus)}}

setInterval(() => { if (!on() || !G || sv.nomusic || document.hidden || !$('#ov').hidden) { mNext = 0; return; } const now = AC.currentTime, hot = G.st === 'fight'; mus.gain.setTargetAtTime(hot ? .42 : .26, now, .3); if (mNext < now) mNext = now + .06; while (mNext < now + .28) { beat(mStep++, mNext, hot, G.h === 4); mNext += 60 / (G.h === 4 ? 134 : 122) / 4; } }, 90);

/* ---------- monsters and powers ---------- */
/* hp, speed, size, points, flies, blood */
const FOE = { goblin: [1, 92, 17, 10, 0, 'r'], bat: [1, 128, 16, 10, 1, 'r'], bones: [2, 62, 17, 15, 0, 'b'], bomber: [1, 70, 17, 15, 0, 'r'], slime: [2, 66, 20, 15, 0, 'g'], mini: [1, 104, 12, 5, 0, 'g'], spider: [2, 112, 17, 15, 0, 'r'], ogre: [6, 46, 29, 40, 0, 'r'], wisp: [1, 96, 16, 15, 1, 'w'] };
const HORDE = [['goblin', 'goblin', 'bones', 'bat', 'bomber', 'ogre'], ['goblin', 'slime', 'bomber', 'wisp', 'slime', 'ogre'], ['spider', 'bat', 'bones', 'spider', 'wisp', 'ogre']];
const BOSS = [['Grimgut the Gravedigger', 'ogre'], ['Cinderwing', 'dragon'], ['Frostfang', 'dragon']];
const BLOOD = { r: ['#a50f1b', '#7d0812', '#c81c2a'], b: ['#e9e2d0', '#8d1018', '#cfc5aa'], g: ['#58c95f', '#2f8f43', '#9bf08a'], w: ['#8fd0ff', '#4d8be8', '#e9f6ff'] };
const POW = {
  spike: ['Spiked Ball', ['Every hit does more damage.', 'Even more damage.', 'Smash almost anything in one hit.'], '<path d="M12 2l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2z"/>'],
  bomb: ['Bomb Ball', ['Every 4th smash is a big explosion.', 'Every 3rd smash explodes.', 'Every 2nd smash explodes.'], '<circle cx="11" cy="14" r="7"/><path d="M15 8l3-4M18 4l2 1M18 4l0-2"/>'],
  bolt: ['Chain Lightning', ['A hit zaps 2 more monsters.', 'A hit zaps 3 more.', 'A hit zaps 5 more.'], '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'],
  split: ['Triple Shot', ['Each shot fires 2 extra balls.', 'Each shot fires 3 extra balls.', 'Each shot fires 5 extra balls.'], '<circle cx="12" cy="6" r="3"/><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/>'],
  saw: ['Buzz Saws', ['A saw blade spins around your ball.', 'Two saw blades.', 'Three saw blades.'], '<circle cx="12" cy="12" r="4"/><path d="M12 2l3 5M22 12l-5 3M12 22l-3-5M2 12l5-3M19 5l-5 2M5 19l5-2"/>'],
  fire: ['Fire Trail', ['Your ball leaves fire that burns monsters.', 'The fire lasts longer.', 'Huge flames.'], '<path d="M12 2c1 5 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 2-5 1-10z"/>'],
  vamp: ['Vampire Ball', ['Every 10 smashes gives you a heart.', 'Every 7 smashes gives you a heart.', 'Every 4 smashes gives you a heart.'], '<path d="M3 6h18l-3 12-3-7-3 4-3-4-3 7z"/>'],
  giant: ['Giant Ball', ['A bigger ball that hits harder.', 'Even bigger.', 'Enormous.'], '<circle cx="12" cy="12" r="10"/><path d="M8 8a5 5 0 0 1 4-2"/>']
};

/* ---------- the game ---------- */
const cv = $('#cv'), X = cv.getContext('2d'), gore = document.createElement('canvas'), Y = gore.getContext('2d'); gore.width = W; gore.height = HH; let G = null, bg = null, last = 0;
const ids = () => { const m = UM.menu().find(x => x.id === sv.unit); return m ? m.u : [UM.nowId()]; }, H = () => GC.HOLES[G.c * 5 + G.h], up = k => G.up[k] || 0, BR = () => 13 + up('giant') * 5;
const PH = () => ({ noCup: G.st !== 'sink', dec: 110, drag: .33, max: 1500 });
function start(c) {
  G = { c, h: 0, hp: 5, up: {}, n: 0, t: 0, st: 'ask', b: null, foes: [], bolts: [], minis: [], fire: [], parts: [], rings: [], zaps: [], words: [], kills: 0, score: 0, right: 0, tries: 0, falls: 0, combo: 0, comboT: 0, best: 0, shake: 0, stop: 0, hits: 0, vk: 0, need: '', fog: Array.from({ length: 9 }, () => [rf(0, W), rf(0, HH), rf(90, 190), rf(6, 16)]) };
  $('#ov').hidden = true; ac(); hole();
}
function hole() {
  const h = H(); G.b = { x: h.tee[0], y: h.tee[1], vx: 0, vy: 0, spin: 0, inv: 0 }; G.wave = 0; G.foes = []; G.bolts = []; G.minis = []; G.fire = []; G.parts = []; G.got = [0, 0, 0]; G.trail = []; G.aim = null; G.key = { a: 0, p: 1, on: false }; G.cool = 0; G.sinkShots = 0; G.sank = 0; G.queue = []; Y.clearRect(0, 0, W, HH); bg = paint(h); G.flow = null;
  hud(); shout('<span style="font-size:.5em">Hole ' + (G.h + 1) + ' of 5</span><br>' + (G.h === 4 ? BOSS[G.c][0] : h.n), 1700); if (G.h === 4) FX.roar(); G.need = 'wave'; ask();
}
function hud() {
  $('#hHole').textContent = 'Hole ' + (G.h + 1) + ' · Wave ' + Math.min(3, G.wave + 1) + ' of 3'; let d = ''; for (let i = 0; i < Math.max(5, G.hp); i++) d += '<span style="color:' + (i < G.hp ? '#ff4d5e' : 'rgba(255,255,255,.2)') + '">♥</span>'; $('#hHp').innerHTML = d; $('#hHp').setAttribute('aria-label', G.hp + ' hearts');
  $('#hScore').textContent = G.kills + ' smashed · ' + G.score; $('#hGems').textContent = '◆ ' + sv.gems; const w = $('#hPow'), l = Object.keys(G.up); w.hidden = !l.length; w.innerHTML = l.map(k => '<span title="' + POW[k][0] + '">' + ico(k, 20) + '<small>' + G.up[k] + '</small></span>').join('');
}
const ico = (k, n) => '<svg width="' + n + '" height="' + n + '" viewBox="0 0 24 24" fill="none" stroke="#ffcf5a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + POW[k][2] + '</svg>';
let shT = 0; function shout(t, ms) { const s = $('#shout'); s.hidden = true; void s.offsetWidth; s.innerHTML = t; s.hidden = false; clearTimeout(shT); shT = setTimeout(() => { s.hidden = true; }, ms || 1100); }
function tip(t) { const e = $('#tip'); e.hidden = !t; e.textContent = t || ''; }
const word = (x, y, t, c, z) => G.words.push({ x, y, t, c: c || '#ffcf5a', z: z || 22, l: .9 });

/* ---------- math: every wave needs a right answer ---------- */
function ask(same) {
  G.st = 'ask'; G.aim = null; tip(''); if (!same) { G.q = UM.next(ids(), G.n, Math.min(3, Math.floor(G.n / 6))); G.miss = 0; }
  const q = G.q, box = $('#ask'), sk = (UM.unit(q.unit).skills.find(s => s.id === q.skill) || {}), ch = UM.choices(q, 4), dn = G.need === 'up';
  $('#stage').classList.add('asking'); box.hidden = false; box.scrollTop = 0;
  box.innerHTML = '<div><div class="unit">' + UM.label(q.unit) + '</div><div class="skill">' + (sk.name || '') + '</div></div><div class="why">' + (G.miss ? 'Try it again. The choices moved.' : dn ? 'They got you! Answer to get back up with 3 hearts.' : G.h === 4 && G.wave ? 'The shield is up! Right on the first try gives you a new power.' : 'Right on the first try gives you a new power.') + '</div><div class="q' + (q.q.length > 70 ? ' long' : '') + '" aria-live="polite">' + UM.html(q.q) + '</div><div class="ch' + (ch.some(c => c.length > 17) ? ' one' : '') + '"></div><div class="row"><button class="btn" type="button" id="say">Read it to me</button></div><div id="fb"></div>';
  const C = box.querySelector('.ch'); ch.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = UM.html(t); b.dataset.v = t; b.onclick = () => answer(b, t); C.appendChild(b); });
  $('#say').onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance((q.q + '. ').replace(/(\d+)\/(\d+)/g, '$1 over $2').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ')); u.rate = .92; speechSynthesis.speak(u); } catch (e) {} };
}
function wait(b, n, label, fn) { b.disabled = true; let k = n; (function f() { if (!b.isConnected) return; if (k > 0) { b.textContent = 'Read it… ' + k; k--; setTimeout(f, SEC); } else { b.disabled = false; b.textContent = label; b.onclick = fn; b.focus({ preventScroll: true }); } })(); }
function answer(b, t) {
  const q = G.q, ok = UM.same(t, q.a), fb = $('#fb'); ac(); $('#ask').querySelectorAll('.ch button').forEach(x => { x.disabled = true; }); G.tries++; send('answer', ok);
  if (ok) {
    b.className = 'yes'; FX.right(); G.right++; G.n++; const first = !G.miss && G.need !== 'up', left = Object.keys(POW).filter(k => up(k) < 3); fb.className = 'fb ok'; fb.innerHTML = '<b>' + pick(['Yes!', 'Right!', 'You got it!', 'Nice!']) + '</b> ' + (first ? 'Pick a power.' : 'Go get them!');
    setTimeout(first && left.length ? powers : fight, TEST ? 25 : 800); return;
  }
  b.className = 'no'; FX.wrong(); G.miss++; const w = q.why[t] ? q.why[t][0] : ''; fb.className = 'fb no'; const go = document.createElement('button'); go.className = 'btn go'; go.type = 'button'; go.id = 'again'; go.style.marginTop = '8px';
  if (G.miss < 2) { fb.innerHTML = '<b>Not that one.</b> ' + UM.html(w) + '<p><b>Hint:</b> ' + UM.html(q.h) + '</p>'; fb.appendChild(go); wait(go, 5, 'Try again', () => ask(true)); }
  else { fb.innerHTML = '<b>Let’s look at it.</b><p>' + UM.html(q.e) + '</p><p>Now try a new one like it.</p>'; fb.appendChild(go); wait(go, 8, 'New problem', () => { G.q = UM.again(q); G.miss = 1; ask(true); }); }
  fb.scrollIntoView({ block: 'nearest' });
}
function powers() {
  const can = Object.keys(POW).filter(k => up(k) < 3 && !(k === 'vamp' && up(k) && G.hp > 7)).sort(() => Math.random() - .5).slice(0, 3), box = $('#ask');
  box.innerHTML = '<div class="skill">Pick a power</div><div class="why">You keep it for the whole course. Pick the same one again to make it stronger.</div><div class="g3 pw" style="grid-template-columns:1fr"></div>'; const g = box.querySelector('.pw');
  can.forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.dataset.p = k; b.style.minHeight = '96px'; b.innerHTML = ico(k, 38) + '<b>' + POW[k][0] + (up(k) ? ' ' + (up(k) + 1) : '') + '</b><span>' + POW[k][1][up(k)] + '</span>'; b.onclick = () => { G.up[k] = up(k) + 1; FX.gem(); fight(); }; g.appendChild(b); });
}
/* the fight starts: fill the line of monsters that will climb out */
function fight() {
  $('#shout').hidden = true; $('#ask').hidden = true; $('#stage').classList.remove('asking'); cv.focus({ preventScroll: true }); const h = H();
  if (G.need === 'up') { G.hp = 3; G.b.x = h.tee[0]; G.b.y = h.tee[1]; G.b.vx = G.b.vy = 0; G.b.inv = 3; G.foes.forEach(f => { if (!f.boss && hyp(f.x - G.b.x, f.y - G.b.y) < 200) { const s = spot(260); f.x = s[0]; f.y = s[1]; } }); G.bolts = []; G.need = 'wave'; }
  else if (G.h === 4) { const B = G.foes.find(f => f.boss); if (!G.wave) { const s = spot(320), hp = 40 + G.c * 12; G.foes.push({ k: BOSS[G.c][1], boss: 1, x: s[0], y: s[1], r: 46, hp, max: hp, sp: 58 + G.c * 8, st: 'spawn', mt: 0, t: 0, face: -1, vx: 0, vy: 0, inv: 0, hit: 0, cd: 2.2, pts: 200, bl: 'r' }); } else if (B) { B.shield = 0; B.hp = B.max = 46 + G.c * 12 + G.wave * 16; B.st = 'move'; B.cd = 1.4; word(B.x, B.y - 120, 'Shield broken!', '#d5b8ff', 30); FX.crack(); } G.queue = [1, 1, 1]; }
  else { const n = 14 + G.h * 3 + G.wave * 4, L = HORDE[G.c], m = Math.min(L.length - 1, 1 + G.h + G.wave); G.queue = Array.from({ length: n }, (_, i) => i === n - 1 && G.wave === 2 && G.h > 0 ? 'ogre' : L[Math.min(ri(0, m), m === 5 && Math.random() < .5 ? 4 : m)]); }
  G.next = .2; G.st = 'fight'; G.b.inv = Math.max(G.b.inv, 1.2); hud(); if (!G.h && !G.wave) tip('Pull back, aim, and let go. Fast ball = smash. Slow ball = they bite!'); else if (G.h === 4 && !G.wave) tip('Hit the boss again and again. Get out of the way when it shakes!'); else tip('');
}

/* ---------- aiming and hitting ---------- */
function at(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * HH / r.height]; }
const can = () => G && (G.st === 'fight' || G.st === 'sink');
cv.addEventListener('pointerdown', e => { if (!can()) return; ac(); e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} const p = at(e); G.aim = { x0: p[0], y0: p[1], x: p[0], y: p[1] }; G.key.on = false; });
cv.addEventListener('pointermove', e => { if (!G || !G.aim) return; const p = at(e); G.aim.x = p[0]; G.aim.y = p[1]; });
const drop = e => { if (!G || !G.aim) return; const s = shot(); G.aim = null; if (s && e.type === 'pointerup') hit(s.a, s.p); };
cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);
const keys = {}; addEventListener('keyup', e => { keys[e.key] = 0; });
addEventListener('keydown', e => { if (!can() || !$('#ov').hidden) return; const k = G.key; if (/^Arrow/.test(e.key)) { keys[e.key] = 1; if (!k.on) { k.on = true; k.a = near() ? Math.atan2(near().y - 14 - G.b.y, near().x - G.b.x) : k.a; } e.preventDefault(); } else if (e.key === ' ') { e.preventDefault(); if (!e.repeat) { if (!k.on) { k.on = true; k.a = near() ? Math.atan2(near().y - 14 - G.b.y, near().x - G.b.x) : 0; } hit(k.a, k.p); } } });
const near = () => { let b = null, d = 1e9; G.foes.forEach(f => { const q = hyp(f.x - G.b.x, f.y - G.b.y); if (q < d) { d = q; b = f; } }); return b; };
function shot() { if (G.aim) { const x = G.aim.x0 - G.aim.x, y = G.aim.y0 - G.aim.y, l = hyp(x, y); return l < 14 ? null : { a: Math.atan2(y, x), p: cl((l + 30) / 170, .2, 1) }; } return G.key.on ? { a: G.key.a, p: G.key.p } : null; }
function hit(a, p) {
  if (!can() || G.cool > 0) return; const b = G.b, sink = G.st === 'sink', V = sink ? 900 : 1380; b.vx = Math.cos(a) * p * V; b.vy = Math.sin(a) * p * V; b.gate = (H().gates || []).some(g => g.some(e => hyp(b.x - e[0], b.y - e[1]) < 24)); G.cool = .2; G.back = [b.x, b.y]; FX.hit(p); dust(b.x, b.y, 8, '#fff'); if (sink) G.sinkShots++; else tip('');
  const n = [0, 2, 3, 5][up('split')]; if (!sink) for (let i = 0; i < n; i++) { const q = a + (i - (n - 1) / 2) * .3 + (n % 2 ? .15 : 0); G.minis.push({ x: b.x, y: b.y, vx: Math.cos(q) * p * 1150, vy: Math.sin(q) * p * 1150, l: 1.700 }); }
}

/* ---------- blood, bits and noise ---------- */
function dust(x, y, n, col) { if (RM) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = rf(0, TAU), s = rf(30, 190); G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: rf(.25, .6), m: .6, c: col, r: rf(2, 4.500) }); } }
function splat(x, y, dx, dy, B, big) {
  const h = H(), l = hyp(dx, dy) || 1; dx /= l; dy /= l; Y.save(); trace(Y, h.floor); Y.clip(); Y.globalAlpha = .82; const n = big ? 26 : 13;
  for (let i = 0; i < n; i++) { const d = Math.pow(Math.random(), 1.700) * (big ? 120 : 74), s = rf(-1, 1) * (12 + d * .34), px = x + dx * d - dy * s, py = y + dy * d + dx * s, r = (big ? 13 : 8.500) * (1 - d / 150) * rf(.4, 1.200); Y.fillStyle = pick(B); Y.beginPath(); Y.ellipse(px, py, Math.max(1.500, r * rf(1, 1.700)), Math.max(1.200, r), Math.atan2(dy, dx), 0, TAU); Y.fill(); } Y.restore();
}
/* wash some of the blood away so the ball is easy to see */
function mop(a) { Y.save(); Y.globalCompositeOperation = 'destination-out'; Y.globalAlpha = a; Y.fillStyle = '#000'; Y.fillRect(0, 0, W, HH); Y.restore(); }
function gibs(x, y, dx, dy, kind, B, n) { for (let i = 0; i < n; i++) { const a = Math.atan2(dy, dx) + rf(-1.100, 1.100), s = rf(90, 430); G.parts.push({ x, y: y - 12, vx: Math.cos(a) * s, vy: Math.sin(a) * s, z: rf(4, 18), vz: rf(90, 260), l: rf(.7, 1.300), m: 1, c: pick(B), r: rf(3, 7), g: kind === 'b' || i % 4 === 0 ? 'bone' : 'bit', a: rf(0, 6), s: rf(-14, 14), B }); } }
function hurtFoe(f, d, dx, dy, pow, how) {
  if (f.dead || f.st === 'spawn' && f.mt < .25 && !f.boss) return; const B = BLOOD[f.bl]; if (f.shield) { word(f.x, f.y - 100, 'Shield!', '#d5b8ff'); return; }
  f.hp -= d; f.hit = .1; f.inv = .14; const k = (f.boss ? .12 : f.k === 'ogre' ? .4 : 1) * pow, l = hyp(dx, dy) || 1; f.vx += dx / l * k; f.vy += dy / l * k; splat(f.x, f.y - 8, dx, dy, B, 0); gibs(f.x, f.y, dx, dy, f.bl, B, 3);
  if (f.hp <= 0) kill(f, dx, dy, how); else { FX.cut(); G.shake = Math.max(G.shake, f.boss ? 7 : 3); }
}
function kill(f, dx, dy, how) {
  if (f.dead) return; const B = BLOOD[f.bl];
  if (f.boss && G.wave < 2) { f.hp = 1; f.shield = 3; f.st = 'rec'; f.mt = 0; G.queue = []; blast(f.x, f.y - 40, 0, 0); G.foes.filter(x => x !== f).forEach(x => kill(x, rf(-1, 1), rf(-1, 1))); FX.roar(); G.shake = 16; shout('Shield up!', 1000); G.wave++; G.st = 'pause'; G.pause = 1.100; hud(); return; }
  f.dead = 1; const big = f.boss || f.k === 'ogre'; splat(f.x, f.y - 6, dx, dy, B, 1); if (big) for (let i = 0; i < 5; i++) splat(f.x, f.y - 6, Math.cos(i * 1.250), Math.sin(i * 1.250), B, 1); gibs(f.x, f.y, dx, dy, f.bl, B, f.boss ? 60 : big ? 26 : 13); (f.bl === 'b' ? FX.crack : FX.splat)();
  G.kills++; sv.kills++; if (G.kills % 6 === 0) mop(.13); G.combo++; G.comboT = 1.500; G.best = Math.max(G.best, G.combo); const pt = f.pts * Math.min(8, G.combo); G.score += pt; word(f.x, f.y - f.r * 2.400, how || '+' + pt, how ? '#ff9a7d' : '#ffcf5a', how ? 24 : 18 + Math.min(12, G.combo)); G.stop = Math.max(G.stop, big ? .1 : .028); G.shake = Math.max(G.shake, big ? 14 : 5);
  const C = { 3: 'Triple smash!', 5: 'Mega smash!', 8: 'Monster mash!', 12: 'Unstoppable!', 18: 'NIGHTMARE!' }[G.combo]; if (C) { shout(C, 800); FX.combo(G.combo); }
  if (G.kills % 12 === 0) { sv.gems++; word(f.x, f.y - 60, '◆', '#8fe6ff', 26); FX.gem(); } const v = [0, 10, 7, 4][up('vamp')]; if (v && ++G.vk % v === 0 && G.hp < 8) { G.hp++; word(G.b.x, G.b.y - 30, '♥', '#ff4d5e', 30); }
  if (f.k === 'slime' && !f.mini) for (const d of [-1, 1]) add('mini', f.x + d * 14, f.y, { vx: d * 200, vy: -60 });
  if (f.k === 'bomber') { f.k = 'gone'; blast(f.x, f.y - 8, 92, 3); }
  hud();
}
/* an explosion: hurts monsters (d) in a circle (r) */
function blast(x, y, r, d) { FX.boom(); G.shake = Math.max(G.shake, 12); G.rings.push({ x, y, r: 10, R: r || 130, l: .4 }); dust(x, y, 22, '#ffb04a'); dust(x, y, 12, '#fff1a8'); if (d) G.foes.slice().forEach(f => { const q = hyp(f.x - x, f.y - 10 - y); if (!f.dead && q < r + f.r) hurtFoe(f, d, f.x - x, f.y - y, 420); }); }
function add(k, x, y, o) { const q = FOE[k], hp = q[0] + (G.h > 2 && q[0] > 1 ? 1 : 0); G.foes.push(Object.assign({ k: k === 'mini' ? 'slime' : k, mini: k === 'mini', x, y, r: q[2], hp, max: hp, sp: q[1] * rf(.88, 1.120) * (1 + G.c * .06), pts: q[3], fly: q[4], bl: q[5], z: q[4] ? 14 : 0, st: k === 'mini' ? 'move' : 'spawn', mt: 0, t: rf(0, 9), face: 1, vx: 0, vy: 0, inv: 0, hit: 0, cd: rf(1.200, 2.600), hue: 0 }, o)); }

/* ---------- where monsters can walk ---------- */
const CW = 28, CX = 40, CY = 23;
const free = (x, y) => { const h = H(); if (!GC.inPoly(h.floor, x, y)) return false; return !(h.blocks || []).some(p => GC.inPoly(p, x, y)) && !(h.pits || []).some(p => GC.inPoly(p, x, y)); }, roomy = (x, y) => free(x - 12, y - 10) && free(x + 12, y - 10) && free(x - 12, y + 6) && free(x + 12, y + 6);
function flow() {
  if (!G.grid || G.gh !== G.c * 5 + G.h) { G.gh = G.c * 5 + G.h; G.grid = new Uint8Array(CX * CY); for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) G.grid[j * CX + i] = roomy((i + .5) * CW, (j + .5) * CW) ? 1 : 0; }
  const D = new Int16Array(CX * CY).fill(-1), i0 = cl(Math.floor(G.b.x / CW), 0, CX - 1), j0 = cl(Math.floor(G.b.y / CW), 0, CY - 1), Q = [j0 * CX + i0]; D[Q[0]] = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const n = (j0 + a) * CX + i0 + b; if (G.grid[n] && D[n] < 0) { D[n] = 1; Q.push(n); } }
  for (let q = 0; q < Q.length; q++) { const n = Q[q], x = n % CX; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const m = n + dx + dy * CX; if (x + dx < 0 || x + dx >= CX || m < 0 || m >= CX * CY) continue; if (D[m] < 0 && G.grid[m]) { D[m] = D[n] + 1; Q.push(m); } } } G.flow = D; G.reach = Q;
}
function spot(min) { flow(); const L = G.reach.filter(n => G.grid[n]).map(n => [(n % CX + .5) * CW, (Math.floor(n / CX) + .5) * CW]), far = L.filter(p => hyp(p[0] - G.b.x, p[1] - G.b.y) > min && p[1] > 90); if (!L.length) return H().tee.slice(); return pick(far.length ? far : L.sort((a, b) => hyp(b[0] - G.b.x, b[1] - G.b.y) - hyp(a[0] - G.b.x, a[1] - G.b.y)).slice(0, 8)); }
function walk(f, dt) {
  const b = G.b; let dx = b.x - f.x, dy = b.y - f.y; const d = hyp(dx, dy) || 1;
  if (!f.fly && !f.boss && d > 46) { const i = cl(Math.floor(f.x / CW), 0, CX - 1), j = cl(Math.floor(f.y / CW), 0, CY - 1), me = G.flow[j * CX + i]; let bst = 1e9, bi = null; for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) { const n = (j + a) * CX + i + c, v = G.flow[n]; if (v >= 0 && (a || c) && !(a && c && (G.flow[(j + a) * CX + i] < 0 || G.flow[j * CX + i + c] < 0)) && v + (a && c ? .4 : 0) < bst) { bst = v + (a && c ? .4 : 0); bi = [(i + c + .5) * CW, (j + a + .5) * CW]; } } if (bi && (me < 0 || bst < me + 1)) { dx = bi[0] - f.x; dy = bi[1] - f.y; } else if (me < 0) dx = dy = 0; f.lost = me < 0 ? (f.lost || 0) + dt : 0; if (f.lost > 2) { const s = spot(170); f.x = s[0]; f.y = s[1]; f.st = 'spawn'; f.mt = 0; f.lost = 0; return 999; } }
  const l = hyp(dx, dy) || 1; let sx = dx / l, sy = dy / l; G.foes.forEach(o => { if (o !== f) { const ox = f.x - o.x, oy = f.y - o.y, q = hyp(ox, oy); if (q > 0 && q < f.r + o.r) { sx += ox / q * .7; sy += oy / q * .7; } } }); go(f, sx * f.sp * dt, sy * f.sp * dt); if (Math.abs(b.x - f.x) > 6) f.face = b.x > f.x ? 1 : -1; return d;
}
function go(f, mx, my) { const ok = f.fly ? (x, y) => GC.inPoly(H().floor, x, y) : f.boss ? (x, y) => free(x - 26, y) && free(x + 26, y) && free(x, y - 20) && free(x, y + 6) : free; if (ok(f.x + mx, f.y + my)) { f.x += mx; f.y += my; return true; } if (ok(f.x + mx, f.y)) { f.x += mx; return false; } if (ok(f.x, f.y + my)) f.y += my; return false; }

/* ---------- one moment of the fight ---------- */
function bite(n, x, y) { const b = G.b; if (b.inv > 0 || G.st !== 'fight') return; G.hp -= n; b.inv = 1.300; G.shake = 12; G.combo = 0; FX.bite(); FX.hurt(); word(b.x, b.y - 24, '−♥', '#ff4d5e', 28); G.red = .45; hud(); if (G.hp <= 0) { G.falls++; G.st = 'down'; G.pause = 1.300; b.vx = b.vy = 0; shout('They got you!', 1300); FX.fall(); G.need = 'up'; } else { const a = Math.atan2(b.y - y, b.x - x); b.vx = Math.cos(a) * 420; b.vy = Math.sin(a) * 420; } }
function ballHits(b, dmg, pow, main) {
  const v = hyp(b.vx, b.vy), R = main ? BR() : 8; if (v < 165) return;
  G.foes.slice().forEach(f => { if (f.dead || f.inv > 0) return; const cy = f.y - f.r * (f.boss ? 1.100 : .8) - (f.z || 0) * .6, d = hyp(b.x - f.x, b.y - cy); if (d > R + f.r * (f.boss ? 1.150 : 1)) return; const dx = f.x - b.x, dy = cy - b.y, sh = f.shield, hp = f.hp; hurtFoe(f, dmg + (main && v > 900 ? 1 : 0), b.vx, b.vy, v * pow);
    if (!main) { b.l -= .25; } else { G.stop = Math.max(G.stop, .016); const n = [0, 2, 3, 5][up('bolt')]; if (n) zap(f, n); const m = [0, 4, 3, 2][up('bomb')]; if (m && ++G.hits % m === 0) blast(f.x, f.y - 8, 78 + up('bomb') * 10, 2); }
    if (!f.dead || sh) { const q = hyp(dx, dy) || 1, nx = -dx / q, ny = -dy / q, vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= 1.850 * vn * nx; b.vy -= 1.850 * vn * ny; } } else if (hp > 0) { b.vx *= .985; b.vy *= .985; } });
}
function zap(f, n) { let from = f; const seen = new Set([f]); for (let i = 0; i < n; i++) { let t = null, d = 230; G.foes.forEach(o => { const q = hyp(o.x - from.x, o.y - from.y); if (!seen.has(o) && !o.dead && q < d) { d = q; t = o; } }); if (!t) break; seen.add(t); G.zaps.push({ a: [from.x, from.y - 16], b: [t.x, t.y - 16], l: .18 }); const p = from; from = t; hurtFoe(t, 1, t.x - p.x, t.y - p.y, 90); } if (seen.size > 1) FX.zap(); }
function bolt(x, y, a, v, k) { G.bolts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, k, l: 5, a }); }
function foes(dt) {
  const b = G.b, h = H(), fast = hyp(b.vx, b.vy) > 165; G.fT = (G.fT || 0) - dt; if (G.fT <= 0 || !G.flow) { flow(); G.fT = .2; }
  G.next -= dt; const alive = G.foes.length; if (G.queue.length && G.next <= 0 && alive < 9 + G.h * 2) { if (G.h === 4) { G.next = 6; const L = HORDE[G.c]; G.queue.pop(); for (let i = 0; i < 3; i++) { const s = spot(170); add(L[ri(0, 3)], s[0], s[1]); } } else { const n = alive < 3 ? 3 : 1; G.next = alive < 3 ? .5 : 1; for (let i = 0; i < n && G.queue.length; i++) { const s = spot(170); add(G.queue.shift(), s[0], s[1]); } } }
  G.foes.forEach(f => {
    if (f.dead) return; f.t += dt; f.mt += dt; f.inv -= dt; f.hit -= dt; if (f.st === 'spawn') { if (f.mt > .55) { f.st = 'move'; f.mt = 0; } return; }
    /* knocked back: into a wall hurts, into a pit is the end */
    const kv = hyp(f.vx, f.vy); if (kv > 12) { const nx = f.x + f.vx * dt, ny = f.y + f.vy * dt; if (!f.fly && !f.boss && (h.pits || []).some(p => GC.inPoly(p, nx, ny))) { f.x = nx; f.y = ny; FX.splash(); dust(nx, ny, 18, COURSE[h.w].pit[0]); kill(f, f.vx, f.vy, ['In the grave!', 'Burned up!', 'Drowned!'][h.w]); return; } if (!go(f, f.vx * dt, f.vy * dt)) { if (kv > 330 && !f.slam) { f.slam = .5; const vx = f.vx, vy = f.vy; f.vx *= -.4; f.vy *= -.4; hurtFoe(f, 1, vx, vy, 0, 'Wall slam!'); if (f.dead) return; } else { f.vx *= -.3; f.vy *= -.3; } } const q = Math.exp(-5 * dt); f.vx *= q; f.vy *= q; } f.slam = Math.max(0, (f.slam || 0) - dt);
    (h.spin || []).forEach(s => { for (let k = 0; k < s.n && !f.dead; k++) { const A = s.s * G.t + k * TAU / s.n, rx = f.x - s.x, ry = f.y - 8 - s.y, al = cl(rx * Math.cos(A) + ry * Math.sin(A), 0, s.r); if (hyp(rx - Math.cos(A) * al, ry - Math.sin(A) * al) < 12 && f.inv <= 0) hurtFoe(f, f.boss ? 1 : 3, -Math.sin(A) * s.s, Math.cos(A) * s.s, 260, 'Sliced!'); } }); if (f.dead) return;
    if (f.boss) return boss(f, dt);
    let d = hyp(b.x - f.x, b.y - f.y); f.cd -= dt;
    if (f.st === 'wind') { f.aim = Math.atan2(b.y - f.y, Math.abs(b.x - f.x)); if (f.mt > .6) { f.st = 'act'; f.mt = 0; const a = Math.atan2(b.y - (f.y - 16), b.x - f.x); if (f.k === 'ogre') { G.shake = Math.max(G.shake, 9); G.rings.push({ x: f.x, y: f.y - 6, r: 10, R: 84, l: .4 }); FX.boom(); if (hyp(b.x - f.x, b.y - f.y + 10) < 84 + BR()) bite(1, f.x, f.y); } else if (f.k === 'bones') bolt(f.x, f.y - 20, a, 300, 'arrow'); else if (f.k === 'wisp') bolt(f.x, f.y - 24, a, 230, 'orb'); else { f.vx = Math.cos(a) * 640; f.vy = Math.sin(a) * 640; } } return; }
    if (f.st === 'act') { if (f.mt > .35) { f.st = 'move'; f.mt = 0; f.cd = rf(2, 3.400); } }
    else if ((f.k === 'bones' || f.k === 'wisp') && d < 330 && f.cd <= 0) { f.st = 'wind'; f.mt = 0; return; } else if ((f.k === 'spider' && d < 240 || f.k === 'ogre' && d < 105) && f.cd <= 0) { f.st = 'wind'; f.mt = 0; return; }
    else if (!(f.k === 'bones' && d < 190)) walk(f, dt); else if (Math.abs(b.x - f.x) > 6) f.face = b.x > f.x ? 1 : -1;
    d = hyp(b.x - f.x, b.y - (f.y - f.r * .6)); if (!fast && d < f.r + BR() + 3) { bite(1, f.x, f.y); f.vx -= (b.x - f.x) * 4; f.vy -= (b.y - f.y) * 4; }
  });
  G.foes = G.foes.filter(f => !f.dead);
  G.bolts = G.bolts.filter(o => { o.x += o.vx * dt; o.y += o.vy * dt; o.l -= dt; const d = hyp(o.x - b.x, o.y - b.y); if (d < BR() + 8) { bite(1, o.x - o.vx, o.y - o.vy); return false; } return o.l > 0 && GC.inPoly(h.floor, o.x, o.y) && !(o.k !== 'orb' && (h.blocks || []).some(p => GC.inPoly(p, o.x, o.y))); });
  if (!G.queue.length && !G.foes.length && G.st === 'fight') cleared();
}
function boss(f, dt) {
  const b = G.b, d = hyp(b.x - f.x, b.y - f.y); f.cd -= dt; if (f.shield) return;
  if (f.st === 'wind') { if (f.mt > .85) { f.st = 'act'; f.mt = 0; if (f.mv === 'charge') { const a = Math.atan2(b.y - f.y, b.x - f.x); f.cx = Math.cos(a) * 640; f.cy = Math.sin(a) * 640; FX.roar(); } else if (f.mv === 'ring') { const n = 9 + G.c * 2 + G.wave; for (let i = 0; i < n; i++) bolt(f.x, f.y - 44, i / n * TAU + f.t, 200 + G.wave * 25, G.c === 2 ? 'ice' : 'orb2'); FX.boom(); } else { const a = Math.atan2(b.y - f.y + 44, b.x - f.x); for (let i = -2; i < 3; i++) bolt(f.x, f.y - 44, a + i * .19, 330, G.c === 2 ? 'ice' : 'orb2'); FX.boom(); } } return; }
  if (f.st === 'act') { if (f.mv === 'charge' && f.mt < .75) { if (!go(f, f.cx * dt, f.cy * dt)) { f.mt = 1; G.shake = 16; FX.boom(); } dust(f.x, f.y, 1, '#a99'); if (hyp(b.x - f.x, b.y - f.y + 30) < f.r + BR() + 12) bite(1, f.x, f.y); } else if (f.mt > .7) { f.st = 'move'; f.mt = 0; f.cd = rf(1.700, 2.700) - G.wave * .2; } return; }
  if (f.cd <= 0) { f.st = 'wind'; f.mt = 0; f.mv = pick(f.k === 'ogre' ? ['charge', 'charge', 'ring'] : ['charge', 'ring', 'breath', 'breath']); return; } walk(f, dt); if (hyp(b.vx, b.vy) < 165 && d < f.r + BR() + 10) bite(1, f.x, f.y);
}
function cleared() { G.wave++; mop(.42); if (G.wave < 3) { G.st = 'pause'; G.pause = 1; G.need = 'wave'; shout(pick(['Wave clear!', 'All smashed!', 'What a mess!']), 1000); FX.combo(5); } else { G.wave = 2; G.st = 'sink'; G.minis = []; G.bolts = []; FX.open(); shout('The hole is open!', 1300); tip('Now sink the ball. Not too hard!'); } hud(); }
function sunk() {
  G.st = 'sunk'; G.sank = 1; const h = H(), one = G.sinkShots <= 1; FX.sink(); for (let i = 0; i < 4; i++) dust(h.cup[0], h.cup[1], 16, pick(['#ffcf5a', '#7be38f', '#8fe6ff', '#ff7bf0'])); G.score += one ? 300 : G.sinkShots <= 3 ? 150 : 60; if (one) sv.gems += 3; G.hp = Math.max(G.hp, Math.min(5, G.hp + 1)); keep(); hud(); tip('');
  shout(one ? 'One shot!<br><span style="font-size:.4em">+3 gems</span>' : pick(['In the hole!', 'Got it!']), 1500); setTimeout(() => { if (!G) return; if (++G.h < 5) hole(); else done(); }, TEST ? 30 : 1700);
}
function done() {
  const c = G.c, st = G.falls === 0 ? 3 : G.falls <= 2 ? 2 : 1, old = sv.top[c] || 0, bst = G.score > old; if (bst) sv.top[c] = G.score; sv.st = sv.st || {}; sv.st[c] = Math.max(sv.st[c] || 0, st); sv.gems += st * 2; keep(); send('round', { level: COURSE[c].n, score: G.score, details: G.right + ' of ' + G.tries + ' right' });
  $('#card').innerHTML = '<h1>' + BOSS[c][0].split(' ')[0] + ' is <b>smashed!</b></h1><p style="font-size:34px;color:var(--gold);margin:0" aria-label="' + st + ' of 3 stars">' + '★★★☆☆☆'.slice(3 - st, 6 - st) + '</p><div class="g3 nums"><div><b>' + G.kills + '</b>monsters smashed</div><div><b>' + G.best + '</b>best combo</div><div><b>' + G.score + '</b>points' + (bst && old ? ' (new best!)' : '') + '</div><div><b>' + G.right + '</b>right in ' + G.tries + ' tries</div></div><p>' + (G.falls ? 'You fell ' + G.falls + (G.falls === 1 ? ' time' : ' times') + '. Get 3 stars by not falling.' : 'You never fell. Perfect!') + '</p><div class="row"><button class="btn go" id="nx" type="button">' + (c < 2 ? 'Next course: ' + COURSE[c + 1].n : 'Play this course again') + '</button><button class="btn" id="mn" type="button">Courses and balls</button></div>';
  G = null; $('#ov').hidden = false; tip(''); $('#nx').onclick = () => start(c < 2 ? c + 1 : c); $('#mn').onclick = menu;
}

/* ---------- menu, shop, help ---------- */
function menu() {
  const c = $('#card'), M = UM.menu(); $('#ov').hidden = false;
  c.innerHTML = '<h1>Nightfall <b>Golf</b></h1><p>The course only opens after dark, and it is full of monsters. Your golf ball is the weapon. Answer a problem, pick a power, and smash them all. Then sink the ball.</p><div class="row"><label for="un" style="font-weight:800">Which math?</label><select id="un">' + M.map(m => '<option value="' + m.id + '"' + (m.id === sv.unit ? ' selected' : '') + '>' + m.en + (m.now ? ' (now)' : '') + '</option>').join('') + '</select>' + (G ? '<button class="btn go" type="button" id="bk">Back to my hole</button>' : '') + '</div><h2>Pick a course</h2><div class="g3" id="co"></div><h2>Your balls <span style="color:#8fe6ff;font-size:19px">◆ ' + sv.gems + ' gems</span></h2><div class="shop" id="sh"></div>' + (sv.kills ? '<p>Monsters smashed so far: <b>' + sv.kills + '</b></p>' : '') + '<div class="foot">© 2026 Alexis Tesnar. All rights reserved.</div>';
  $('#un').onchange = e => { sv.unit = e.target.value; keep(); if (G) { G.n = 0; if (G.st === 'ask' && !$('.pw')) ask(); } }; if (G) $('#bk').onclick = () => { $('#ov').hidden = true; };
  COURSE.forEach((k, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tile'; b.dataset.c = i; const m = document.createElement('canvas'); m.width = 448; m.height = 256; const g = m.getContext('2d'); g.scale(.4, .4); const h = GC.HOLES[[3, 7, 14][i]]; g.drawImage(paint(h), 0, 0, W, HH); movers(g, h, 1.1); const old = FA.cx; FA.use(g); FA.monster({ k: BOSS[i][1], boss: 1, x: 560, y: 480, r: 96, t: 1, st: 'move', mt: 1, face: -1, hp: 1, max: 1, vx: 0 }, { t: 1, frost: i === 2, stitch: 1 }); FA.use(old); b.appendChild(m); b.insertAdjacentHTML('beforeend', '<b>' + k.n + '</b><span>' + k.d + '</span><span class="st">' + (sv.top[i] ? '★★★☆☆☆'.slice(3 - (sv.st[i] || 1), 6 - (sv.st[i] || 1)) + ' Best ' + sv.top[i] : '5 holes') + '</span>'); b.onclick = () => start(i); $('#co').appendChild(b); });
  shop();
}
function shop() {
  const s = $('#sh'); s.innerHTML = ''; BALLS.forEach(b => { const d = document.createElement('button'); d.type = 'button'; const own = sv.own[b[0]]; d.className = 'ball' + (sv.ball === b[0] ? ' on' : ''); const m = document.createElement('canvas'); m.width = m.height = 128; const g = m.getContext('2d'); drawBall(g, b[0], 64, 64, 46, .3); d.appendChild(m); d.insertAdjacentHTML('beforeend', b[1] + '<span>' + (sv.ball === b[0] ? 'Using it' : own ? 'Tap to use' : '◆ ' + b[2]) + '</span>'); d.disabled = !own && sv.gems < b[2]; d.style.opacity = d.disabled ? .55 : 1; d.onclick = () => { if (!own) { sv.gems -= b[2]; sv.own[b[0]] = 1; ac(); FX.gem(); } sv.ball = b[0]; keep(); if (G) hud(); const h = $('#card h2 span'); if (h) h.textContent = '◆ ' + sv.gems + ' gems'; shop(); }; s.appendChild(d); });
}
function how() { $('#ov').hidden = false; $('#card').innerHTML = '<h1>How to <b>play</b></h1><div class="g3">' + [['1. Answer', 'Every wave starts with a problem. Take your time. The monsters wait. Right on the first try gives you a power.'], ['2. Pull back', 'Touch anywhere, pull back, and let go. You can hit the ball again while it rolls. Time slows down while you aim.'], ['3. Smash', 'A fast ball smashes monsters. A slow ball gets bitten, so keep it moving. Watch out for arrows and fireballs!'], ['4. Use the course', 'Knock monsters into graves, lava, walls and spinning blades.'], ['5. Sink it', 'After 3 waves the hole opens. Sink the ball in one shot for bonus gems.'], ['6. Keys', 'Left and right turn. The space bar hits.']].map(x => '<div class="tile" style="padding:12px 0"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>').join('') + '</div><div class="row" style="margin-top:14px"><button class="btn go" type="button" id="ok">OK</button></div>'; $('#ok').onclick = () => { if (G) $('#ov').hidden = true; else menu(); }; }
$('#bMenu').onclick = menu; $('#bHow').onclick = how; const lab = () => { $('#bSound').textContent = sv.mute ? 'Sound off' : 'Sound on'; $('#bMusic').textContent = sv.nomusic ? 'Music off' : 'Music on'; }; lab(); $('#bSound').onclick = e => { sv.mute = !sv.mute; keep(); lab(); ac(); e.currentTarget.blur(); }; $('#bMusic').onclick = e => { sv.nomusic = !sv.nomusic; keep(); lab(); ac(); e.currentTarget.blur(); };

/* ---------- drawing ---------- */
const trace = (c, p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); };
function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function paint(h) {
  const o = document.createElement('canvas'), K = COURSE[h.w], r = rng(h.tee[0] * 7 + h.cup[1] * 13 + 5); o.width = W * 1.500; o.height = HH * 1.500; const c = o.getContext('2d'); c.scale(1.500, 1.500);
  const g = c.createRadialGradient(W / 2, HH / 2, 80, W / 2, HH / 2, 760); g.addColorStop(0, K.sky[0]); g.addColorStop(1, K.sky[1]); c.fillStyle = g; c.fillRect(0, 0, W, HH);
  const free = (x, y, m) => ![[-m, -m], [m, -m], [m, m], [-m, m], [0, 0], [0, -m], [0, m], [m, 0], [-m, 0]].some(d => GC.inPoly(h.floor, x + d[0], y + d[1]));
  for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * HH, k = r(); if (!free(x, y, 34)) continue; c.save(); c.translate(x, y); c.globalAlpha = .9; const s = .7 + r() * .5; c.scale(s, s);
    if (h.w === 0) { if (k < .34) { c.fillStyle = '#4a4f69'; c.beginPath(); c.moveTo(-11, 16); c.lineTo(-11, -6); c.arc(0, -6, 11, Math.PI, 0); c.lineTo(11, 16); c.fill(); c.strokeStyle = '#2b2e44'; c.lineWidth = 2; c.beginPath(); c.moveTo(-6, -6); c.lineTo(6, -6); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(-4, 6); c.lineTo(4, 6); c.stroke(); } else if (k < .5) { c.strokeStyle = '#2a2238'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 20); c.lineTo(0, -8); c.lineTo(-13, -22); c.moveTo(0, -4); c.lineTo(14, -18); c.moveTo(0, 4); c.lineTo(-10, -4); c.stroke(); } else { c.strokeStyle = '#2d3f4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, 5); c.lineTo(-7, -4); c.moveTo(0, 5); c.lineTo(0, -7); c.moveTo(5, 5); c.lineTo(8, -3); c.stroke(); } }
    else if (h.w === 1) { if (k < .4) { c.fillStyle = 'rgba(255,110,30,.5)'; c.shadowColor = '#ff6a1a'; c.shadowBlur = 16; c.beginPath(); c.ellipse(0, 0, 14 + k * 22, 6 + k * 9, k * 3, 0, TAU); c.fill(); } else { c.fillStyle = '#2a1118'; c.beginPath(); c.moveTo(-14, 10); c.lineTo(-7, -9); c.lineTo(5, -12); c.lineTo(15, 9); c.fill(); } }
    else { if (k < .4) { const G2 = c.createLinearGradient(0, -24, 0, 12); G2.addColorStop(0, '#b9f3ff'); G2.addColorStop(1, '#2c6f92'); c.fillStyle = G2;[[-9, -10, 6], [0, -25, 8], [10, -13, 6]].forEach(q => { c.beginPath(); c.moveTo(q[0] - q[2], 12); c.lineTo(q[0], q[1]); c.lineTo(q[0] + q[2], 12); c.fill(); }); } else { c.fillStyle = 'rgba(190,230,245,.13)'; c.beginPath(); c.arc(0, 0, 5 + k * 9, 0, TAU); c.fill(); } } c.restore(); }
  // outer wall, then the floor
  c.save(); c.translate(0, 9); trace(c, h.floor); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 34; c.lineJoin = 'round'; c.stroke(); c.restore();
  trace(c, h.floor); c.strokeStyle = K.side; c.lineWidth = 30; c.lineJoin = 'round'; c.stroke(); c.strokeStyle = K.edge; c.lineWidth = 22; c.stroke(); c.strokeStyle = K.top; c.lineWidth = 6; c.stroke();
  c.save(); trace(c, h.floor); c.fillStyle = K.a; c.fill(); c.clip(); c.fillStyle = K.b;
  if (h.w === 1) { c.strokeStyle = 'rgba(30,15,22,.28)'; c.lineWidth = 2; for (let y = 60, n = 0; y < 600; y += 40, n++) for (let x = 40 - (n % 2) * 40; x < W; x += 80) c.strokeRect(x, y, 80, 40); } else for (let x = -HH; x < W; x += 92) { c.beginPath(); c.moveTo(x, HH); c.lineTo(x + 46, HH); c.lineTo(x + 46 + 220, 0); c.lineTo(x + 220, 0); c.fill(); }
  for (let i = 0; i < 260; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; c.fillRect(r() * W, r() * HH, 2 + r() * 5, 2); }
  (h.fast || []).forEach(p => { trace(c, p); const q = c.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1]); q.addColorStop(0, '#d8f7ff'); q.addColorStop(.5, '#8ed4ee'); q.addColorStop(1, '#c8f0ff'); c.fillStyle = q; c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = p[0][0] + r() * (p[2][0] - p[0][0]), y = p[0][1] + r() * (p[2][1] - p[0][1]); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 + r() * 22, y - 12 - r() * 12); c.stroke(); } });
  (h.slow || []).forEach(s => { c.fillStyle = h.w === 2 ? '#f6fcff' : '#5b4632'; c.beginPath(); for (let a = 0; a <= 20; a++) { const R = s[2] * (.93 + .1 * Math.sin(a * 2.1)); c.lineTo(s[0] + Math.cos(a / 20 * TAU) * R, s[1] + Math.sin(a / 20 * TAU) * R); } c.fill(); for (let i = 0; i < 16; i++) { c.fillStyle = h.w === 2 ? 'rgba(120,170,200,.35)' : 'rgba(30,18,8,.35)'; const a = r() * TAU, d = r() * s[2] * .75; c.beginPath(); c.arc(s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d, 2 + r() * 5, 0, TAU); c.fill(); } });
  (h.push || []).forEach(z => { trace(c, z.p); c.fillStyle = 'rgba(255,170,60,.26)'; c.fill(); });
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 16; c.shadowOffsetY = 8; c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 12; trace(c, h.floor); c.stroke(); c.restore();
  (h.blocks || []).forEach(p => { c.save(); c.translate(0, 9); trace(c, p); c.fillStyle = 'rgba(0,0,0,.4)'; c.fill(); c.restore(); trace(c, p); c.fillStyle = K.edge; c.fill(); c.lineJoin = 'round'; c.strokeStyle = K.side; c.lineWidth = 6; c.stroke(); c.strokeStyle = K.top; c.lineWidth = 2.500; c.stroke(); });
  // tee and cup
  c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.arc(h.tee[0], h.tee[1], 19, 0, TAU); c.fill(); const u = h.cup; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(u[0], u[1], 25, 0, TAU); c.fill(); c.fillStyle = '#07060d'; c.beginPath(); c.arc(u[0], u[1], GC.CUP, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
  return o;
}
function movers(c, h, t) {
  const K = COURSE[h.w];
  (h.pits || []).forEach((p, n) => { const x = p[0][0], y = p[0][1], w = p[2][0] - x, q = p[2][1] - y; c.save(); trace(c, p); c.fillStyle = K.pit[0]; c.fill(); c.clip();
    if (h.w === 1) { for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#ffc23d' : '#d83a10'; c.beginPath(); c.ellipse(x + w * ((i * .37 + t * .05 + n * .2) % 1), y + q * ((i * .53 + Math.sin(t * .7 + i) * .06 + 1) % 1), 20, 9, i, 0, TAU); c.fill(); } } else if (h.w === 2) { c.strokeStyle = 'rgba(170,230,255,.45)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); for (let k = 0; k <= 8; k++) c.lineTo(x + w * k / 8, y + q * (i + .5) / 5 + Math.sin(k + t * 1.600 + i) * 4); c.stroke(); } } else { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x + 9, y + 12, w - 18, q - 18); }
    c.restore(); trace(c, p); c.strokeStyle = K.pit[1]; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke(); });
  (h.push || []).forEach(z => { const x = (z.p[0][0] + z.p[2][0]) / 2, y = (z.p[0][1] + z.p[2][1]) / 2; c.save(); trace(c, z.p); c.clip(); c.translate(x, y); c.rotate(z.a); c.strokeStyle = 'rgba(255,215,110,.85)'; c.lineWidth = 7; c.lineCap = 'round'; const o = (t * 60) % 46; for (let i = -5; i < 5; i++) for (const j of [-34, 34]) { c.beginPath(); c.moveTo(i * 46 + o - 9, j - 13); c.lineTo(i * 46 + o + 6, j); c.lineTo(i * 46 + o - 9, j + 13); c.stroke(); } c.restore(); });
  (h.gates || []).forEach(g => g.forEach((e, k) => { for (let i = 3; i > 0; i--) { c.strokeStyle = ['#c79bff', '#8fe6ff', '#fff'][i - 1]; c.lineWidth = 4; c.beginPath(); c.ellipse(e[0], e[1], 8 * i, 8 * i, 0, t * 2 * (k ? -1 : 1) + i, t * 2 * (k ? -1 : 1) + i + 4.600); c.stroke(); } }));
  (h.pops || []).forEach(p => { c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(p[0], p[1] + 7, p[2], 0, TAU); c.fill(); if (h.w === 0) drawBall(c, 'pumpkin', p[0], p[1], p[2], 0); else drawBall(c, h.w === 1 ? 'fire' : 'ice', p[0], p[1], p[2], h.w === 1 ? 0 : t * .4); });
  (h.slide || []).forEach(s => { const p = GC.slideAt(s, t), x = p[0] - s.w / 2, y = p[1] - s.h / 2; c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + 2, y + 9, s.w, s.h); c.fillStyle = ['#6b4527', '#4a4550', '#e9f8ff'][h.w]; c.strokeStyle = ['#2f1c0e', '#17131b', '#6fa9c8'][h.w]; c.lineWidth = 4; c.beginPath(); if (h.w === 0) { const q = s.h > s.w; const a = q ? [[.25, 0], [.75, 0], [1, .3], [.8, 1], [.2, 1], [0, .3]] : [[0, 0], [1, 0], [1, 1], [0, 1]]; a.forEach((v, i) => i ? c.lineTo(x + v[0] * s.w, y + v[1] * s.h) : c.moveTo(x + v[0] * s.w, y + v[1] * s.h)); c.closePath(); } else c.rect(x, y, s.w, s.h); c.fill(); c.stroke(); if (h.w === 0) { c.strokeStyle = '#c9a15a'; c.lineWidth = 4; c.beginPath(); c.moveTo(p[0] - 7, y + s.h * .5); c.lineTo(p[0] - 7, y + s.h * .85); c.moveTo(p[0] + 7, y + s.h * .5); c.lineTo(p[0] + 7, y + s.h * .85); c.stroke(); drawBall(c, 'skull', p[0], y + s.h * .28, 9, 0); } if (h.w === 1) { c.fillStyle = '#c9c4d2'; for (let i = 12; i < s.h; i += 22) { c.beginPath(); c.arc(p[0], y + i, 5, 0, TAU); c.fill(); } } if (h.w === 2) { c.fillStyle = 'rgba(120,180,210,.5)'; c.fillRect(x + 6, y + s.h * .6, s.w - 12, 6); } });
  (h.spin || []).forEach(s => { c.save(); c.translate(s.x, s.y); for (let k = 0; k < s.n; k++) { c.save(); c.rotate(s.s * t + k * TAU / s.n); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 4, s.r, 14); c.fillStyle = ['#8a6238', '#cfd3de', '#bdf0ff'][h.w]; c.strokeStyle = ['#3a2410', '#41434f', '#4d9ab9'][h.w]; c.lineWidth = 3; c.beginPath(); if (h.w === 1) { c.moveTo(0, -7); c.lineTo(s.r - 16, -8); c.lineTo(s.r, 0); c.lineTo(s.r - 16, 8); c.lineTo(0, 7); } else c.rect(0, -7, s.r, 14); c.closePath(); c.fill(); c.stroke(); if (h.w === 0) { c.fillStyle = 'rgba(240,235,215,.85)'; c.fillRect(s.r * .35, -7, s.r * .6, 14); c.strokeRect(s.r * .35, -7, s.r * .6, 14); } c.restore(); } c.fillStyle = '#2a2333'; c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.fill(); c.fillStyle = K.glow; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill(); c.restore(); });
}
function draw() {
  const h = H(), b = G.b, t = G.t; X.setTransform(cv.width / W, 0, 0, cv.height / HH, 0, 0); X.save(); if (G.shake > 0 && !RM) X.translate(rf(-1, 1) * G.shake, rf(-1, 1) * G.shake); X.drawImage(bg, 0, 0, W, HH); X.drawImage(gore, 0, 0); movers(X, h, t); const u = h.cup, open = G.st === 'sink' || G.st === 'sunk';
  if (!open) { X.fillStyle = '#5a5468'; X.strokeStyle = '#1b1622'; X.lineWidth = 3; X.beginPath(); X.arc(u[0], u[1], GC.CUP + 3, 0, TAU); X.fill(); X.stroke(); X.beginPath(); X.moveTo(u[0] - 9, u[1] - 9); X.lineTo(u[0] + 9, u[1] + 9); X.moveTo(u[0] + 9, u[1] - 9); X.lineTo(u[0] - 9, u[1] + 9); X.stroke(); }
  else { for (let i = 0; i < 3; i++) { X.strokeStyle = 'rgba(255,207,90,' + (.7 - i * .2) + ')'; X.lineWidth = 4; X.beginPath(); X.arc(u[0], u[1], 22 + ((i * 24 + t * 50) % 72), 0, TAU); X.stroke(); } const far = hyp(b.x - u[0], b.y - u[1]) > 70; X.globalAlpha = far ? 1 : .35; X.strokeStyle = '#e8e8f4'; X.lineWidth = 4; X.beginPath(); X.moveTo(u[0], u[1]); X.lineTo(u[0], u[1] - 62); X.stroke(); X.fillStyle = '#ff5964'; X.beginPath(); X.moveTo(u[0] + 2, u[1] - 62); X.quadraticCurveTo(u[0] + 20, u[1] - 62 + Math.sin(t * 4) * 5, u[0] + 38, u[1] - 50); X.lineTo(u[0] + 2, u[1] - 38); X.fill(); X.globalAlpha = 1; }
  h.gems.forEach((g, i) => { if (G.got[i]) return; const y = g[1] + Math.sin(t * 3 + i) * 3; X.fillStyle = '#58d6ff'; X.strokeStyle = '#0c3a57'; X.lineWidth = 2; X.beginPath(); X.moveTo(g[0], y - 12); X.lineTo(g[0] + 10, y - 2); X.lineTo(g[0], y + 12); X.lineTo(g[0] - 10, y - 2); X.closePath(); X.fill(); X.stroke(); });
  G.fire.forEach(f => { const q = f.l / f.m, r = f.r * (.6 + q * .5); X.globalAlpha = .75 * Math.min(1, q * 2); X.fillStyle = '#ff6a1a'; X.beginPath(); X.ellipse(f.x, f.y - Math.abs(Math.sin(t * 9 + f.x)) * 5, r, r * 1.200, 0, 0, TAU); X.fill(); X.fillStyle = '#ffd34d'; X.beginPath(); X.arc(f.x, f.y, r * .5, 0, TAU); X.fill(); }); X.globalAlpha = 1;
  const s = can() ? shot() : null; if (s) { const r = GC.shoot(h, b.x, b.y, s.a, s.p * (G.st === 'sink' ? 1 : 1.530), t, PH(), 110); X.fillStyle = '#fff'; r.path.forEach((q, i) => { if (i % 2) return; X.globalAlpha = Math.max(.12, .95 - i / 22); X.beginPath(); X.arc(q[0], q[1], 4, 0, TAU); X.fill(); }); X.globalAlpha = 1; if (G.aim) { X.save(); X.translate(b.x, b.y); X.rotate(s.a); X.fillStyle = s.p > .8 ? '#ff6b5a' : s.p > .5 ? '#ffcf5a' : '#7be38f'; const L = 26 + s.p * 66; X.beginPath(); X.moveTo(-18, 0); X.lineTo(-18 - L, -10); X.lineTo(-18 - L, 10); X.fill(); X.restore(); } }
  G.trail.forEach((q, i) => { X.globalAlpha = i / G.trail.length * .55; X.fillStyle = up('fire') ? '#ff7a1f' : TRAIL[sv.ball]; X.beginPath(); X.arc(q[0], q[1], BR() * .85 * i / G.trail.length, 0, TAU); X.fill(); }); X.globalAlpha = 1;
  FA.use(X); const L = G.foes.slice().sort((p, q) => p.y - q.y), ob = { t, frost: G.c === 2, stitch: 1 }; let ball = false; const doBall = () => { ball = true; if (G.st === 'fall') return; const z = G.sank ? Math.max(0, G.sank) : 1; if (z <= .01) return; if (b.inv > 0 && G.st !== 'ask' && Math.sin(t * 40) > .3) X.globalAlpha = .4; X.fillStyle = 'rgba(0,0,0,.4)'; X.beginPath(); X.ellipse(b.x + 2, b.y + BR() * .55, BR() * z, BR() * .65 * z, 0, 0, TAU); X.fill(); if (up('spike')) { X.fillStyle = '#c9d2dc'; X.strokeStyle = '#1b121f'; X.lineWidth = 1.500; const n = 6 + up('spike') * 2; for (let i = 0; i < n; i++) { const a = i / n * TAU + b.spin, R = BR(); X.beginPath(); X.moveTo(b.x + Math.cos(a - .22) * R * .8, b.y + Math.sin(a - .22) * R * .8); X.lineTo(b.x + Math.cos(a) * R * 1.600, b.y + Math.sin(a) * R * 1.600); X.lineTo(b.x + Math.cos(a + .22) * R * .8, b.y + Math.sin(a + .22) * R * .8); X.closePath(); X.fill(); X.stroke(); } } const gl = X.createRadialGradient(b.x, b.y, BR() * .8, b.x, b.y, BR() * 2.300); gl.addColorStop(0, 'rgba(255,255,255,.75)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = gl; X.beginPath(); X.arc(b.x, b.y, BR() * 2.300 * z, 0, TAU); X.fill(); drawBall(X, sv.ball, b.x, b.y, BR() * z, b.spin); X.globalAlpha = 1; };
  L.forEach(f => { if (!ball && f.y > b.y + 6) doBall(); FA.monster(f, ob); }); if (!ball) doBall();
  L.forEach(f => { if (!f.boss) return; const w = 420, x = W / 2 - w / 2; X.fillStyle = 'rgba(10,6,16,.85)'; X.fillRect(x - 4, 586, w + 8, 24); X.fillStyle = '#7d0812'; X.fillRect(x, 590, w, 16); X.fillStyle = f.shield ? '#b88cff' : '#ff3b4e'; X.fillRect(x, 590, w * (f.shield ? 1 : cl(f.hp / f.max, 0, 1)), 16); X.fillStyle = '#fff'; X.font = '900 17px Nunito,sans-serif'; X.textAlign = 'center'; X.textBaseline = 'alphabetic'; X.fillText(BOSS[G.c][0], W / 2, 580); });
  for (let i = 0; i < up('saw'); i++) { const a = t * 4.200 + i * TAU / up('saw'), x = b.x + Math.cos(a) * (BR() + 36), y = b.y + Math.sin(a) * (BR() + 36); X.save(); X.translate(x, y); X.rotate(t * 20); X.fillStyle = '#d5dbe4'; X.strokeStyle = '#1b121f'; X.lineWidth = 2; X.beginPath(); for (let k = 0; k < 16; k++) { const r = k % 2 ? 9 : 15; X.lineTo(Math.cos(k / 16 * TAU) * r, Math.sin(k / 16 * TAU) * r); } X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#7d0812'; X.beginPath(); X.arc(0, 0, 3.500, 0, TAU); X.fill(); X.restore(); }
  G.minis.forEach(m => drawBall(X, sv.ball, m.x, m.y, 7, t * 9));
  G.bolts.forEach(o => { X.save(); X.translate(o.x, o.y); X.rotate(o.a); if (o.k === 'arrow') { X.strokeStyle = '#1b121f'; X.lineWidth = 6; X.beginPath(); X.moveTo(-16, 0); X.lineTo(12, 0); X.stroke(); X.strokeStyle = '#efe6d2'; X.lineWidth = 3; X.stroke(); X.fillStyle = '#c9d2dc'; X.beginPath(); X.moveTo(10, -6); X.lineTo(22, 0); X.lineTo(10, 6); X.fill(); } else { const c = { orb: ['#8fd0ff', '#e9f6ff'], orb2: ['#ff5a1f', '#ffe08a'], ice: ['#5fd0ff', '#fff'] }[o.k]; X.shadowColor = c[0]; X.shadowBlur = 14; X.fillStyle = c[0]; X.beginPath(); X.arc(0, 0, 10, 0, TAU); X.fill(); X.shadowBlur = 0; X.fillStyle = c[1]; X.beginPath(); X.arc(0, 0, 5, 0, TAU); X.fill(); } X.restore(); });
  G.zaps.forEach(z => { for (const [w, c] of [[8, 'rgba(120,190,255,.5)'], [3, '#fff']]) { X.strokeStyle = c; X.lineWidth = w; X.beginPath(); X.moveTo(z.a[0], z.a[1]); for (let i = 1; i < 6; i++) X.lineTo(z.a[0] + (z.b[0] - z.a[0]) * i / 6 + rf(-10, 10), z.a[1] + (z.b[1] - z.a[1]) * i / 6 + rf(-10, 10)); X.lineTo(z.b[0], z.b[1]); X.stroke(); } });
  G.rings.forEach(r => { const q = 1 - r.l / .4; X.globalAlpha = 1 - q; X.fillStyle = 'rgba(255,170,60,.35)'; X.beginPath(); X.arc(r.x, r.y, r.R * q, 0, TAU); X.fill(); X.strokeStyle = '#fff1a8'; X.lineWidth = 9 * (1 - q) + 1; X.stroke(); X.globalAlpha = 1; });
  G.parts.forEach(p => { X.globalAlpha = Math.max(0, Math.min(1, p.l / p.m * 1.600)); X.fillStyle = p.c; if (p.g) { X.save(); X.translate(p.x, p.y - (p.z || 0)); X.rotate(p.a); if (p.g === 'bone') { X.fillStyle = '#efe6d2'; X.strokeStyle = '#1b121f'; X.lineWidth = 1.500; X.beginPath(); X.rect(-p.r * 1.300, -p.r * .3, p.r * 2.600, p.r * .6); X.arc(-p.r * 1.300, 0, p.r * .55, 0, TAU); X.arc(p.r * 1.300, 0, p.r * .55, 0, TAU); X.fill(); } else { X.beginPath(); X.ellipse(0, 0, p.r * 1.300, p.r * .8, 0, 0, TAU); X.fill(); } X.restore(); } else { X.beginPath(); X.arc(p.x, p.y, p.r, 0, TAU); X.fill(); } }); X.globalAlpha = 1;
  G.words.forEach(w => { X.globalAlpha = Math.min(1, w.l * 2.500); X.font = '900 ' + w.z + 'px Nunito,sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 5; X.strokeStyle = '#1b0a10'; X.lineJoin = 'round'; X.strokeText(w.t, w.x, w.y); X.fillStyle = w.c; X.fillText(w.t, w.x, w.y); }); X.globalAlpha = 1;
  if (!RM) G.fog.forEach(f => { const g = X.createRadialGradient(f[0], f[1], 0, f[0], f[1], f[2]); g.addColorStop(0, ['rgba(190,200,255,.08)', 'rgba(255,130,60,.05)', 'rgba(210,245,255,.08)'][h.w]); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(f[0] - f[2], f[1] - f[2], f[2] * 2, f[2] * 2); });
  const hurt = Math.max(G.red || 0, G.hp <= 1 && G.st === 'fight' ? .22 + Math.sin(t * 6) * .08 : 0), v = X.createRadialGradient(W / 2, HH / 2, 300, W / 2, HH / 2, 720); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, hurt > 0 ? 'rgba(150,0,12,' + Math.min(.85, .4 + hurt) + ')' : 'rgba(4,3,14,.55)'); X.fillStyle = v; X.fillRect(0, 0, W, HH); X.restore();
  if (G.combo > 2 && G.st === 'fight') { X.font = '900 30px Nunito,sans-serif'; X.textAlign = 'right'; X.textBaseline = 'middle'; X.fillStyle = '#ffcf5a'; X.strokeStyle = '#1b0a10'; X.lineWidth = 6; X.strokeText('×' + G.combo, W - 22, HH - 32); X.fillText('×' + G.combo, W - 22, HH - 32); }
}
let acc = 0;
function tick(real) {
  const h = H(), b = G.b; G.shake = Math.max(0, G.shake - real * 34); G.red = Math.max(0, (G.red || 0) - real); if (G.stop > 0) { G.stop -= real; return; }
  const dt = real * (G.aim && G.st === 'fight' && shot() ? .32 : 1); G.cool -= real; if (G.key.on) { if (keys.ArrowLeft) G.key.a -= real * 3; if (keys.ArrowRight) G.key.a += real * 3; }
  if (G.st === 'fight' || G.st === 'sink' || G.st === 'pause') {
    acc += dt; let end = ''; while (acc >= 1 / 240) { acc -= 1 / 240; G.t += 1 / 240;
      if (hyp(b.vx, b.vy) > 0 || (h.slide || h.spin || h.push)) { end = GC.step(h, b, G.t, 1 / 240, PH(), (w, x, y, v) => { FX[w === 'wall' ? 'wall' : w](v); if (w === 'pop') G.shake = Math.max(G.shake, 5); if (v > 300) dust(x, y, 4, COURSE[h.w].glow); }); if (end === 'cup') return sunk(); if (end === 'pit' || end === 'out') { if (end === 'pit') { FX.splash(); dust(b.x, b.y, 22, COURSE[h.w].pit[0]); } G.fell = G.fellT > G.t ? (G.fell || 0) + 1 : 1; G.fellT = G.t + 5; const p = G.st === 'fight' && G.fell > 1 ? (b.x = h.tee[0], b.y = h.tee[1], spot(140)) : G.back && free(G.back[0], G.back[1]) ? G.back : h.tee; b.vx = b.vy = 0; if (end === 'pit') { word(b.x, b.y - 20, 'Fell in!', '#ff9a7d', 26); G.combo = 0; } b.x = p[0]; b.y = p[1]; b.vx = b.vy = 0; b.inv = 1.500; if (!G || G.st === 'down') return; } }
      if (G.st === 'fight') ballHits(b, 1 + up('spike') + (up('giant') > 1 ? 1 : 0), .55 + up('giant') * .15, true); if (G.st !== 'fight' && G.st !== 'sink' && G.st !== 'pause') return; }
    b.inv -= dt; const sp = hyp(b.vx, b.vy); b.spin += sp * dt * .05; if (sp > 60) { G.trail.push([b.x, b.y]); } if (G.trail.length > 20 || sp <= 60) G.trail.shift();
    h.gems.forEach((g, i) => { if (!G.got[i] && hyp(b.x - g[0], b.y - g[1]) < 16 + BR()) { G.got[i] = 1; sv.gems++; keep(); FX.gem(); dust(g[0], g[1], 12, '#58d6ff'); hud(); } });
    if (G.st === 'fight') {
      foes(dt); if (!G || G.st !== 'fight') return; G.minis = G.minis.filter(m => { m.l -= dt; for (let i = 0; i < 4; i++) { const e = GC.step(h, m, G.t, dt / 4, { noCup: 1, dec: 110, drag: .3, max: 1500 }); if (e === 'pit' || e === 'out') return false; ballHits(m, 1, .5, false); } return m.l > 0; });
      for (let i = 0; i < up('saw'); i++) { const a = G.t * 4.200 + i * TAU / up('saw'), x = b.x + Math.cos(a) * (BR() + 36), y = b.y + Math.sin(a) * (BR() + 36); G.foes.slice().forEach(f => { if (!f.dead && !(f.sw > G.t) && hyp(f.x - x, f.y - f.r * .7 - y) < f.r + 14) { f.sw = G.t + .45; hurtFoe(f, 1, f.x - b.x, f.y - b.y, 160); } }); G.foes = G.foes.filter(f => !f.dead); }
      if (up('fire')) { if (sp > 220 && (G.fc = (G.fc || 0) - dt) <= 0) { G.fc = .045; const m = [0, 1.200, 2, 2.600][up('fire')]; G.fire.push({ x: b.x, y: b.y, l: m, m, r: [0, 13, 15, 21][up('fire')] }); } G.fire = G.fire.filter(f => (f.l -= dt) > 0); G.foes.slice().forEach(f => { if (!f.dead && !f.fly && !(f.fb > G.t) && G.fire.some(q => hyp(q.x - f.x, q.y - f.y + 4) < q.r + f.r * .7)) { f.fb = G.t + .6; f.burn = 1; hurtFoe(f, 1, f.x - b.x, f.y - b.y, 40); } }); G.foes = G.foes.filter(f => !f.dead); }
      if ((G.comboT -= dt) <= 0) G.combo = 0;
    }
  } else { acc = 0; G.t += dt; if (G.trail.length) G.trail.shift(); if (G.sank) G.sank = Math.max(.001, G.sank - dt * 3); }
  if (G.st === 'pause' || G.st === 'down') { G.pause -= TEST ? dt * 30 : dt; if (G.pause <= 0) ask(); }
  G.parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.g) { p.z += p.vz * dt; p.vz -= 700 * dt; p.a += p.s * dt; if (p.z < 0) { p.z = 0; if (!p.done && p.g === 'bit') { p.done = 1; Y.save(); trace(Y, h.floor); Y.clip(); Y.globalAlpha = .8; Y.fillStyle = p.c; Y.beginPath(); Y.ellipse(p.x, p.y, p.r * 1.500, p.r, p.a, 0, TAU); Y.fill(); Y.restore(); } p.vz = 0; p.vx *= .8; p.vy *= .8; p.s = 0; } } else { p.vx *= .96; p.vy *= .96; } p.l -= dt; }); G.parts = G.parts.filter(p => p.l > 0); if (G.parts.length > 420) G.parts.splice(0, G.parts.length - 420);
  G.rings = G.rings.filter(r => (r.l -= dt) > 0); G.zaps = G.zaps.filter(r => (r.l -= dt) > 0); G.words = G.words.filter(w => { w.y -= 46 * dt; return (w.l -= dt) > 0; }); G.fog.forEach(f => { f[0] += f[3] * dt; if (f[0] - f[2] > W) f[0] = -f[2]; });
}
function size() { const r = cv.getBoundingClientRect(), k = Math.min(1.500, devicePixelRatio || 1); cv.width = Math.max(480, Math.round(r.width * k)); cv.height = Math.round(cv.width * HH / W); }
addEventListener('resize', size); size();
function frame(n) { const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; if (G && $('#ov').hidden) { tick(dt); if (G) draw(); } requestAnimationFrame(frame); }
requestAnimationFrame(frame); menu();
if (TEST) window.__GOLF = { get G() { return G; }, H, start, hit, tick, sv, POW, near, hole, draw, set auto(v) { } };
})();
