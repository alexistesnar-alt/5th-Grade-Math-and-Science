/* A miss never shows the answer. Server on 8765 in the repo root: NODE_PATH=$(npm root -g) node squeaky-cheeks-class-cup/source/t_wrong.js */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1100,height:800}});const er=[];pg.on('pageerror',e=>er.push(e.message));
await pg.goto('http://127.0.0.1:8765/squeaky-cheeks-class-cup/index.html?debug');await pg.waitForTimeout(500);let shown=0,n=0,pos=[];
for(const room of [1,3,5,6]){await pg.evaluate(r=>{document.querySelector('#bRooms').click();document.querySelector(`.rm[data-r="${r}"]`).click();document.querySelector('#bStart').click()},room);
 for(let q=0;q<2;q++){let k0;for(let m=1;m<=3;m++){const p=await pg.evaluate(()=>{const p=__Q();return{key:p.key,kind:p.kind,ans:p.ans,n:p.choices&&p.choices.length}});if(m>1&&p.key!==k0)er.push('changed');k0=p.key;
   if(p.kind==='choice'){const o=await pg.$$eval('#answer .ch',x=>x.map(y=>+y.dataset.i));pos.push(o.indexOf(p.ans));await pg.keyboard.press(String(o.findIndex(i=>i!==p.ans)+1))}else if(p.kind==='num'){await pg.fill('#a0','997');await pg.press('#a0','Enter')}else{await pg.fill('#an','97');await pg.fill('#ad','5');await pg.press('#ad','Enter')}
   n++;if(await pg.$('#answer .yes'))shown++;const f=await pg.innerText('#fb');if(q===0)console.log(room,m,p.key,f.replace(/\n/g,' | '));if(room===5&&m===1&&q===0)await pg.screenshot({path:'shot_wrong.png'});
   await pg.waitForFunction(()=>{const x=document.querySelector('#answer input,#answer .ch');return x&&!x.disabled},null,{timeout:20000})}
  const k=await pg.evaluate(()=>__Q().key);if(k===k0)er.push('not new')}}
console.log('CC',n,'shown',shown,'pos',pos.join(''),er);
// right answers still work
for(let i=0;i<4;i++){const s=await pg.$eval('#prob',e=>e.dataset.seq);await pg.evaluate(()=>{const p=__Q();if(p.kind==='choice')__submit(p.ans);else if(p.kind==='num'){document.querySelector('#a0').value=p.ans;__submit()}else{document.querySelector('#an').value=p.ans[0];document.querySelector('#ad').value=p.ans[1];__submit()}});await pg.waitForTimeout(900);if(!(await pg.isHidden('#bonus')))await pg.keyboard.press('Escape');await pg.waitForTimeout(500);if(s===await pg.$eval('#prob',e=>e.dataset.seq))er.push('right stuck')}
console.log(er.length?er:'right ok');await b.close()})()
