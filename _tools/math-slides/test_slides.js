const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1366,height:768}});
// serve slide pictures from the local copy
await c.route(/cdn\.jsdelivr\.net.*math-slides\/(.*)$/,r=>{const p=r.request().url().split('@math-slides/math-slides/')[1];const f='/tmp/im/slides/'+p;if(fs.existsSync(f))r.fulfill({path:f});else{console.log('MISSING',p);r.abort()}});
await c.route(/^https?:\/\/(?!127|cdn\.jsdelivr)/,r=>r.abort());
let n=0,bad=0,withs=0;const map=JSON.parse(fs.readFileSync('_tools/math-slides/map.json')).map;
const L=[];for(const u of ['0','1','1a','2','3','4','5','6','7','7a','8'])for(const f of fs.readdirSync('math/unit'+u))if(/lesson-\d+\.html/.test(f))L.push([u,+f.match(/\d+/)[0]]);
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text()))errs.push(m.text());if(m.type()=='warning'&&/self-test/.test(m.text()))errs.push(m.text())});
for(const [u,l] of L){errs.length=0;const r=await p.goto(`http://127.0.0.1:8765/math/unit${u}/lesson-${l}.html`);await p.waitForSelector('.ls-hdr',{timeout:8000}).catch(()=>errs.push('no lesson'));
 const want=((map['math-u'+u]||{})[l]||[]).length;const got=await p.evaluate(()=>({v:document.querySelectorAll('.bx-viewer').length,t:document.querySelectorAll('.bx-tab').length,g:[...document.querySelectorAll('.ls-more-card')].map(a=>a.getAttribute('href')).filter(h=>/arcade/.test(h)),q:(document.querySelectorAll('.ls-jump a').length)}));
 if((want>0)!==(got.v===1)||(want>1&&got.t!==want))errs.push('slides want '+want+' got '+JSON.stringify(got));
 if(got.g.length!==2)errs.push('games '+got.g);for(const h of got.g){if(!fs.existsSync(h.replace('../../','').split('?')[0]))errs.push('no game '+h)}
 if(want){withs++;for(let k=0;k<want;k++){if(want>1)await p.click(`.bx-tab:nth-child(${k+1})`);const ok=await p.waitForFunction(()=>{const i=document.querySelector('.bx-stage img');return i&&i.complete&&i.naturalWidth>900},null,{timeout:5000}).then(()=>1).catch(()=>0);if(!ok)errs.push('pic '+k);const N=await p.$$eval('.bx-thumbs button',x=>x.length);for(let j=1;j<N;j++)await p.click('.bx-next');const e=await p.$eval('.bx-count',x=>x.textContent);if(!e.startsWith('Slide '+N+' of '+N))errs.push('end '+e)}}
 n++;if(errs.length){bad++;console.log(u,l,errs.slice(0,3))}}
console.log(n,'pages',withs,'with slides',bad,'bad');
await p.goto('http://127.0.0.1:8765/math/unit5/lesson-5.html');await p.click('.bx-tab:nth-child(3)');for(let i=0;i<2;i++)await p.click('.bx-next');await p.waitForTimeout(500);await p.$eval('#slides',e=>e.scrollIntoView());await p.screenshot({path:'/tmp/s1.png'});
await p.$eval('#more',e=>e.scrollIntoView());await p.waitForTimeout(300);await p.screenshot({path:'/tmp/s2.png'});
await p.goto('http://127.0.0.1:8765/science/bcs/slides.html');await p.waitForTimeout(1500);console.log(await p.$$eval('.bx-grp',x=>x.map(e=>e.textContent)));
await p.goto('http://127.0.0.1:8765/science/bcs/slides.html?d=im-u5-l9&a=1&b=8');await p.waitForTimeout(800);await p.screenshot({path:'/tmp/s3.png'});
await p.goto('http://127.0.0.1:8765/science/unit4/lesson-10.html');await p.waitForTimeout(800);await p.$eval('#slides',e=>e.scrollIntoView());await p.screenshot({path:'/tmp/s4.png'});
await b.close()})()
