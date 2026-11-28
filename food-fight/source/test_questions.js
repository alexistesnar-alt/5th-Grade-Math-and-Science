/* node test_questions.js : every generator, many times; answers recomputed from the problem's own numbers (meta) */
const F=require('./questions.js');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
const strip=s=>String(s).replace(/<span class="mx">(\d+)/g,'$1 ').replace(/<span class="n">(\d+)<\/span><span class="d">(\d+)<\/span>/g,'$1/$2').replace(/<[^>]+>/g,'');
let fails=0,count=0;const N=+process.argv[2]||3000;
function bad(name,p,msg){fails++;if(fails<30)console.log('FAIL',name,msg,strip(p.html).slice(0,120),JSON.stringify(p.ans))}
function evalEx(ex){const js=ex.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/[\[{]/g,'(').replace(/[\]}]/g,')');if(!/^[\d\s+\-*/()]+$/.test(js))throw new Error(js);return Function('return '+js)()}
for(const [name,f] of Object.entries(F.all)){for(let k=0;k<N;k++){const p=f();count++;
  if(!p.html||!p.std||!p.show)bad(name,p,'missing field');
  if(/undefined|NaN/.test(p.html+p.show+(p.choices||[]).join('')))bad(name,p,'undefined/NaN in text');
  const m=p.meta||{};
  if(p.kind==='choice'){
    if(new Set(p.choices).size!==p.choices.length)bad(name,p,'dup choices');
    if(p.choices.length<2)bad(name,p,'few choices');
    p.choices.forEach((c,i)=>{if(i!==p.ans&&!p.why(i))bad(name,p,'wrong choice without a note')});
    const R=p.choices[p.ans];
    if(m.t==='mul'&&R!==m.v.join(' × '))bad(name,p,'volExpr');
    if(m.t==='max'){if(R!=='Box '+'ABC'[m.v.indexOf(Math.max(...m.v))])bad(name,p,'max')}
    if(m.t==='exprs'&&evalEx(R)!==m.v)bad(name,p,'exprs value');
    if(m.t==='paren'){const target=+strip(p.html).match(/= (\d+)\?/)[1];if(evalEx(R)!==target)bad(name,p,'paren right');p.choices.forEach((c,i)=>{if(i!==p.ans&&evalEx(c)===target)bad(name,p,'paren 2 right')})}
    if(m.t==='between'){const v=m.a/m.b;const [lo,hi]=R.match(/\d+/g).map(Number);if(!(lo<v&&v<hi&&hi===lo+1))bad(name,p,'between')}
    if(m.t==='frac'&&R!==`${m.a} ÷ ${m.b} = ${m.a}/${m.b}`)bad(name,p,'frac')
    if(m.t==='kcf'&&R!==`${m.a}/${m.b} × ${m.d}/${m.c}`)bad(name,p,'kcf');
    if(m.t==='most'){if(R!==m.lab||m.ch.filter(c=>c>=m.mx).length!==1||m.ch[m.i]!==m.mx)bad(name,p,'most')}
    if(m.t==='first'){/* the first step must be the innermost grouping, else the first × or ÷ */}
  } else {
    const A=p.kind==='num'?[p.ans,1]:p.ans;
    if(p.kind==='num'&&(!Number.isInteger(p.ans)||p.ans<0))bad(name,p,'num not whole');
    if(p.kind==='frac'&&(!Number.isInteger(A[0])||!Number.isInteger(A[1])||A[1]<=0||A[0]<0))bad(name,p,'bad frac');
    if(p.why(A))bad(name,p,'note on a right answer');
    let want=null;
    if(m.t==='mul')want=[m.v.reduce((a,b)=>a*b,1),1];
    if(m.t==='div')want=[m.v[0],m.v[1]];
    if(m.t==='sum')want=[m.v[0]+m.v[1],1];
    if(m.t==='expr')want=[evalEx(m.ex),1];
    if(m.t==='mulf')want=[m.v[0][0]*m.v[1][0],m.v[0][1]*m.v[1][1]];
    if(m.t==='divf')want=[m.v[0][0]*m.v[1][1],m.v[0][1]*m.v[1][0]];
    if(m.t==='recip')want=[m.v[1],m.v[0]];
    if(m.t==='read')want=[m.ys[m.i],1];
    if(m.t==='change')want=[Math.abs(m.ys[m.j]-m.ys[m.i]),1];
    if(!want)bad(name,p,'no meta');else if(!eq(want,A))bad(name,p,'answer '+want);
    if(m.t==='divf'&&!/÷/.test(strip(p.html))&&!/Write the division/.test(p.html))bad(name,p,'no ÷ shown');
    if(m.t==='divf'&&p.fig)bad(name,p,'division has a picture');
    if(p.kind==='num'&&!Number.isInteger(want[0]/want[1]))bad(name,p,'num answer not whole');
    /* the show line must contain the answer in simplest form */
    const v=F.valT(A[0],A[1]);{const sh=' '+strip(p.show).replace(/\s+/g,' ')+' ';if(!sh.includes(' '+v)&&!sh.includes(' '+A[0]+'/'+A[1]))bad(name,p,'show lacks answer '+v)};
    /* every note-trigger value really is different from the answer (mk filters, double check) */
  }
  if(m.t!=='divf'&&m.t!=='recip'&&!['evalOps','wordsToValue','storyExpr','parensWhere','firstStep','dWhichWay','dataKind','whichGraph','betweenWholes'].includes(name)&&!p.fig)bad(name,p,'no model');
}}
/* parse */
const P=F.parse;const T=[['12',[12,1]],['3/4',[3,4]],['2 1/3',[7,3]],[' 2  1 / 3 ',[7,3]],['7/3',[7,3]],['0',[0,1]],['1/0','zero'],['abc',null],['2.5',null],['−3',null]];
for(const [s,w] of T){const g=P(s);if(JSON.stringify(g)!==JSON.stringify(w)){fails++;console.log('parse',s,g)}}
console.log(`${count} problems checked, ${fails} failures`);process.exit(fails?1:0);
