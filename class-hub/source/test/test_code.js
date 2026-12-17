/* node class-hub/source/test/test_code.js : runs Code.gs on a fake Google Sheet. Made-up names only. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const HUB=path.join(__dirname,'..','..');const src=fs.readFileSync(path.join(HUB,'Code.gs'),'utf8');
function chain(o){return new Proxy(o,{get:(t,k)=>k in t?t[k]:(()=>chain(t))})}
function Sheet(name){const d=[];let sh;sh=chain({name,d,getLastRow:()=>d.length,appendRow:r=>{d.push(r.slice());return sh},clear:()=>{d.length=0;return sh},
  getRange:(r,c,nr,nc)=>{if(typeof r==='string')return chain({});nr=nr||1;nc=nc||1;let P;return P=chain({
    getValues:()=>{const o=[];for(let i=0;i<nr;i++){const row=[];for(let j=0;j<nc;j++)row.push(((d[r-1+i]||[])[c-1+j])??'');o.push(row)}return o},
    setValues:v=>{v.forEach((row,i)=>{d[r-1+i]=d[r-1+i]||[];row.forEach((x,j)=>d[r-1+i][c-1+j]=x)});return P}})}});return sh}
const sheets={};const book=chain({getSheetByName:n=>sheets[n]||null,insertSheet:n=>(sheets[n]=Sheet(n)),getId:()=>'X',getSheets:()=>Object.values(sheets),deleteSheet:()=>{}});
let cache={};const props={};
const ctx={SpreadsheetApp:{openById:()=>book,getActiveSpreadsheet:()=>book},
  PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]||null,setProperty:(k,v)=>{props[k]=v}})},
  CacheService:{getScriptCache:()=>({get:k=>cache[k]||null,put:(k,v)=>{cache[k]=v},remove:k=>{delete cache[k]}})},
  LockService:{getScriptLock:()=>({waitLock:()=>{},releaseLock:()=>{}})},
  ScriptApp:{getService:()=>({getUrl:()=>'https://script.google.com/a/macros/bcsemail.org/s/ABC/exec'})},
  HtmlService:{XFrameOptionsMode:{DEFAULT:1},createHtmlOutputFromFile:n=>({getContent:()=>fs.readFileSync(path.join(HUB,n+'.html'),'utf8')}),
    createHtmlOutput:h=>{const o={h,setTitle(t){o.t=t;return o},addMetaTag(){return o},setXFrameOptionsMode(){return o}};return o}},
  Logger:{log:x=>ctx._log=x},console};
vm.createContext(ctx);vm.runInContext(src,ctx);let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}};
vm.runInContext('setup()',ctx);
ok(sheets['Roster']&&sheets['Plays']&&sheets['Hide from ticker']&&sheets['Read Me'],'setup makes tabs');
// pages
for(const [p,t] of [['home',"Ms. Tesnar's Math Review Arcade"],['foodfight','Cafeteria Food Fight'],['squeaky','Squeaky Cheeks'],['mansion','Squeaky Cheeks: The Mansion'],['ripples','Ripples · Reset Room'],['music','Chill Music'],['nope',"Ms. Tesnar's Math Review Arcade"]]){
  const o=ctx.doGet({parameter:{p}});ok(o.t===t,'title '+p);ok(!o.h.includes('%%APP_URL%%'),'url replaced '+p);ok(o.h.includes('https://script.google.com/macros/s/ABC/exec'),'plain /macros/ url '+p)}
// nothing shows with an empty roster
const R=()=>{vm.runInContext('ROSTER_=null',ctx);cache={}};
ok(ctx.logPlay({name:'Pat Rivera',game:'Cafeteria Food Fight',minutes:3,rounds:1,right:9,tries:10}).ok,'logPlay');
R();let d=ctx.getTopStudents();ok(!d.week.time.length,'empty roster = no names');
// roster
sheets['Roster'].d.push(['Pat Rivera','',''],['Sam Lee','Sammy','sam l'],['Alex Kim','',''],['Maya Brook','Maya B',''],['Maya Tran','Maya T','']);R();
ok(ctx.logPlay({name:'sam l',game:'Squeaky Cheeks',minutes:12,rounds:2,right:20,tries:22}).ok,'alias');
ctx.logPlay({name:'Fake Kid',game:'Squeaky Cheeks',minutes:15,rounds:5,right:1,tries:1});
ctx.logPlay({name:'Alex Kim',game:'Hacked Game',minutes:15,rounds:5});
ok(!sheets['Plays'].d.some(r=>r[3]==='Hacked Game'),'unknown game refused');
ctx.logPlay({name:'Alex Kim',game:'Cafeteria Food Fight',minutes:999,rounds:99,right:5,tries:5});
ok(sheets['Plays'].d.slice(-1)[0][4]===15&&sheets['Plays'].d.slice(-1)[0][5]===5,'per-send caps 15 min / 5 rounds');
for(let i=0;i<6;i++)ctx.logPlay({name:'Maya Brook',game:'Cafeteria Food Fight',minutes:15,rounds:5});   // 90 min, 30 rounds in one day
sheets['Plays'].d.push([new Date(2020,0,1),'Pat Rivera','Pat Rivera','Cafeteria Food Fight',15,5,1,1]);   // old year: ignored
R();d=ctx.getTopStudents();console.log(JSON.stringify(d.week));
const mb=d.week.time.find(x=>x.name==='Maya B');ok(mb&&mb.v===60,'60 min a day cap');ok(d.week.done.find(x=>x.name==='Maya B').v===20,'20 rounds a day cap');
ok(d.week.time.some(x=>x.name==='Sammy'&&x.v===12),'Show as used');ok(d.week.time.some(x=>x.name==='Pat'&&x.v===3),'first name only; old year ignored');
ok(!JSON.stringify(d).match(/Rivera|Lee|Kim|Brook|Tran|Fake/),'no last names, no off-roster names');
sheets['Hide from ticker'].d.push(['Sam Lee']);R();d=ctx.getTopStudents();ok(!JSON.stringify(d).includes('Sammy'),'hide list');
ctx.checkTopStudents();ok(String(ctx._log).includes('"ok":true'),'checkTopStudents logs');
// The Mansion is accepted as its own game
ok(ctx.logPlay({name:'Pat Rivera',game:'Squeaky Cheeks: The Mansion',minutes:3,rounds:1,right:5,tries:6}).ok,'logPlay mansion');
ok(!ctx.logPlay({name:'Pat Rivera',game:'Some Other Game',minutes:3,rounds:1,right:5,tries:6}).ok,'unknown game refused');
console.log(fail?fail+' failures':'all Code.gs tests passed');process.exit(fail?1:0);
