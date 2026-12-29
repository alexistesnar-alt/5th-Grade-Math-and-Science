/* © 2026 Alexis Tesnar. All rights reserved.
   CLASS ARCADE TRACKER (used inside the games). It counts the same things as the website's Top Students line:
   ACTIVE minutes (the tab is showing and the student touched something in the last 90 seconds) and ROUNDS finished
   (a lunch period or a room cleared). Every 3 active minutes, after each round, and when the tab is hidden, it sends
   {name, game, minutes, rounds, right, tries} to the teacher's Google Sheet with google.script.run.
   The name is typed once (first and last) and kept on this laptop. Only first names ever come back to the website. */
const TC=(function(){
  const GS=(()=>{try{return !!(window.google&&google.script&&google.script.run)}catch(e){return false}})();
  const KEY='tc-name';let mem='',game='',secs=0,rounds=0,right=0,tries=0,last=Date.now(),sending=false;
  const getName=()=>{try{return localStorage.getItem(KEY)||mem}catch(e){return mem}};
  const setName=v=>{mem=v;try{localStorage.setItem(KEY,v)}catch(e){}};
  const tidy=s=>String(s||'').replace(/[^A-Za-z' \-]/g,'').replace(/\s+/g,' ').trim().slice(0,40);
  const ok2=s=>s.split(' ').filter(w=>w.length>=2).length>=2;
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  ['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{last=Date.now()},true));
  setInterval(()=>{if(!document.hidden&&Date.now()-last<90000)secs++;if(secs>=180)send()},1000);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)send()});
  addEventListener('pagehide',send);
  function send(){
    if(!GS||sending||!game)return;const n=getName();if(!n)return;
    const m=Math.round(secs/6)/10;if(m<0.1&&!rounds&&!tries)return;
    const d={name:n,game,minutes:m,rounds,right,tries};secs=0;rounds=0;right=0;tries=0;sending=true;
    const back=()=>{sending=false;secs+=Math.round(d.minutes*60);rounds+=d.rounds;right+=d.right;tries+=d.tries};
    try{google.script.run.withSuccessHandler(()=>{sending=false}).withFailureHandler(back).logPlay(d)}catch(e){back()}
  }
  function bar(){
    let b=document.getElementById('tc-bar');
    if(!b){const st=document.createElement('style');st.textContent=
      '#tc-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:6px 12px;background:#141c33;color:#fff;font:500 14px/1.3 Inter,"Segoe UI",Arial,sans-serif;border-bottom:2px solid #FFC107;position:relative;z-index:2147483000}'+
      '#tc-bar a{color:#FFC107;font-weight:700;text-decoration:none}#tc-bar a:hover{text-decoration:underline}'+
      '#tc-bar input{font:500 14px Inter,"Segoe UI",Arial,sans-serif;padding:4px 8px;border-radius:6px;border:2px solid #FFC107;width:190px;max-width:100%}'+
      '#tc-bar button{font:700 13px Inter,"Segoe UI",Arial,sans-serif;background:#FFC107;color:#1E2D4F;border:0;border-radius:6px;padding:5px 10px;cursor:pointer}'+
      '#tc-bar .tc-sp{flex:1}#tc-bar .tc-msg{color:#ffd56b}';
      document.head.appendChild(st);b=document.createElement('div');b.id='tc-bar';document.body.insertBefore(b,document.body.firstChild)}
    const n=getName();
    if(n){b.innerHTML=`<a href="%%APP_URL%%" target="_top">← Math Review Arcade</a><span class="tc-sp"></span><span>Playing as <b>${esc(n.split(' ')[0])}</b></span><button type="button" id="tc-chg">Not you?</button>`;
      b.querySelector('#tc-chg').onclick=()=>{setName('');bar()}}
    else{b.innerHTML=`<a href="%%APP_URL%%" target="_top">← Math Review Arcade</a><span class="tc-sp"></span><label for="tc-in">Type your first and last name so your time counts:</label><input id="tc-in" autocomplete="off" maxlength="40" placeholder="First Last"><button type="button" id="tc-save">Save</button><span class="tc-msg" id="tc-msg"></span>`;
      const go=()=>{const v=tidy(b.querySelector('#tc-in').value);if(!ok2(v)){b.querySelector('#tc-msg').textContent='Type your first AND last name.';return}setName(v);bar()};
      b.querySelector('#tc-save').onclick=go;b.querySelector('#tc-in').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();go()}})   /* keys typed here never reach the game (T = toot in Squeaky Cheeks) */}
  }
  return {start(g){game=g;if(document.body)bar();else addEventListener('DOMContentLoaded',bar)},answer(ok){tries++;if(ok)right++},round(){rounds++;send()},send,getName,setName,tidy,ok2,on:GS,_state:()=>({secs,rounds,right,tries,game})};
})();
