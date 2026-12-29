/* © 2026 Alexis Tesnar. All rights reserved. Order of the Fox: rooms, battles, bosses. Math comes from unit-math.js. */
(function(){
'use strict';
const $=s=>document.querySelector(s),UM=window.UnitMath,A=window.FoxArt,H=UM.html,W=1120,HH=640,WALL=92,EDGE=40,TAU=Math.PI*2;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,TEST=/[?&]test=1/.test(location.search),SEC=TEST?15:1000;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rf=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.floor(Math.random()*l.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
(function(){const s=document.createElement('script');s.src='../arcade-send.js?v=20261216a';s.setAttribute('data-game','Order of the Fox');s.setAttribute('data-unit','mix');document.head.appendChild(s)})();
const send=(k,v)=>{try{if(window.ArcadeSend)ArcadeSend[k](v)}catch(e){}};

/* ---------- saved on this device ---------- */
const KEY='math5-order-of-the-fox';let sv={};try{sv=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
sv.gold=sv.gold||0;sv.own=sv.own||{sword:1};sv.up=sv.up||{};sv.eq=sv.eq||'sword';sv.sp=sv.sp||{fire:1};sv.spell=sv.spell||'fire';sv.room=sv.room||{};sv.done=sv.done||{};sv.star=sv.star||{};sv.friends=sv.friends||[];sv.rel=sv.rel||{};delete sv.blood;if(!sv.v2){sv.v2=1;sv.friends=sv.friends.map((k,i)=>A.KINS[i%A.KINS.length])}
const RANK=[[0,'Recruit'],[2,'Scout'],[5,'Fighter'],[9,'Blade'],[14,'Knight'],[20,'Captain'],[28,'Champion'],[38,'Warlord'],[50,'Shadow Knight'],[64,'Legend of the Order']],won=()=>Object.keys(sv.star).length,rank=()=>{const n=won();let i=0;while(i+1<RANK.length&&RANK[i+1][0]<=n)i++;return{n:RANK[i][1],i,next:RANK[i+1]?RANK[i+1][0]-n:0,up:RANK[i+1]&&RANK[i+1][1]}};
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};

/* ---------- halls: one for each unit ---------- */
const HALL={
  u0:['The Old Gate','#5b7a48','#54713f','#2f3d33','#ffd98a','goblin','Skarn, Goblin Warlord','rock'],
  u1:['The Block Quarry','#8d7050','#846748','#46352a','#ffbf75','ogre','Blockjaw the Crusher','crate'],
  u1a:['The Clockwork Keep','#6e6288','#665a80','#342c49','#ffe08a','bones','The Clock King','pillar'],
  u2:['The Split Caverns','#5d7d6c','#557463','#2b4038','#b8ffcf','slime','The Divided King','rock'],
  u3:['The Webbed Mine','#7a6547','#725d40','#3a2d22','#ffcf6a','spider','The Widow Queen','rock'],
  u4:['The Bone Storehouse','#66788c','#5e7084','#2c3848','#c4e2ff','bones','The Bone Baron','crate'],
  u5:['The Frozen Deep','#6f9fb5','#6695ab','#2f5468','#d8f6ff','dragon','Decimus, the Frost Dragon','ice'],
  u6:['The Stitched Woods','#7c5a6b','#735263','#3a2433','#ffc4d6','ogre','Morg the Stitched','tree'],
  u7:['The Star Tower','#4b5a8f','#445385','#1f2850','#cfdcff','bones','Captain Vex','pillar'],
  u7a:['The Giant’s Forge','#85664c','#7c5e45','#3f2a22','#ff9a5a','goblin','Ironhand the Forgemaster','pillar'],
  u8:['The Dragon Throne','#7c4444','#733d3d','#34181f','#ff8a5a','dragon','Ashfang, the Last Dragon','pillar']
};
const look=u=>{const l=HALL[u];return{name:l[0],a:l[1],b:l[2],wall:l[3],glow:l[4],body:l[5],boss:l[6],prop:l[7],frost:u==='u5',stitch:u==='u6'}};
const LV=u=>UM.UNITS.findIndex(x=>x.id===u);
function rooms(uid){
  const S=UM.unit(uid).skills.map((s,i)=>i),out=[];
  if(S.length>7){for(let i=0;i<S.length;i+=2)out.push({steps:S.slice(i,i+2)})}else S.forEach(i=>out.push({steps:[i]}));
  out.push({boss:1,steps:S});return out;
}
const skillOf=(uid,i)=>UM.unit(uid).skills[i];

/* ---------- weapons, spells, relics ---------- */
const WEAP=[
  {k:'sword',n:'Iron Sword',d:'Quick, wide cuts. A good blade for any fight.',c:0,dmg:[1,1,1.9],dur:.27,at:.07,reach:96,arc:1.2,kb:230},
  {k:'daggers',n:'Twin Daggers',d:'Very fast. Short reach. Lucky hits do double damage.',c:40,dmg:[.6,.6,.6,1.3],dur:.16,at:.04,reach:76,arc:1,kb:90,crit:.25},
  {k:'spear',n:'Long Spear',d:'Stabs far and goes through a whole line of monsters.',c:70,dmg:[1.2,1.2,2.1],dur:.31,at:.09,reach:150,arc:.24,kb:260,line:30},
  {k:'axe',n:'Battle Axe',d:'Slow, but it cleaves everything around the front.',c:100,dmg:[2,2.7],dur:.46,at:.15,reach:112,arc:1.65,kb:360},
  {k:'bow',n:'Longbow',d:'Hits from far away. Every third shot fires three arrows.',c:130,dmg:[1.25,1.25,1.25],dur:.36,at:.13,reach:460,arc:.2,kb:170,shot:1},
  {k:'flail',n:'Spiked Flail',d:'Swings in a full circle. Great when you are surrounded.',c:170,dmg:[1.5,1.5,2.2],dur:.5,at:.12,reach:118,arc:3.15,kb:280},
  {k:'hammer',n:'War Hammer',d:'Huge slam that shakes the floor and stuns.',c:210,dmg:[3.2],dur:.66,at:.38,reach:104,arc:9,kb:470,slam:1},
  {k:'flame',n:'Flame Sword',d:'Sets monsters on fire.',c:280,dmg:[1.2,1.2,2.2],dur:.27,at:.07,reach:104,arc:1.25,kb:230,burn:2}
];
const WP=k=>WEAP.find(w=>w.k===k);
const SPELL=[{k:'fire',n:'Fireball',d:'Flies out and explodes.',c:0},{k:'ice',n:'Ice Blast',d:'Freezes every monster near you.',c:60},{k:'storm',n:'Lightning',d:'Strikes up to six monsters.',c:120}];
const RIC={heart:'<path d="M12 21C3 15 2 9 5 6c3-3 6 0 7 2 1-2 4-5 7-2 3 3 2 9-7 15z" fill="#d8434a"/>',sharp:'<path d="M4 20 15 5l4-1-1 4L7 21z" fill="#dfe6ee"/><path d="m6 15 4 4" stroke-width="2.500"/>',ember:'<path d="M12 2c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-4 3-6 1 1 1 2 1 3 2-2 3-6 2-10z" fill="#ff8a2a"/>',boots:'<path d="M7 3h6v9l7 4v4H5v-6z" fill="#8a5a2b"/><path d="M2 8h3M1 12h3"/>',moss:'<path d="M20 4C9 4 4 9 5 19c10 1 15-4 15-15z" fill="#5fae5a"/><path d="M5 19 14 10"/>',thorn:'<path d="m12 2 3 6 7-1-4 5 4 6-7-1-3 5-3-5-7 1 4-6-4-5 7 1z" fill="#7a9a4a"/>',clover:'<circle cx="8" cy="8" r="4" fill="#4fae5f"/><circle cx="16" cy="8" r="4" fill="#4fae5f"/><circle cx="8" cy="15" r="4" fill="#4fae5f"/><circle cx="16" cy="15" r="4" fill="#4fae5f"/><path d="m12 13 3 9"/>',frost:'<path d="M12 2v20M3 7l18 10M21 7 3 17" stroke="#8fdcff" stroke-width="3"/>',storm:'<path d="M14 2 5 13h6l-2 9 10-12h-6z" fill="#ffd34d"/>',gold:'<circle cx="12" cy="12" r="9" fill="#f2b84b"/><circle cx="12" cy="12" r="5" fill="none"/>',book:'<path d="M4 4h7l1 2 1-2h7v15h-7l-1 2-1-2H4z" fill="#6b5ad8"/><path d="M12 6v14"/>',reach:'<path d="M3 21 18 6M14 4l7-1-1 7" /><path d="M3 15v6h6"/>'};
const RELIC=[
  {k:'heart',n:'Heart Charm',d:'One more heart.'},{k:'sharp',n:'Whetstone',d:'Your weapon hits 25% harder.'},{k:'ember',n:'Ember Ring',d:'Hits can set monsters on fire.'},
  {k:'boots',n:'Swift Boots',d:'Move and roll faster.'},{k:'moss',n:'Mending Moss',d:'Get 1 heart back after each battle.'},{k:'thorn',n:'Thorn Cloak',d:'Monsters that hit you get hurt too.'},
  {k:'clover',n:'Iron Clover',d:'1 in 5 hits does double damage.'},{k:'frost',n:'Frost Cape',d:'Roll into monsters to freeze them.'},{k:'storm',n:'Storm Feather',d:'Every 6th hit throws lightning.'},
  {k:'gold',n:'Lucky Coin',d:'Monsters drop double gold.'},{k:'book',n:'Spell Book',d:'Hold one more spell.'},{k:'reach',n:'Long Grip',d:'Your weapon reaches farther.'}
];
const RI=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="#1b121f" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+RIC[k]+'</svg>';
const has=k=>!!G&&(sv.rel[G.uid]||[]).includes(k),count=k=>G?(sv.rel[G.uid]||[]).filter(x=>x===k).length:0;
const ICON={};WEAP.forEach(w=>{ICON[w.k]=A.icon(w.k)});
const power=()=>(1+.3*(sv.up[sv.eq]||0))*(1+.25*count('sharp'))*(G&&G.fury?1.5:1);
const maxHp=()=>(sv.hard?6:8)+count('heart'),maxSpell=()=>3+count('book');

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
const FX={
  right(){[523,659,784].forEach((f,i)=>tone('triangle',f,i*.07,.16,.16))},wrong(){tone('triangle',262,0,.18,.13,220);tone('triangle',196,.17,.3,.13,150)},
  swing(h){hiss(0,h?.22:.12,h?.35:.24,'bandpass',h?500:1100,h?1700:3600)},cut(){hiss(0,.07,.4,'highpass',2600);tone('triangle',240,0,.09,.2,120);hiss(.01,.12,.22,'lowpass',900,200)},big(){tone('triangle',220,0,.16,.34,100);hiss(0,.16,.34,'bandpass',1000,300);hiss(0,.05,.24,'highpass',3000)},
  boom(){tone('sine',190,0,.38,.42,95);hiss(0,.32,.34,'bandpass',420,160)},clang(){tone('triangle',1250,0,.12,.1,900);tone('triangle',2100,0,.25,.1,1900)},bow(){tone('triangle',320,0,.08,.16,120);hiss(0,.1,.16,'highpass',2400)},
  hurt(){tone('triangle',300,0,.24,.24,130);hiss(0,.12,.3,'lowpass',800)},die(p){tone('triangle',p*1.300,0,.28,.2,110);hiss(.03,.2,.22,'lowpass',700,120)},growl(p){const q=Math.max(150,p);tone('triangle',q*1.200,0,.36,.12,q*.75);hiss(0,.32,.13,'bandpass',420,240)},roar(){tone('triangle',250,0,1,.3,115);tone('sine',190,.04,1,.25,105);for(let i=0;i<5;i++)hiss(i*.15,.24,.34-.05*i,'bandpass',760-i*90,300)},
  smash(){hiss(0,.2,.35,'bandpass',2400,800);tone('triangle',700,0,.08,.1,300)},coin(){tone('triangle',1175,0,.06,.09);tone('triangle',1568,.05,.12,.09)},door(){tone('triangle',130,0,.5,.12,180);hiss(.05,.45,.22,'bandpass',520,320)},roll(){hiss(0,.2,.2,'bandpass',500,1500)},
  fire(){hiss(0,.4,.34,'lowpass',400,2200);tone('triangle',180,0,.35,.12,420)},ice(){[1400,1900,2500].forEach((f,i)=>tone('sine',f,i*.05,.3,.08,f*.7));hiss(0,.3,.16,'highpass',4000)},zap(){tone('triangle',1500,0,.18,.16,200);hiss(0,.2,.3,'highpass',1800)},
  creep(){const k=ri(0,3);if(k===0){tone('sine',233,0,1.500,.06,185);tone('sine',247,.1,1.500,.05,196)}else if(k===1){for(let i=0;i<4;i++)hiss(i*.17,.16,.07,'bandpass',rf(1400,2600),rf(900,3000))}else if(k===2){tone('triangle',rf(300,360),0,.9,.035,rf(210,250));tone('triangle',rf(420,460),.25,.8,.025,300)}else{tone('sine',900,0,.05,.04,500);tone('sine',820,.5,.05,.035,480);tone('sine',760,1,.05,.03,460)}},
  rise(){tone('triangle',120,0,.8,.16,240);tone('sine',180,.05,.8,.1,340);hiss(0,.7,.16,'bandpass',400,1200)},gust(){hiss(0,1.100,.4,'bandpass',900,240);tone('sine',210,.2,1.200,.1,130)},
  win(){[392,523,659,784,1047].forEach((f,i)=>tone('triangle',f,i*.11,.28,.16))},fall(){[330,262,196].forEach((f,i)=>tone('triangle',f,i*.2,.32,.15))}
};
/* music: soft pads and a music-box tune while you think; drums and bass join in for a battle */
let mStep=0,mNext=0;const ROOT=[110,87.310,98,82.410],CH=[[0,3,7],[0,4,7],[0,4,7],[0,4,7]],ARP=[0,2,1,2,0,2,1,3],BS=[0,null,0,null,7,null,0,null,0,null,0,3,null,7,null,5];
function beat(s,t,hot,bs){const bar=(s/16|0)%4,root=ROOT[bar]*2,N=n=>Math.pow(2,n/12),q=s%16;
  if(q===0)for(const n of CH[bar])pad(root*N(n),t,60/112*4.200,hot?.07:.1);
  if(q%2===0&&(hot||q%4===0)){const k=ARP[q/2],n=k===3?12:CH[bar][k];tone('triangle',root*2*N(n),t,.42,hot?.11:.1,0,mus)}
  if(!sv.calm&&!hot&&s%64===40){tone('sine',root*4*N(1),t,1.400,.05,root*4*N(0),mus)}
  if(hot){if(BS[q]!==null){tone('triangle',root*N(BS[q]>=7?BS[q]-12+12:BS[q]),t,.2,.26,0,mus)}
    if(q%4===0||(bs&&q===14)){tone('sine',210,t,.13,.5,100,mus);hiss(t,.02,.12,'bandpass',1800,0,mus)}
    if(q===4||q===12)hiss(t,.1,.26,'bandpass',1900,1100,mus);if(q%2)hiss(t,.025,.07,'highpass',6500,0,mus);if(bs&&q>11)tone('sine',260-(q-12)*30,t,.12,.3,120,mus)}}
setInterval(()=>{if(!on()||!G||sv.nomusic||document.hidden||!$('#oMap').hidden){mNext=0;return}const now=AC.currentTime,hot=G.phase==='fight'&&G.foes.some(f=>f.st!=='dead');mus.gain.setTargetAtTime(hot?.42:.3,now,.3);if(mNext<now)mNext=now+.06;
  while(mNext<now+.28){beat(mStep++,mNext,hot,G.boss);mNext+=60/(G.boss?126:112)/4}},90);
const lab=()=>{$('#bSound').textContent=sv.mute?'Sound off':'Sound on';$('#bMusic').textContent=sv.nomusic?'Music off':'Music on'};lab();
$('#bSound').onclick=e=>{sv.mute=!sv.mute;keep();lab();ac();e.currentTarget.blur()};$('#bMusic').onclick=e=>{sv.nomusic=!sv.nomusic;keep();lab();ac();e.currentTarget.blur()};

/* ---------- state ---------- */
const cv=$('#cv'),cx=cv.getContext('2d');let G=null,keys={},joy=null,aim=null,hold=0,last=0,VW=W,VH=HH,SC=1;
const gore=document.createElement('canvas');gore.width=W;gore.height=HH;const gx=gore.getContext('2d');
const DOOR={x:W-20,y:360};
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;const d=Math.min(2,window.devicePixelRatio||1)*QL,w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const z=r.width<620?1.750:1.060;VW=Math.min(W,W/z);VH=VW*h/w;if(VH>HH){VH=HH;VW=VH*w/h}SC=w/VW}
function start(uid,ix){
  const R=rooms(uid);ix=cl(ix==null?(sv.room[uid]||0):ix,0,R.length-1);if(ix===0)sv.rel[uid]=[];
  G={uid,ix,R,L:look(uid),lv:LV(uid),p:{x:80,y:360,face:1,dx:1,dy:0,t:0,inv:0,roll:0,rollT:.42,rollCd:0,atk:null,step:0,stepT:0,squash:0,hurt:0,slow:0,kx:0,ky:0,down:0},foes:[],shots:[],parts:[],texts:[],props:[],pots:[],grass:[],loot:[],rings:[],zones:[],bolts:[],todo:[],
    t:0,shake:0,stop:0,flash:0,fade:1,phase:'intro',mode:'wave',q:null,tries:0,first:0,asked:0,right:0,miss:[],battle:0,need:8,chamber:0,open:false,streak:0,fury:false,spell:1,hits:0,downs:0,eyes:[],lit:1,litTo:1,lurk:0,beat:0,creep:4,cam:{x:0,y:0},boss:!!R[ix].boss,cage:null};
  G.hp=maxHp();chamber();$('#oMap').hidden=$('#oMsg').hidden=$('#oShop').hidden=true;closeAsk();hud();intro();
}
const after=(s,fn)=>G.todo.push({t:s,fn});

/* ---------- a new chamber: four in each room, all different ---------- */
function chamber(){
  gx.clearRect(0,0,W,HH);floorKey='';Object.assign(G,{props:[],pots:[],grass:[],loot:[],shots:[],zones:[],foes:[],parts:[],rings:[],open:false,cage:null});const p=G.p;p.x=80;p.y=360;p.kx=p.ky=0;p.atk=null;p.roll=0;p.slow=0;
  const add=(x,y,r)=>G.props.push({x,y,r,v:ri(0,2)}),plan=G.boss?-1:(G.ix*3+G.chamber+ri(0,1))%6;
  if(plan===0){add(400,250,34);add(720,250,34);add(400,480,34);add(720,480,34)}else if(plan===1){add(600,240,42);add(300,500,28);add(830,520,30)}else if(plan===2){add(430,210,32);add(560,210,32);add(560,530,32);add(690,530,32)}
  else if(plan===3){add(350,300,30);add(560,480,34);add(770,280,30)}else if(plan===4){add(500,280,36);add(620,450,36)}else if(plan===5){add(320,480,30);add(480,220,30);add(690,500,30);add(860,240,30)}else for(const q of [[190,190],[930,190],[190,560],[930,560]])add(q[0],q[1],30);
  for(let i=0;i<ri(5,7);i++){const e=Math.random()<.6,x=e?rf(150,W-120):pick([rf(66,110),rf(W-150,W-80)]),y=e?pick([WALL+44,HH-42]):rf(WALL+60,HH-60);if((Math.abs(y-360)>80)&&G.props.every(o=>hyp(o.x-x,o.y-y)>o.r+30)&&G.pots.every(o=>hyp(o.x-x,o.y-y)>40))G.pots.push({x,y,k:ri(0,2),ok:1})}
  for(let c=0;c<7;c++){const X=rf(100,W-80),Y=rf(WALL+60,HH-40);for(let i=0;i<ri(4,8);i++){const x=X+rf(-60,60),y=Y+rf(-30,30);if(x>50&&x<W-50&&y>WALL+30&&y<HH-26)G.grass.push({x,y,h:rf(12,22),s:rf(0,6),ok:1})}}
}
const HP={goblin:3,bomber:2.4,bones:2.6,bat:1.3,slime:3,ogre:8,spider:2.4,wisp:2.4},SPD={goblin:112,bomber:88,bones:74,bat:140,slime:0,ogre:58,spider:150,wisp:62},RAD={goblin:22,bomber:21,bones:21,bat:18,slime:23,ogre:32,spider:22,wisp:20};
function foe(k,x,y,o){const f={k,x,y,hp:HP[k]*(1+G.lv*.03)*(sv.hard?1.35:1),r:RAD[k],sp:SPD[k]*rf(.92,1.080)*(sv.hard?1.2:1),t:rf(0,6),st:'spawn',mt:0,cd:rf(.4,1.500),vx:0,vy:0,z:0,hit:0,ice:0,burn:0,face:-1,hue:ri(0,2),side:pick([-1,1]),pitch:rf(120,230)};Object.assign(f,o||{});f.max=f.hp;return f}
function spot(r){let x,y,t=0;do{x=rf(330,W-90);y=rf(WALL+50,HH-46)}while(t++<90&&(hyp(G.p.x-x,G.p.y-y)<230||G.props.some(o=>hyp(o.x-x,o.y-y)<o.r+r+8)||G.foes.some(o=>o.st!=='dead'&&hyp(o.x-x,o.y-y)<o.r+r+4)));return[x,y]}
const CAST={u0:['goblin','goblin','bat'],u1:['goblin','ogre','bat','goblin'],u1a:['bones','goblin','bat','bones'],u2:['slime','slime','bat','goblin'],u3:['spider','spider','bat','bomber'],u4:['bones','bones','goblin','ogre'],u5:['wisp','slime','bones','wisp'],u6:['spider','bat','ogre','goblin'],u7:['wisp','bones','bat','wisp'],u7a:['goblin','bomber','ogre','goblin'],u8:['goblin','ogre','wisp','bones','bomber','spider']};
const COST={ogre:2.200,goblin:1,bomber:1.100,bones:1.100,bat:.7,slime:1.200,spider:1,wisp:1.200};
function spawn(k,o){const s=spot(RAD[k]),f=foe(k,s[0],s[1],o);G.foes.push(f);puff(f.x,f.y-10,'#4b3a5e',9,1);return f}
function wave(){
  let b=3+G.battle*.38+G.ix*.2+G.lv*.16,n=0;const c=CAST[G.uid];if(G.battle===G.need-1)b+=1.500;if(G.wv>1)b*=.92+G.wv*.06;
  while(b>.6&&n<8){let k=pick(c);if(COST[k]>b+.4)k=c[0];if(COST[k]>b+.6)k='bat';if(k==='ogre'&&G.foes.filter(f=>f.k==='ogre'&&f.st!=='dead').length>1)k=c[0];spawn(k);b-=COST[k];n++}
}
function guards(){const c=CAST[G.uid].filter(k=>k!=='ogre');for(let i=0;i<4+(G.lv>5?1:0);i++)spawn(pick(c));FX.rise();if(G.hp<maxHp())G.loot.push({k:'heart',x:rf(200,W-200),y:rf(WALL+90,HH-90),vx:0,vy:0,t:0})}
function next(){if(!G)return;G.mode='wave';if(!sv.calm&&(G.battle===3||G.battle===6)){G.litTo=0;FX.gust();waitMsg('The torches go out…',2.200)}G.wv=1;G.wvN=G.battle?4:3;wave();FX.rise();G.phase='scene';after(.75,ask)}

/* ---------- questions ---------- */
function stepNow(){const r=G.R[G.ix];return r.steps[Math.floor(G.right/3)%r.steps.length]}
function make(){
  const r=G.R[G.ix],lv=G.streak>=6?2:G.right>=3||G.boss?1:0;
  if(!G.boss&&G.asked<2)return UM.skill(G.uid,skillOf(G.uid,stepNow()).id,0);
  if(G.miss.length&&G.asked-G.miss[0].at>=3){const m=G.miss.shift(),q=UM.skill(m.u,m.s,0);q.again=1;return q}
  return G.boss?(Math.random()<.75?UM.skill(G.uid,skillOf(G.uid,pick(r.steps)).id,lv):UM.build(G.uid,r.steps.length-1,lv)):UM.build(G.uid,stepNow(),lv);
}
const calm=()=>{keys={};joy=null;hold=0;aim=null};
function closeAsk(){$('#ask').hidden=true;$('#stage').classList.remove('asking')}
function ask(same){
  G.phase='ask';calm();waitMsg('');if(same!==true){G.q=make();G.tries=0;G.asked++}
  const q=G.q,u=UM.unit(q.from||q.unit),own=UM.unit(G.uid),sk=u.skills.find(s=>s.id===q.skill)||UM.unit(q.unit).skills.find(s=>s.id===q.skill)||own.skills.find(s=>s.id===q.skill)||{name:own.name};
  $('#pUnit').textContent=UM.label(G.uid);$('#pSkill').innerHTML=sk.name;$('#pTag').innerHTML=q.again?'<span class="tag">Try this kind again</span>':q.unit!==G.uid?'<span class="tag">Review: '+UM.unit(q.unit).n+'</span>':'';
  $('#pWhy').textContent=G.mode==='revive'?'You fell! Get this right to stand back up with full hearts.':G.boss?'Break the shield! A right answer cracks one ring.':'Everything is frozen. Take your time.';
  $('#pQ').className='q'+(q.q.length>46?' long':'');$('#pQ').innerHTML=H(q.q);
  const ch=UM.choices(q,4),box=$('#pC');box.className='ch'+(ch.some(c=>c.length>17)?' one':'');box.innerHTML='';
  ch.forEach(c=>{const b=document.createElement('button');b.type='button';b.innerHTML=H(c);b.dataset.v=c;b.onclick=()=>answer(c,b);box.appendChild(b)});
  fb('');$('#bGo').hidden=true;$('#ask').hidden=false;$('#ask').scrollTop=0;$('#stage').classList.add('asking');hud();
}
function fb(h,k){const f=$('#pF');f.className='fb'+(h?' show '+k:'');f.innerHTML=h||''}
const lock=()=>$('#pC').querySelectorAll('button').forEach(b=>{b.disabled=true});
function answer(v,b){
  if(!G||G.phase!=='ask'||b.disabled)return;ac();const q=G.q,ok=UM.same(v,q.a),g=$('#bGo');send('answer',ok);lock();
  if(ok){
    const first=G.tries===0;G.streak=first?G.streak+1:0;if(first){G.first++;G.spell=Math.min(maxSpell(),G.spell+1)}G.fury=G.streak>=3;if(G.mode!=='revive'){G.right++;G.hp=Math.min(maxHp(),G.hp+(first?3:1))}b.className='yes';FX.right();
    fb('<b>'+(first?pick(['Correct.','Direct hit.','Right.']):'Correct.')+'</b> '+H(q.e)+'<p>'+(first?'+1 spell, +3 hearts'+(G.fury?'. FURY! Your weapon hits harder.':'. '+(3-G.streak)+' more in a row for Fury.'):'Now fight!')+'</p>','ok');
    g.hidden=false;g.disabled=false;g.textContent=G.mode==='revive'?'Get back up!':G.boss?'Strike the shield!':'Fight!';g.onclick=go;try{g.focus({preventScroll:true})}catch(e){}g.scrollIntoView({block:'nearest'});hud();
  }else{
    G.tries++;G.streak=0;G.fury=false;b.className='no';FX.wrong();if(G.tries===1)G.miss.push({u:q.from||q.unit,s:q.from?pick(UM.unit(q.from).skills).id:q.skill,at:G.asked});
    const w=q.why[v],n=G.tries;fb('<b>Not yet.</b> '+H(w?w[0]:q.h)+(n>1&&w?'<p><b>Hint:</b> '+H(q.h)+'</p>':'')+(n>2?'<p><b>Look:</b> '+H(q.e)+'</p><p>Next is a new one like it.</p>':''),'no');
    let s=n>2?8:5;g.hidden=false;g.disabled=true;const me=G,tick=()=>{if(G!==me||G.phase!=='ask')return;if(s>0){g.textContent='Read the hint… '+s;s--;setTimeout(tick,SEC)}else{g.disabled=false;g.textContent=n>2?'Try a new one':'Try again';g.onclick=()=>{if(n>2){G.q=UM.again(q);G.tries=1}ask(true)}}};tick();g.scrollIntoView({block:'nearest'});hud();
  }
}
function go(){
  if(!G||G.phase!=='ask')return;closeAsk();calm();if(document.activeElement)document.activeElement.blur();const p=G.p,bs=G.foes.find(f=>f.boss&&f.st!=='dead');
  if(G.mode==='revive'){G.mode=G.was;p.down=0;G.hp=maxHp();p.inv=2.200;G.zones=[];G.shots=G.shots.filter(s=>!s.foe);G.rings.push({x:p.x,y:p.y-16,r:10,R:220,t:0,c:'#ffe7a0'});FX.boom();for(const f of G.foes)if(f.st!=='dead'&&!f.boss){const d=hyp(f.x-p.x,f.y-p.y)||1;if(d<230){f.vx=(f.x-p.x)/d*620;f.vy=(f.y-p.y)/d*620}f.st='move';f.cd=rf(1,2)}else if(f.boss&&f.st!=='dead'){f.st='move';f.cd=2;f.z=0}G.phase='fight';hud();return}
  if(bs&&bs.shield>0){bs.shield--;G.shake=9;FX.clang();FX.big();G.flash=.5;burst(bs.x,bs.y-60,'#d5b8ff',26);text(bs.x,bs.y-150,bs.shield?'CRACK!':'SHIELD BROKEN!','#e6d5ff',30);
    if(bs.shield===2){G.phase='scene';after(1.100,ask)}else if(bs.shield===1){G.gd=1;guards();G.phase='fight';waitMsg('Beat the guards!',2)}else{bs.st='move';bs.cd=1;G.phase='fight';waitMsg('Now! Hit the boss!',2)}
  }else{G.phase='fight';text(p.x,p.y-90,G.fury?'FURY!':'FIGHT!',G.fury?'#ff7a4a':'#fff',34);if((sv.rolls||0)<6)waitMsg('See red on the floor? Press R to ROLL away!',4)}hud();
}
function waitMsg(a,s){const w=$('#wait');w.hidden=!a;w.textContent=a||'';clearTimeout(waitMsg.t);if(s)waitMsg.t=setTimeout(()=>{w.hidden=true},s*1000)}

/* ---------- room intro: a worked example with a read timer ---------- */
function modal(h){$('#msg').innerHTML=h;$('#oMsg').hidden=false;$('#oMsg').scrollTop=0}
function intro(){
  G.phase='intro';const r=G.R[G.ix],s0=skillOf(G.uid,r.steps[0]),ex=UM.skill(G.uid,s0.id,0);
  modal('<div class="unit">'+UM.label(G.uid)+' · '+G.L.name+'</div><h2>'+(G.boss?'Boss: '+G.L.boss:'Room '+(G.ix+1)+' of '+G.R.length+': '+r.steps.map(i=>skillOf(G.uid,i).name).join(' and '))+'</h2><p>'+(G.boss?'This battle mixes everything in the unit. Only right answers can break the boss’s shield.':(G.ix?'This builds on Room '+G.ix+'. ':'')+'Try this one in your head first.')+'</p><div class="ex">'+H(ex.q)+'<div>'+H(ex.h)+'</div><div id="mAns" hidden><div class="ans">Answer: '+H(ex.a)+'</div><div>'+H(ex.e)+'</div></div></div><button class="btn go" id="mGo" disabled></button>');
  const g=$('#mGo'),me=G,count=(s,word,done)=>{const t=()=>{if(G!==me||!g.isConnected)return;if(s>0){g.disabled=true;g.textContent=word+'… '+s;s--;setTimeout(t,SEC)}else{g.disabled=false;done();g.focus()}};t()};
  count(8,'Think about it',()=>{g.textContent='Show the answer';g.onclick=()=>{ac();$('#mAns').hidden=false;FX.coin();count(5,'Read it',()=>{g.textContent=G.boss?'Face the boss':'Enter the room';g.onclick=()=>{ac();FX.door();$('#oMsg').hidden=true;enter()}})}});hud();
}
function enter(){
  G.phase='scene';G.fade=1;if(!G.boss){if(!sv.rolls){G.drill=1;G.phase='walk';hud();waitMsg('Try this first: press R or the ROLL button to roll.');return}after(.45,next);return}
  const k=G.L.body,b=foe(k,W-300,350,{boss:1,r:{goblin:50,ogre:58,bones:52,slime:62,spider:58,dragon:62}[k],shield:3,back:2,name:G.L.boss,sp:{spider:120,slime:0,dragon:74,ogre:78}[k]||96,cd:2});b.hp=b.max=120*(sv.hard?1.3:1)*(.55+.45*(1+.3*(sv.up[sv.eq]||0))*(1+.25*count('sharp')));G.foes.push(b);G.lurk=sv.calm?0:2.900;FX.rise();after(sv.calm?.5:2.300,()=>{G.lurk=0;G.flash=.7;FX.roar();FX.boom();G.shake=18;text(W-300,190,G.L.boss,'#ffd9c9',30)});after(3.900,ask);
}

/* ---------- blood, sparks, words ---------- */
function puff(x,y,c,n,s){for(let i=0;i<n;i++){const a=rf(0,TAU),v=rf(30,130)*(s||1);G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-20,g:-20,t:0,life:rf(.4,.9),c,r:rf(4,11),soft:1})}}
function burst(x,y,c,n,s){for(let i=0;i<n;i++){const a=rf(0,TAU),v=rf(80,330)*(s||1);G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:560,t:0,life:rf(.25,.6),c,r:rf(2,5)})}}
const GORE={goblin:'#a51d2a',bomber:'#a51d2a',ogre:'#8f1a34',bat:'#a51d2a',spider:'#6f8f2a',slime:'#4a9a55',wisp:'#7cc0ff',bones:'#e9e2d0',dragon:'#a51d2a',hero:'#a51d2a'};
function bleed(k,x,y,dx,dy,n){
  const c=GORE[k]||'#a51d2a';if(k==='wisp'){burst(x,y,k==='wisp'?c:'#ffe9b8',Math.ceil(n*.7));return}
  if(k==='bones'){for(let i=0;i<Math.ceil(n*.6);i++)G.parts.push({x,y,vx:dx*rf(60,260)+rf(-90,90),vy:dy*rf(40,160)+rf(-180,-40),g:620,t:0,life:rf(.4,.8),c,r:rf(2,4),bone:1,a:rf(0,6)});return}
  const b=Math.atan2(dy,dx);for(let i=0;i<n;i++){const a=b+rf(-.75,.75),v=rf(60,380);G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-rf(20,150),g:640,t:0,life:rf(.25,.6),c,r:rf(1.500,4.500),fl:y+rf(14,40),stain:Math.random()<.55})}
}
function stain(x,y,r,c){if(y<WALL+14||y>HH-20)return;gx.globalAlpha=.5;gx.fillStyle=c;gx.beginPath();gx.ellipse(x,y,r*rf(1.200,2.200),r*rf(.6,1),rf(-.4,.4),0,TAU);gx.fill();gx.globalAlpha=1}
function pool(f){if(f.k==='bones'||f.k==='wisp')return;const c=GORE[f.k];for(let i=0;i<(f.boss?22:8);i++)stain(f.x+rf(-1,1)*f.r*1.300,f.y+rf(-.5,.5)*f.r,rf(4,f.r*.42),c)}
function text(x,y,s,c,b){G.texts.push({x,y,s,c:c||'#fff',t:0,b:b||20})}

/* ---------- hitting monsters ---------- */
function hurt(f,d,kx,ky,o){
  o=o||{};if(f.st==='dead'||f.st==='spawn')return 0;
  if(f.boss&&f.shield>0){if(!(f.clang>G.t)){f.clang=G.t+.35;FX.clang();burst(f.x,f.y-50,'#d5b8ff',5);text(f.x,f.y-130,'BEAT THE GUARDS FIRST!','#e6d5ff',22);if(!o.dot&&!o.zap&&!WP(sv.eq).shot){const p=G.p,d=hyp(p.x-f.x,p.y-f.y)||1;p.kx=(p.x-f.x)/d*520;p.ky=(p.y-f.y)/d*520;p.atk=null}}return 0}
  let cr=o.crit&&Math.random()<o.crit;if(!o.dot&&has('clover')&&Math.random()<.2)cr=true;if(cr)d*=2;if(f.ice>0)d*=1.300;
  f.hp-=d;f.hit=.11;const m=f.boss?.12:f.k==='ogre'?.45:1;f.vx+=kx*m;f.vy+=ky*m;
  if(o.dot){if(Math.random()<.3)burst(f.x,f.y-f.r,'#ff9a3c',2,.5)}else{
    const l=hyp(kx,ky)||1;bleed(f.k,f.x,f.y-f.r*.9,kx/l,ky/l,o.big?13:7);G.stop=RM?0:Math.max(G.stop,o.big?.075:.038);G.shake=Math.max(G.shake,o.big?6:2.500);
    text(f.x+rf(-14,14),f.y-f.r*2.500,String(Math.round(d*10)),cr?'#ffd34d':'#fff',cr?28:o.big?24:19);if(o.big)FX.big();else FX.cut();
    if(!f.boss&&(f.k!=='ogre'||o.stun)&&(f.st==='wind'||f.st==='act')&&(o.big||Math.random()<.35)){f.st='rec';f.mt=0;f.rec=.5;f.z=0}if(o.stun&&!f.boss){f.st='rec';f.mt=0;f.rec=1;f.z=0}
    if(o.burn)f.burn=Math.max(f.burn,o.burn);if(has('ember')&&Math.random()<.25)f.burn=Math.max(f.burn,2);if(has('storm')&&!o.zap&&++G.hits%6===0)zap(f,3,.8)}
  if(f.boss&&f.back>0&&f.hp<=f.max*f.back/3){f.hp=f.max*f.back/3;f.back--;f.shield=3;f.st='move';f.mt=0;f.z=0;f.burn=0;G.zones=[];G.shots=G.shots.filter(s=>!s.foe);G.foes.forEach(o2=>{if(o2!==f&&o2.st!=='dead')die(o2)});FX.roar();G.shake=12;text(f.x,f.y-150,'THE SHIELD IS BACK!','#e6d5ff',26);G.phase='scene';calm();f.vx=(f.x<W/2?-1:1)*0;after(1.500,ask);hud();return 1}
  if(f.hp<=0)die(f);return 1;
}
function die(f){
  if(f.st==='dead')return;f.st='dead';if(!f.mini)sv.kills=(sv.kills||0)+1;f.mt=0;f.z=0;f.burn=0;f.ice=0;FX.die(f.boss?80:f.pitch);bleed(f.k,f.x,f.y-f.r,Math.sign(f.vx)||1,0,f.boss?46:18);pool(f);puff(f.x,f.y-8,'#4b3a5e',f.boss?16:5);
  const n=(f.boss?24:f.mini?0:f.k==='ogre'?2:Math.random()<.6?1:0)*(has('gold')?2:1)*(sv.hard?2:1);for(let i=0;i<n;i++)G.loot.push({k:'coin',x:f.x,y:f.y,vx:rf(-140,140),vy:rf(-90,90),t:0});if(!f.boss&&!f.mini&&Math.random()<.07)G.loot.push({k:'heart',x:f.x,y:f.y,vx:0,vy:0,t:0});
  if(f.k==='slime'&&!f.mini&&!f.boss)for(const d of [-1,1]){const m=foe('slime',f.x+d*18,f.y,{mini:1,r:15,hp:1,st:'move',hue:f.hue,cd:rf(.4,.9),vx:d*240,vy:rf(-90,90)});G.foes.push(m)}
  if(f.boss){G.shake=18;G.flash=1;G.stop=RM?0:.22;FX.roar();FX.boom();G.zones=[];G.shots=G.shots.filter(s=>!s.foe);G.foes.forEach(o=>{if(o!==f&&o.st!=='dead')die(o)})}
}
function zap(from,n,d){let a=from,seen=new Set([from]);FX.zap();for(let i=0;i<n;i++){let b=null,m=330;for(const f of G.foes)if(!seen.has(f)&&f.st!=='dead'&&f.st!=='spawn'){const q=hyp(f.x-a.x,f.y-a.y);if(q<m){m=q;b=f}}if(!b)break;seen.add(b);G.bolts.push({x:a.x,y:a.y-24,X:b.x,Y:b.y-24,t:0});hurt(b,d*power(),0,0,{zap:1});a=b}}
function nearest(R){const p=G.p;let t=null,b=R;for(const f of G.foes)if(f.st!=='dead'&&f.st!=='spawn'&&!(f.boss&&f.shield>0)){const d=hyp(f.x-p.x,f.y-p.y)-f.r;if(d<b){b=d;t=f}}return t}
function hit(){
  if(!G||(G.phase!=='fight'&&G.phase!=='walk')||G.p.down)return;ac();const p=G.p,w=WP(sv.eq);if(p.roll>.08)return;
  if(p.atk){if(p.atk.t>p.atk.dur*.35)p.next=1;return}
  if(p.stepT<=0)p.step=0;const s=p.step%w.dmg.length,R=w.reach*(1+.18*count('reach')),big=s===w.dmg.length-1;p.step++;
  let a;if(aim)a=Math.atan2(aim.y-(p.y-20),aim.x-p.x);else{let t=nearest(w.shot?640:R+70);if(!t&&G.cage)t=hyp(G.cage.x-p.x,G.cage.y-p.y)<R+70?G.cage:null;if(!t){let m=R*.8+20;for(const o of G.pots)if(o.ok){const d=hyp(o.x-p.x,o.y-p.y);if(d<m){m=d;t=o}}}a=t?Math.atan2(t.y-p.y,t.x-p.x):Math.atan2(p.dy,p.dx)}
  p.dx=Math.cos(a);p.dy=Math.sin(a);if(Math.abs(p.dx)>.12)p.face=p.dx>0?1:-1;p.squash=.12;
  p.atk={k:w.k,t:0,dur:w.dur,at:w.at,ang:a,dir:(s%2?-1:1)*(p.face),arc:Math.min(w.arc,3.150),reach:R,dmg:w.dmg[s],big,done:0,w};FX.swing(w.dur>.4||big);
  if(!w.shot){p.kx+=p.dx*(w.slam?60:150);p.ky+=p.dy*(w.slam?60:150)}
}
function strike(a){
  const p=G.p,w=a.w,d=a.dmg*power(),o={big:a.big,burn:w.burn,crit:w.crit,stun:w.slam};
  if(w.shot){FX.bow();const sp=a.big?[-.17,0,.17]:[0];for(const q of sp)G.shots.push({k:'arrow',x:p.x+Math.cos(a.ang)*20,y:p.y-24+Math.sin(a.ang)*20,vx:Math.cos(a.ang+q)*760,vy:Math.sin(a.ang+q)*760,r:9,t:0,life:.9,d,o:{big:false,burn:w.burn},hit:new Set(),pierce:a.big});return}
  const cxx=w.slam?p.x+Math.cos(a.ang)*62:p.x,cyy=w.slam?p.y+Math.sin(a.ang)*62:p.y;
  const inside=(x,y,r)=>{const dx=x-cxx,dy=y-cyy,l=hyp(dx,dy);if(w.line){const f=dx*Math.cos(a.ang)+dy*Math.sin(a.ang),s=Math.abs(-dx*Math.sin(a.ang)+dy*Math.cos(a.ang));return f>-10&&f<a.reach+r&&s<w.line+r*.7}return l<a.reach*(w.slam?1:.98)+r&&(w.slam||w.arc>3||l<r+14||Math.abs(wrap(Math.atan2(dy,dx)-a.ang))<w.arc+.25)};
  if(w.slam){FX.boom();G.shake=12;G.rings.push({x:cxx,y:cyy,r:12,R:a.reach*1.150,t:0,c:'#ffe7b0'});puff(cxx,cyy,'#8a7a92',10,1.500)}
  for(const f of G.foes.slice())if(f.st!=='dead'&&inside(f.x,f.y,f.r)){const l=hyp(f.x-p.x,f.y-p.y)||1;hurt(f,d,(f.x-p.x)/l*w.kb*(a.big?1.500:1),(f.y-p.y)/l*w.kb*(a.big?1.500:1),o)}
  for(const q of G.pots)if(q.ok&&inside(q.x,q.y,14))smash(q);let gr=0;for(const g of G.grass)if(g.ok&&inside(g.x,g.y,4)){g.ok=0;gr++;for(let i=0;i<3;i++)G.parts.push({x:g.x,y:g.y-8,vx:rf(-90,90),vy:rf(-150,-50),g:420,t:0,life:.5,c:'#7fae5a',r:3});if(Math.random()<.05)G.loot.push({k:'coin',x:g.x,y:g.y,vx:0,vy:0,t:0})}
  if(gr)hiss(0,.09,.14,'highpass',3800);
  for(const s of G.shots)if(s.foe&&!s.big&&inside(s.x,s.y+14,s.r)){s.t=99;burst(s.x,s.y,'#fff',4,.6);FX.clang()}
  if(G.cage&&!G.cage.free&&inside(G.cage.x,G.cage.y,34))cage();
}
function smash(o){o.ok=0;FX.smash();burst(o.x,o.y-12,'#c98a5a',12,.7);if(Math.random()<.7)for(let i=0;i<ri(1,2)*(has('gold')?2:1);i++)G.loot.push({k:'coin',x:o.x,y:o.y,vx:rf(-80,80),vy:rf(-60,60),t:0});else if(G.hp<maxHp())G.loot.push({k:'heart',x:o.x,y:o.y,vx:0,vy:0,t:0})}
function roll(){
  if(!G||(G.phase!=='fight'&&G.phase!=='walk')||G.p.down)return;ac();const p=G.p;if(p.rollCd>0){p.want=.3;return}p.want=0;const m=move();if(m[2]){p.dx=m[0];p.dy=m[1];if(Math.abs(m[0])>.1)p.face=m[0]>0?1:-1}
  p.atk=null;p.next=0;p.ghost=[];p.roll=p.rollT;p.rollCd=.6;p.inv=Math.max(p.inv,.5);p.slow=0;FX.roll();puff(p.x,p.y,'#8a7a92',7,1);sv.rolls=(sv.rolls||0)+1;
  if(G.drill){G.drill=0;keep();waitMsg('That’s a roll! Nothing can hurt you while you roll.',3);after(2,next)}
}
function spell(){
  if(!G||G.phase!=='fight'||G.p.down)return;ac();if(G.spell<=0){waitMsg('No spells left. Earn one with a right answer on the first try.',2.500);return}if(G.spellCd>G.t)return;G.spellCd=G.t+.5;G.spell--;const p=G.p,k=sv.spell,t=nearest(700);p.squash=.2;
  if(k==='fire'){FX.fire();const a=aim?Math.atan2(aim.y-(p.y-20),aim.x-p.x):t?Math.atan2(t.y-p.y,t.x-p.x):Math.atan2(p.dy,p.dx);G.shots.push({k:'fireball',x:p.x,y:p.y-26,vx:Math.cos(a)*470,vy:Math.sin(a)*470,r:20,t:0,life:1.300,hit:new Set(),boom:1})}
  else if(k==='ice'){FX.ice();G.rings.push({x:p.x,y:p.y,r:20,R:250,t:0,c:'#bff0ff'});burst(p.x,p.y-20,'#d8f6ff',24);for(const f of G.foes.slice())if(f.st!=='dead'&&hyp(f.x-p.x,f.y-p.y)<250+f.r){hurt(f,2*power(),0,0,{});if(f.st!=='dead'&&!(f.boss)){f.ice=3;f.st='move';f.z=0}}}
  else{G.flash=.6;G.shake=8;zap({x:p.x,y:p.y-40},6,3.200)}hud();
}
function explode(x,y,R,d){FX.boom();G.shake=Math.max(G.shake,10);G.rings.push({x,y,r:14,R,t:0,c:'#ffb04a'});burst(x,y,'#ff8a2a',18);burst(x,y,'#ffd34d',12);puff(x,y,'#5a4a52',8,1.300);for(const f of G.foes.slice())if(f.st!=='dead'&&hyp(f.x-x,f.y-y)<R+f.r){const l=hyp(f.x-x,f.y-y)||1;hurt(f,d*power(),(f.x-x)/l*330,(f.y-y)/l*330,{big:1,burn:1.500})}for(const o of G.pots)if(o.ok&&hyp(o.x-x,o.y-y)<R)smash(o)}
function ouch(sx,sy,by){
  const p=G.p;if(p.inv>0||p.down||G.phase!=='fight')return;p.inv=sv.hard?1.150:1.500;p.hurt=.25;G.hp--;G.shake=11;G.stop=RM?0:.09;G.redT=.35;FX.hurt();const d=hyp(p.x-sx,p.y-sy)||1;p.kx=(p.x-sx)/d*380;p.ky=(p.y-sy)/d*380;p.atk=null;bleed('hero',p.x,p.y-26,p.kx/380,p.ky/380,9);if(has('thorn')&&by&&by.st!=='dead')hurt(by,2,-p.kx*.6,-p.ky*.6,{});
  if(G.hp<=0){p.down=1;p.roll=0;G.downs++;G.was=G.mode;G.mode='revive';G.phase='scene';calm();FX.fall();text(p.x,p.y-80,'You fell!','#ffb0a0',32);G.zones=[];after(1.300,ask)}hud();
}

/* ---------- moving ---------- */
function move(){
  let x=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),y=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);
  if(joy){const dx=joy.x-joy.X,dy=joy.y-joy.Y,d=hyp(dx,dy);if(d>10){x=dx/d;y=dy/d}}const m=hyp(x,y);return m?[x/m,y/m,1]:[0,0,0];
}
function solid(o,r){for(const k of G.props){const dx=o.x-k.x,dy=(o.y-k.y)*1.250,d=hyp(dx,dy)||1,m=k.r+r*.75;if(d<m){o.x=k.x+dx/d*m;o.y=k.y+dy/d*m/1.250;o.bump=1}}const out2=o===G.p&&G.open&&Math.abs(o.y-DOOR.y)<58;const X=o.x,Y=o.y;o.x=cl(o.x,EDGE+8,W-EDGE-8+(out2?80:0));o.y=cl(o.y,WALL+26,HH-28);if(o.x!==X||o.y!==Y)o.bump=1}
function update(dt){
  const p=G.p;G.t+=dt;G.shake=Math.max(0,G.shake-dt*30);G.flash=Math.max(0,G.flash-dt*3);G.redT=Math.max(0,(G.redT||0)-dt);
  if(G.phase!=='intro')G.fade=G.out?Math.min(1,G.fade+dt*4):Math.max(0,G.fade-dt*3);
  for(let i=G.texts.length;i--;){const o=G.texts[i];o.t+=dt;o.y-=42*dt*(1-o.t*.6);if(o.t>.95)G.texts.splice(i,1)}
  G.lit+=(G.litTo-G.lit)*Math.min(1,dt*3.500);G.lurk=Math.max(0,G.lurk-dt);
  for(let i=G.eyes.length;i--;)if((G.eyes[i].t+=dt)>G.eyes[i].life)G.eyes.splice(i,1);
  if(!sv.calm&&G.phase!=='intro'&&(G.creep-=dt)<0){G.creep=rf(5,10);const far=[[rf(70,W-70),rf(20,60)],[rf(50,W-50),HH-rf(34,60)],[18,rf(200,HH-80)],[W-18,rf(200,HH-80)]].filter(q=>hyp(q[0]-p.x,q[1]-p.y)>260);if(far.length){const q=pick(far);G.eyes.push({x:q[0],y:q[1],s:rf(4,7),t:0,life:rf(1.500,3)})}if(Math.random()<.6)FX.creep()}
  if(G.hp<=2&&G.phase==='fight'&&(G.beat-=dt)<0){G.beat=G.hp===1?.62:.85;tone('sine',150,0,.13,.4,100);tone('sine',135,.19,.13,.28,98)}
  if(G.phase==='ask'||G.phase==='intro')return;                     /* frozen while a question is open */
  if(G.stop>0){G.stop-=dt;return}
  for(let i=0;i<G.todo.length;i++){const q=G.todo[i];q.t-=dt;if(q.t<=0){G.todo.splice(i--,1);q.fn();if(G.phase==='ask')return}}
  for(let i=G.parts.length;i--;){const o=G.parts[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=o.g*dt;if(o.soft){o.vx*=1-3*dt;o.vy*=1-3*dt}if(o.fl&&o.vy>0&&o.y>=o.fl){if(o.stain)stain(o.x,o.y,o.r,o.c);o.t=9}if(o.t>o.life)G.parts.splice(i,1)}
  for(let i=G.rings.length;i--;){const o=G.rings[i];o.t+=dt;o.r+=(o.R-o.r)*Math.min(1,dt*10);if(o.t>.4)G.rings.splice(i,1)}
  for(let i=G.bolts.length;i--;){if((G.bolts[i].t+=dt)>.22)G.bolts.splice(i,1)}
  const live=G.phase==='fight',free=live||G.phase==='walk';
  p.inv=Math.max(0,p.inv-dt);p.hurt=Math.max(0,p.hurt-dt);p.rollCd=Math.max(0,p.rollCd-dt);p.squash=Math.max(0,p.squash-dt);p.stepT=Math.max(0,p.stepT-dt);p.slow=Math.max(0,p.slow-dt);if(p.want>0){p.want-=dt;if(p.rollCd<=0)roll()}
  if(p.atk){const a=p.atk;a.t+=dt;if(!a.done&&a.t>=a.at){a.done=1;strike(a);if(G.phase==='ask')return}if(p.atk&&a.t>=a.dur){p.atk=null;p.stepT=.45;if(p.next||hold){p.next=0;hit()}}}else if(hold&&free)hit();
  const m=free&&!p.down?move():[0,0,0],sp=238*(1+.15*count('boots'))*(p.atk?.42:1)*(p.slow>0?.5:1);
  if(p.roll>0){p.roll-=dt;p.ghost=(p.ghost||[]).concat([[p.x,p.y,p.roll]]).slice(-9);const s=600*(1+.15*count('boots'));p.x+=p.dx*s*dt;p.y+=p.dy*s*dt;if(has('frost'))for(const f of G.foes)if(f.st!=='dead'&&!f.boss&&!(f.ice>0)&&hyp(f.x-p.x,f.y-p.y)<f.r+34){f.ice=1.600;f.st='move';f.z=0;FX.ice()}}
  else if((p.ghost=null,m[2])){p.x+=m[0]*sp*dt;p.y+=m[1]*sp*dt;p.t+=dt*13;if(!p.atk){p.dx=m[0];p.dy=m[1];if(Math.abs(m[0])>.1)p.face=m[0]>0?1:-1}if(Math.random()<dt*5)puff(p.x-m[0]*12,p.y,'#8a7a92',1,.3)}else p.t=0;
  if(p.kx||p.ky){p.x+=p.kx*dt;p.y+=p.ky*dt;p.kx*=Math.max(0,1-9*dt);p.ky*=Math.max(0,1-9*dt);if(Math.abs(p.kx)+Math.abs(p.ky)<10)p.kx=p.ky=0}
  solid(p,20);
  for(let i=G.loot.length;i--;){const s=G.loot[i];s.t+=dt;s.x=cl(s.x+s.vx*dt,EDGE+8,W-EDGE-8);s.y=cl(s.y+s.vy*dt,WALL+20,HH-26);s.vx*=1-5*dt;s.vy*=1-5*dt;const d=hyp(s.x-p.x,s.y-p.y)||1;if(s.t>.4&&(d<150||!live)){s.x+=(p.x-s.x)/d*430*dt;s.y+=(p.y-s.y)/d*430*dt}if(d<26&&s.t>.35){G.loot.splice(i,1);if(s.k==='heart'){G.hp=Math.min(maxHp(),G.hp+1);text(p.x,p.y-80,'+1 heart','#ff9aa8',20)}else sv.gold++;FX.coin();hud()}}
  for(const f of G.foes){f.t+=dt;f.mt+=dt;f.hit=Math.max(0,f.hit-dt)}G.foes=G.foes.filter(f=>!(f.st==='dead'&&f.mt>1.500));
  for(const f of G.foes.slice()){if(f.st==='spawn'){if(f.mt>.55){f.st='move';f.mt=0}}else if(f.st==='dead'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-5*dt;f.vy*=1-5*dt;solid(f,f.r)}else if(live)think(f,dt);if(G.phase==='ask')return}
  if(live)hazards(dt);shots(dt);
  if(G.phase==='fight'){
    const left=G.foes.filter(f=>f.st!=='dead');
    if(G.boss){const b=left.find(f=>f.boss);if(b&&b.shield===1&&left.length===1&&G.gd>0){G.gd--;guards();text(p.x,p.y-95,'MORE GUARDS!','#ff9a76',26)}else if(b&&b.shield===1&&left.length===1){G.phase='scene';calm();after(.9,ask)}else if(!b&&!G.won){G.won=1;G.battle=9;G.phase='walk';hud();after(2.200,drop)}}
    else if(G.wv<G.wvN){if(left.length<=1){G.wv++;const last=G.wv===G.wvN;wave();FX.rise();text(p.x,p.y-95,last?'LAST WAVE!':'WAVE '+G.wv+' OF '+G.wvN,last?'#ff9a76':'#ffd9c9',26);if(G.hp<maxHp()&&(G.hp<=4||Math.random()<.5))G.loot.push({k:'heart',x:cl(p.x+rf(-120,120),90,W-90),y:cl(p.y+rf(-70,70),WALL+50,HH-50),vx:0,vy:0,t:0})}}
    else if(!left.length)cleared();
  }
  if(G.open&&p.x>W-26&&!G.out){G.out=1;calm();after(.3,()=>{G.out=0;G.fade=1;G.chamber++;chamber();G.phase='scene';hud();after(.45,next)})}
}
function cleared(){
  G.battle++;G.zones=[];G.shots=G.shots.filter(s=>!s.foe);if(has('moss')&&G.hp<maxHp()){G.hp++;text(G.p.x,G.p.y-80,'+1 heart','#ff9aa8',20)}keep();G.phase='walk';G.fury=false;if(G.litTo<1){G.litTo=1;FX.fire()}hud();
  if(G.battle>=G.need){after(.9,drop);return}
  if(G.battle%2===0){after(.7,()=>{G.open=true;FX.door();waitMsg('The door is open. Go through!')})}else{text(G.p.x,G.p.y-90,'More are coming!','#ffd9c9',24);after(1.300,next)}
}
/* the last battle is won: a locked-up villager drops in */
function drop(){let x=560,y=350,b=1e9;for(let X=260;X<900;X+=40)for(let Y=200;Y<540;Y+=40)if(G.props.every(o=>hyp(o.x-X,o.y-Y)>o.r+80)){const d=Math.abs(hyp(X-G.p.x,Y-G.p.y)-170);if(d<b){b=d;x=X;y=Y}}G.cage={x,y,k:pick(A.KINS),hp:3,z:420,t:0};waitMsg('Break the cage!');FX.growl(70)}
function cage(){const c=G.cage;if(c.z>0)return;c.hp--;c.sh=.2;G.shake=7;FX.clang();FX.smash();burst(c.x,c.y-40,'#c9d2dc',10);if(c.hp<=0){c.free=1;c.t=0;calm();burst(c.x,c.y-40,'#ffd34d',30);FX.win();waitMsg('A new warrior joins the Order!',2);const n=G.boss?15:8;for(let i=0;i<n;i++)G.loot.push({k:'coin',x:c.x,y:c.y,vx:rf(-240,240),vy:rf(-160,160),t:0});after(2.300,leave)}}
function hazards(dt){
  const p=G.p,drop1=z=>{G.zones=G.zones.filter(o=>o!==z)};for(const z of G.zones.slice()){z.t+=dt;
    if(z.k==='web'||z.k==='burnt'){if(z.t>z.dur){drop1(z);continue}if(hyp(z.x-p.x,(z.y-p.y)*1.300)<z.R){if(z.k==='web')p.slow=Math.max(p.slow,.12);else ouch(z.x,z.y)}}
    else if(z.t>=z.dur){drop1(z);if(hyp(z.x-p.x,(z.y-p.y)*1.300)<z.R)ouch(z.x,z.y);const c=z.c||'#ff8a2a';G.shake=Math.max(G.shake,5);G.rings.push({x:z.x,y:z.y,r:12,R:z.R,t:0,c});burst(z.x,z.y,c,12);puff(z.x,z.y,'#5a4a52',4);FX.boom()}}
}
function shots(dt){
  const p=G.p;for(const s of G.shots.slice()){if(!G.shots.includes(s))continue;s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;let end=s.t>s.life||s.x<34||s.x>W-34||s.y<WALL-8||s.y>HH-14;
    if(s.k==='fireball'&&Math.random()<.7)G.parts.push({x:s.x,y:s.y,vx:rf(-30,30),vy:rf(-40,10),g:-60,t:0,life:.4,c:pick(['#ff8a2a','#ffd34d']),r:rf(4,9),soft:1});
    if(s.foe){if(!end&&hyp(s.x-p.x,s.y-(p.y-20))<s.r+15){if(p.inv<=0)ouch(s.x,s.y);if(!(p.roll>0))end=1}}
    else for(const f of G.foes)if(f.st!=='dead'&&f.st!=='spawn'&&!s.hit.has(f)&&hyp(f.x-s.x,(f.y-f.r*.9-(f.z||0)-s.y)*.8)<f.r+s.r){s.hit.add(f);if(s.boom){end=1;break}const v=hyp(s.vx,s.vy)||1;hurt(f,s.d,s.vx/v*170,s.vy/v*170,s.o);if(!s.pierce){end=1;break}}
    if(!s.foe&&!s.boom)for(const o of G.pots)if(o.ok&&hyp(o.x-s.x,o.y-14-s.y)<20){smash(o);end=1}
    if(!s.foe&&G.cage&&!G.cage.free&&hyp(G.cage.x-s.x,G.cage.y-34-s.y)<40){cage();end=1}
    if(G.props.some(k=>hyp(k.x-s.x,k.y-16-s.y)<k.r*.8))end=1;
    if(end){G.shots=G.shots.filter(o=>o!==s);if(s.boom)explode(s.x,s.y+20,110,4);else burst(s.x,s.y,s.c||'#e9e2d0',3,.4)}}
}

/* ---------- how monsters fight ---------- */
const inArc=(f,a,R,h)=>{const p=G.p,dx=p.x-f.x,dy=p.y-f.y;return hyp(dx,dy)<R+14&&(Math.abs(wrap(Math.atan2(dy,dx)-a))<h+.15||hyp(dx,dy)<f.r+12)};
const orb=(f,a,v,o)=>G.shots.push(Object.assign({k:'orb',foe:1,x:f.x,y:f.y-f.r,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:10,t:0,life:4,c:'#7cc0ff'},o||{}));
function wind(f,d,tg,mv){f.st='wind';f.mt=0;f.dur=d*(sv.hard?.78:1);f.tg=tg||null;f.mv=mv;if(Math.random()<.5)FX.growl(f.boss?70:f.pitch)}
function act(f,d){f.st='act';f.mt=0;f.dur=d;f.did=0}
function rest(f,d,c){f.st='rec';f.mt=0;f.rec=d;f.cd=c;f.tg=null;f.z=0}
function think(f,dt){
  const p=G.p;if(f.burn>0){f.burn-=dt;hurt(f,1.100*dt*(f.boss?1.500:1),0,0,{dot:1});if(f.st==='dead'||G.phase==='ask')return}
  f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=Math.max(0,1-8*dt);f.vy*=Math.max(0,1-8*dt);if(f.ice>0){f.ice-=dt;f.t-=dt;solid(f,f.r);return}
  const dx=p.x-f.x,dy=p.y-f.y,d=hyp(dx,dy)||1,ang=Math.atan2(dy,dx),down=p.down,step=(a,s)=>{f.x+=Math.cos(a)*s*dt;f.y+=Math.sin(a)*s*dt};
  if(f.st==='move'||f.st==='wind'&&f.k==='bones'&&f.mt<.5)f.face=dx>0?1:-1;f.cd-=dt;
  if(f.boss){boss(f,dt,dx,dy,d,ang,step);solid(f,f.r*.6);if(f.st!=='act'&&d<f.r*.8&&!(p.roll>0)){p.x+=dx/d*150*dt;p.y+=dy/d*150*dt}return}
  const busy=G.foes.filter(o=>o!==f&&!o.boss&&(o.st==='wind'||o.st==='act')&&o.k!=='slime').length,ok=busy<(G.lv>5||G.battle>5?2:1)+(sv.hard?2:0)&&!down;
  if(f.st==='rec'){if(f.mt>f.rec){f.st='move';f.mt=0}}
  else if(f.st==='wind'){if(f.mt>=f.dur){f.tgOld=f.tg;act(f,f.k==='bat'?.45:f.k==='spider'?.3:f.k==='ogre'&&f.mv==='run'?.62:.16)}else if(f.k==='bones'&&f.mt<f.dur*.65){f.tg.a=ang;f.aim=f.face>0?ang:wrap(Math.PI-ang)}}
  else if(f.k==='goblin'){
    if(f.st==='move'){if(d>66)step(ang+(d<170&&!ok?f.side*1.300:0),f.sp);else step(ang+f.side*1.570,f.sp*.5);if(f.cd<=0&&d<90&&ok)wind(f,.5,{k:'arc',a:ang,R:86,h:.95})}
    else{if(!f.did){f.did=1;f.vx+=Math.cos(f.tg.a)*340;f.vy+=Math.sin(f.tg.a)*340;hiss(0,.1,.2,'bandpass',1200,2600);if(inArc(f,f.tg.a,f.tg.R,f.tg.h))ouch(f.x,f.y,f)}if(f.mt>f.dur)rest(f,.5,rf(.7,1.500))}
  }else if(f.k==='bat'){
    f.z=26+Math.sin(f.t*5)*6;if(f.st==='move'){step(ang+f.side*(d<190?1.700:.4),f.sp);if(f.cd<=0&&d<260&&ok)wind(f,.4,{k:'line',a:ang,L:210,w:32})}else{step(f.tg.a,520);if(d<f.r+20)ouch(f.x,f.y,f);if(f.mt>f.dur){rest(f,.35,rf(1.200,2.200));f.side*=-1}}
  }else if(f.k==='bones'){
    if(f.st==='move'){if(d<210)step(ang+Math.PI,f.sp*1.250);else if(d>400)step(ang,f.sp);else step(ang+f.side*1.570,f.sp*.6);if(f.cd<=0&&ok)wind(f,.85,{k:'line',a:ang,L:720,w:9})}else{if(!f.did){f.did=1;FX.bow();orb(f,f.tg.a,470,{k:'bolt',r:8,c:'#e9e2d0'})}if(f.mt>f.dur)rest(f,.5,rf(1.300,2.400))}
  }else if(f.k==='slime'){
    if(f.st==='move'){if(f.cd<=0&&f.mt>.35){act(f,.55);f.a=ang+rf(-.35,.35);tone('sine',180,0,.12,.09,340)}}else{const q=f.mt/f.dur;f.z=Math.sin(Math.min(1,q)*Math.PI)*34;step(f.a,f.mini?250:225);if(f.z<24&&q>.35&&d<f.r+17)ouch(f.x,f.y,f);if(q>=1){f.st='move';f.mt=0;f.z=0;f.cd=rf(.35,.9)}}
  }else if(f.k==='ogre'){
    if(f.st==='move'){step(ang,f.sp);if(f.cd<=0&&ok){if(d<125)wind(f,.85,{k:'circle',a:ang,o:62,R:88},'slam');else if(d<460)wind(f,.8,{k:'line',a:ang,L:400,w:58},'run')}}
    else if(f.mv==='run'){f.bump=0;step(f.tg.a,640);if(Math.random()<.4)puff(f.x,f.y,'#8a7a92',1,.6);if(d<f.r+24)ouch(f.x,f.y,f);solid(f,f.r);if(f.mt>f.dur||f.bump){if(f.bump){G.shake=8;FX.boom()}rest(f,f.bump?1.400:.7,rf(1,2))}}
    else{if(!f.did){f.did=1;const x=f.x+Math.cos(f.tg.a)*62,y=f.y+Math.sin(f.tg.a)*62;FX.boom();G.shake=8;G.rings.push({x,y,r:12,R:95,t:0,c:'#ff9a76'});puff(x,y,'#8a7a92',7,1.200);if(hyp(p.x-x,p.y-y)<96)ouch(f.x,f.y,f)}if(f.mt>f.dur)rest(f,.8,rf(1,1.900))}
  }else if(f.k==='spider'){
    if(f.st==='move'){if((f.t%1.100)<.7)step(ang+(d<150?f.side*1.700:f.side*.5),f.sp);if(f.cd<=0&&ok&&d<300){if(Math.random()<.35){G.zones.push({k:'web',x:p.x,y:p.y,R:74,t:0,dur:5});tone('triangle',600,0,.12,.08,200);f.cd=rf(1.200,2)}else wind(f,.5,{k:'line',a:ang,L:215,w:40})}}else{f.z=Math.sin(cl(f.mt/f.dur,0,1)*Math.PI)*36;step(f.tg.a,690);if(d<f.r+18)ouch(f.x,f.y,f);if(f.mt>f.dur){rest(f,.6,rf(1,2));f.side*=-1}}
  }else if(f.k==='bomber'){
    if(f.st==='move'){if(d<210)step(ang+Math.PI,f.sp*1.300);else if(d>370)step(ang,f.sp);else step(ang+f.side*1.570,f.sp*.6);if(f.cd<=0&&ok)wind(f,.55)}else{if(!f.did){f.did=1;hiss(0,.2,.1,'highpass',3000);G.zones.push({k:'bomb',x:p.x+rf(-24,24),y:p.y+rf(-16,16),X:f.x,Y:f.y-40,R:80,t:0,dur:1.150})}if(f.mt>f.dur)rest(f,.8,rf(1.600,2.800))}
  }else{ /* wisp */
    f.z=8+Math.sin(f.t*3)*6;if(f.st==='move'){step(ang+(d<230?Math.PI:d>360?0:f.side*1.570),f.sp);if(f.cd<=0&&ok)wind(f,.75,{k:'circle',a:0,o:0,R:46})}else{if(!f.did){f.did=1;FX.ice();for(let i=0;i<6;i++)orb(f,ang+i*TAU/6,165)}if(f.mt>f.dur)rest(f,.6,rf(2,3))}
  }
  for(const o of G.foes)if(o!==f&&o.st!=='dead'){const a=f.x-o.x,b=f.y-o.y,e=hyp(a,b)||1,m=(f.r+o.r)*.9;if(e<m){f.x+=a/e*(m-e)*.4;f.y+=b/e*(m-e)*.4}}
  if(f.bump&&f.st==='move'){f.bump=0;f.side*=Math.random()<.05?-1:1;f.x+=Math.cos(ang+f.side*1.200)*40*dt;f.y+=Math.sin(ang+f.side*1.200)*40*dt}solid(f,f.r);
}
const MOVES={goblin:['sweep','charge','leap','sweep','call'],ogre:['quake','charge','leap','sweep'],bones:['sweep','fan','rain','call','sweep'],slime:['hop','ring','hop','call'],spider:['pounce','webs','fan','call','pounce'],dragon:['breath','rain','charge','ring','breath']};
function boss(f,dt,dx,dy,d,ang,step){
  const p=G.p,rage=f.back===0?.78:f.back===1?.9:1;
  if(f.shield>0){f.st='move';if(d<260)step(ang+Math.PI,70);if(f.cd<=0){f.cd=3.200;for(let i=0;i<2;i++)G.zones.push({k:'blast',x:cl(p.x+rf(-120,120),80,W-80),y:cl(p.y+rf(-80,80),WALL+50,HH-50),R:66,t:0,dur:1.200,c:G.L.frost?'#9fe4ff':'#ff8a2a'})}return}
  if(f.st==='move'){if(f.k!=='slime'&&d>f.r+44)step(ang,f.sp);if(f.cd<=0){const L=MOVES[f.k];f.mi=((f.mi===undefined?-1:f.mi)+1)%L.length;let m=L[f.mi];if(m==='sweep'&&d>230)m=f.k==='bones'?'fan':'leap';if(m==='call'&&G.foes.filter(o=>o.st!=='dead').length>3)m=L[0]==='sweep'?'leap':L[0];
      const T={sweep:[.75,{k:'arc',a:ang,R:178,h:1.250}],charge:[.85,{k:'line',a:ang,L:760,w:96}],leap:[.45,null],quake:[.95,{k:'circle',a:0,o:0,R:190}],fan:[.8,{k:'arc',a:ang,R:330,h:.5}],rain:[.6,null],call:[.7,null],hop:[.35,null],ring:[.8,{k:'circle',a:0,o:0,R:90}],pounce:[.6,{k:'line',a:ang,L:430,w:84}],webs:[.6,null],breath:[.95,{k:'arc',a:ang,R:310,h:.42}]}[m];wind(f,T[0]*rage,T[1],m);if(m==='leap'||m==='hop'){f.tx=p.x;f.ty=p.y}}}
  else if(f.st==='wind'){if(f.mt>=f.dur){act(f,{sweep:.24,charge:.85,leap:.75,quake:.2,fan:.2,rain:.4,call:.3,hop:.62,ring:.2,pounce:.5,webs:.3,breath:1}[f.mv]);f.sx=f.x;f.sy=f.y;if(f.mv==='leap'||f.mv==='hop'){f.tx=cl(p.x,90,W-90);f.ty=cl(p.y,WALL+60,HH-50);f.face=f.tx>f.x?1:-1}if(/charge|breath|sweep/.test(f.mv))FX.roar()}}
  else if(f.st==='rec'){if(f.mt>f.rec){f.st='move';f.mt=0}}
  else{const q=cl(f.mt/f.dur,0,1),m=f.mv,once=!f.did;f.did=1;
    if(m==='sweep'){if(once){FX.swing(1);G.shake=8;f.vx+=Math.cos(f.tg.a)*500;f.vy+=Math.sin(f.tg.a)*500;G.cuts={x:f.x,y:f.y-30,a:f.tg.a,h:1.250,R:178,t:G.t};if(inArc(f,f.tg.a,178,1.250))ouch(f.x,f.y,f)}}
    else if(m==='charge'||m==='pounce'){f.bump=0;step(f.tg.a,m==='charge'?790:800);if(m==='pounce')f.z=Math.sin(q*Math.PI)*60;else puff(f.x,f.y,'#8a7a92',1,1);if(d<f.r+22)ouch(f.x,f.y,f);solid(f,f.r*.6);if(f.bump&&m==='charge'){G.shake=16;FX.boom();burst(f.x,f.y-30,'#fff',14);rest(f,1.700*rage,rf(.5,1));text(f.x,f.y-130,'STUNNED!','#ffe08a',24);return}}
    else if(m==='leap'||m==='hop'){f.x=f.sx+(f.tx-f.sx)*q;f.y=f.sy+(f.ty-f.sy)*q;f.z=Math.sin(q*Math.PI)*(m==='leap'?170:110);if(q>=1){f.z=0;FX.boom();G.shake=14;const R=m==='leap'?140:125;G.rings.push({x:f.x,y:f.y,r:20,R:R*1.150,t:0,c:'#ff9a76'});puff(f.x,f.y,'#8a7a92',12,1.800);if(hyp(p.x-f.x,(p.y-f.y)*1.200)<R)ouch(f.x,f.y,f);if(m==='hop'){f.hops=(f.hops||0)+1;if(f.hops%3){wind(f,.3,null,'hop');return}}}}
    else if(m==='quake'){if(once){FX.boom();G.shake=16;G.rings.push({x:f.x,y:f.y,r:20,R:215,t:0,c:'#ff9a76'});if(d<196)ouch(f.x,f.y,f);for(let i=0;i<4;i++)G.zones.push({k:'blast',x:rf(90,W-90),y:rf(WALL+50,HH-50),R:70,t:0,dur:1.100+i*.12,c:'#c9a06a'})}}
    else if(m==='fan'){if(once){FX.bow();for(let i=-2;i<3;i++)orb(f,f.tg.a+i*.22,f.k==='spider'?300:400,f.k==='spider'?{c:'#e9e2d0',r:12}:{k:'bolt',c:'#e9e2d0',r:9})}}
    else if(m==='ring'){if(once){FX.fire();const n=f.back===0?14:11;for(let i=0;i<n;i++)orb(f,ang+i*TAU/n,185,{r:12,c:f.k==='slime'?'#6fcf7f':G.L.frost?'#9fe4ff':'#ff8a2a'})}}
    else if(m==='rain'){if(once){FX.fire();const n=f.back===0?8:6;for(let i=0;i<n;i++)G.zones.push({k:'blast',x:i<2?cl(p.x+rf(-40,40),80,W-80):rf(80,W-80),y:i<2?cl(p.y+rf(-30,30),WALL+50,HH-50):rf(WALL+50,HH-50),R:72,t:0,dur:1.050+i*.13,c:f.k==='bones'?'#b9a6ff':G.L.frost?'#9fe4ff':'#ff8a2a'})}}
    else if(m==='webs'){if(once)for(let i=0;i<4;i++)G.zones.push({k:'web',x:i?rf(110,W-110):p.x,y:i?rf(WALL+60,HH-60):p.y,R:80,t:0,dur:6})}
    else if(m==='call'){if(once){FX.roar();const k={goblin:'goblin',ogre:'goblin',bones:'bones',slime:'slime',spider:'spider',dragon:'wisp'}[f.k];for(let i=0;i<2;i++)spawn(k,k==='slime'?{mini:1,r:15,hp:1}:0)}}
    else if(m==='breath'){const c=G.L.frost?['#dff6ff','#8fdcff','#5ab0e0']:['#ffe08a','#ff9a2a','#e2452a'],hx=f.x+f.face*f.r*1.900,hy=f.y-f.r*1.900;for(let i=0;i<3;i++){const a=f.tg.a+rf(-.38,.38),v=rf(260,430);G.parts.push({x:hx,y:hy,vx:Math.cos(a)*v,vy:Math.sin(a)*v+90,g:0,t:0,life:.75,c:pick(c),r:rf(8,17),soft:0})}if(f.mt>.12&&inArc(f,f.tg.a,300,.42))ouch(f.x,f.y,f);if((f.fx||0)<G.t){f.fx=G.t+.18;hiss(0,.25,.3,'lowpass',1200,300)}}
    if(f.mt>=f.dur&&f.st==='act')rest(f,(m==='breath'||m==='quake'?1.100:.7)*rage,rf(.6,1.100)*rage)}
}

/* ---------- room won ---------- */

function leave(){
  if(G.phase==='left')return;G.phase='left';calm();const u=G.uid,i=G.ix,acc=G.asked?Math.round(G.first/G.asked*100):100,st=acc>=85?3:acc>=65?2:1,key=u+'-'+i,fresh=!sv.star[key];
  if(fresh&&sv.friends.length<80)sv.friends.push(G.cage?G.cage.k:pick(A.KINS));const was=rank().i;sv.star[key]=Math.max(sv.star[key]||0,st);G.upRank=rank().i>was;sv.room[u]=Math.min(G.R.length-1,Math.max(sv.room[u]||0,i+1));const bonus=(G.boss?40:10+st*4)*(sv.hard?2:1);sv.gold+=bonus;if(G.boss){sv.done[u]=1;sv.room[u]=0}keep();hud();
  send('round',{level:UM.label(u)+' · '+(G.boss?'Boss':'Room '+(i+1)),score:sv.gold,details:G.right+' right, '+G.first+' of '+G.asked+' on the first try'});
  const rk=rank(),stars='★'.repeat(st)+'☆'.repeat(3-st),U=UM.UNITS,n=LV(u),line='<p>Right on the first try: '+G.first+' of '+G.asked+'. You earned '+bonus+' bonus gold.</p>'+(G.upRank?'<p style="color:var(--gold);font-weight:900">Rank up! You are now: '+rk.n+'</p>':'');
  if(G.boss){modal('<h2>'+G.L.boss+' is defeated! '+stars+'</h2><p>'+G.L.name+' is yours. Your camp grows. You finished '+UM.label(u)+'.</p>'+line+'<div class="row">'+(U[n+1]?'<button class="btn go" id="mGo">Next hall: '+UM.label(U[n+1].id)+'</button>':'')+'<button class="btn" id="mShop">Weapons</button><button class="btn" id="mMap">Map</button></div>');const g=$('#mGo');if(g)g.onclick=()=>start(U[n+1].id,0)}
  else{const bag=RELIC.slice().sort(()=>Math.random()-.5).filter(r=>/heart|sharp|book|reach|boots/.test(r.k)||!has(r.k)).slice(0,3);
    modal('<h2>Room clear! '+stars+'</h2>'+line+(st<3?'<p>Play a room again any time to get 3 stars.</p>':'')+'<h2 style="font-size:21px;margin-top:10px">Pick one relic for the rest of this hall</h2><div class="rel" id="rel"></div><div class="row"><button class="btn go" id="mGo" disabled>Next room</button><button class="btn" id="mShop">Weapons</button><button class="btn" id="mAgain">Play this room again</button><button class="btn" id="mMap">Map</button></div>');
    let got=null;bag.forEach(r=>{const b=document.createElement('button');b.type='button';b.innerHTML=RI(r.k)+'<b>'+r.n+'</b><span>'+r.d+'</span>';b.onclick=()=>{ac();FX.coin();got=r.k;$('#rel').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#mGo').disabled=false};$('#rel').appendChild(b)});
    $('#mGo').onclick=()=>{if(!got)return;(sv.rel[u]=sv.rel[u]||[]).push(got);keep();start(u,i+1)};$('#mAgain').onclick=()=>start(u,i)}
  $('#mMap').onclick=map;$('#mShop').onclick=()=>shop();
}

/* ---------- drawing the room ---------- */
let floorCv=document.createElement('canvas'),floorKey='';const OUT=A.OUT;
function shade(c,k){const n=parseInt(c.slice(1),16),f=v=>cl(Math.round(v*k),0,255);return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
function floor(){
  const L=G.L,k=G.uid+G.ix+'-'+G.chamber+'-'+Math.round(SC*20);if(floorKey!==k){floorKey=k;const S=Math.min(2,Math.max(1,SC));floorCv.width=W*S;floorCv.height=HH*S;const f=floorCv.getContext('2d');f.scale(S,S);const old=A.cx;A.use(f);
    f.fillStyle=L.a;f.fillRect(0,0,W,HH);
    for(let y=WALL,r=0;y<HH;y+=46,r++)for(let x=-(r%2)*48;x<W;x+=96){if(Math.random()<.72){f.fillStyle=shade(Math.random()<.5?L.a:L.b,rf(.9,1.060));f.strokeStyle=shade(L.b,.8);f.lineWidth=2;f.beginPath();f.roundRect(x+3+rf(-2,2),y+3+rf(-2,2),90+rf(-4,2),40+rf(-3,2),9);f.fill();f.stroke()}}
    for(let i=0;i<26;i++){f.fillStyle=Math.random()<.6?shade(L.b,.86):shade(L.a,1.080);f.beginPath();f.ellipse(rf(0,W),rf(WALL,HH),rf(20,80),rf(8,26),rf(-.3,.3),0,7);f.globalAlpha=.35;f.fill();f.globalAlpha=1}
    for(let i=0;i<14;i++){const x=rf(60,W-60),y=rf(WALL+30,HH-40);f.strokeStyle=shade(L.b,.68);f.lineWidth=2;f.beginPath();f.moveTo(x,y);let X=x,Y=y;for(let j=0;j<4;j++){X+=rf(-22,22);Y+=rf(-6,14);f.lineTo(X,Y)}f.stroke()}
    for(let i=0;i<ri(5,8);i++){const x=rf(80,W-80),y=rf(WALL+50,HH-40);if(Math.random()<.45){A.blob(x,y,11,10,'#cfc6b2',2.500);A.poly('#cfc6b2',[x-6,y+6,x+6,y+6,x+5,y+14,x-5,y+14],2.500);for(const d of [-1,1])A.blob(x+d*4,y,2.800,3.300,OUT,0);A.line(OUT,1.500,[x-2,y+9,x-2,y+13]);A.line(OUT,1.500,[x+2,y+9,x+2,y+13])}else{const a=rf(0,3);for(const q of [a,a+1.300]){A.line(OUT,7,[x-Math.cos(q)*13,y-Math.sin(q)*7,x+Math.cos(q)*13,y+Math.sin(q)*7]);A.line('#cfc6b2',3.500,[x-Math.cos(q)*13,y-Math.sin(q)*7,x+Math.cos(q)*13,y+Math.sin(q)*7])}}}
    for(let i=0;i<3;i++){const x=rf(120,W-160),y=rf(WALL+60,HH-90);for(let j=0;j<4;j++){f.strokeStyle='rgba(12,6,16,.6)';f.lineWidth=4;f.lineCap='round';f.beginPath();f.moveTo(x+j*11,y+j*2);f.quadraticCurveTo(x+j*11-10,y+24,x+j*11-26,y+46);f.stroke()}}
    f.fillStyle=L.wall;f.fillRect(0,0,W,WALL);for(let y=0,r=0;y<WALL-10;y+=27,r++)for(let x=-(r%2)*32;x<W;x+=64){f.fillStyle=shade(L.wall,rf(.88,1.200));f.strokeStyle=shade(L.wall,.6);f.lineWidth=2.500;f.beginPath();f.roundRect(x+1,y+1,62,25,5);f.fill();f.stroke()}
    f.fillStyle=shade(L.wall,.5);f.fillRect(0,WALL-9,W,9);const g=f.createLinearGradient(0,WALL,0,WALL+60);g.addColorStop(0,'rgba(5,2,12,.6)');g.addColorStop(1,'rgba(5,2,12,0)');f.fillStyle=g;f.fillRect(0,WALL,W,60);
    for(const x of [330,560,790])sign(f,x);
    for(const s of [0,1]){const x=s?W-EDGE:0;f.fillStyle=shade(L.wall,.72);f.fillRect(x,WALL,EDGE,HH);f.strokeStyle=OUT;f.lineWidth=3;f.beginPath();f.moveTo(s?x:EDGE,WALL);f.lineTo(s?x:EDGE,HH);f.stroke()}
    f.strokeStyle='rgba(225,220,235,.4)';f.lineWidth=1.500;for(const s of [1,-1]){const X=s>0?EDGE:W-EDGE,Y=WALL-6;for(let i=0;i<5;i++){const a=i*.39;f.beginPath();f.moveTo(X,Y);f.lineTo(X+s*Math.cos(a)*92,Y+Math.sin(a)*92);f.stroke()}for(let j=1;j<5;j++){f.beginPath();for(let i=0;i<5;i++){const a=i*.39,q=j*21;if(i)f.quadraticCurveTo(X+s*Math.cos(a-.195)*q*.86,Y+Math.sin(a-.195)*q*.86,X+s*Math.cos(a)*q,Y+Math.sin(a)*q);else f.moveTo(X+s*q,Y)}f.stroke()}}
    f.fillStyle=shade(L.wall,.55);f.fillRect(0,HH-18,W,18);f.fillStyle=OUT;f.fillRect(0,HH-20,W,3);
    A.use(old)}
  cx.drawImage(floorCv,0,0,W,HH);cx.drawImage(gore,0,0);
}
/* wall art that matches the math in each unit */
function sign(f,x){
  const u=G.uid,B=(a,b,w,h,c)=>{f.fillStyle=c;f.strokeStyle=OUT;f.lineWidth=3;f.beginPath();f.roundRect(a,b,w,h,3);f.fill();f.stroke()},C=(a,b,r,c)=>{f.fillStyle=c;f.strokeStyle=OUT;f.lineWidth=3;f.beginPath();f.arc(a,b,r,0,7);f.fill();f.stroke()},K=['#d8434a','#f2b84b','#4fa3c9','#6fae5a','#a86ac9'],Y=12;
  if(u==='u0'){B(x-42,Y,84,52,'#e9ddc3');[16,30,22,40].forEach((h,i)=>{f.fillStyle=K[i];f.fillRect(x-33+i*18,Y+48-h,12,h)})}
  else if(u==='u1'){for(let i=0;i<3;i++)B(x-42+i*28,Y+26,28,28,'#a9804f');for(let i=0;i<2;i++)B(x-28+i*28,Y-2,28,28,'#b98f5c')}
  else if(u==='u1a'){C(x,Y+26,27,'#e9ddc3');f.lineWidth=4;f.beginPath();f.moveTo(x,Y+26);f.lineTo(x,Y+9);f.moveTo(x,Y+26);f.lineTo(x+13,Y+32);f.stroke()}
  else if(u==='u2'){C(x,Y+26,27,'#e9ddc3');f.fillStyle='#d8434a';f.beginPath();f.moveTo(x,Y+26);f.arc(x,Y+26,25,-1.570,.785);f.fill();for(let i=0;i<4;i++){const a=i*Math.PI/4;f.lineWidth=2.500;f.beginPath();f.moveTo(x-Math.cos(a)*27,Y+26-Math.sin(a)*27);f.lineTo(x+Math.cos(a)*27,Y+26+Math.sin(a)*27);f.stroke()}}
  else if(u==='u3'){B(x-36,Y,72,52,'#e9ddc3');f.fillStyle='#f2b84b';f.fillRect(x-34,Y+2,34,48);f.fillStyle='rgba(216,67,74,.75)';f.fillRect(x-34,Y+2,68,24);f.lineWidth=2.500;f.beginPath();f.moveTo(x,Y);f.lineTo(x,Y+52);f.moveTo(x-36,Y+26);f.lineTo(x+36,Y+26);f.stroke()}
  else if(u==='u4'){B(x-52,Y+4,60,40,'#e9ddc3');B(x+8,Y+4,38,40,'#c4b48f');f.lineWidth=2.500;f.beginPath();f.moveTo(x-52,Y+28);f.lineTo(x+46,Y+28);f.stroke()}
  else if(u==='u5'){for(const d of [-24,0,24]){f.fillStyle='#bff0ff';f.strokeStyle=OUT;f.lineWidth=3;f.beginPath();f.moveTo(x+d-12,0);f.lineTo(x+d+12,0);f.lineTo(x+d,d?46:66);f.closePath();f.fill();f.stroke()}}
  else if(u==='u6'){for(let i=0;i<4;i++)for(let j=0;j<2;j++)B(x-44+i*22,Y+2+j*22,22,22,K[(i+j*2)%5])}
  else if(u==='u7'){B(x-42,Y,84,54,'#131a3a');f.strokeStyle='#7f97d8';f.lineWidth=1;for(let i=1;i<6;i++){f.beginPath();f.moveTo(x-42+i*14,Y);f.lineTo(x-42+i*14,Y+54);f.moveTo(x-42,Y+i*9);f.lineTo(x+42,Y+i*9);f.stroke()}C(x+14,Y+18,4,'#ffd34d');C(x-14,Y+36,4,'#d8434a')}
  else if(u==='u7a'){B(x-62,Y+14,124,24,'#f2b84b');for(let i=0;i<=12;i++){f.lineWidth=2;f.beginPath();f.moveTo(x-56+i*9.300,Y+14);f.lineTo(x-56+i*9.300,Y+14+(i%4?8:15));f.stroke()}}
  else{f.fillStyle='#a51d2a';f.strokeStyle=OUT;f.lineWidth=3;f.beginPath();f.moveTo(x-24,0);f.lineTo(x+24,0);f.lineTo(x+24,58);f.lineTo(x,74);f.lineTo(x-24,58);f.closePath();f.fill();f.stroke();C(x,30,11,'#f2b84b')}
}
const EYES={goblin:[3,46,5],bomber:[3,46,5],ogre:[7,58,4],bones:[3,48,6],bat:[1,26,5],slime:[3,17,5],spider:[11,20,4],wisp:[2,26,4],dragon:[25,58,3]};
function glow(x,y,s,v,open){if(v<=.02)return;cx.save();cx.globalAlpha=v;const g=cx.createRadialGradient(x,y,1,x,y,s*4.500);g.addColorStop(0,'rgba(255,40,30,.5)');g.addColorStop(1,'rgba(255,30,20,0)');cx.fillStyle=g;cx.fillRect(x-s*5,y-s*5,s*10,s*10);cx.fillStyle='#ff4a35';for(const d of [-1,1]){cx.beginPath();cx.moveTo(x+d*s*.35,y+s*.25*open);cx.lineTo(x+d*s*1.500,y-s*.65*open);cx.lineTo(x+d*s*1.350,y+s*.35*open);cx.closePath();cx.fill()}cx.fillStyle='#ffe0a0';for(const d of [-1,1]){cx.beginPath();cx.ellipse(x+d*s*.95,y,s*.13,s*.32*open,0,0,TAU);cx.fill()}cx.restore()}
function fog(){for(let i=0;i<9;i++){const x=((i*173+G.t*(9+i*2))%(W+400))-200,y=WALL+70+(i*67)%(HH-WALL-90)+Math.sin(G.t*.4+i)*12;const g=cx.createRadialGradient(x,y,10,x,y,190);g.addColorStop(0,'rgba(190,190,215,.13)');g.addColorStop(1,'rgba(190,190,215,0)');cx.save();cx.translate(0,y*.62);cx.scale(1,.38);cx.fillStyle=g;cx.fillRect(x-190,y-190,380,380);cx.restore()}}
function torch(x){const y=50;A.limb('#5a3a22',6,[x,y,x,y+22]);if((G.lit===undefined?1:G.lit)<.3){for(let i=0;i<3;i++){cx.globalAlpha=.3;A.blob(x+Math.sin(G.t*2+i)*4,y-12-i*10,4+i*2,5+i*2,'#8a8294',0)}cx.globalAlpha=1;return}for(let i=0;i<4;i++)A.blob(x-6+i*4,y-6-Math.abs(Math.sin(G.t*8+i*1.900+x))*9,5,8,i%2?'#ffd04a':'#ff7a2a',0)}
function door(){
  const x=W-EDGE,y=DOOR.y;cx.fillStyle=OUT;cx.fillRect(x-6,y-66,EDGE+6,132);
  if(G.open){const g=cx.createRadialGradient(x+20,y,6,x+20,y,170);g.addColorStop(0,'rgba(255,240,190,.9)');g.addColorStop(1,'rgba(255,220,140,0)');cx.fillStyle='#fff0c0';cx.fillRect(x,y-60,EDGE,120);cx.fillStyle=g;cx.fillRect(x-160,y-170,200,340);const a=Math.sin(G.t*6)*7;A.poly('#f2b84b',[x-88+a,y-13,x-58+a,y-13,x-58+a,y-29,x-26+a,y,x-58+a,y+29,x-58+a,y+13,x-88+a,y+13])}
  else{cx.fillStyle='#4a4654';for(let i=0;i<4;i++){cx.fillRect(x+1+i*10,y-60,6,120)}cx.fillRect(x-2,y-30,EDGE,6);cx.fillRect(x-2,y+24,EDGE,6)}
  cx.fillStyle=OUT;cx.fillRect(0,y-60,EDGE,120);
}
function prop(o){
  const r=o.r,x=o.x,y=o.y,k=G.L.prop,L=G.L;A.shadow(x,y+r*.35,r*1.250);
  if(k==='crate'){A.poly('#8a6242',[x-r,y-r*1.250,x+r,y-r*1.250,x+r,y+r*.45,x-r,y+r*.45]);A.poly('#a87a52',[x-r,y-r*1.250,x+r,y-r*1.250,x+r*.82,y-r*1.650,x-r*.82,y-r*1.650]);A.line(OUT,3,[x-r,y-r*.4,x+r,y-r*.4]);A.line('#6b4830',5,[x-r*.8,y-r*1.050,x+r*.8,y+r*.25])}
  else if(k==='pillar'){A.poly(shade(L.wall,1.500),[x-r*.75,y+r*.1,x-r*.65,y-r*3.200,x+r*.65,y-r*3.200,x+r*.75,y+r*.1]);cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(x+r*.1,y-r*3.150,r*.5,r*3.200);A.poly(shade(L.wall,1.750),[x-r,y+r*.45,x-r,y,x+r,y,x+r,y+r*.45]);A.poly(shade(L.wall,1.750),[x-r,y-r*3.100,x-r,y-r*3.500,x+r,y-r*3.500,x+r,y-r*3.100])}
  else if(k==='tree'){A.poly('#4a3038',[x-r*.6,y+r*.4,x-r*.35,y-r*2,x+r*.35,y-r*2,x+r*.7,y+r*.4]);for(const q of [[-.8,-2,1],[.8,-2.100,1],[0,-2.900,1.200]])A.blob(x+q[0]*r,y+q[1]*r,r*q[2],r*q[2]*.85,'#7a4560');for(const q of [[-.8,-2.200,.6],[0,-3.200,.7]])A.blob(x+q[0]*r,y+q[1]*r,r*q[2],r*q[2]*.55,'#96587a',0)}
  else if(k==='ice'){A.poly('#a9e4ff',[x-r,y+r*.4,x-r*.7,y-r*1.100,x-r*.1,y-r*2.300,x+r*.6,y-r*1.200,x+r,y+r*.4]);A.poly('#d8f6ff',[x-r*.5,y,x-r*.35,y-r,x-r*.1,y-r*1.900,x,y-r*.2],0)}
  else{const c=['#77707f','#6c6574','#827b8a'][o.v];A.shape(c,q=>{q.moveTo(x-r*1.050,y+r*.4);q.quadraticCurveTo(x-r*1.200,y-r*.9,x-r*.3,y-r*1.350);q.quadraticCurveTo(x+r*.9,y-r*1.300,x+r*1.080,y+r*.4)});A.shape('rgba(255,255,255,.16)',q=>{q.moveTo(x-r*.7,y-r*.5);q.quadraticCurveTo(x-r*.4,y-r*1.200,x+r*.3,y-r*1.100);q.quadraticCurveTo(x-r*.2,y-r*.8,x-r*.7,y-r*.5)},0);A.line('#6f9a4f',6,[x-r*.7,y+r*.36,x-r*.1,y+r*.4])}
}
function pot(o){const x=o.x,y=o.y;if(!o.ok){cx.fillStyle='rgba(60,35,25,.55)';for(let i=0;i<5;i++)cx.fillRect(x-18+i*8,y-3+(i%2)*5,7,5);return}A.shadow(x,y+1,19);const c=[['#b5653f','#8f4a2d'],['#4f7f9a','#38607a'],['#8a6242','#6b4830']][o.k];if(o.k===2){A.shape(c[0],q=>{q.moveTo(x-15,y-34);q.quadraticCurveTo(x-22,y-17,x-15,y);q.lineTo(x+15,y);q.quadraticCurveTo(x+22,y-17,x+15,y-34)});A.line(OUT,5,[x-18,y-25,x+18,y-25]);A.line(OUT,5,[x-18,y-9,x+18,y-9])}else{A.shape(c[0],q=>{q.moveTo(x-11,y-30);q.quadraticCurveTo(x-27,y-10,x-12,y);q.lineTo(x+12,y);q.quadraticCurveTo(x+27,y-10,x+11,y-30)});A.poly(c[1],[x-14,y-37,x+14,y-37,x+12,y-29,x-12,y-29]);A.line('rgba(255,255,255,.3)',3,[x-12,y-20,x-13,y-11])}}
function telegraph(){
  const R='216,50,50';
  for(const f of G.foes)if(f.st==='wind'&&f.tg&&!f.shield){const g=f.tg,q=cl(f.mt/f.dur,0,1);cx.save();cx.translate(f.x+Math.cos(g.a)*(g.o||0),f.y+Math.sin(g.a)*(g.o||0));if(g.k!=='line')cx.scale(1,.92);cx.lineWidth=3;cx.strokeStyle='rgba('+R+',.85)';
    if(g.k==='arc'){cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,g.R,g.a-g.h,g.a+g.h);cx.closePath();cx.fillStyle='rgba('+R+',.2)';cx.fill();cx.stroke();cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,g.R*q,g.a-g.h,g.a+g.h);cx.closePath();cx.fillStyle='rgba('+R+',.34)';cx.fill()}
    else if(g.k==='circle'){cx.beginPath();cx.arc(0,0,g.R,0,TAU);cx.fillStyle='rgba('+R+',.2)';cx.fill();cx.stroke();cx.beginPath();cx.arc(0,0,g.R*q,0,TAU);cx.fillStyle='rgba('+R+',.34)';cx.fill()}
    else{cx.rotate(g.a);cx.fillStyle='rgba('+R+',.22)';cx.fillRect(0,-g.w/2,g.L,g.w);cx.fillStyle='rgba('+R+',.36)';cx.fillRect(0,-g.w/2,g.L*q,g.w)}cx.restore()}
    else if(f.boss&&(f.mv==='leap'||f.mv==='hop')&&(f.st==='act')&&f.z>0){cx.beginPath();cx.ellipse(f.tx,f.ty,f.mv==='leap'?140:125,(f.mv==='leap'?140:125)*.8,0,0,TAU);cx.fillStyle='rgba('+R+',.32)';cx.fill();cx.lineWidth=3;cx.strokeStyle='rgba('+R+',.9)';cx.stroke()}
  for(const z of G.zones){const q=cl(z.t/z.dur,0,1);if(z.k==='web'){cx.globalAlpha=Math.min(.75,(z.dur-z.t));cx.strokeStyle='#e9e2f0';cx.lineWidth=2;for(let i=0;i<8;i++){const a=i*TAU/8;cx.beginPath();cx.moveTo(z.x,z.y);cx.lineTo(z.x+Math.cos(a)*z.R,z.y+Math.sin(a)*z.R*.77);cx.stroke()}for(let j=1;j<4;j++){cx.beginPath();for(let i=0;i<=8;i++){const a=i*TAU/8,r=z.R*j/3.600;cx[i?'lineTo':'moveTo'](z.x+Math.cos(a)*r,z.y+Math.sin(a)*r*.77)}cx.stroke()}cx.globalAlpha=1;continue}
    cx.beginPath();cx.ellipse(z.x,z.y,z.R,z.R*.77,0,0,TAU);cx.fillStyle='rgba('+R+',.2)';cx.fill();cx.lineWidth=3;cx.strokeStyle='rgba('+R+',.9)';cx.stroke();cx.beginPath();cx.ellipse(z.x,z.y,z.R*q,z.R*.77*q,0,0,TAU);cx.fillStyle='rgba('+R+',.36)';cx.fill()}
}
function over(){
  for(const z of G.zones){const q=cl(z.t/z.dur,0,1);if(z.k==='bomb'){const e=Math.min(1,q/.75),x=z.X+(z.x-z.X)*e,y=z.Y+(z.y-z.Y)*e-Math.sin(e*Math.PI)*120;A.blob(x,y-8,11,11,q>.75&&Math.sin(z.t*40)>0?'#ff5a4a':'#2c2734');A.blob(x+8,y-20,4,4,'#ffd34d',0)}else if(z.k==='blast'&&q>.55){const y=z.y-(1-(q-.55)/.45)*420;cx.globalAlpha=.9;A.blob(z.x,y-22,9,30,z.c||'#ff8a2a',0);A.blob(z.x,y,16,16,z.c==='#c9a06a'?'#77707f':'#fff3c0');cx.globalAlpha=1}}
  for(const s of G.shots){const a=Math.atan2(s.vy,s.vx);cx.save();cx.translate(s.x,s.y);
    if(s.k==='arrow'||s.k==='bolt'){cx.rotate(a);A.line(OUT,7,[-22,0,14,0]);A.line(s.o&&s.o.burn?'#ff8a2a':s.foe?'#d8d0ba':'#b98f5c',3,[-22,0,14,0]);A.poly(s.foe?'#d8434a':'#dfe6ee',[12,-6,25,0,12,6],2);A.poly(s.foe?'#5a2f3f':'#d8434a',[-26,-6,-15,0,-26,6],1.500)}
    else if(s.k==='fireball'){const t=G.t*14;cx.shadowColor='#ff8a2a';cx.shadowBlur=22;A.blob(0,0,20+Math.sin(t)*2,20,'#ff7a1f',0);cx.shadowBlur=0;A.blob(0,0,12,12,'#ffe08a',0)}
    else{cx.globalAlpha=.4;A.blob(-s.vx*.03,-s.vy*.03,s.r*.9,s.r*.9,s.c,0);cx.globalAlpha=1;A.blob(0,0,s.r,s.r,s.c,2.500);A.blob(-s.r*.3,-s.r*.3,s.r*.35,s.r*.35,'#fff',0)}cx.restore()}
  if(G.cuts&&G.t-G.cuts.t<.22){const c=G.cuts,q=(G.t-c.t)/.22;cx.save();cx.translate(c.x,c.y);cx.globalAlpha=1-q;cx.beginPath();cx.arc(0,0,c.R,c.a-c.h,c.a-c.h+c.h*2*Math.min(1,q*2));cx.arc(0,0,c.R*(.45+q*.4),c.a-c.h+c.h*2*Math.min(1,q*2),c.a-c.h,true);cx.closePath();cx.fillStyle='#ffd9c9';cx.fill();cx.restore()}
  for(const b of G.bolts){for(const w of [['#6fb7ff',9],['#fff',3]]){cx.beginPath();cx.moveTo(b.x,b.y);for(let i=1;i<7;i++)cx.lineTo(b.x+(b.X-b.x)*i/7+rf(-13,13),b.y+(b.Y-b.y)*i/7+rf(-13,13));cx.lineTo(b.X,b.Y);cx.strokeStyle=w[0];cx.lineWidth=w[1];cx.globalAlpha=1-b.t/.22;cx.stroke()}cx.globalAlpha=1}
  for(const r of G.rings){cx.globalAlpha=1-r.t/.4;cx.beginPath();cx.ellipse(r.x,r.y,r.r,r.r*.78,0,0,TAU);cx.lineWidth=11*(1-r.t/.4)+1;cx.strokeStyle=r.c;cx.stroke();cx.globalAlpha=1}
  for(const q of G.parts){const k=q.t/q.life;cx.globalAlpha=q.soft?.55*(1-k):Math.min(1,2-k*2);cx.fillStyle=q.c;if(q.bone){cx.save();cx.translate(q.x,q.y);cx.rotate(q.a+q.t*14);cx.fillRect(-q.r*2,-q.r*.6,q.r*4,q.r*1.200);cx.restore()}else{cx.beginPath();cx.arc(q.x,q.y,q.r*(q.soft?1+k:1-k*.4),0,7);cx.fill()}}cx.globalAlpha=1;
}
function drawCage(c){
  c.t+=1/60;if(c.z>0){c.z=Math.max(0,c.z-16);if(!c.z){G.shake=12;FX.boom();puff(c.x,c.y,'#8a7a92',12,1.500)}}c.sh=Math.max(0,(c.sh||0)-.016);const x=c.x+(c.sh?Math.sin(c.sh*90)*5:0),y=c.y-c.z;A.shadow(c.x,c.y+4,44);A.warrior(c.k,c.x,c.y-c.z,1.050,G.t,{locked:!c.free,cheer:c.free});if(c.free){for(let i=0;i<4;i++)A.line('#77818f',5,[c.x-60+i*36,c.y+8+(i%2)*8,c.x-34+i*36,c.y+2+(i%2)*10]);return}
  for(let i=0;i<6;i++)A.line(i%5?'#77818f':'#8d97a5',5,[x-36+i*14.400,y-68,x-36+i*14.400,y+4]);for(const q of [-70,4]){A.line(OUT,12,[x-40,y+q,x+40,y+q]);A.line('#8d97a5',6,[x-40,y+q,x+40,y+q])}A.poly('#8d97a5',[x-22,y-74,x,y-92,x+22,y-74]);A.blob(x,y-32,8,8,'#f2b84b');
}
function draw(){
  if(!cv.width)return;const p=G.p;A.use(cx);cx.setTransform(SC,0,0,SC,0,0);cx.fillStyle='#0b0710';cx.fillRect(0,0,VW,VH);
  let tx=cl(p.x-VW/2,0,W-VW),ty=cl(p.y-VH/2-10,0,HH-VH);if(G.phase==='ask'&&VW>800)tx=cl(p.x-VW*.2,0,W-VW);const s=G.camOn?.09:1;G.camOn=1;G.cam.x+=(tx-G.cam.x)*s;G.cam.y+=(ty-G.cam.y)*s;
  cx.save();cx.translate(-G.cam.x,-G.cam.y);if(G.shake>0&&!RM)cx.translate(rf(-1,1)*G.shake*.6,rf(-1,1)*G.shake*.6);
  floor();door();torch(215);torch(445);torch(675);torch(905);telegraph();
  const L=[];for(const g of G.grass)L.push([g.y,()=>{if(!g.ok){A.line(shade('#5f8a45',.8),2.500,[g.x-3,g.y,g.x-4,g.y-4]);A.line(shade('#5f8a45',.8),2.500,[g.x+3,g.y,g.x+4,g.y-4]);return}const w=Math.sin(G.t*2+g.s)*2.500+(hyp(p.x-g.x,p.y-g.y)<24?(g.x-p.x)*.4:0),c=G.L.frost?'#cfeefa':G.uid==='u6'?'#8a5a78':G.uid==='u8'?'#8f5a3f':'#6f9a4f';A.poly(c,[g.x-7,g.y,g.x-6+w,g.y-g.h*.8,g.x-2,g.y-3,g.x+w*1.300,g.y-g.h,g.x+2,g.y-3,g.x+7+w,g.y-g.h*.75,g.x+7,g.y],2)}]);
  for(const o of G.props)L.push([o.y+o.r*.35,()=>prop(o)]);for(const o of G.pots)L.push([o.y,()=>pot(o)]);
  for(const f of G.foes)L.push([f.y,()=>A.monster(f,{frost:G.L.frost,stitch:G.L.stitch})]);if(G.cage)L.push([G.cage.y,()=>drawCage(G.cage)]);
  for(const l of G.loot)L.push([l.y,()=>{const y=l.y-Math.abs(Math.sin(l.t*5))*10*Math.max(0,1-l.t)-8;A.shadow(l.x,l.y+1,7);if(l.k==='heart')A.shape('#d8434a',c=>{c.moveTo(l.x,y+8);c.bezierCurveTo(l.x-16,y-4,l.x-8,y-15,l.x,y-6);c.bezierCurveTo(l.x+8,y-15,l.x+16,y-4,l.x,y+8)},2.500);else{const w=Math.abs(Math.cos(l.t*4))*7+1.500;A.blob(l.x,y,w,8,'#f2b84b',2.500);A.blob(l.x,y,w*.45,4,'#ffe08a',0)}}]);
  if(p.ghost&&p.roll>0)for(let i=0;i<p.ghost.length;i+=3){const g=p.ghost[i];L.push([g[1]-1,()=>{cx.globalAlpha=.13+i*.025;A.hero(Object.assign({},p,{x:g[0],y:g[1],roll:g[2]}),{t:G.t,k:sv.eq});cx.globalAlpha=1}])}
  L.push([p.y,()=>{if(p.inv>0&&!p.hurt&&!(p.roll>0)&&G.phase==='fight'&&Math.floor(p.inv*14)%2)cx.globalAlpha=.45;p.rage=G.fury;A.hero(p,{t:G.t,k:sv.eq,fury:G.fury});cx.globalAlpha=1;A.trail(p,{fury:G.fury})}]);
  L.sort((a,b)=>a[0]-b[0]);for(const o of L)o[1]();over();
  /* torch light and shadow */
  const lit=G.lit===undefined?1:G.lit,fk=1+Math.sin(G.t*11)*.012+Math.sin(G.t*7.300)*.014,asking=G.phase==='ask'||G.phase==='intro';
  fog();cx.globalCompositeOperation='multiply';const g=cx.createRadialGradient(p.x,p.y-20,(60+50*lit)*fk,p.x,p.y-20,(320+(sv.calm?460:390)*lit)*fk);g.addColorStop(0,'#ffffff');g.addColorStop(.5,sv.calm?'#d8cde6':lit>.5?'#b5a7cd':'#74668f');g.addColorStop(1,sv.calm?'#8f7dab':'rgb('+Math.round(20+62*lit)+','+Math.round(14+52*lit)+','+Math.round(32+78*lit)+')');cx.fillStyle=g;cx.fillRect(-20,-20,W+40,HH+40);
  const bz=G.foes.find(f=>f.boss&&f.st!=='dead');if(bz){cx.globalCompositeOperation='lighter';const q=cx.createRadialGradient(bz.x,bz.y-60,20,bz.x,bz.y-60,210);q.addColorStop(0,'rgba(190,70,60,.3)');q.addColorStop(1,'rgba(150,30,40,0)');cx.fillStyle=q;cx.fillRect(bz.x-210,bz.y-270,420,420)}
  cx.globalCompositeOperation='lighter';if(lit>.05)for(const x of [215,445,675,905]){const q=cx.createRadialGradient(x,48,4,x,48,125+Math.sin(G.t*9+x)*9);q.addColorStop(0,'rgba(255,160,70,'+.45*lit+')');q.addColorStop(1,'rgba(255,130,40,0)');cx.fillStyle=q;cx.fillRect(x-135,0,270,185)}cx.globalCompositeOperation='source-over';
  if(lit<.6){cx.globalAlpha=1;telegraph();for(const q of G.shots)if(q.foe){cx.fillStyle='rgba(255,90,70,.85)';cx.beginPath();cx.arc(q.x,q.y,6,0,7);cx.fill()}}
  /* eyes shine in the dark */
  for(const f of G.foes)if(f.st!=='dead'&&!(f.boss&&G.lurk>0)){const d=hyp(f.x-p.x,f.y-p.y),v=cl((d-130)/170,0,1)*(f.st==='spawn'?cl(f.mt/.4,0,1):1);if(v>0){const e=EYES[f.k]||[4,40,5],q=f.r/22;glow(f.x+f.face*e[0]*q,f.y-(f.z||0)-e[1]*q,e[2]*q,v,(f.t%3.400)<.12?.15:1)}}
  for(const e of G.eyes){const k=e.t/e.life;glow(e.x,e.y,e.s,Math.min(1,k*5,(1-k)*5)*.85,Math.abs(k-.5)<.035?.1:1)}
  if(G.lurk>0){cx.fillStyle='rgba(4,2,8,'+Math.min(.97,G.lurk*3)+')';cx.fillRect(0,0,W,HH);const f=G.foes.find(o=>o.boss);if(f){const o=cl((2.300-G.lurk)/.6,0,1);glow(f.x+f.face*8,f.y-f.r*2.300,f.r*.42,1,o)}}
  for(const t of G.texts){cx.globalAlpha=cl(2.200-t.t*2.400,0,1);const k=t.t<.1?.6+t.t*5:1;cx.font='900 '+t.b*k+'px Nunito,sans-serif';cx.textAlign='center';cx.lineWidth=6;cx.strokeStyle=OUT;cx.lineJoin='round';const m=cx.measureText(t.s).width/2+8,x=cl(t.x,G.cam.x+m,G.cam.x+VW-m),y=Math.max(G.cam.y+30,t.y);cx.strokeText(t.s,x,y);cx.fillStyle=t.c;cx.fillText(t.s,x,y)}cx.globalAlpha=1;
  cx.restore();
  if(G.redT>0){const r=cx.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VW*.62);r.addColorStop(0,'rgba(180,20,30,0)');r.addColorStop(1,'rgba(180,20,30,'+G.redT*1.500+')');cx.fillStyle=r;cx.fillRect(0,0,VW,VH)}
  if(G.flash>0&&!RM){cx.fillStyle='rgba(255,255,255,'+G.flash*.4+')';cx.fillRect(0,0,VW,VH)}
  const bs=G.foes.find(f=>f.boss);if(bs&&!(G.lurk>0)&&G.phase!=='ask'&&G.phase!=='intro'){const w=VW*.42,x=(VW-w)/2,y=VH-34;cx.fillStyle=OUT;cx.fillRect(x-3,y-3,w+6,18);cx.fillStyle='#4a2430';cx.fillRect(x,y,w,12);cx.fillStyle=bs.shield>0?'#b88cff':'#d8434a';cx.fillRect(x,y,w*cl(bs.hp/bs.max,0,1),12);for(const q of [1/3,2/3]){cx.fillStyle=OUT;cx.fillRect(x+w*q-1.500,y,3,12)}cx.font='900 19px "Source Serif 4",Georgia,serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle=OUT;cx.strokeText(bs.name,VW/2,y-10);cx.fillStyle='#fff';cx.fillText(bs.name,VW/2,y-10)}
  if(joy){const a=joy.X-G.cam.x,b=joy.Y-G.cam.y,dx=joy.x-joy.X,dy=joy.y-joy.Y,d=hyp(dx,dy)||1,m=Math.min(d,46);cx.globalAlpha=.35;A.blob(a,b,54,54,'#fff',0);cx.globalAlpha=.7;A.blob(a+dx/d*m,b+dy/d*m,24,24,'#fff',0);cx.globalAlpha=1}
  if(G.fade>0){cx.fillStyle='rgba(8,4,12,'+G.fade+')';cx.fillRect(0,0,VW,VH)}
}
let QL=1,slow=0;let vt=0;function loop(t){if(last&&G&&$('#oMap').hidden&&!document.hidden){const f=t-last;slow=f<200?slow*.97+f*.03:slow;if(slow>30&&QL>.6){QL-=.2;slow=16}}const dt=Math.min(.04,(t-last)/1000||0);last=t;if(!$('#oMap').hidden){vt+=dt;A.village($('#camp').getContext('2d'),1000,210,sv.friends,Object.keys(sv.done).length,vt)}else if(G){size();if($('#oShop').hidden&&!TEST_STOP)update(dt);draw()}requestAnimationFrame(loop)}
let TEST_STOP=false;

/* ---------- hud, shop, map ---------- */
const HRT=f=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C3 15 2 9 5 6c3-3 6 0 7 2 1-2 4-5 7-2 3 3 2 9-7 15z" fill="'+(f?'#d8434a':'rgba(255,255,255,.16)')+'" stroke="#1b121f" stroke-width="1.500"/></svg>',COIN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#f2b84b" stroke="#1b121f" stroke-width="1.500"/><circle cx="12" cy="12" r="5" fill="#ffe08a"/></svg>',ORB=f=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 9 12 22 4 9z" fill="'+(f?'#8f7bff':'rgba(255,255,255,.16)')+'" stroke="#1b121f" stroke-width="1.500"/></svg>';
function hud(){
  if(!G)return;const n=G.boss?9:G.need,d=G.boss?Math.min(9,G.right):G.battle;$('#hHearts').innerHTML=Array.from({length:maxHp()},(_,i)=>HRT(i<G.hp)).join('');$('#hHearts').setAttribute('aria-label',G.hp+' hearts');$('#hGold').innerHTML=COIN+sv.gold;
  $('#hWeap').innerHTML='<img alt="" src="'+ICON[sv.eq]+'">'+WP(sv.eq).n+(sv.up[sv.eq]?' +'+sv.up[sv.eq]:'')+(G.fury?' · FURY':'');$('#hWeap').className='pill'+(G.fury?' fury':'');
  $('#hRoom').textContent=UM.unit(G.uid).n+' · '+(G.boss?'Boss':'Room '+(G.ix+1)+' of '+G.R.length);$('#hPips').innerHTML='<span class="pips">'+Array.from({length:n},(_,i)=>'<b class="'+(i<d?'on':'')+'"></b>').join('')+'</span>';$('#hPips').setAttribute('aria-label',d+' of '+n+(G.boss?' shield hits':' battles won'));
  $('#hSpell').innerHTML=Array.from({length:maxSpell()},(_,i)=>ORB(i<G.spell)).join('')+SPELL.find(s=>s.k===sv.spell).n;const off=G.phase!=='fight'&&G.phase!=='walk'&&G.phase!=='scene';$('#bHit').disabled=$('#bRoll').disabled=off;$('#bSpell').disabled=off||G.spell<=0;$('.right').style.visibility=G.phase==='ask'&&innerWidth>760?'hidden':'';
}
function shop(){
  const B=$('#shop');$('#oShop').hidden=false;calm();B.innerHTML='<div class="row"><h2 style="flex:1">Weapons and spells</h2><div class="pill">'+COIN+sv.gold+' gold</div><button class="btn go" id="sX" type="button">Done</button></div><div class="small">Monsters, pots and rooms give you gold. You keep everything you buy.</div><div class="shop" id="sW"></div><h2 style="font-size:20px">Spells</h2><div class="shop" id="sS"></div>';$('#sX').onclick=()=>{$('#oShop').hidden=true;hud()};
  const row=(host,html,cls,btns)=>{const d=document.createElement('div');d.className='item'+cls;d.innerHTML=html;const box=d.querySelector('.bt');btns.forEach(q=>{if(!q)return;const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=q[0];b.disabled=!!q[2];b.onclick=()=>{ac();q[1]();keep();hud();shop()};box.appendChild(b)});$(host).appendChild(d)};
  WEAP.forEach(w=>{const own=sv.own[w.k],u=sv.up[w.k]||0,c=25+u*30,o=sv.eq===w.k;row('#sW','<img alt="" src="'+ICON[w.k]+'"><div><b>'+w.n+(u?' +'+u:'')+'</b><span>'+w.d+'</span><div class="bt"></div></div>',o?' on':'',own?[[o?'In your hand':'Use it',()=>{sv.eq=w.k;if(G)G.p.atk=null;FX.swing()},o],u<4?['Sharpen: '+c+' gold',()=>{if(sv.gold<c)return;sv.gold-=c;sv.up[w.k]=u+1;FX.clang()},sv.gold<c]:null]:[['Buy: '+w.c+' gold',()=>{if(sv.gold<w.c)return;sv.gold-=w.c;sv.own[w.k]=1;sv.eq=w.k;if(G)G.p.atk=null;FX.win()},sv.gold<w.c]])});
  SPELL.forEach(w=>{const own=sv.sp[w.k],o=sv.spell===w.k;row('#sS','<div style="width:40px;flex:none">'+RI({fire:'ember',ice:'frost',storm:'storm'}[w.k])+'</div><div><b>'+w.n+'</b><span>'+w.d+'</span><div class="bt"></div></div>',o?' on':'',[own?[o?'Ready':'Use it',()=>{sv.spell=w.k},o]:['Buy: '+w.c+' gold',()=>{if(sv.gold<w.c)return;sv.gold-=w.c;sv.sp[w.k]=1;sv.spell=w.k;FX.win()},sv.gold<w.c]])});
}
$('#bScare').onclick=()=>{sv.calm=!sv.calm;keep();map()};
$('#bHard').onclick=()=>{sv.hard=!sv.hard;keep();map()};
function map(){
  $('#bScare').textContent=sv.calm?'Scary: off':'Scary: on';$('#bHard').textContent=sv.hard?'Hard mode: on':'Hard mode: off';$('#bHard').classList.toggle('go',!!sv.hard);
  $('#oMsg').hidden=true;$('#oShop').hidden=true;$('#oMap').hidden=false;calm();const now='u'+String((window.SITE_CONFIG||{}).thisMathUnit??4),B=$('#halls');B.innerHTML='';
  UM.UNITS.forEach(u=>{const L=look(u.id),R=rooms(u.id),at=sv.room[u.id]||0,st=R.reduce((a,_,i)=>a+(sv.star[u.id+'-'+i]||0),0),b=document.createElement('button');b.type='button';b.className='hall'+(u.id===now?' now':'');b.style.setProperty('--c',L.a);
    b.innerHTML='<div class="u">'+UM.label(u.id).split(': ')[0]+'</div><div class="n">'+u.name+'</div><div class="e">'+L.name+' · Boss: '+L.boss+'</div><div class="s">'+(sv.done[u.id]?'✓ Hall won ':at?'Room '+(at+1)+' of '+R.length+' ':R.length+' rooms ')+(st?'★ '+st+' of '+R.length*3:'')+'</div>'+(u.id===now?'<span class="badge">This unit</span>':'');b.onclick=()=>{ac();FX.door();start(u.id)};B.appendChild(b)});
  $('#campT').textContent='Rank: '+rank().n+(rank().next?' ('+rank().next+(rank().next===1?' room':' rooms')+' to '+rank().up+')':'')+' · '+sv.friends.length+(sv.friends.length===1?' warrior':' warriors')+' freed · '+Object.keys(sv.done).length+' of 11 halls won · '+(sv.kills||0)+' monsters defeated';
}
$('#bMap').onclick=map;$('#bShop').onclick=()=>shop();$('#bHow').onclick=()=>{map();$('#howBox').hidden=false;$('#oMap').scrollTop=0};

/* ---------- controls ---------- */
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*VW+(G?G.cam.x:0),y:(e.clientY-r.top)/r.height*VH+(G?G.cam.y:0)}},play=()=>G&&(G.phase==='fight'||G.phase==='walk'||G.phase==='scene');
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{ac();if(!play())return;e.preventDefault();if(e.button===2){roll();return}const q=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(x){}if(e.pointerType==='mouse'){aim=q;hold=1;hit()}else joy={id:e.pointerId,X:q.x,Y:q.y,x:q.x,y:q.y}});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){const q=pos(e);joy.x=q.x;joy.y=q.y}else if(aim&&hold)aim=pos(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>cv.addEventListener(n,e=>{if(joy&&e.pointerId===joy.id)joy=null;if(e.pointerType==='mouse'){hold=0;aim=null}}));
const tap=(id,fn,h)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(h)hold=1;fn()});['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,()=>{if(h)hold=0}));b.addEventListener('click',e=>{if(e.detail===0)fn()})};
tap('#bHit',hit,1);tap('#bRoll',roll);tap('#bSpell',spell);
const K=e=>e.key.length===1?e.key.toLowerCase():e.key;
let tapK='',tapT=0;
addEventListener('keydown',e=>{const k=K(e);if(!G||!$('#oMap').hidden||!$('#oMsg').hidden||!$('#oShop').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(G.phase==='ask'){if(/^[1-4]$/.test(k)){const b=$('#pC').children[k-1];if(b&&!b.disabled)b.click()}return}
  if(/^Arrow|^ $/.test(k))e.preventDefault();keys[k]=1;if(k===' '){hold=1;if(!e.repeat)hit()}if(k==='r'&&!e.repeat)roll();if(!e.repeat&&/^(Arrow.+|[wasd])$/.test(k)){const n=performance.now();if(tapK===k&&n-tapT<240){tapK='';roll()}else{tapK=k;tapT=n}}if(k==='e'&&!e.repeat)spell()});
addEventListener('keyup',e=>{const k=K(e);keys[k]=0;if(k===' ')hold=0});addEventListener('blur',calm);document.addEventListener('visibilitychange',calm);
map();if(!sv.friends.length)$('#howBox').hidden=false;if(UM.unit(UM.asked()))start(UM.asked());requestAnimationFrame(loop);
if(TEST)window.__OF={get G(){return G},sv,start,hit,roll,spell,ask,rooms,answer,go,map,shop,enter,update,draw,look,hurt,leave,calm,hud,WEAP,RELIC,SPELL,power,get keys(){return keys},manual(v){TEST_STOP=v},aim(v){aim=v},hold(v){hold=v}};
})();
