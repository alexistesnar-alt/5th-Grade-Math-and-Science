/* © 2026 Alexis Tesnar. All rights reserved. Order of the Fox: original characters, monsters and weapons, all drawn in code. */
(function(){
'use strict';
let cx=null;const OUT='#1b121f',TAU=Math.PI*2;
const hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function blob(x,y,rx,ry,c,lw){cx.beginPath();cx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);cx.fillStyle=c;cx.fill();if(lw!==0){cx.lineWidth=lw||3;cx.strokeStyle=OUT;cx.stroke()}}
function shape(c,fn,lw,sc){cx.beginPath();fn(cx);cx.closePath();cx.fillStyle=c;cx.fill();if(lw!==0){cx.lineWidth=lw||3;cx.strokeStyle=sc||OUT;cx.lineJoin='round';cx.stroke()}}
function poly(c,p,lw){shape(c,k=>{k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1])},lw)}
function line(c,w,p){cx.beginPath();cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap='round';cx.lineJoin='round';cx.stroke()}
function limb(c,w,p){line(OUT,w+5,p);line(c,w,p)}
function shadow(x,y,r){cx.fillStyle='rgba(8,4,14,.42)';cx.beginPath();cx.ellipse(x,y,r,r*.34,0,0,TAU);cx.fill()}

/* ---------- weapons, all pointing right from the hand ---------- */
function weapon(k,t){
  t=t||0;
  if(k==='sword'||k==='flame'){
    if(k==='flame')for(let i=0;i<6;i++){cx.globalAlpha=.55;blob(16+i*9,-6-Math.abs(Math.sin(t*9+i*1.7))*9,8-i*.5,9-i*.7,i%2?'#ff8a1f':'#ffd04a',0);cx.globalAlpha=1}
    poly(k==='flame'?'#ff9a3c':'#dfe6ee',[10,-6,58,-5,72,0,58,5,10,6]);line(k==='flame'?'#ffe9a0':'#fff',2.500,[14,-1.500,58,-1.500]);
    poly('#d9a441',[4,-13,11,-13,11,13,4,13]);limb('#6b3f22',6,[-10,0,4,0]);blob(-13,0,5,5,'#d9a441',2.500);
  }else if(k==='daggers'){
    for(const d of [-9,9]){cx.save();cx.translate(0,d);cx.rotate(d*.02);poly('#dfe6ee',[8,-5,30,-3.500,42,0,30,3.500,8,5]);line('#fff',2,[11,-1,30,-1]);poly('#8a5a2b',[3,-8,8,-8,8,8,3,8],2.500);limb('#3b2c4a',5,[-8,0,3,0]);cx.restore()}
  }else if(k==='axe'){
    limb('#7a4a28',6,[-14,0,60,0]);shape('#c9d2dc',c=>{c.moveTo(42,-5);c.quadraticCurveTo(38,-26,30,-34);c.quadraticCurveTo(62,-38,72,-14);c.quadraticCurveTo(62,-8,60,-5)});shape('#c9d2dc',c=>{c.moveTo(42,5);c.quadraticCurveTo(38,26,30,34);c.quadraticCurveTo(62,38,72,14);c.quadraticCurveTo(62,8,60,5)});line('#fff',2.500,[44,-30,60,-28,68,-16]);poly('#5a3a55',[42,-8,60,-8,60,8,42,8],2.500);
  }else if(k==='spear'){
    limb('#7a4a28',5,[-30,0,72,0]);poly('#dfe6ee',[70,-8,96,0,70,8,76,0]);line('#fff',2,[76,-3,90,-.5]);line('#d8434a',6,[66,0,62,10]);line('#d8434a',6,[64,0,56,8]);
  }else if(k==='bow'){
    cx.lineCap='round';for(const w of [[OUT,11],['#8a5a2b',6]]){cx.beginPath();cx.moveTo(4,-34);cx.quadraticCurveTo(34,0,4,34);cx.strokeStyle=w[0];cx.lineWidth=w[1];cx.stroke()}line('#efe6d2',2,[4,-34,-4-(t<0?10:0),0,4,34]);
  }else if(k==='flail'){
    limb('#7a4a28',6,[-12,0,24,0]);for(let i=0;i<4;i++)blob(30+i*7,Math.sin(t*8+i)*3,4,3,'#9aa3ae',2);ball(66,0,14);
  }else if(k==='hammer'){
    limb('#7a4a28',7,[-18,0,56,0]);poly('#8d97a5',[44,-26,72,-26,72,26,44,26]);poly('#b9c2cd',[44,-26,72,-26,72,-14,44,-14],2);poly('#d9a441',[42,-6,74,-6,74,6,42,6],2.500);
  }
}
function ball(x,y,r){for(let i=0;i<8;i++){const a=i*TAU/8;poly('#c9d2dc',[x+Math.cos(a-.3)*r*.8,y+Math.sin(a-.3)*r*.8,x+Math.cos(a)*r*1.550,y+Math.sin(a)*r*1.550,x+Math.cos(a+.3)*r*.8,y+Math.sin(a+.3)*r*.8],2)}blob(x,y,r,r,'#77818f');blob(x-r*.3,y-r*.35,r*.25,r*.2,'rgba(255,255,255,.6)',0)}
function icon(k){const c=document.createElement('canvas');c.width=c.height=128;const old=cx;cx=c.getContext('2d');cx.translate(64,64);const s={sword:1.150,flame:1.150,daggers:1.700,axe:1.150,spear:.86,bow:1.350,flail:1.100,hammer:1.100}[k]||1,m={sword:-28,flame:-28,daggers:-17,axe:-28,spear:-33,bow:-14,flail:-32,hammer:-28}[k];cx.rotate(k==='bow'?-.4:-.8);cx.scale(s,s);cx.translate(m,0);weapon(k,1);cx=old;return c.toDataURL()}

/* ---------- the fox knight ---------- */
function hero(p,o){
  const t=o.t,run=p.t>0,st=Math.sin(p.t),b=run?Math.abs(st)*6:Math.sin(t*3)*1.500,f=p.face,a=p.atk;
  shadow(p.x,p.y+2,25);cx.save();cx.translate(p.x,p.y);
  if(p.down){cx.rotate(-1.350*f);cx.translate(0,8)}
  else if(p.roll>0){cx.translate(0,-24);cx.rotate(f*(1-p.roll/p.rollT)*TAU*1.500);cx.scale(.84,.72);cx.translate(0,30)}
  cx.translate(0,-b);const sq=p.squash>0?1+p.squash*.6:1;cx.save();cx.scale(f*sq*1.120,1.120/sq);if(run)cx.rotate(.09);
  const w=Math.sin(t*(run?11:3))*(run?7:4),EY=p.rage?'#ff5a3c':'#ffc93c';
  shape('#c9591f',c=>{c.moveTo(-8,-18);c.bezierCurveTo(-24,-8,-44,-12+w,-50,-34+w);c.bezierCurveTo(-36,-34+w*.7,-22,-30,-6,-27)});
  shape('#f3e6d2',c=>{c.moveTo(-50,-34+w);c.bezierCurveTo(-50,-26+w,-44,-18+w*.8,-38,-15+w*.7);c.quadraticCurveTo(-37,-25+w*.7,-31,-31+w*.6);c.quadraticCurveTo(-41,-36+w*.8,-50,-34+w)},2);
  shape('#16303a',c=>{c.moveTo(-10,-46);c.quadraticCurveTo(-24,-28,-27-w*.8,-5);c.lineTo(-19-w*.6,-9);c.lineTo(-13-w*.4,-3);c.lineTo(-5,-9);c.lineTo(4,-44)});
  limb('#2a2230',7.500,[-6,-14,-7+(run?st*10:0),-1]);limb('#2a2230',7.500,[7,-14,8-(run?st*10:0),-1]);
  shape('#3d4654',c=>{c.moveTo(-11,-41);c.lineTo(12,-41);c.quadraticCurveTo(17,-28,14,-12);c.lineTo(5,-9);c.lineTo(-4,-12);c.lineTo(-12,-10);c.quadraticCurveTo(-15,-28,-11,-41)});
  shape('#5b6778',c=>{c.moveTo(0,-41);c.lineTo(12,-41);c.quadraticCurveTo(15,-32,13,-24);c.lineTo(2,-26)},0);line('#8d3035',5,[-13,-20,15,-20]);blob(5,-20,3.500,3.500,'#d9a441',2);line('#1b121f',2,[1,-38,2,-25]);
  for(const e of [[-10,-1.300],[9,.7]]){shape('#d9651f',c=>{c.moveTo(e[0]-6,-66);c.lineTo(e[0]+e[1]*5,-92-(run?st*2:0));c.lineTo(e[0]+8,-66)});poly('#241a28',[e[0]-1.500,-73,e[0]+e[1]*4.500,-88,e[0]+4.500,-72],0)}
  shape('#1f4450',c=>{c.moveTo(-17,-42);c.quadraticCurveTo(-27,-60,-14,-73);c.quadraticCurveTo(0,-81,14,-72);c.quadraticCurveTo(19,-66,17,-60);c.lineTo(6,-40)});
  shape('#d9651f',c=>{c.moveTo(-3,-66);c.quadraticCurveTo(10,-70,18,-61);c.lineTo(34,-51);c.quadraticCurveTo(27,-42,10,-41);c.quadraticCurveTo(-5,-44,-3,-66)});
  shape('#f3e6d2',c=>{c.moveTo(2,-52);c.quadraticCurveTo(13,-52,32,-51);c.quadraticCurveTo(25,-43,10,-42);c.quadraticCurveTo(1,-44,2,-52)},0);line(OUT,2,[15,-46,23,-46.500,29,-49]);blob(33,-52,3.200,2.600,OUT,0);
  cx.save();cx.beginPath();cx.moveTo(-3,-66);cx.quadraticCurveTo(8,-70,14,-64);cx.quadraticCurveTo(6,-58,1,-46);cx.quadraticCurveTo(-5,-52,-3,-66);cx.fillStyle='rgba(16,10,24,.55)';cx.fill();cx.restore();
  if(p.down){line(OUT,2.500,[8,-60,14,-55]);line(OUT,2.500,[14,-60,8,-55])}
  else if((t%4.200)<.1||p.hurt>0)line(OUT,3,[6,-57,16,-56]);
  else{poly(EY,[5,-61,18,-56.500,14,-53.500,7,-55.500],2);blob(12.500,-56.800,1.300,2.200,OUT,0);line(OUT,3,[3,-63.500,19,-57.500])}
  line('#f3e6d2',1.800,[20,-59,24,-52]);
  shape('#8d3035',c=>{c.moveTo(-15,-46);c.quadraticCurveTo(2,-36,15,-43);c.lineTo(13,-36);c.quadraticCurveTo(-1,-30,-15,-38)});line(OUT,8.500,[-14,-41,-28,-38+w*.7,-41,-43+w*1.200]);line('#8d3035',4.500,[-14,-41,-28,-38+w*.7,-41,-43+w*1.200]);
  shape('#7b8797',c=>{c.moveTo(-16,-30);c.quadraticCurveTo(-18,-42,-7,-42);c.quadraticCurveTo(1,-40,0,-30);c.quadraticCurveTo(-8,-27,-16,-30)},2.500);line('#b9c4d0',2,[-13,-37,-8,-39.500,-4,-37]);
  cx.restore();
  if(!p.down&&!(p.roll>0)){
    let ang=p.face>0?-.55:Math.PI+.55,off=0,sc=.9;
    if(a){const q=cl(a.t/a.dur,0,1),e=1-Math.pow(1-q,3),d=a.dir;ang=a.k==='spear'?a.ang:a.k==='bow'?a.ang:a.k==='flail'?a.ang+e*TAU*d:a.k==='hammer'?a.ang+(p.face>0?-1:1)*(q<.55?2.200*Math.min(1,q/.3):2.200*(1-(q-.55)/.12<0?0:1-(q-.55)/.12)):a.ang+d*(-a.arc-.25+(a.arc*2+.5)*e);off=a.k==='spear'?Math.sin(q*Math.PI)*46:0;sc=1.050}
    cx.save();cx.translate(0,-28);cx.rotate(ang);cx.translate(16+off,0);if(Math.cos(ang)<0)cx.scale(1,-1);cx.scale(sc,sc);if(o.fury){cx.shadowColor='#ff5a3c';cx.shadowBlur=16}weapon(o.k,a&&o.k==='bow'&&a.t<a.at?-1:t);cx.shadowBlur=0;blob(-2,0,6,6,'#3a2c38',2.500);cx.restore();
  }
  cx.restore();
}
/* a glowing cut that follows the blade */
function trail(p,o){const a=p.atk;if(!a||a.k==='bow'||a.k==='hammer')return;const q=cl(a.t/a.dur,0,1),fade=1-q;cx.save();cx.translate(p.x,p.y-26);
  const c=o.fury?'255,110,70':a.k==='flame'?'255,190,80':'255,250,235';
  if(a.k==='spear'){cx.rotate(a.ang);const L=a.reach*Math.sin(Math.min(1,q*1.600)*1.570);cx.globalAlpha=fade;const g=cx.createLinearGradient(20,0,L+20,0);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+',.9)');poly0(g,[20,-5,L,-15,L+24,0,L,15,20,5]);cx.restore();return}
  const e=1-Math.pow(1-q,3),full=a.k==='flail',s=a.ang+(full?0:-a.dir*(a.arc+.1)),z=full?s+a.dir*e*TAU:s+a.dir*(a.arc*2+.2)*e;
  cx.scale(1,.86);cx.globalAlpha=Math.min(1,fade*1.700);cx.beginPath();cx.arc(0,0,a.reach,s,z,a.dir<0);const inr=a.reach*(.42+.5*q);cx.arc(0,0,inr,z,s,a.dir>0);cx.closePath();const g=cx.createRadialGradient(0,0,inr*.9,0,0,a.reach);g.addColorStop(0,'rgba('+c+',.05)');g.addColorStop(1,'rgba('+c+',.92)');cx.fillStyle=g;cx.fill();cx.restore();
}
function poly0(f,p){cx.beginPath();cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.closePath();cx.fillStyle=f;cx.fill()}

/* ---------- monsters ---------- */
const SKIN={goblin:['#6f9b3c','#567b2c'],bomber:['#a8743a','#7f5526'],ogre:['#8a6a9a','#6b4f7a'],bat:['#5b3f78','#442d5c'],spider:['#3b2f48','#2a2134'],slime:['#59b567','#3c8a4b'],bones:['#e9e2d0','#c9c0a8'],wisp:['#6fb7ff','#3d74d8'],dragon:['#a8323a','#7b2029'],frost:['#5aa7c9','#3d7f9f']};
function evil(x,y,s,c){for(const d of [-1,1]){poly(c||'#ffd84a',[x+d*s*.25,y+s*.12,x+d*s*1.050,y-s*.5,x+d*s*.95,y+s*.4],2);blob(x+d*s*.65,y+s*.03,s*.17,s*.24,OUT,0)}}
function monster(f,o){
  const t=f.t,s=f.r/22,wk=f.st==='move'||f.st==='run',g=Math.sin(t*9*(f.sp>90?1.500:1)),b=wk?Math.abs(g)*4:Math.sin(t*3)*1.500,w=f.st==='wind',dead=f.st==='dead';
  let x=f.x,y=f.y-(f.z||0),rot=0,al=1,sx=1,sy=1;
  if(w){x+=Math.sin(t*70)*2;sy=.93;sx=1.050}if(f.st==='spawn'){const q=cl(1-f.mt/.55,0,1);sy=q;sx=1.300-q*.3;al=q}
  if(dead){const q=cl(f.mt/.5,0,1);rot=(f.vx>=0?1:-1)*q*1.500;al=1-cl((f.mt-.9)/.5,0,1);y-=Math.sin(q*Math.PI)*18}
  shadow(f.x,f.y+2,f.r*(dead?.9:1)*(1-cl((f.z||0)/260,0,.5)));if(al<=0)return;
  if(f.st==='spawn'){cx.fillStyle='rgba(6,2,12,'+.8*(1-cl(f.mt/.55-.3,0,1)*.7)+')';cx.beginPath();cx.ellipse(f.x,f.y+2,f.r*1.700,f.r*.65,0,0,TAU);cx.fill()}
  cx.save();cx.globalAlpha=al;cx.translate(x,y);if(rot){cx.translate(0,-f.r*.4);cx.rotate(rot);cx.translate(0,f.r*.4)}
  const fl=f.hit>0,C=(c)=>fl?'#fff':f.ice>0?'#a9e4ff':c,k=f.k,sk=SKIN[k]||SKIN.goblin,face=f.face;cx.scale(face*sx*s,sy*s);cx.translate(0,-b);
  const sw=f.st==='act'?1:w?-1:0;
  if(k==='goblin'||k==='bomber'){
    limb(C(sk[1]),7,[-7,-9,-9+g*(wk?6:0),-1+b/s*.4]);limb(C(sk[1]),7,[7,-9,9-g*(wk?6:0),-1+b/s*.4]);
    shape(C(k==='bomber'?'#4a5a7a':'#7a4a2c'),c=>{c.moveTo(-12,-30);c.lineTo(12,-30);c.lineTo(16,-8);c.lineTo(8,-11);c.lineTo(0,-6);c.lineTo(-8,-11);c.lineTo(-16,-8)});line(OUT,3,[-13,-18,14,-18]);
    for(const d of [-1,1])shape(C(sk[0]),c=>{c.moveTo(d*14,-46);c.quadraticCurveTo(d*30,-56,d*39,-52);c.quadraticCurveTo(d*30,-40,d*14,-36)});
    blob(0,-43,19,16,C(sk[0]));evil(3,-46,9);line(OUT,2.500,[-6,-35,2,-32,11,-36]);poly('#fff',[-2,-33.500,1,-38,3,-32.800],1.500);poly('#fff',[6,-33.800,8,-38.500,10,-35],1.500);
    if(f.boss){poly('#b9862f',[-19,-52,-19,-63,-8,-57,0,-70,8,-57,19,-63,19,-52]);shape('#efe6d2',c=>{c.moveTo(-18,-56);c.quadraticCurveTo(-36,-60,-34,-80);c.quadraticCurveTo(-24,-70,-14,-62)});shape('#efe6d2',c=>{c.moveTo(18,-56);c.quadraticCurveTo(36,-60,34,-80);c.quadraticCurveTo(24,-70,14,-62)})}
    if(k==='bomber'){shape(C('#4a5a7a'),c=>{c.moveTo(-20,-50);c.quadraticCurveTo(0,-74,20,-50)});if(f.st!=='rec'){blob(20,-24-(w?22:0),10,10,'#2c2734');line('#d9a441',3,[24,-33-(w?22:0),29,-40-(w?22:0)]);blob(30,-41-(w?22:0),3+Math.sin(t*30),3,'#ffd34d',0)}}
    else{cx.save();cx.translate(15,-24);cx.rotate(sw<0?-2.100:sw>0?.9:-.7+g*.1);if(f.boss){cx.scale(.72,.72);weapon('axe',t)}else{limb('#6b3f22',5,[-4,0,10,0]);poly('#aab3bd',[9,-6,30,-9,38,2,30,4,9,5],2.500)}cx.restore();blob(15,-24,5,5,C(sk[0]),2.500)}
  }else if(k==='ogre'){
    limb(C(sk[1]),11,[-10,-10,-11+g*(wk?5:0),-2]);limb(C(sk[1]),11,[10,-10,11-g*(wk?5:0),-2]);
    blob(0,-29,22,22,C(sk[0]));blob(3,-23,14,13,C('#b796c4'),0);shape(C('#5a3a28'),c=>{c.moveTo(-20,-20);c.lineTo(21,-20);c.lineTo(17,-6);c.lineTo(6,-10);c.lineTo(-4,-5);c.lineTo(-16,-9)});
    blob(4,-55,15,13,C(sk[0]));evil(7,-58,7,'#ff8a4a');poly('#fff4e2',[-1,-48,1,-56,4,-48],2);poly('#fff4e2',[11,-48,14,-56,16,-49],2);line(OUT,2.500,[-3,-48,17,-49]);
    if(f.boss&&o.stitch){line(OUT,3,[-14,-36,8,-30]);for(let i=0;i<4;i++)line(OUT,2.500,[-12+i*6,-40+i*1.600,-13+i*6,-31+i*1.600])}
    if(f.boss)shape('#8d97a5',c=>{c.moveTo(-11,-62);c.quadraticCurveTo(4,-82,19,-62)});
    cx.save();cx.translate(21,-32);cx.rotate(sw<0?-2.300:sw>0?1:-.5+g*.08);limb('#6b3f22',8,[-4,0,18,0]);shape('#7a5230',c=>{c.moveTo(14,-7);c.lineTo(44,-13);c.quadraticCurveTo(52,0,44,13);c.lineTo(14,7)});for(const q of [[26,-9],[37,-11],[31,9],[42,9]])poly('#c9d2dc',[q[0]-3,q[1],q[0],q[1]+(q[1]<0?-7:7),q[0]+3,q[1]],1.500);cx.restore();blob(21,-32,8,8,C(sk[0]))
  }else if(k==='bones'){
    limb(C('#d8d0ba'),4,[-6,-12,-7+g*(wk?7:0),-1]);limb(C('#d8d0ba'),4,[6,-12,7-g*(wk?7:0),-1]);limb(C('#d8d0ba'),4,[0,-34,0,-12]);for(let i=0;i<3;i++)line(OUT,6,[-10+i*1.500,-31+i*6,10-i*1.500,-31+i*6]);for(let i=0;i<3;i++)line(C('#efe8d6'),3,[-10+i*1.500,-31+i*6,10-i*1.500,-31+i*6]);line(OUT,5,[-7,-12,7,-12]);
    shape(C('#5a2f3f'),c=>{c.moveTo(-13,-37);c.lineTo(13,-37);c.lineTo(10,-29);c.lineTo(-11,-27)});
    blob(1,-48,15,14,C(sk[0]));poly(C(sk[0]),[-5,-38,10,-38,8,-31,-3,-31]);for(const d of [-1,4,8])line(OUT,1.500,[d-1,-37,d-1,-32]);for(const e of [-3,9]){blob(e,-48,4.500,5.500,OUT,0);blob(e+.5,-48,1.900,1.900,'#ff5a4a',0)}
    if(f.boss){poly('#d9a441',[-15,-56,-17,-72,-8,-63,1,-76,9,-63,18,-72,16,-56]);blob(1,-62,3,3,'#d8434a',1.500)}
    cx.save();cx.translate(14,-26);if(f.boss){cx.rotate(sw<0?-2.200:sw>0?1:-.8);cx.scale(.85,.85);weapon('sword',t)}else{cx.rotate(w?cl((f.aim||0)*face,-1,1):0);cx.scale(.62,.62);weapon('bow',w?-1:0);if(w){line('#efe6d2',4,[-14,0,34,0]);poly('#c9d2dc',[34,-6,46,0,34,6],2)}}cx.restore();
  }else if(k==='bat'){
    const v=Math.sin(t*20)*16;cx.translate(0,-24);for(const d of [-1,1])shape(C(sk[0]),c=>{c.moveTo(d*8,-4);c.quadraticCurveTo(d*24,-22-v,d*46,-8-v);c.quadraticCurveTo(d*37,-3-v*.6,d*36,6-v*.5);c.quadraticCurveTo(d*27,0,d*22,9-v*.2);c.quadraticCurveTo(d*14,3,d*7,8)});
    blob(0,0,14,14,C(sk[1]));for(const d of [-1,1])poly(C(sk[1]),[d*4,-11,d*11,-25,d*13,-7]);evil(1,-2,8,'#ff6a5a');poly('#fff',[-4,6,-2,12,0,6],1);poly('#fff',[3,6,5,12,7,6],1);
  }else if(k==='slime'){
    const q=1+Math.sin(t*6)*.07+(f.z>0?.12:0);cx.scale(1/q,q);cx.globalAlpha=al*.93;const S=f.boss?SKIN.slime:[['#59b567','#3c8a4b'],['#4fa3c9','#34789a'],['#c96aa8','#9a4a80']][f.hue||0];
    shape(C(S[0]),c=>{c.moveTo(-23,-3);c.bezierCurveTo(-27,-40,27,-40,23,-3);c.quadraticCurveTo(12,3,0,0);c.quadraticCurveTo(-12,3,-23,-3)});blob(-9,-23,6,4,'rgba(255,255,255,.55)',0);blob(12,-8,4,3,C(S[1]),0);evil(3,-17,9);shape(OUT,c=>{c.moveTo(-6,-9);c.quadraticCurveTo(3,-3,12,-9);c.quadraticCurveTo(3,3,-6,-9)},0);cx.globalAlpha=al;
    if(f.boss)poly('#d9a441',[-14,-28,-16,-43,-7,-35,0,-47,7,-35,16,-43,14,-28]);
  }else if(k==='spider'){
    for(const d of [-1,1])for(let i=0;i<4;i++){const q=Math.sin(t*(wk?18:4)+i*1.600+(d>0?1:0))*4,ax=d*(24+i*4),ay=-26+i*9;line(OUT,6,[d*8,-18,ax,ay-8+q,d*(32+i*3),4-(3-i)*5+q]);line(C(sk[0]),2.500,[d*8,-18,ax,ay-8+q,d*(32+i*3),4-(3-i)*5+q])}
    blob(-12,-24,18,16,C(sk[0]));poly(C('#d8434a'),[-18,-34,-8,-34,-13,-26],2);poly(C('#d8434a'),[-18,-17,-8,-17,-13,-25],2);blob(10,-17,13,11,C(sk[1]));for(const e of [[7,-21,3],[14,-21,3.500],[10,-15,2],[17,-15,2]])blob(e[0],e[1],e[2],e[2],'#ff5a4a',1);poly('#efe6d2',[11,-8,13,0,15,-8],1.500);poly('#efe6d2',[17,-9,20,-1,20,-9],1.500);
    if(f.boss)poly('#d9a441',[2,-27,0,-40,7,-33,11,-43,15,-33,22,-39,20,-26]);
  }else if(k==='wisp'){
    cx.translate(0,-26);for(let i=3;i--;){const q=Math.sin(t*8+i*2)*4;cx.globalAlpha=al*(.35+.3*(2-i));shape(C(['#e9f6ff','#8fd0ff','#4d8be8'][i]),c=>{const r=9+i*6;c.moveTo(q,-r*1.900);c.bezierCurveTo(r*1.300,-r*.5,r,r,0,r);c.bezierCurveTo(-r,r,-r*1.300,-r*.5,q,-r*1.900)},i===2?3:0)}cx.globalAlpha=al;evil(2,0,8,'#1b2a6a');
  }else if(k==='dragon'){
    const D=C(SKIN[o.frost?'frost':'dragon'][0]),E=C(SKIN[o.frost?'frost':'dragon'][1]),v=Math.sin(t*3)*8;
    for(const d of [-1,1])shape(E,c=>{c.moveTo(-4+d*4,-34);c.quadraticCurveTo(d*22-6,-74-v,d*52-10,-70-v);c.quadraticCurveTo(d*44-8,-56-v,d*46-8,-46-v);c.quadraticCurveTo(d*32-8,-48-v*.5,d*28-6,-36);c.quadraticCurveTo(d*18-6,-38,d*8-4,-26)});
    shape(D,c=>{c.moveTo(-14,-14);c.quadraticCurveTo(-34,-12,-46,-2+v*.4);c.quadraticCurveTo(-30,-2,-12,-4)});poly(E,[-46,-2+v*.4,-56,-10+v*.4,-54,4+v*.4],2);
    limb(E,9,[-11,-10,-13+g*(wk?4:0),-1]);limb(E,9,[10,-10,12-g*(wk?4:0),-1]);blob(-1,-24,21,18,D);shape(C('#f0c98a'),c=>{c.moveTo(4,-38);c.quadraticCurveTo(20,-28,14,-9);c.quadraticCurveTo(4,-8,2,-16)},0);
    shape(D,c=>{c.moveTo(2,-36);c.quadraticCurveTo(8,-52,14,-56);c.lineTo(26,-46);c.quadraticCurveTo(20,-38,18,-28)});
    const m=f.st==='act'&&f.mv==='breath'?7:0;shape(E,c=>{c.moveTo(16,-50);c.lineTo(44,-48+m);c.quadraticCurveTo(38,-40+m,18,-42)});shape(D,c=>{c.moveTo(6,-62);c.quadraticCurveTo(22,-72,32,-62);c.lineTo(47,-57);c.quadraticCurveTo(49,-49,40,-48);c.quadraticCurveTo(20,-44,8,-50)});for(let i=0;i<3;i++)poly('#fff',[26+i*6,-49,28+i*6,-43,30+i*6,-49],1);
    poly('#ffd84a',[20,-61,30,-58,21,-55],1.500);blob(24,-58,1.800,2.600,OUT,0);blob(43,-56,1.700,1.200,OUT,0);for(const d of [0,8])shape('#efe6d2',c=>{c.moveTo(10+d,-63);c.quadraticCurveTo(0+d,-74,2+d,-84);c.quadraticCurveTo(10+d,-76,18+d,-66)},2.500);for(let i=0;i<4;i++)poly('#f2b84b',[-18+i*8,-38-(i*2),-15+i*8,-49-i*2,-10+i*8,-40-i*2],2);
  }
  cx.restore();
  if(f.ice>0&&!dead){cx.globalAlpha=.45;shape('#bff0ff',c=>{const r=f.r*1.300;c.moveTo(x-r,f.y+2);c.lineTo(x-r*.9,y-r*1.700);c.lineTo(x-r*.2,y-r*2.600);c.lineTo(x+r*.8,y-r*1.900);c.lineTo(x+r,f.y+2)},2);cx.globalAlpha=1}
  if(f.burn>0&&!dead)for(let i=0;i<4;i++)blob(x-f.r*.6+i*f.r*.4,y-f.r*.8-Math.abs(Math.sin(t*10+i*2))*f.r*.7,f.r*.2,f.r*.32,i%2?'#ffd04a':'#ff7a1f',0);
  if(f.boss&&f.shield>0&&!dead){const yy=y-f.r*1.300,R=f.r*1.950;cx.globalAlpha=.16+Math.sin(t*4)*.05;blob(x,yy,R,R,'#b88cff',0);cx.globalAlpha=1;for(let i=0;i<3;i++){cx.beginPath();cx.ellipse(x,yy,R,R,0,i*TAU/3+t*.6,i*TAU/3+t*.6+1.700);cx.lineWidth=i<f.shield?9:2;cx.strokeStyle=i<f.shield?'#d5b8ff':'rgba(213,184,255,.3)';cx.stroke()}}
  if(w&&!f.boss){cx.font='900 26px Nunito,sans-serif';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle=OUT;cx.strokeText('!',x,y-f.r*3.300);cx.fillStyle='#ff5a4a';cx.fillText('!',x,y-f.r*3.300)}
  if(!dead&&!f.boss&&f.hp<f.max&&f.st!=='spawn'){const yy=y-f.r*3.050;cx.fillStyle=OUT;cx.fillRect(x-22,yy,44,8);cx.fillStyle='#d8434a';cx.fillRect(x-20,yy+2,40*cl(f.hp/f.max,0,1),4)}
}

/* ---------- the warriors you free, and the camp ---------- */
const KIN={wolf:['#6d7480','#4e5560'],bear:['#5f4030','#442c20'],owl:['#7a6248','#57442f'],lynx:['#a8794a','#7d5732'],badger:['#54505c','#d9d4cc'],stag:['#86603c','#5f422a'],raven:['#2e2c3a','#1f1e29'],boar:['#6b4c42','#4b342d']},KINS=Object.keys(KIN),GEAR=['spear','axe','bow','hammer','sword'];
function warrior(k,x,y,s,t,o){
  o=o||{};const c=KIN[k]||KIN.wolf,n=(o.i||0)+k.length,cloak=['#1f4450','#4a2734','#2f3a5a','#3d4a2c'][n%4],b=Math.sin(t*2)*1.200,big=/bear|boar/.test(k)?1.140:1;
  shadow(x,y+2,17*s*big);cx.save();cx.translate(x,y);cx.scale(s*big,s*big);
  if(!o.locked){cx.save();cx.translate(15,-22+b*.5);if(o.cheer){cx.translate(0,-10);cx.rotate(-1.570)}else cx.rotate(-1.450);cx.scale(.62,.62);weapon(GEAR[n%5],t);cx.restore()}
  limb('#241c2a',6,[-5,-9,-6,0]);limb('#241c2a',6,[5,-9,6,0]);
  shape(cloak,q=>{q.moveTo(-9,-38);q.lineTo(9,-38);q.quadraticCurveTo(17,-20,15,-4);q.lineTo(8,-8);q.lineTo(0,-3);q.lineTo(-8,-8);q.lineTo(-15,-4);q.quadraticCurveTo(-17,-20,-9,-38)});poly('#3d4654',[-6,-34,6,-34,5,-14,-5,-14],2.500);line('#8d3035',4,[-10,-18,10,-18]);
  cx.translate(0,b);
  if(k==='stag')for(const d of [-1,1]){line(OUT,5.500,[d*6,-58,d*12,-72,d*10,-82]);line(OUT,5.500,[d*12,-72,d*21,-78]);line('#c9b48a',2.500,[d*6,-58,d*12,-72,d*10,-82]);line('#c9b48a',2.500,[d*12,-72,d*21,-78])}
  else if(k==='bear'||k==='boar')for(const d of [-1,1])blob(d*10,-59,5,5,c[0]);
  else if(k!=='raven')for(const d of [-1,1])poly(c[0],[d*3,-57,d*12,-73,d*15,-53]);
  shape(cloak,q=>{q.moveTo(-14,-37);q.quadraticCurveTo(-20,-56,-9,-63);q.quadraticCurveTo(0,-68,9,-63);q.quadraticCurveTo(20,-56,14,-37);q.quadraticCurveTo(0,-31,-14,-37)});
  shape('#120c18',q=>{q.moveTo(-9,-40);q.quadraticCurveTo(-13,-54,0,-58);q.quadraticCurveTo(13,-54,9,-40);q.quadraticCurveTo(0,-35,-9,-40)},0);
  if(k==='owl'||k==='raven')poly(k==='owl'?'#c08a3a':'#77707f',[-4,-47,4,-47,0,-38],1.500);else{shape(c[0],q=>{q.moveTo(-6,-46);q.lineTo(6,-46);q.lineTo(4,-38);q.lineTo(-4,-38)},2);blob(0,-44,2.600,1.900,OUT,0);if(k==='boar')for(const d of [-1,1])poly('#efe6d2',[d*4,-39,d*7,-47,d*7,-39],1.500)}
  for(const d of [-1,1])poly('#ffc93c',[d*2.500,-49,d*8,-52.500,d*7,-48.500],0);
  cx.restore();
}
function village(ctx,W,HH,list,built,t){
  const old=cx;cx=ctx;const g=cx.createLinearGradient(0,0,0,HH);g.addColorStop(0,'#0f0d1f');g.addColorStop(.5,'#3a2342');g.addColorStop(.56,'#1f2f2b');g.addColorStop(1,'#16231f');cx.fillStyle=g;cx.fillRect(0,0,W,HH);
  blob(860,42,22,22,'#f7ead0',0);for(let i=0;i<30;i++){cx.fillStyle='rgba(255,255,255,'+(.3+.3*Math.sin(t+i))+')';cx.fillRect((i*137)%W,(i*53)%80,2,2)}
  for(let i=0;i<22;i++){const x=i*48+((i*31)%20),h=60+(i*37)%46;poly('#1a2430',[x-26,112,x,112-h,x+26,112],0)}
  const spots=[[95,122],[255,114],[405,110],[590,110],[745,114],[905,122],[175,112],[330,106],[500,104],[668,107],[828,113]];
  for(let i=0;i<Math.min(11,built);i++){const [x,y]=spots[i];if(i%3===1){for(const d of [-1,1])limb('#5a3d28',5,[x+d*17,y,x+d*12,y-46]);line('#5a3d28',4,[x-15,y-14,x+13,y-38]);poly('#6b4a30',[x-22,y-44,x+22,y-44,x+22,y-60,x-22,y-60]);poly('#2a2030',[x-28,y-62,x,y-84,x+28,y-62]);blob(x,y-52,4,5,'#ffb040',0)}else{poly(['#3a2a40','#24404a','#4a2730'][i%3],[x-38,y,x,y-52,x+38,y]);poly('#0e0a14',[x-9,y,x,y-26,x+9,y],2);line(OUT,4,[x,y-52,x,y-72]);poly('#8d3035',[x,y-72,x+20,y-66,x,y-59],2)}}
  const fx=W/2,fy=158,gl=cx.createRadialGradient(fx,fy,5,fx,fy,170);gl.addColorStop(0,'rgba(255,170,70,.5)');gl.addColorStop(1,'rgba(255,150,60,0)');cx.fillStyle=gl;cx.fillRect(0,0,W,HH);
  limb('#6b4326',6,[fx-18,fy+4,fx+18,fy-2]);limb('#6b4326',6,[fx-18,fy-2,fx+18,fy+4]);for(let i=0;i<5;i++)blob(fx-12+i*6,fy-9-Math.abs(Math.sin(t*7+i*1.700))*13,7-Math.abs(i-2),11,i%2?'#ffd04a':'#ff7a2a',0);
  const L=list.slice(-24).map((k,i)=>{const r=i%12,row=i/12|0,left=r<6;return{k,x:left?60+r*66+row*28:575+(r-6)*66+row*28,y:156+row*34+(r%3)*6,i}}).sort((a,b)=>a.y-b.y);for(const f of L)warrior(f.k,f.x,f.y,.86,t+f.i*.8,{i:f.i});
  hero({x:fx-64,y:176,face:1,t:0,atk:null,roll:0,squash:0},{t,k:'sword'});cx=old;
}
window.FoxArt={use(c){cx=c},get cx(){return cx},OUT,blob,shape,poly,line,limb,shadow,weapon,ball,icon,hero,trail,monster,warrior,village,KINS,SKIN};
})();
