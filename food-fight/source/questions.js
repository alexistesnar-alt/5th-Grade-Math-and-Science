/*FFQ-START*/
/* Cafeteria Food Fight: 5th grade mixed review question bank (Nov 2026, Ms. Tesnar, end of IM Unit 3).
   NEW questions (not the Class Cup bank). Six lunch periods:
   1 Pudding Period      volume                          NC.5.MD.4, NC.5.MD.5
   2 Spaghetti Showdown  order of operations              NC.5.OA.2
   3 Taco Tuesday        fractions as division            NC.5.NF.3
   4 Meatball Madness    multiplying fractions            NC.5.NF.4
   5 Jello Jamboree      dividing fractions: FLIP THE SECOND FRACTION AND MULTIPLY (no pictures)  NC.5.NF.7 (+ NC.6.NS.1)
   6 Mystery Meat Mayhem line graphs + kinds of data, then mixed review   NC.5.MD.2 + all
   Every answer is computed here with exact whole-number arithmetic (fractions are [n, d], compared by cross products).
   A model is shown on every problem except division (Ms. Tesnar's choice). Limits from the NCDPI unpacking:
   fraction x whole denominators 2-12; fraction x fraction and area models denominators 2, 3, 4; whole-number edges for volume. */
const FFQ=(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const red=(n,d)=>{const g=gcd(n,d);return [n/g,d/g]};
const eqv=(a,b)=>a[0]*b[1]===b[0]*a[1];
const rnum=b=>{let a;do{a=ri(1,b-1)}while(gcd(a,b)!==1);return a};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const frH=(n,d)=>`<span class="fr"><span class="n">${n}</span><span class="d">${d}</span></span>`;
function valH(N,D){const [n,d]=red(N,D);if(d===1)return String(n);if(n<d)return frH(n,d);return `<span class="mx">${Math.floor(n/d)}${frH(n%d,d)}</span>`}
function valT(N,D){const [n,d]=red(N,D);if(d===1)return String(n);if(n<d)return n+'/'+d;return Math.floor(n/d)+' '+(n%d)+'/'+d}
/* "a/b = simplest" when it can be simplified or written as a mixed number */
const showV=(N,D)=>{const s=valH(N,D);return frH(N,D)===s||String(N)===s?s:frH(N,D)+' = '+s};
const NAMES=['Kiara','Jalen','Maya','Theo','Rosa','Andre','Lily','Marcus','Ivy','Caleb','Zara','Noah'];

/* ---------------- problem helpers ---------------- */
/* typed problems: kind 'num' (whole number) or 'frac' (whole, fraction or mixed number; any equal value is right) */
function mk(o){o.key=o.key||o.text;
  if(o.why){const w0=o.why,A=o.kind==='frac'?o.ans:[o.ans,1];o.why=g=>eqv(g,A)?'':w0(g)}
  return o}
function noteFrom(list,g){for(const m of list){if(m.v==null)continue;const v=Array.isArray(m.v)?m.v:[m.v,1];if(v[1]!==0&&eqv(g,v))return m.t}return ''}
/* tap problems: right = text, wrong = [[text, note], ...]; positions are shuffled every time */
function tap(o){const all=[[o.right,'']].concat(o.wrong);const order=shuffle(all.map((_,i)=>i));
  const choices=order.map(i=>all[i][0]);
  if(new Set(choices).size!==choices.length)return null;   /* the caller makes a new one */
  return {kind:'choice',std:o.std,key:o.key,html:o.html,fig:o.fig||'',choices,ans:order.indexOf(0),show:o.show,meta:o.meta,
    why:i=>{const k=order[i];return k>0?all[k][1]:''}}}
function retry(f,n){for(let k=0;k<(n||60);k++){const p=f();if(p)return p}throw new Error('no problem made')}

/* ---------------- figures (SVG, light colors) ---------------- */
const C={ink:'#1E2D4F',muted:'#6b6f80',line:'#1E2D4F',
  top:['#E9B98A','#B8EE9A','#BFD9FF'],left:['#9A6338','#4E9E36','#4A80CC'],right:['#C2834F','#73C152','#76A5EA'],
  shade:'#FFC93C',shade2:'#E8483B',empty:'#ffffff',grid:'#c6c9d4'};
function svg(w,h,body,label){return `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label||'Model'}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}
function txt(x,y,s,o){o=o||{};return `<text x="${x}" y="${y}" fill="${o.c||C.ink}" font-size="${o.fs||14}" font-weight="${o.fw||600}" text-anchor="${o.a||'middle'}" font-family="Fredoka,Trebuchet MS,sans-serif">${s}</text>`}
/* isometric unit cubes. cubes = [{x,y,z,c}] */
function voxels(cubes,labels,label,size){
  const set=new Set(cubes.map(q=>q.x+','+q.y+','+q.z));const has=(x,y,z)=>set.has(x+','+y+','+z);
  let maxX=0,maxY=0,maxZ=0;cubes.forEach(q=>{maxX=Math.max(maxX,q.x+1);maxY=Math.max(maxY,q.y+1);maxZ=Math.max(maxZ,q.z+1)});
  const W=size?size[0]:300,H=size?size[1]:190,cs=.866;
  const spanX=(maxX+maxY)*cs,spanY=(maxX+maxY)*.5+maxZ;
  const s=Math.min(22,(W-70)/spanX,(H-44)/spanY);
  const P=(x,y,z)=>[(x-y)*cs*s,(x+y)*.5*s-z*s];
  const minSX=-maxY*cs*s,maxSX=maxX*cs*s,minSY=-maxZ*s,maxSY=(maxX+maxY)*.5*s;
  const ox=W/2-(minSX+maxSX)/2,oy=(H-6)/2-(minSY+maxSY)/2;
  const pt=(x,y,z)=>{const p=P(x,y,z);return (p[0]+ox).toFixed(1)+','+(p[1]+oy).toFixed(1)};
  const poly=(pts,f)=>`<polygon points="${pts.map(p=>pt(...p)).join(' ')}" fill="${f}" stroke="${C.line}" stroke-width="1" stroke-linejoin="round"/>`;
  const order=cubes.slice().sort((a,b)=>(a.x+a.y+a.z)-(b.x+b.y+b.z)||a.z-b.z);
  let out='';
  for(const q of order){const {x,y,z}=q,c=q.c||0;
    if(!has(x,y,z+1))out+=poly([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]],C.top[c]);
    if(!has(x+1,y,z))out+=poly([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]],C.right[c]);
    if(!has(x,y+1,z))out+=poly([[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]],C.left[c]);
  }
  for(const L of (labels||[])){const a=P(...L.p1),b=P(...L.p2);const mx=(a[0]+b[0])/2+ox,my=(a[1]+b[1])/2+oy;
    const off=L.side==='r'?[14,12]:L.side==='l'?[-14,12]:L.side==='h'?[8,0]:[0,0];
    out+=txt((mx+off[0]).toFixed(1),(my+off[1]+4).toFixed(1),L.t,{a:L.side==='h'?'start':L.side==='l'?'end':L.side==='r'?'start':'middle'})}
  return svg(W,H,out,label);
}
function boxFig(l,w,h,u,opt){opt=opt||{};const cubes=[];
  for(let x=0;x<l;x++)for(let y=0;y<w;y++)for(let z=0;z<h;z++)cubes.push({x,y,z,c:opt.c||0});
  const lab=[];if(!opt.noLabels){
    lab.push({p1:[0,w,0],p2:[l,w,0],t:opt.lT||(l+(u?' '+u:'')),side:'l'});
    lab.push({p1:[l,0,0],p2:[l,w,0],t:opt.wT||(w+(u?' '+u:'')),side:'r'});
    lab.push({p1:[l,0,0],p2:[l,0,h],t:opt.hT||(h+(u?' '+u:'')),side:'h'});
  }
  return voxels(cubes,lab,opt.label||`A box ${l} by ${w} by ${h} made of unit cubes`,opt.size);
}
/* fraction area model: P x Q of whole units */
function areaFig(p,q,opt){opt=opt||{};
  const [pn,pd]=p,[qn,qd]=q,ux=Math.ceil(pn/pd),uy=Math.ceil(qn/qd);
  const W=300,H=180,padL=52,padT=26,cell=Math.min((W-padL-14)/Math.max(ux,1),(H-padT-14)/Math.max(uy,1),110);
  let out='';const X=v=>padL+v*cell,Y=v=>padT+v*cell;
  out+=`<rect x="${X(0)}" y="${Y(0)}" width="${ux*cell}" height="${uy*cell}" fill="${C.empty}"/>`;
  out+=`<rect x="${X(0)}" y="${Y(0)}" width="${(pn/pd*cell).toFixed(2)}" height="${(qn/qd*cell).toFixed(2)}" fill="${C.shade}"/>`;
  for(let i=0;i<=ux*pd;i++){const x=X(i/pd);out+=`<line x1="${x.toFixed(2)}" y1="${Y(0)}" x2="${x.toFixed(2)}" y2="${Y(uy)}" stroke="${i%pd===0?C.ink:C.grid}" stroke-width="${i%pd===0?2:1}"${i%pd===0?'':' stroke-dasharray="3 3"'}/>`}
  for(let j=0;j<=uy*qd;j++){const y=Y(j/qd);out+=`<line x1="${X(0)}" y1="${y.toFixed(2)}" x2="${X(ux)}" y2="${y.toFixed(2)}" stroke="${j%qd===0?C.ink:C.grid}" stroke-width="${j%qd===0?2:1}"${j%qd===0?'':' stroke-dasharray="3 3"'}/>`}
  out+=`<rect x="${X(0)}" y="${Y(0)}" width="${(pn/pd*cell).toFixed(2)}" height="${(qn/qd*cell).toFixed(2)}" fill="none" stroke="${C.shade2}" stroke-width="3"/>`;
  out+=txt((X(0)+pn/pd*cell/2).toFixed(1),Y(0)-8,opt.pT||valT(pn,pd)+(opt.u?' '+opt.u:''));
  out+=txt(X(0)-6,(Y(0)+qn/qd*cell/2+5).toFixed(1),opt.qT||valT(qn,qd)+(opt.u?' '+opt.u:''),{a:'end'});
  if(ux===1&&uy===1)out+=txt(X(1)-4,Y(1)+14,'1 whole = 1 by 1',{fs:11,c:C.muted,a:'end'});
  return svg(W,H+4,out,opt.label||'Area model');
}
/* n groups of a/b: n bars, each cut into b parts, a shaded */
function groupsFig(n,a,b,lab){const W=300,rowH=Math.min(24,150/n),gap=Math.min(6,rowH*.25),H=n*(rowH+gap)+8,x0=60,bw=W-x0-10;
  let out='';for(let r=0;r<n;r++){const y=4+r*(rowH+gap);out+=txt(x0-8,y+rowH*.72,lab||`${a}/${b}`,{a:'end',fs:Math.min(14,rowH*.7)});
    for(let k=0;k<b;k++){out+=`<rect x="${(x0+k*bw/b).toFixed(1)}" y="${y}" width="${(bw/b).toFixed(1)}" height="${rowH-1}" fill="${k<a?C.shade:C.empty}" stroke="${C.line}" stroke-width="1.2"/>`}}
  return svg(W,H,out,`${n} bars, each with ${a} of ${b} parts shaded`);
}
/* a items shared by b people: a bars, each cut into b equal parts; one person's share (one part of each) is shaded */
function sharesFig(a,b,item){const cols=a>6?2:1,rows=Math.ceil(a/cols),W=300,rowH=Math.min(22,130/rows),gap=Math.min(6,rowH*.3),H=rows*(rowH+gap)+26;
  const cw=(W-10-(cols-1)*14)/cols;let out='';
  for(let i=0;i<a;i++){const c=Math.floor(i/rows),r=i%rows,x0=5+c*(cw+14),y=4+r*(rowH+gap);
    for(let k=0;k<b;k++)out+=`<rect x="${(x0+k*cw/b).toFixed(1)}" y="${y.toFixed(1)}" width="${(cw/b).toFixed(1)}" height="${(rowH-1).toFixed(1)}" rx="${k===0||k===b-1?4:0}" fill="${k===0?C.shade:'#F5E2C0'}" stroke="${C.line}" stroke-width="1.1"/>`}
  out+=txt(W/2,H-6,`${a} ${item}, each cut into ${b} parts. One share is shaded.`,{fs:12,c:C.muted});
  return svg(W,H,out,`${a} ${item}, each cut into ${b} equal parts, one part of each shaded`);
}
/* N meatballs in b equal groups, a groups shaded */
function dotsFig(N,b,a){const k=N/b,W=300,gw=(W-10)/b,cols=k>4?2:1,rowsK=Math.ceil(k/cols),r=Math.min(9,(gw-12)/(cols*2.4)),H=Math.max(70,10+2*r+(rowsK-1)*2.4*r+34);
  let out='';for(let g=0;g<b;g++){const x0=5+g*gw;out+=`<rect x="${(x0+3).toFixed(1)}" y="4" width="${(gw-6).toFixed(1)}" height="${(H-30).toFixed(1)}" rx="8" fill="${g<a?'#FFE9B8':'#fff'}" stroke="${C.line}" stroke-width="1.2"/>`;
    for(let i=0;i<k;i++){const c=i%cols,rr=Math.floor(i/cols),cx=x0+gw/2+(cols===2?(c?1:-1)*r*1.2:0),cy=12+r+rr*r*2.4;
      out+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${g<a?C.shade2:'#8A5A33'}" stroke="${C.line}" stroke-width="1"/>`}}
  out+=txt(W/2,H-8,`${N} meatballs in ${b} equal groups`,{fs:12,c:C.muted});
  return svg(W,H,out,`${N} meatballs in ${b} equal groups, ${a} groups shaded`);
}
/* line graph */
function lineGraph(o){const W=330,H=220,L=46,R=14,T=26,B=40,n=o.xs.length;
  const X=i=>L+i*(W-L-R)/(n-1),Y=v=>T+(o.max-v)/(o.max-o.min)*(H-T-B);let out='';
  out+=txt(W/2,15,o.t,{fs:14});
  for(let v=o.min;v<=o.max;v+=o.step){const y=Y(v).toFixed(1);out+=`<line x1="${L}" y1="${y}" x2="${W-R}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>`+txt(L-6,(+y+4).toFixed(1),v,{fs:11,a:'end',fw:500})}
  for(let i=0;i<n;i++){const x=X(i).toFixed(1);out+=`<line x1="${x}" y1="${T}" x2="${x}" y2="${H-B}" stroke="#e3e5ec" stroke-width="1"/>`+txt(x,H-B+16,o.xs[i],{fs:11,fw:500})}
  out+=`<line x1="${L}" y1="${H-B}" x2="${W-R}" y2="${H-B}" stroke="${C.ink}" stroke-width="2"/><line x1="${L}" y1="${T}" x2="${L}" y2="${H-B}" stroke="${C.ink}" stroke-width="2"/>`;
  out+=txt(W/2+12,H-6,o.xl,{fs:11,c:C.muted});
  out+=`<polyline points="${o.ys.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="${C.shade2}" stroke-width="3" stroke-linejoin="round"/>`;
  o.ys.forEach((v,i)=>{out+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="5" fill="${C.shade2}" stroke="#fff" stroke-width="1.5"/>`});
  return svg(W,H,out,'Line graph: '+o.t);
}

/* ================= 1. VOLUME (NC.5.MD.4, NC.5.MD.5) ================= */
const VU=[['in','cubic inches'],['ft','cubic feet'],['cm','cubic cm']];
function volLayers(){const l=ri(2,5),w=ri(2,4),h=ri(2,5),V=l*w*h;
  return mk({kind:'num',std:'NC.5.MD.4',key:`vl${l}${w}${h}`,ans:V,unit:'pudding cups',meta:{t:'mul',v:[l,w,h]},
    html:`<span class="ptxt">A crate of pudding cups is packed in layers. Each layer is <b>${l} by ${w}</b>. There are <b>${h} layers</b>. How many pudding cups are in the crate?</span>`,text:`layers ${l}x${w}x${h}`,
    fig:boxFig(l,w,h,'',{lT:l+' cups',wT:w+' cups',hT:h+' layers'}),show:`One layer: ${l} × ${w} = ${l*w}. ${l*w} × ${h} layers = ${V} pudding cups`,
    why:g=>noteFrom([{v:l*w,t:`That is one layer. There are ${h} layers, so multiply by ${h}.`},{v:l+w+h,t:'You added. Find one layer (multiply), then multiply by the layers.'},{v:l*w+h,t:`You added the layers. Multiply: ${l*w} cups in a layer × ${h} layers.`},{v:l*h,t:'That is only the front. The crate goes back too.'}],g)})}
function volHowManyLayers(){const l=ri(2,6),w=ri(2,5),h=ri(2,8),V=l*w*h;
  return mk({kind:'num',std:'NC.5.MD.5',key:`vh${l}${w}${h}`,ans:h,unit:'layers',meta:{t:'div',v:[V,l*w]},
    html:`<span class="ptxt">A milk cooler holds <b>${V}</b> cartons. Each layer is <b>${l} by ${w}</b> cartons. How many layers are there?</span>`,text:`how many layers V=${V} ${l}x${w}`,
    fig:boxFig(l,w,h,'',{lT:String(l),wT:String(w),hT:'?',c:2}),show:`One layer: ${l} × ${w} = ${l*w}. ${V} ÷ ${l*w} = ${h} layers`,
    why:g=>noteFrom([{v:l*w,t:`${l} × ${w} = ${l*w} is ONE layer. Now ask: ${l*w} × ? = ${V}.`},{v:V/l,t:`You divided by ${l} only. Divide by a whole layer: ${l} × ${w} = ${l*w}.`},{v:V/w,t:`You divided by ${w} only. Divide by a whole layer: ${l} × ${w} = ${l*w}.`},{v:V-l*w,t:'You subtracted one layer. Divide to find how many layers.'}],g)})}
const COOL=['lunch cooler','bread box','milk crate','storage bin','ice chest'];
function volFormula(){const l=ri(2,9),w=ri(2,6),h=ri(2,7),[u,cu]=pick(VU),V=l*w*h,what=pick(COOL);
  return mk({kind:'num',std:'NC.5.MD.5',key:`vf${l}${w}${h}`,ans:V,unit:cu,meta:{t:'mul',v:[l,w,h]},
    html:`<span class="ptxt">The ${what} is <b>${l} ${u}</b> long, <b>${w} ${u}</b> wide and <b>${h} ${u}</b> tall. What is its volume?</span>`,text:`volume ${l}x${w}x${h}`,
    fig:boxFig(l,w,h,u),show:`V = ${l} × ${w} × ${h} = ${V} ${cu}`,
    why:g=>noteFrom([{v:l+w+h,t:'You added the edges. Volume = length × width × height.'},{v:l*w,t:'That is the area of the bottom. Multiply by the height too.'},{v:l*h,t:'You used only two edges. Multiply all three.'},{v:w*h,t:'You used only two edges. Multiply all three.'},{v:2*(l*w+l*h+w*h),t:'That covers the outside. Volume fills the inside: l × w × h.'}],g)})}
function volCube(){const s=ri(2,6),V=s*s*s,[u,cu]=pick(VU);
  return mk({kind:'num',std:'NC.5.MD.5',key:`vk${s}`,ans:V,unit:cu,meta:{t:'mul',v:[s,s,s]},
    html:`<span class="ptxt">A block of cheese is a <b>cube</b>. Each edge is <b>${s} ${u}</b>. What is its volume?</span>`,text:`cube ${s}`,
    fig:boxFig(s,s,s,u,{c:1}),show:`${s} × ${s} × ${s} = ${V} ${cu}`,
    why:g=>noteFrom([{v:3*s,t:`You multiplied by 3. A cube is ${s} × ${s} × ${s}.`},{v:s*s,t:`That is one face. Multiply by ${s} one more time.`},{v:s*3,t:`A cube is ${s} × ${s} × ${s}.`},{v:12*s,t:'That adds all 12 edges. Volume = edge × edge × edge.'}],g)})}
function volStack(){for(let k=0;k<100;k++){const w=ri(2,3),l1=ri(3,5),h1=ri(1,3),l2=ri(1,l1-2),h2=ri(1,3);
  const cubes=[];for(let x=0;x<l1;x++)for(let y=0;y<w;y++)for(let z=0;z<h1;z++)cubes.push({x,y,z,c:0});
  for(let x=0;x<l2;x++)for(let y=0;y<w;y++)for(let z=h1;z<h1+h2;z++)cubes.push({x,y,z,c:2});
  const V1=l1*w*h1,V2=l2*w*h2,V=V1+V2;if(V>90)continue;
  return mk({kind:'num',std:'NC.5.MD.5',key:`vs${l1}${w}${h1}${l2}${h2}`,ans:V,unit:'cubic units',meta:{t:'sum',v:[V1,V2]},
    html:`<span class="ptxt">Two trays of brownies are stacked.<br><b class="c-brown">Bottom:</b> ${l1} × ${w} × ${h1}. <b class="c-blue">Top:</b> ${l2} × ${w} × ${h2}.<br>What is the total volume?</span>`,text:`stack ${l1}x${w}x${h1}+${l2}x${w}x${h2}`,
    fig:voxels(cubes,[],`A brown box ${l1} by ${w} by ${h1} with a blue box ${l2} by ${w} by ${h2} on top`),show:`${V1} + ${V2} = ${V} cubic units`,
    why:g=>noteFrom([{v:V1,t:'That is only the bottom tray. Find the top one too, then add.'},{v:V2,t:'That is only the top tray. Find the bottom one too, then add.'},{v:l1*w*(h1+h2),t:'That fills the empty space next to the top tray. Find each box, then add.'},{v:V1*V2,t:'Find each volume, then ADD them.'}],g)})}}
function volExpr(){return retry(()=>{const l=ri(2,9),w=ri(2,9),h=ri(2,9);if(new Set([l,w,h]).size<3)return null;
  return tap({std:'NC.5.MD.5',key:`ve${l}${w}${h}`,html:`<span class="ptxt">A cereal box is ${l} in long, ${w} in wide and ${h} in tall. Which expression gives its volume?</span>`,
    fig:boxFig(Math.min(l,6),Math.min(w,4),Math.min(h,6),'',{lT:l+' in',wT:w+' in',hT:h+' in',label:'A box (not to scale)'}),
    right:`${l} × ${w} × ${h}`,wrong:[[`${l} + ${w} + ${h}`,'Adding the edges does not count the cubes inside. Multiply all three.'],[`${l} × ${w}`,'That is only the bottom layer. Multiply by the height too.'],[`(${l} × ${w}) + ${h}`,'Multiply the bottom by the height. Do not add it.']],
    show:`${l} × ${w} × ${h} = ${l*w*h} cubic inches`,meta:{t:'mul',v:[l,w,h]}})})}
function volCompare(){return retry(()=>{const bx=[0,1,2].map(()=>[ri(2,6),ri(2,4),ri(1,5)]);const V=bx.map(b=>b[0]*b[1]*b[2]),S=bx.map(b=>b[0]+b[1]+b[2]);
  const mx=Math.max(...V);if(V.filter(v=>v===mx).length>1||new Set(V).size<3)return null;const i=V.indexOf(mx);
  const sm=Math.max(...S),si=S.indexOf(sm);if(si===i||S.filter(s=>s===sm).length>1)return null;   /* adding the edges points to the wrong box */
  const nm=['A','B','C'];const figs=bx.map((b,k)=>`<div class="mini">${boxFig(b[0],b[1],b[2],'',{noLabels:true,size:[150,120],c:k%3,label:'Box '+nm[k]})}<b>Box ${nm[k]}</b><br>${b[0]} × ${b[1]} × ${b[2]}</div>`).join('');
  return tap({std:'NC.5.MD.5',key:`vc${bx.join('')}`,html:`<span class="ptxt">Which lunch box holds the <b>most</b> unit cubes?</span>`,fig:`<div class="figrow">${figs}</div>`,
    right:'Box '+nm[i],wrong:[0,1,2].filter(k=>k!==i).map(k=>['Box '+nm[k],k===si?`Box ${nm[k]} has the biggest edges added up (${S[k]}), but volume multiplies: ${bx[k].join(' × ')} = ${V[k]}. Box ${nm[i]} is ${V[i]}.`:`Box ${nm[k]} is ${bx[k].join(' × ')} = ${V[k]}. Box ${nm[i]} is ${V[i]}.`]),
    show:`A: ${V[0]}, B: ${V[1]}, C: ${V[2]} cubic units. Box ${nm[i]} holds the most.`,meta:{t:'max',v:V,i}})},2000)}

/* ================= 2. ORDER OF OPERATIONS (NC.5.OA.2) ================= */
const GEN_OO='Order: ( ) [ ] { } first, then × and ÷ left to right, then + and − left to right.';
function evalOps(){const T=[
  ()=>{const a=ri(2,20),b=ri(2,9),c=ri(2,9),d=ri(1,9);return [`${a} + ${b} × ${c} − ${d}`,a+b*c-d,[[(a+b)*c-d,'You added first. Multiply before you add or subtract.']]]},
  ()=>{const a=ri(2,9),b=ri(2,9),c=ri(2,6),d=ri(1,9);return [`(${a} + ${b}) × ${c} − ${d}`,(a+b)*c-d,[[a+b*c-d,'Parentheses first! Add inside the ( ) before you multiply.'],[(a+b)*(c-d),'Multiply before you subtract. The − comes last.']]]},
  ()=>{const c=ri(2,6),d=ri(2,6),a=ri(2,9),b=ri(Math.ceil(c*d/a)+1,12);return [`${a} × ${b} − ${c} × ${d}`,a*b-c*d,[[(a*b-c)*d,'Do BOTH multiplications first, then subtract.']]]},
  ()=>{const b=ri(2,9),c=ri(2,9),a=b+c+ri(1,9),d=ri(2,5);return [`[${a} − (${b} + ${c})] × ${d}`,(a-b-c)*d,[[(a-b+c)*d,`Work inside out. First (${b} + ${c}) = ${b+c}, then ${a} − ${b+c}.`],[a-(b+c)*d,'The [ ] are done before you multiply.']]]},
  ()=>{const b=ri(2,6),q=ri(2,9),p=b*q,c=ri(2,9),d=ri(2,6);return [`${p} ÷ ${b} + ${c} × ${d}`,q+c*d,[[(q+c)*d,'Multiply before you add.']]]},
  ()=>{const c=ri(4,9),d=ri(1,c-2),b=ri(2,5),e=ri(2,5);let a=ri(1,20);while((a+b*(c-d))%e)a++;return [`{${a} + [${b} × (${c} − ${d})]} ÷ ${e}`,(a+b*(c-d))/e,[[(a+b)*(c-d)/e,`Inside out: ( ) first, then the [ ]: ${b} × ${c-d}. Then the { }. Then ÷ ${e}.`],[a+b*(c-d),`Don’t forget the last step: ÷ ${e}.`]]]},
  ()=>{const d=ri(2,6),b=ri(1,9),c=ri(1,9);let a=ri(2,9);while((a*(b+c))%d)a++;return [`${a} × (${b} + ${c}) ÷ ${d}`,a*(b+c)/d,[[a*b+c,'Parentheses first: add inside the ( ).'],[a*(b+c),`Don’t forget ÷ ${d} at the end.`]]]},
  ()=>{const b=ri(2,9),c=ri(2,9),a=b+c+ri(1,15);return [`${a} − ${b} + ${c}`,a-b+c,[[a-(b+c),'+ and − go LEFT to RIGHT. Subtract first here, then add.']]]},
  ()=>{const b=ri(2,5),c=ri(2,6),q=ri(2,8),a=b*q;return [`${a} ÷ ${b} × ${c}`,q*c,[[a/(b*c),'× and ÷ go LEFT to RIGHT. ÷ comes first here.']]]}];
  for(let k=0;k<60;k++){const [ex,ans,miss]=pick(T)();if(!Number.isInteger(ans)||ans<0||ans>300)continue;
    return mk({kind:'num',std:'NC.5.OA.2',key:'oe'+ex,ans,meta:{t:'expr',ex},html:`<span class="ptxt expr">${ex}</span>`,text:ex,fig:'',
      show:`${ex} = ${ans}`,why:g=>noteFrom(miss.filter(m=>Number.isInteger(m[0])&&m[0]!==ans).map(m=>({v:m[0],t:m[1]})),g)||GEN_OO})}
  throw new Error('evalOps')}
function wordsToValue(){const T=[
  ()=>{const a=ri(3,9),b=ri(3,9),c=ri(1,a*b-1);return [`Multiply ${a} by ${b}, then subtract ${c}.`,`${a} × ${b} − ${c}`,a*b-c,[[a*(b-c),'Multiply first, then subtract.']]]},
  ()=>{const a=ri(2,12),b=ri(2,12),c=ri(2,6);return [`Add ${a} and ${b}, then multiply by ${c}.`,`(${a} + ${b}) × ${c}`,(a+b)*c,[[a+b*c,`Add first: ${a} + ${b}. Then multiply by ${c}.`]]]},
  ()=>{const c=ri(2,6),q=ri(2,9),b=ri(1,12),a=b+c*q;return [`Subtract ${b} from ${a}, then divide by ${c}.`,`(${a} − ${b}) ÷ ${c}`,q,[[a-b,`Don’t forget to divide by ${c}.`],[(a-b)*c,`Divide by ${c}. Don’t multiply.`]]]},
  ()=>{const a=ri(2,9),b=ri(2,9),c=ri(2,9);return [`Double the sum of ${a} and ${b}, then add ${c}.`,`2 × (${a} + ${b}) + ${c}`,2*(a+b)+c,[[2*a+b+c,`Double the SUM: (${a} + ${b}) × 2.`],[2*(a+b+c),`Add ${c} after you double.`]]]},
  ()=>{const b=ri(2,6),q=ri(2,9),a=b*q,c=ri(2,9);return [`Divide ${a} by ${b}, then add ${c}.`,`${a} ÷ ${b} + ${c}`,q+c,[[a/(b+c),'Divide first, then add.']]]}];
  const [w,ex,ans,miss]=pick(T)();
  return mk({kind:'num',std:'NC.5.OA.2',key:'ow'+ex,ans,meta:{t:'expr',ex},html:`<span class="ptxt">${w}<br>What number do you get?</span>`,text:w,fig:'',
    show:`${ex} = ${ans}`,why:g=>noteFrom(miss.filter(m=>Number.isInteger(m[0])&&m[0]!==ans).map(m=>({v:m[0],t:m[1]})),g)||'Do the steps in the order the words say.'})}
function storyExpr(){const nm=pick(NAMES);const T=[
  ()=>{const a=ri(3,8),b=ri(4,9),c=ri(2,6);return {s:`There are ${a} tables with ${b} kids at each table. Then ${c} more kids sit down. Which expression shows how many kids?`,r:`${a} × ${b} + ${c}`,v:a*b+c,
    w:[[`${a} × (${b} + ${c})`,`That puts ${c} more kids at EVERY table. They came only once.`],[`${a} + ${b} × ${c}`,`That multiplies ${b} × ${c}. Multiply tables × kids, then add ${c}.`]]}},
  ()=>{const c=ri(2,5),q=ri(2,6),b=ri(1,6),a=b+c*q;return {s:`${nm} has ${a} meatballs. ${nm} eats ${b}, then shares the rest equally with ${c} friends. Which expression shows how many each friend gets?`,r:`(${a} − ${b}) ÷ ${c}`,v:q,
    w:[[`${a} − ${b} ÷ ${c}`,'Without ( ), you would divide first. Eating comes first, so put a − b in ( ).'],[`${a} ÷ ${c} − ${b}`,`That shares first. ${nm} eats ${b} BEFORE sharing.`]]}},
  ()=>{const a=ri(2,6),b=ri(2,5),c=ri(1,3);return {s:`${nm} buys ${a} slices of pizza for $${b} each and one drink for $${c}. Which expression shows the total cost?`,r:`${a} × ${b} + ${c}`,v:a*b+c,
    w:[[`${a} × (${b} + ${c})`,'That buys a drink with EVERY slice. There is only one drink.'],[`${a} + ${b} + ${c}`,`Each slice costs $${b}, so multiply: ${a} × ${b}.`]]}},
  ()=>{const a=ri(2,9),b=ri(2,9),c=ri(1,9);return {s:`Double the sum of ${a} and ${b}, then subtract ${c}. Which expression matches?`,r:`2 × (${a} + ${b}) − ${c}`,v:2*(a+b)-c,
    w:[[`2 × ${a} + ${b} − ${c}`,`That doubles only ${a}. Put the sum ${a} + ${b} in ( ) first.`],[`2 × (${a} + ${b} − ${c})`,`That doubles the ${c} too. Subtract ${c} after you double.`]]}},
  ()=>{const a=ri(2,5),b=ri(2,5),c=ri(2,9);return {s:`The cafeteria has ${a} boxes. Each box holds ${b} bags of ${c} cookies. Which expression shows how many cookies?`,r:`${a} × (${b} × ${c})`,v:a*b*c,
    w:[[`${a} + ${b} × ${c}`,`There are ${a} boxes, so multiply by ${a}. Don’t add it.`],[`${a} × ${b} + ${c}`,`Each bag has ${c} cookies, so multiply by ${c}.`]]}}];
  return retry(()=>{const t=pick(T)();return tap({std:'NC.5.OA.2',key:'os'+t.r,html:`<span class="ptxt">${t.s}</span>`,right:t.r,wrong:t.w,show:`${t.r} = ${t.v}`,meta:{t:'exprs',r:t.r,v:t.v}})})}
function parensWhere(){return retry(()=>{const a=ri(2,9),b=ri(2,9),c=ri(2,9),d=ri(1,Math.min(8,c-1));if(c<=d)return null;
  const T=pick([0,1]);let opts;
  if(T===0){const base=`${a} + ${b} × ${c} − ${d}`;opts=[[`(${a} + ${b}) × ${c} − ${d}`,(a+b)*c-d],[`${a} + ${b} × (${c} − ${d})`,a+b*(c-d)],[`${a} + (${b} × ${c}) − ${d}`,a+b*c-d]];
    opts.base=base}
  else{opts=[[`${a} × (${b} + ${c}) − ${d}`,a*(b+c)-d],[`(${a} × ${b} + ${c}) − ${d}`,a*b+c-d],[`${a} × ${b} + (${c} − ${d})`,a*b+c-d]];
    /* the last two are equal; swap one for a different placement */
    opts[2]=[`${a} × (${b} + ${c} − ${d})`,a*(b+c-d)];opts.base=`${a} × ${b} + ${c} − ${d}`}
  const vals=opts.map(o=>o[1]);if(new Set(vals).size<3||vals.some(v=>v<0))return null;
  const k=T===0?pick([0,1]):pick([0,2]);const target=vals[k];
  return tap({std:'NC.5.OA.2',key:'op'+opts[k][0],html:`<span class="ptxt">Where do the ( ) go so that<br><span class="expr">${opts.base} = ${target}</span>?</span>`,
    right:opts[k][0],wrong:opts.filter((_,i)=>i!==k).map(o=>[o[0],`That one equals ${o[1]}, not ${target}.`]),show:`${opts[k][0]} = ${target}`,meta:{t:'paren',opts,k}})})}
function firstStep(){return retry(()=>{const a=ri(2,12),b=ri(2,9),c=ri(3,9),d=ri(1,c-1);const T=[
  [`${a} + ${b} × (${c} − ${d})`,`${c} − ${d}`,[[`${a} + ${b}`,'Parentheses come first, not adding.'],[`${b} × ${c}`,`${c} is inside the ( ). Do (${c} − ${d}) first.`]]],
  [`${a} − ${b} × ${c} + ${d}`,`${b} × ${c}`,[[`${a} − ${b}`,'Multiply before you add or subtract.'],[`${c} + ${d}`,'Multiply first. Then add and subtract left to right.']]],
  [`[${a} + ${b}] × ${c} − ${d}`,`${a} + ${b}`,[[`${c} − ${d}`,'The [ ] come first.'],[`${b} × ${c}`,`${b} is inside the [ ]. Add ${a} + ${b} first.`]]],
  [`${a*b} ÷ ${b} × ${c}`,`${a*b} ÷ ${b}`,[[`${b} × ${c}`,'× and ÷ go LEFT to RIGHT. The ÷ comes first here.'],[`${a*b} × ${c}`,'Go left to right: divide first.']]]];
  const t=pick(T);return tap({std:'NC.5.OA.2',key:'of'+t[0],html:`<span class="ptxt">What do you do <b>first</b>?<br><span class="expr">${t[0]}</span></span>`,right:t[1],wrong:t[2],show:`First: ${t[1]}.`,meta:{t:'first',ex:t[0],r:t[1]}})})}

/* ================= 3. FRACTIONS AS DIVISION (NC.5.NF.3) ================= */
const SHARE=[['tacos','tacos','taco'],['breadsticks','breadsticks','breadstick'],['pans of lasagna','pans','pan of lasagna'],['quesadillas','quesadillas','quesadilla'],['sub sandwiches','subs','sub sandwich'],['burritos','burritos','burrito']];
function shareEqual(){const b=pick([2,3,4,5,6,8]);let a;do{a=ri(1,Math.min(12,3*b))}while(a%b===0);const [it,u,one]=pick(SHARE);
  return mk({kind:'frac',std:'NC.5.NF.3',key:`fs${a}${b}${u}`,ans:[a,b],unit:u,meta:{t:'div',v:[a,b]},
    html:`<span class="ptxt"><b>${a}</b> ${a===1?one:it} ${a===1?'is':'are'} shared equally by <b>${b}</b> kids. How much does each kid get?</span>`,text:`${a} ÷ ${b}`,
    fig:sharesFig(a,b,u),show:`${a} ÷ ${b} = ${showV(a,b)} ${u}`,
    why:g=>noteFrom([{v:[b,a],t:`Upside down! The amount shared (${a}) goes on top: ${a} ÷ ${b} = ${a}/${b}.`},{v:[1,b],t:`That is one share of ONE item. There are ${a} items, so each kid gets ${a} pieces of size 1/${b}.`},{v:[a,1],t:`Share them: ${a} ÷ ${b}.`},{v:[a*b,1],t:`You multiplied. Sharing means divide: ${a} ÷ ${b}.`}],g)})}
function divToMixed(){const b=pick([2,3,4,5,6,8]);let a;do{a=ri(b+1,Math.min(6*b,14))}while(a%b===0);const q=Math.floor(a/b),r=a%b;
  return mk({kind:'frac',std:'NC.5.NF.3',key:`fm${a}${b}`,ans:[a,b],meta:{t:'div',v:[a,b]},
    html:`<span class="ptxt">What is <b>${a} ÷ ${b}</b>?<br><span class="small">Type a fraction or a mixed number like 2 1/3.</span></span>`,text:`${a} ÷ ${b}`,
    fig:sharesFig(a,b,'bars'),show:`${a} ÷ ${b} = ${frH(a,b)} = ${valH(a,b)}`,
    why:g=>noteFrom([{v:[b,a],t:`Upside down! ${a} ÷ ${b} = ${a}/${b}. The first number goes on top.`},{v:[q,1],t:`That is only the whole part. ${r} ${r===1?'is':'are'} left over: ${r}/${b}. So ${q} ${r}/${b}.`},{v:[q,r],t:`The leftover ${r} is shared too. It becomes ${r}/${b}, so the answer is ${q} ${r}/${b}.`},{v:[q+1,1],t:`That rounds up. ${b} × ${q+1} = ${b*(q+1)}, more than ${a}.`}],g)})}
function betweenWholes(){return retry(()=>{const b=pick([2,3,4,5,6,8]);let a;do{a=ri(b+1,8*b)}while(a%b===0);const q=Math.floor(a/b);const [it]=pick(SHARE);
  const opts=[[`between ${q} and ${q+1}`,''],[`between ${q+1} and ${q+2}`,`${b} × ${q+1} = ${b*(q+1)}, which is more than ${a}. So it is less than ${q+1}.`]];
  if(q>=1)opts.push([`between ${q-1} and ${q}`,`${b} × ${q} = ${b*q}, which is less than ${a}. So it is more than ${q}.`]);else opts.push([`between ${q+2} and ${q+3}`,`${b} × ${q+2} is too big.`]);
  return tap({std:'NC.5.NF.3',key:`fb${a}${b}`,html:`<span class="ptxt"><b>${b}</b> kids share <b>${a}</b> ${it} equally. Each kid gets ${frH(a,b)} of one. That is between which two whole numbers?</span>`,
    right:opts[0][0],wrong:opts.slice(1),show:`${b} × ${q} = ${b*q} and ${b} × ${q+1} = ${b*(q+1)}. ${a} is between them, so ${a}/${b} = ${valT(a,b)} is between ${q} and ${q+1}.`,meta:{t:'between',a,b,q}})})}
function howManyItems(){const b=pick([2,3,4,5,6,8]),a=rnum(b),n=b;const [it,u]=pick(SHARE);
  return mk({kind:'num',std:'NC.5.NF.3',key:`fh${a}${b}${u}`,ans:a,unit:u,meta:{t:'mulf',v:[[n,1],[a,b]]},
    html:`<span class="ptxt"><b>${n}</b> kids share some ${it} equally. Each kid gets ${frH(a,b)} of one. How many ${it} were shared?</span>`,text:`${n} kids get ${a}/${b}`,
    fig:groupsFig(n,a,b),show:`${n} × ${frH(a,b)} = ${frH(n*a,b)} = ${a} ${u}. (${a} ÷ ${b} = ${frH(a,b)}.)`,
    why:g=>noteFrom([{v:[a,b],t:'That is ONE kid’s share. Count all the shares.'},{v:[n,1],t:`That is the number of kids. Each gets ${a}/${b}, so ${n} × ${a}/${b}.`},{v:[n*a,1],t:`Count the shaded parts: ${n*a} parts of 1/${b}. ${n*a} ÷ ${b} = ${a}.`}],g)})}
function matchDivision(){return retry(()=>{const b=pick([3,4,5,6,8]);let a;do{a=ri(2,2*b)}while(a%b===0);const [it]=pick(SHARE);
  return tap({std:'NC.5.NF.3',key:`fd${a}${b}`,html:`<span class="ptxt">${a} ${it} are shared equally by ${b} kids. Which shows how much each kid gets?</span>`,fig:sharesFig(a,b,'items'),
    right:`${a} ÷ ${b} = ${a}/${b}`,wrong:[[`${b} ÷ ${a} = ${b}/${a}`,`Upside down. The amount shared (${a}) is divided by the number of kids (${b}).`],[`${a} × ${b} = ${a*b}`,'Sharing means divide, not multiply.'],[`${b} − ${a} = ${b-a}`,'Sharing means divide.']].filter(w=>!/−/.test(w[0])||b>a).slice(0,2),
    show:`${a} ÷ ${b} = ${a}/${b}`,meta:{t:'frac',a,b}})})}

/* ================= 4. MULTIPLYING FRACTIONS (NC.5.NF.4) ================= */
const D3=[2,3,4],DW=[2,3,4,5,6,8,10,12];
function ofASet(){const b=pick([2,3,4,5,6]),a=rnum(b),k=ri(2,b>4?4:5),N=b*k,ans=a*k;const what=pick(['spicy','covered in sauce','extra cheesy','super crunchy']);
  return mk({kind:'num',std:'NC.5.NF.4',key:`ms${a}${b}${N}`,ans,unit:'meatballs',meta:{t:'mulf',v:[[a,b],[N,1]]},
    html:`<span class="ptxt">There are <b>${N}</b> meatballs. ${frH(a,b)} of them are ${what}. How many are ${what}?</span>`,text:`${a}/${b} of ${N}`,
    fig:dotsFig(N,b,a),show:`${frH(a,b)} × ${N}: ${N} ÷ ${b} = ${k} in each group, ${a} × ${k} = ${ans} meatballs`,
    why:g=>noteFrom([{v:k,t:`That is 1/${b} (one group). You need ${a} groups: ${a} × ${k}.`},{v:N-ans,t:`That is how many are NOT ${what}.`},{v:a*N,t:`Divide by ${b} too: ${a} × ${N} ÷ ${b}.`},{v:N-a,t:'You subtracted. “Of” means multiply.'}],g)})}
function ffWhy(a,b,c,d){return g=>noteFrom([
  {v:[a+c,b+d],t:'You added the tops and bottoms. Multiply: top × top, bottom × bottom.'},
  {v:[a*d,b*c],t:'That is cross multiplying. Multiply straight across.'},
  {v:[a*c,b],t:`Multiply the bottoms too: ${b} × ${d}. The whole is cut into ${b*d} parts.`},
  {v:[a*c,d],t:`Multiply the bottoms too: ${b} × ${d}. The whole is cut into ${b*d} parts.`},
  {v:[a*c,b+d],t:`Multiply the bottoms, don’t add them: ${b} × ${d} = ${b*d}.`}],g)}
const PAN=[(a,b,c,d,nm)=>`${frH(a,b)} of a pan has lasagna left. ${nm} eats ${frH(c,d)} of the lasagna that is left. What fraction of the whole pan does ${nm} eat?`,
  (a,b,c,d,nm)=>`${frH(a,b)} of the sheet cake has frosting. ${frH(c,d)} of the frosted part has sprinkles. What fraction of the whole cake has sprinkles?`,
  (a,b,c,d,nm)=>`${frH(a,b)} of the lunch table is covered with trays. ${frH(c,d)} of the trays have spills. What fraction of the table has spills?`,
  (a,b,c,d,nm)=>`${nm} has ${frH(a,b)} of a pizza. ${nm} gives away ${frH(c,d)} of it. What fraction of the whole pizza is given away?`];
function fracOfFrac(){const b=pick(D3),d=pick(D3),a=rnum(b),c=rnum(d),nm=pick(NAMES),ans=[a*c,b*d];
  return mk({kind:'frac',std:'NC.5.NF.4',key:`mf${a}${b}${c}${d}`,ans,meta:{t:'mulf',v:[[a,b],[c,d]]},
    html:`<span class="ptxt">${pick(PAN)(a,b,c,d,nm)}</span>`,text:`${c}/${d} of ${a}/${b}`,
    fig:areaFig([a,b],[c,d],{label:`Area model: ${a}/${b} by ${c}/${d} of one whole`}),show:`${frH(c,d)} × ${frH(a,b)} = ${showV(a*c,b*d)}`,why:ffWhy(a,b,c,d)})}
const AREA_U=[['ft','square feet'],['yd','square yards'],['m','square meters']];
function areaTray(){const b=pick(D3),d=pick(D3),a=rnum(b),c=rnum(d),[u,su]=pick(AREA_U),ans=[a*c,b*d];const what=pick(['A napkin','A cafeteria floor tile','A placemat','A lunch tray','A menu sign']);
  return mk({kind:'frac',std:'NC.5.NF.4',key:`ma${a}${b}${c}${d}`,ans,unit:su,meta:{t:'mulf',v:[[a,b],[c,d]]},
    html:`<span class="ptxt">${what} is ${frH(a,b)} ${u} long and ${frH(c,d)} ${u} wide. What is its area?</span>`,text:`area ${a}/${b} by ${c}/${d}`,
    fig:areaFig([a,b],[c,d],{u}),show:`${frH(a,b)} × ${frH(c,d)} = ${showV(a*c,b*d)} ${su}`,
    why:g=>noteFrom([{v:[2*(a*d+c*b),b*d],t:'That is the perimeter (all the way around). Area = length × width.'}],g)||ffWhy(a,b,c,d)(g)})}
const PER=[(n,a,b)=>[`Each kid gets ${frH(a,b)} cup of corn. There are <b>${n}</b> kids. How many cups of corn?`,'cups'],
  (n,a,b)=>[`One milk carton holds ${frH(a,b)} pint. How many pints are in <b>${n}</b> cartons?`,'pints'],
  (n,a,b)=>[`The lunch line moves ${frH(a,b)} yard each minute. How far does it move in <b>${n}</b> minutes?`,'yards'],
  (n,a,b)=>[`Each sandwich uses ${frH(a,b)} ounce of cheese. How many ounces for <b>${n}</b> sandwiches?`,'ounces']];
function timesWhole(){for(let k=0;k<50;k++){const n=ri(2,6),b=pick(DW),a=rnum(b);if(n*b>60)continue;const [q,u]=pick(PER)(n,a,b),ans=[n*a,b];
  return mk({kind:'frac',std:'NC.5.NF.4',key:`mw${n}${a}${b}${u}`,ans,unit:u,meta:{t:'mulf',v:[[n,1],[a,b]]},html:`<span class="ptxt">${q}</span>`,text:`${n} x ${a}/${b}`,
    fig:groupsFig(n,a,b),show:`${n} × ${frH(a,b)} = ${showV(n*a,b)} ${u}`,
    why:g=>noteFrom([{v:[a,b],t:`That is just one. Multiply by ${n}: ${n} × ${a}/${b}.`},{v:[a,n*b],t:`Multiply the top: ${n} × ${a}. The bottom stays ${b}.`},{v:[n+a,b],t:'You added. This is groups of a fraction, so multiply.'}],g)})}}
function mixedTimesWhole(){for(let k=0;k<60;k++){const w=ri(1,2),b=pick(D3),a=rnum(b),n=ri(2,4),P=[w*b+a,b],ans=[P[0]*n,b];
  return mk({kind:'frac',std:'NC.5.NF.4',key:`mm${w}${a}${b}${n}`,ans,unit:'cups',meta:{t:'mulf',v:[P,[n,1]]},
    html:`<span class="ptxt">One pot of sauce uses <span class="mx">${w}${frH(a,b)}</span> cups of tomatoes. How many cups for <b>${n}</b> pots?</span>`,text:`${w} ${a}/${b} x ${n}`,
    fig:areaFig(P,[n,1],{pT:`${w} ${a}/${b}`,label:`Area model: ${w} and ${a}/${b} by ${n}`}),
    show:`${w} ${a}/${b} = ${frH(P[0],b)}. ${frH(P[0],b)} × ${n} = ${showV(ans[0],b)} cups. (Or ${w} × ${n} = ${w*n} and ${a}/${b} × ${n} = ${valT(a*n,b)}, then add.)`,
    why:g=>noteFrom([{v:[w*n*b+a,b],t:`You multiplied only the ${w}. Multiply the ${a}/${b} by ${n} too, then add.`},{v:[w*b+a*n,b],t:`You multiplied only the ${a}/${b}. Multiply the ${w} by ${n} too, then add.`},{v:[(w+n)*b+a,b],t:'You added. Use multiplication: look at the area model.'}],g)})}}
function wholeAreaPan(){const W=ri(2,4),d=pick(D3),c=rnum(d),[u,su]=pick(AREA_U),ans=[W*c,d];
  return mk({kind:'frac',std:'NC.5.NF.4',key:`mp${W}${c}${d}`,ans,unit:su,meta:{t:'mulf',v:[[W,1],[c,d]]},
    html:`<span class="ptxt">A serving table is ${W} ${u} long and ${frH(c,d)} ${u} wide. What is its area?</span>`,text:`area ${W} by ${c}/${d}`,
    fig:areaFig([W,1],[c,d],{u}),show:`${W} × ${frH(c,d)} = ${showV(W*c,d)} ${su}`,
    why:g=>noteFrom([{v:[c,W*d],t:`You multiplied the bottom. Count the shaded parts: ${W} × ${c} parts of size 1/${d}.`},{v:[W+c,d],t:'You added. Area = length × width.'},{v:[2*W*d+2*c,d],t:'That is the perimeter. Area means multiply.'}],g)})}

/* ================= 5. DIVIDING FRACTIONS: FLIP THE SECOND FRACTION AND MULTIPLY (no pictures) =================
   NC.5.NF.7 = unit fractions with whole numbers; fraction ÷ fraction and mixed numbers = NC.6.NS.1 (taught early in this class). */
const OPW=N=>({v:[N,1],h:`<span>${N}</span>`,t:String(N),kind:'whole',w:N});
const OPF=(a,b)=>({v:[a,b],h:frH(a,b),t:a+'/'+b,kind:'frac'});
const OPM=(w,a,b)=>({v:[w*b+a,b],h:`<span class="mx">${w}${frH(a,b)}</span>`,t:w+' '+a+'/'+b,kind:'mixed',w,a,b});
const fH=v=>frH(v[0],v[1]);
function kcfSteps(P,Q){const [pn,pd]=P.v,[qn,qd]=Q.v,raw=[pn*qd,pd*qn];const parts=[];
  if(P.kind==='mixed')parts.push(`Change ${P.t} to ${fH(P.v)}.`);
  if(P.kind==='whole')parts.push(`Write ${P.t} as ${fH(P.v)}.`);
  if(Q.kind==='mixed')parts.push(`Change ${Q.t} to ${fH(Q.v)}.`);
  if(Q.kind==='whole')parts.push(`Write ${Q.t} as ${fH(Q.v)}.`);
  parts.push(`Flip the second fraction and multiply: ${fH(P.v)} × ${frH(qd,qn)} = ${showV(raw[0],raw[1])}`);
  return parts.join(' ')}
function kcfWhy(P,Q){const [pn,pd]=P.v,[qn,qd]=Q.v;const list=[
  {v:[pn*qn,pd*qd],t:`You multiplied without flipping. Flip the second fraction first: ${fH(Q.v)} becomes ${frH(qd,qn)}.`},
  {v:[pd*qn,pn*qd],t:'You flipped the FIRST fraction. Keep the first one the same. Flip only the second one.'},
  {v:[pd*qd,pn*qn],t:'You flipped both fractions. Keep the first one. Flip only the second one.'}];
  if(P.kind==='mixed')list.push({v:[P.w*P.b*qn+P.a*qd,P.b*qn],t:`Change ${P.t} to ${fH(P.v)} BEFORE you flip and multiply.`},{v:[P.a*qd,P.b*qn],t:`You left out the whole number ${P.w}. Change ${P.t} to ${fH(P.v)} first.`});
  if(Q.kind==='whole')list.push({v:[pn*qn,pd],t:`Write ${Q.t} as ${Q.t}/1. Flip it to 1/${Q.t}, then multiply.`});
  if(P.kind==='whole')list.push({v:[qn,qd*pn],t:`Keep ${P.t} first (${P.t}/1). Flip only the second fraction.`});
  return g=>noteFrom(list,g)}
function divMk(P,Q,o){o=o||{};const [pn,pd]=P.v,[qn,qd]=Q.v,ans=[pn*qd,pd*qn];
  const nf7=(P.kind==='whole'&&Q.kind==='frac'&&qn===1)||(P.kind==='frac'&&pn===1&&Q.kind==='whole');
  return mk({kind:'frac',std:nf7?'NC.5.NF.7':'NC.6.NS.1 (taught in class)',key:o.key||('d'+P.t+'/'+Q.t),ans,unit:o.unit,meta:{t:'divf',v:[P.v,Q.v]},
    html:o.html||`${P.h}<span class="op">÷</span>${Q.h}<span class="eq">=</span><span class="eq">?</span>`,text:`${P.t} ÷ ${Q.t}`,fig:'',
    show:kcfSteps(P,Q),why:kcfWhy(P,Q)})}
const DD=[2,3,4,5,6,8,10,12],DS=[2,3,4,5,6,8];
function dUnitWhole(){return divMk(OPF(1,pick(DD)),OPW(ri(2,9)))}
function dWholeUnit(){return divMk(OPW(ri(2,9)),OPF(1,pick(DD)))}
function dFracFrac(){const b=pick(DS),d=pick(DS);return divMk(OPF(rnum(b),b),OPF(rnum(d),d))}
function dFracWhole(){const b=pick(DS);return divMk(OPF(rnum(b),b),OPW(ri(2,6)))}
function dMixed(){const b=pick([2,3,4,5]),d=pick([2,3,4,6,8]);return Math.random()<.5?divMk(OPM(ri(1,3),rnum(b),b),OPF(rnum(d),d)):divMk(OPM(ri(1,3),rnum(b),b),OPW(ri(2,5)))}
/* jello and lunch stories: each one is a division you solve with flip and multiply */
const JSTORY=[
  ()=>{const b=pick([2,3,4,6,8]),N=ri(2,8);return [OPW(N),OPF(1,b),`You have <b>${N}</b> cups of jello. Each jello dish holds ${frH(1,b)} cup. How many dishes can you fill?`,'dishes']},
  ()=>{const b=pick([2,3,4,5,6]),n=ri(2,6);return [OPF(1,b),OPW(n),`${frH(1,b)} of a tray of nachos is left. <b>${n}</b> friends share it equally. What fraction of the whole tray does each friend get?`,'of a tray']},
  ()=>{for(;;){const b=pick([2,4]),a=rnum(b),d=pick([4,8,12]);if((a*d)%b===0&&a*d/b>1)return [OPF(a,b),OPF(1,d),`A smoothie pitcher has ${frH(a,b)} liter. Each small glass holds ${frH(1,d)} liter. How many glasses can you fill?`,'glasses']}},
  ()=>{for(;;){const b=pick([2,4]),w=ri(1,3),d=pick([4,8]),P=OPM(w,1,b);if((P.v[0]*d)%b===0)return [P,OPF(1,d),`The lunch lady has <span class="mx">${w}${frH(1,b)}</span> pounds of mashed potatoes. Each scoop is ${frH(1,d)} pound. How many scoops?`,'scoops']}},
  ()=>{const b=pick([2,3,4]),a=rnum(b),n=ri(2,5);return [OPF(a,b),OPW(n),`${frH(a,b)} gallon of chocolate milk is shared equally by <b>${n}</b> tables. How much does each table get?`,'gallon']},
  ()=>{for(;;){const d=pick([2,3,4]),c=rnum(d),N=ri(2,9);if((N*d)%c===0)return [OPW(N),OPF(c,d),`It takes ${frH(c,d)} minute to fill one lunch tray. How many trays can be filled in <b>${N}</b> minutes?`,'trays']}}];
function dStory(){const [P,Q,q,u]=pick(JSTORY)();return divMk(P,Q,{unit:u,key:'ds'+P.t+'/'+Q.t+u,
  html:`<span class="ptxt">${q}<br><span class="small">Write the division. Then flip the second fraction and multiply.</span></span>`})}
function dBlank(){if(Math.random()<.35){const b=pick(DS),a=rnum(b),n=ri(2,9);
    return mk({kind:'frac',std:'NC.5.NF.7',key:`db${a}${b}w${n}`,ans:[1,n],meta:{t:'recip',v:[n,1]},
      html:`<span class="ptxt">Fill the box:<br><span class="expr">${frH(a,b)} ÷ ${n} = ${frH(a,b)} × <span class="blank">?</span></span></span>`,text:`${a}/${b} ÷ ${n} blank`,fig:'',
      show:`Write ${n} as ${n}/1. Flip it: ${frH(1,n)}.`,why:g=>noteFrom([{v:[n,1],t:`You did not flip. ${n} = ${n}/1, and flipped it is 1/${n}.`},{v:[b,a],t:'That flips the FIRST fraction. Flip only the second one.'}],g)})}
  const b=pick(DS),d=pick(DS),a=rnum(b),c=rnum(d);if(c===1&&d===2&&Math.random()<.5)return dBlank();
  return mk({kind:'frac',std:'NC.6.NS.1 (taught in class)',key:`db${a}${b}${c}${d}`,ans:[d,c],meta:{t:'recip',v:[c,d]},
    html:`<span class="ptxt">Fill the box:<br><span class="expr">${frH(a,b)} ÷ ${frH(c,d)} = ${frH(a,b)} × <span class="blank">?</span></span></span>`,text:`${a}/${b} ÷ ${c}/${d} blank`,fig:'',
    show:`Flip the second fraction: ${frH(c,d)} becomes ${frH(d,c)}.`,
    why:g=>noteFrom([{v:[c,d],t:`You copied it. Flip it: ${c}/${d} becomes ${d}/${c}.`},{v:[b,a],t:'That flips the FIRST fraction. Keep it. Flip only the second one.'},{v:[a,b],t:`That is the first fraction. The box gets the second fraction, flipped: ${d}/${c}.`}],g)})}
function dWhichWay(){return retry(()=>{const b=pick(DS),d=pick(DS),a=rnum(b),c=rnum(d);
  const r=`${a}/${b} × ${d}/${c}`,w1=`${b}/${a} × ${c}/${d}`,w2=`${a}/${b} × ${c}/${d}`,w3=`${b}/${a} × ${d}/${c}`;
  return tap({std:'NC.6.NS.1 (taught in class)',key:`dw${a}${b}${c}${d}`,html:`<span class="ptxt">Which one solves <span class="expr">${frH(a,b)} ÷ ${frH(c,d)}</span> the way we learned?</span>`,
    right:r,wrong:[[w1,'That flips the FIRST fraction. Keep the first one. Flip the second one.'],[w2,'That forgot to flip. Change ÷ to × AND flip the second fraction.'],[w3,'That flips both. Flip only the second fraction.']],
    show:`Keep ${a}/${b}, change ÷ to ×, flip ${c}/${d} to ${d}/${c}: ${r}.`,meta:{t:'kcf',a,b,c,d}})})}

/* ================= 6. DATA: LINE GRAPHS AND KINDS OF DATA (NC.5.MD.2) ================= */
const LG=[
  {t:'Kids in the lunch line',xs:['11:00','11:05','11:10','11:15','11:20','11:25'],xl:'time',step:2,min:0,max:20,u:'kids',dir:0,at:'at',post:''},
  {t:'Soup temperature (°F)',xs:['0','5','10','15','20','25'],xl:'minutes after serving',step:10,min:100,max:200,u:'degrees',dir:-1,at:'at',post:' minutes'},
  {t:'Class bean plant height (cm)',xs:['Wk 1','Wk 2','Wk 3','Wk 4','Wk 5','Wk 6'],xl:'week',step:2,min:0,max:20,u:'cm',dir:1,at:'in',post:''},
  {t:'Milk cartons in the cooler',xs:['Mon','Tue','Wed','Thu','Fri'],xl:'day',step:5,min:0,max:50,u:'cartons',dir:-1,at:'on',post:''},
  {t:'Trays washed so far',xs:['12:00','12:10','12:20','12:30','12:40','12:50'],xl:'time',step:10,min:0,max:100,u:'trays',dir:1,at:'at',post:''}];
function makeGraph(){const o=Object.assign({},pick(LG));const G=(o.max-o.min)/o.step,n=o.xs.length;let g;
  for(let k=0;k<200;k++){g=[];let v=o.dir>0?ri(0,2):o.dir<0?ri(G-2,G):ri(1,G-1);g.push(v);
    for(let i=1;i<n;i++){v+=o.dir>0?ri(0,3):o.dir<0?-ri(0,3):ri(-3,3);g.push(v)}
    if(g.every(x=>x>=0&&x<=G)&&new Set(g).size>=3)break}
  o.ys=g.map(x=>o.min+x*o.step);return o}
function graphRead(){const o=makeGraph(),i=ri(0,o.xs.length-1),v=o.ys[i];
  return mk({kind:'num',std:'NC.5.MD.2',key:`gr${o.t}${o.ys}${i}`,ans:v,unit:o.u,meta:{t:'read',ys:o.ys,i},
    html:`<span class="ptxt">Look at the line graph. What is the value ${o.at} <b>${o.xs[i]}${o.post}</b>?</span>`,text:`read ${o.t}`,
    fig:lineGraph(o),show:`Find ${o.xs[i]} on the bottom. Go straight up to the dot. Read across: ${v} ${o.u}.`,
    why:g=>noteFrom([i>0?{v:o.ys[i-1],t:`That is the dot for ${o.xs[i-1]}. Find ${o.xs[i]} on the bottom, then go up.`}:{},i<o.ys.length-1?{v:o.ys[i+1],t:`That is the dot for ${o.xs[i+1]}. Find ${o.xs[i]} on the bottom, then go up.`}:{},{v:v+o.step,t:'Read the line the dot is on. Count the grid lines carefully.'},{v:v-o.step,t:'Read the line the dot is on. Count the grid lines carefully.'}],g)})}
function graphChange(){for(let k=0;k<50;k++){const o=makeGraph(),n=o.xs.length,i=ri(0,n-2),j=ri(i+1,Math.min(n-1,i+3)),a=o.ys[i],b=o.ys[j];if(a===b)continue;
  const up=b>a,d=Math.abs(b-a);
  return mk({kind:'num',std:'NC.5.MD.2',key:`gc${o.t}${o.ys}${i}${j}`,ans:d,unit:o.u,meta:{t:'change',ys:o.ys,i,j},
    html:`<span class="ptxt">From <b>${o.xs[i]}${o.post}</b> to <b>${o.xs[j]}${o.post}</b>, how much did it go <b>${up?'up':'down'}</b>?</span>`,text:`change ${o.t}`,
    fig:lineGraph(o),show:`${o.xs[i]}: ${a}. ${o.xs[j]}: ${b}. ${Math.max(a,b)} − ${Math.min(a,b)} = ${d} ${o.u}.`,
    why:g=>noteFrom([{v:a,t:`That is just the value at ${o.xs[i]}. Find both values, then subtract.`},{v:b,t:`That is just the value at ${o.xs[j]}. Find both values, then subtract.`},{v:a+b,t:'You added. To find how much it changed, subtract.'}],g)})}}
function graphMost(){for(let k=0;k<200;k++){const o=makeGraph(),n=o.xs.length;const dirUp=o.dir>=0;
  const ch=[];for(let i=0;i<n-1;i++)ch.push(dirUp?o.ys[i+1]-o.ys[i]:o.ys[i]-o.ys[i+1]);
  const mx=Math.max(...ch);if(mx<=0||ch.filter(c=>c===mx).length>1)continue;const i=ch.indexOf(mx);
  const others=shuffle(ch.map((_,k)=>k).filter(k=>k!==i)).slice(0,2);const lab=k=>`${o.xs[k]} to ${o.xs[k+1]}`;
  const p=tap({std:'NC.5.MD.2',key:`gm${o.t}${o.ys}`,html:`<span class="ptxt">Between which two ${o.xl.startsWith('minutes')?'times':o.xl+'s'} did it go <b>${dirUp?'up':'down'}</b> the most?</span>`,fig:lineGraph(o),
    right:lab(i),wrong:others.map(k=>[lab(k),`From ${lab(k)} it ${ch[k]>0?`went ${dirUp?'up':'down'} ${ch[k]}`:ch[k]===0?'did not change':`went ${dirUp?'down':'up'}`}. From ${lab(i)} it went ${dirUp?'up':'down'} ${mx}. Look for the steepest part of the line.`]),
    show:`The steepest ${dirUp?'climb':'drop'} is ${lab(i)}: ${mx} ${o.u}.`,meta:{t:'most',ch,i,lab:lab(i),mx}});if(p)return p}}
const DTYPE=[
  ['What is your favorite school lunch?',0],['Which fruit do you pick at lunch: apple, banana or orange?',0],['What color is your lunch box?',0],['Which drink do you choose: milk, juice or water?',0],['Do you buy lunch or bring lunch?',0],
  ['How many cartons of milk did you drink this week?',1],['How many minutes does it take you to eat lunch?',1],['How many people sit at your lunch table?',1],['How many pieces of fruit did you eat today?',1],
  ['How many trays are washed each day this month?',2],['What is the soup’s temperature every 5 minutes?',2],['How tall is the class bean plant each week?',2],['How many kids buy lunch each day this month?',2]];
const DNAME=['Categorical','Numerical','Changes over time'];
const DNOTE=['Categorical answers are words or groups, like “pizza” or “blue.”','Numerical answers are numbers, counted or measured one time.','Changes over time means the same thing is measured again and again. A line graph shows it.'];
function dataKind(){const [q,k]=pick(DTYPE);
  return tap({std:'NC.5.MD.2',key:'dk'+q,html:`<span class="ptxt">A survey asks:<br><b>“${q}”</b><br>What kind of data will it collect?</span>`,
    right:DNAME[k],wrong:[0,1,2].filter(i=>i!==k).map(i=>[DNAME[i],DNOTE[k]]),show:`${DNAME[k]}. ${DNOTE[k]}`,meta:{t:'dk',k}})}
function whichGraph(){const T=[['The cafeteria counts the milk left in the cooler every day for two weeks.',0],['Ms. Gray records the soup temperature every 5 minutes.',0],['The class votes for its favorite lunch.',1],['Students count how many of each fruit was picked today.',1]];
  const [s,k]=pick(T);const R=k===0?'Line graph':'Bar graph';
  return tap({std:'NC.5.MD.2',key:'wg'+s,html:`<span class="ptxt">${s}<br>Which graph shows this data best?</span>`,
    right:R,wrong:k===0?[['Bar graph','This data changes over time. A line graph shows how it goes up and down.'],['Pie chart','This data changes over time. A line graph shows how it goes up and down.']]:[['Line graph','These are groups (categories), not one thing changing over time. A bar graph compares groups.'],['Pie chart','In 5th grade we compare groups with a bar graph.']],
    show:k===0?'Line graph: it shows data that changes over time.':'Bar graph: it compares groups (categorical data).',meta:{t:'wg',k}})}

/* ================= periods ================= */
const PERIODS=[
  {name:'Pudding Period',food:'pudding',topic:'Volume',std:'NC.5.MD.4 · NC.5.MD.5',bank:[[volLayers,3],[volHowManyLayers,3],[volFormula,3],[volCube,2],[volStack,3],[volExpr,1],[volCompare,2]]},
  {name:'Spaghetti Showdown',food:'spaghetti',topic:'Order of operations',std:'NC.5.OA.2',bank:[[evalOps,5],[wordsToValue,3],[storyExpr,3],[parensWhere,2],[firstStep,2]]},
  {name:'Taco Tuesday',food:'taco',topic:'Fractions are division',std:'NC.5.NF.3',bank:[[shareEqual,5],[divToMixed,4],[howManyItems,2],[betweenWholes,2],[matchDivision,1]]},
  {name:'Meatball Madness',food:'meatball',topic:'Multiplying fractions',std:'NC.5.NF.4',bank:[[ofASet,4],[fracOfFrac,4],[areaTray,3],[timesWhole,3],[mixedTimesWhole,2],[wholeAreaPan,2]]},
  {name:'Jello Jamboree',food:'jello',topic:'Dividing fractions: flip the second fraction and multiply',std:'NC.5.NF.7 (+ NC.6.NS.1)',bank:[[dUnitWhole,2],[dWholeUnit,2],[dFracWhole,2],[dFracFrac,4],[dMixed,2],[dStory,4],[dBlank,2],[dWhichWay,1]]},
  {name:'Mystery Meat Mayhem',food:'mystery',topic:'Line graphs, kinds of data + mixed review',std:'NC.5.MD.2 + review',bank:[[graphRead,3],[graphChange,3],[graphMost,2],[dataKind,3],[whichGraph,1],
    [volFormula,1],[volStack,1],[evalOps,2],[storyExpr,1],[shareEqual,1],[divToMixed,1],[fracOfFrac,1],[ofASet,1],[dFracFrac,1],[dStory,1]]}];
function pickFrom(B){const tot=B.reduce((s,x)=>s+x[1],0);let r=Math.random()*tot;for(const [f,w] of B){r-=w;if(r<0){const p=f();p.again=f;return p}}const p=B[0][0]();p.again=B[0][0];return p}
function gen(period){return pickFrom(PERIODS[period].bank)}
/* answer typed by a student: "12", "3/4", "2 1/3" -> [n, d]; null if it can't be read */
function parse(s){s=String(s||'').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();let m;
  if((m=s.match(/^(\d+)$/)))return [+m[1],1];
  if((m=s.match(/^(\d+) ?\/ ?(\d+)$/)))return +m[2]===0?'zero':[+m[1],+m[2]];
  if((m=s.match(/^(\d+) (\d+) ?\/ ?(\d+)$/)))return +m[3]===0?'zero':[+m[1]*+m[3]+ +m[2],+m[3]];
  return null}
/* a note names the mistake, never the answer: any sentence that says the answer is left out */
function hush(note,p){const tx=h=>String(h||'').replace(/<span class="mx">(\d+)/g,' $1 ').replace(/<span class="n">(\d+)<\/span><span class="d">(\d+)<\/span>/g,' $1/$2 ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  const T=/(\d+) (\d+)\/(\d+)|(\d+)\/(\d+)|\d+/g,vals=s=>[...s.matchAll(T)].map(m=>m[1]?[+m[1]*+m[3]+ +m[2],+m[3]]:m[4]?[+m[4],+m[5]]:[+m[0],1]);
  const A=p.kind==='choice'?null:p.kind==='num'?[p.ans,1]:p.ans,is=v=>v[1]>0&&v[0]*A[1]===A[0]*v[1],q=tx(p.html).toLowerCase(),R=A?'':tx(p.choices[p.ans]).toLowerCase();
  const out=String(note||'').split(/(?<=[.!?]) (?=[A-Z0-9“<])/).filter(s=>{const t=tx(s);
    if(!A)return !(t.toLowerCase().includes(R)&&!q.includes(R));
    if([...t.matchAll(/(?:=|\bis|becomes|flipped:|to) (\d+ \d+\/\d+|\d+\/\d+|\d+)/g)].some(m=>vals(m[1]).some(is)))return false;
    return !vals(t).some(is)||vals(q).some(is)}).join(' ');
  return out||(A?'Work it out again, one step at a time.':'Read each choice again, one part at a time.')}
/* a quick self-check that runs when the page loads (problems shown to students come from the same code) */
function selfTest(n){const bad=[];const all=new Set();PERIODS.forEach(P=>P.bank.forEach(([f])=>all.add(f)));
  for(const f of all)for(let k=0;k<(n||20);k++){let p;try{p=f()}catch(e){bad.push(f.name+': '+e.message);break}
    if(p.kind==='choice'){if(!(p.ans>=0&&p.ans<p.choices.length)||new Set(p.choices).size!==p.choices.length||p.why(p.ans)!=='')bad.push(f.name+' choice')}
    else if(p.kind==='num'){if(!Number.isInteger(p.ans)||p.ans<0)bad.push(f.name+' num '+p.ans);else if(p.why([p.ans,1])!=='')bad.push(f.name+' why on right')}
    else{if(!(Number.isInteger(p.ans[0])&&Number.isInteger(p.ans[1])&&p.ans[1]>0))bad.push(f.name+' frac');else if(p.why(p.ans)!=='')bad.push(f.name+' why on right')}}
  return bad}
return {PERIODS,hush,gen,parse,selfTest,eqv,red,gcd,valH,valT,frH,all:{volLayers,volHowManyLayers,volFormula,volCube,volStack,volExpr,volCompare,evalOps,wordsToValue,storyExpr,parensWhere,firstStep,shareEqual,divToMixed,betweenWholes,howManyItems,matchDivision,ofASet,fracOfFrac,areaTray,timesWhole,mixedTimesWhole,wholeAreaPan,dUnitWhole,dWholeUnit,dFracFrac,dFracWhole,dMixed,dStory,dBlank,dWhichWay,graphRead,graphChange,graphMost,dataKind,whichGraph}};
})();
if(typeof module!=='undefined')module.exports=FFQ;
/*FFQ-END*/
