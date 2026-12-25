/* Bondline version 47: structured exam questions (BLSQ).
   A structured question is a long, paper-style question: a stem (context, data, a table or figure) followed by
   parts (a), (b), (c)… that often build on each other. Used in course units, unit quizzes and mock exams.

   Question format (data lives in sq-*.js, keyed by unit id in window.BL_SQ):
     { id, title, only (optional course letters as elsewhere: a A Level, s STPM, p AP, i IB, j JEE, n NEET),
       stem: 'html', fig (optional BL_DIAG figure), parts: [part, …] }
   Part kinds:
     num  { k:'num', q, a: number, tol: relative tolerance (default 0.02), unit, m, why }
     mcq  { k:'mcq', q, o: ['right answer first', …], m, why }
     text { k:'text', q, a: ['accepted', 'answers', '/regex/'], m, why }       short answers: names, formulae, words
     open { k:'open', q, m, ms: [['marking point', 'rule'], …], why }   written answers, marked by sq-mark.js (rules explained there); people can change the ticks
   Any part can have ctx: 'html' (new information shown before it, as in real papers), and m (marks, default 1).
   why is the worked answer, shown after the part is marked. */
(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H={fig:f=>'',onRecord:null};   // app.js fills these in
const LET='abcdefghijklmnop';
const STORE='bondline.sq';

/* ---------- answers ---------- */
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+'};
const SUB={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9'};
function parseNum(s){
  s=String(s||'').trim();if(!s)return null;
  s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,m=>'^'+[...m].map(c=>SUP[c]).join('')).replace(/[−–—]/g,'-').replace(/\s+/g,' ');
  // 1.25 × 10^-3, 1.25x10-3, 1.25*10^(-3), 1.25 x 10 ^ -3
  let m=/^([+-]?\d*\.?\d+)\s*(?:[x×*·]|\s)\s*10\s*\^?\s*\(?\s*([+-]?\d+)\s*\)?/i.exec(s);
  if(m)return parseFloat(m[1])*Math.pow(10,+m[2]);
  m=/^([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/i.exec(s.replace(/(\d),(\d{3})(?!\d)/g,'$1$2'));
  return m?parseFloat(m[1]):null;
}
function numOk(p,v){if(v==null||!isFinite(v))return false;const a=+p.a,t=p.tol!=null?p.tol:0.02;
  if(a===0)return Math.abs(v)<=(p.abs||1e-9);return Math.abs(v-a)<=Math.abs(a)*t+(p.abs||0)}
const norm=s=>String(s||'').toLowerCase().replace(/[₀-₉]/g,c=>SUB[c]).replace(/[⁰-⁹⁻⁺]/g,c=>SUP[c]).replace(/[‘’′]/g,"'").replace(/[−–—]/g,'-')
  .replace(/\b(the|an|a)\b/g,'').replace(/[\s.,;:!?()"]+/g,'');
function textOk(p,s){const n=norm(s);if(!n)return false;return(p.a||[]).some(x=>{x=String(x);
  if(x.length>2&&x[0]==='/'&&x.lastIndexOf('/')>0){const i=x.lastIndexOf('/');try{return new RegExp(x.slice(1,i),x.slice(i+1)||'i').test(String(s))}catch(e){return false}}
  return norm(x)===n})}
const msText=x=>Array.isArray(x)?x[0]:x;
// 1 for each marking point the answer makes, 0 if it isn't there, -1 if the answer seems to say the opposite (sq-mark.js).
// Pro has the full examiner; the free marker looks for key words (sq-kw.js). app.js sets BLSQ.full to say which.
function full(){const f=window.BLSQ&&window.BLSQ.full;return f?!!f():true}
function autoMarks(p,a){const M=window.BLMark;return!M?(p.ms||[]).map(()=>0):full()?M.mark(p.ms||[],a,p.q):M.quick(p.ms||[],p.kw,a,p.q)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* ---------- questions ---------- */
function prep(q){if(q._p)return q;q._p=1;q.parts.forEach(p=>{p.m=p.m||1;if(!p.k)p.k=p.ms?'open':p.o?'mcq':typeof p.a==='number'?'num':'open'});
  q.max=q.parts.reduce((s,p)=>s+p.m,0);return q}
function newState(q){prep(q);return{ans:q.parts.map(()=>''),got:q.parts.map(()=>null),ticks:q.parts.map(()=>null),done:q.parts.map(()=>false),order:q.parts.map(p=>p.k==='mcq'?shuffle(p.o.map((_,i)=>i)):null),cur:0}}
function score(q,st){return st.got.reduce((s,g)=>s+(g||0),0)}
// Marks one part from st.ans. Open parts use the ticked marking points.
function markPart(q,st,i){const p=q.parts[i],a=st.ans[i];
  if(p.k==='num')return st.got[i]=numOk(p,parseNum(a))?p.m:0;
  if(p.k==='mcq')return st.got[i]=String(a)==='0'?p.m:0;
  if(p.k==='text')return st.got[i]=textOk(p,a)?p.m:0;
  if(!st.ticks[i]){const r=autoMarks(p,a);st.ticks[i]=r.map(x=>x>0);(st.opp=st.opp||[])[i]=r.map(x=>x<0);(st.by=st.by||[])[i]=full()?'full':'kw'}
  const t=st.ticks[i];return st.got[i]=Math.min(p.m,t.filter(Boolean).length)}

/* ---------- storage ---------- */
function load(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){return{}}}
function save(o){try{localStorage.setItem(STORE,JSON.stringify(o))}catch(e){}}
function record(q,got){const S=load(),r=S[q.id]||{n:0,b:0};r.n++;r.g=got;r.m=q.max;r.b=Math.max(r.b||0,got/q.max);r.at=Date.now();S[q.id]=r;save(S);if(H.onRecord)try{H.onRecord(q,got)}catch(e){}}
function best(id){const r=load()[id];return r||null}

/* ---------- pieces ---------- */
const rep=q=>`<p class="qr-row"><button class="linkbtn qr-link" type="button" data-qrep="sq|${esc(q.id)}">Report a problem with this question</button></p>`;   // app.js, version 48
const mk=m=>`<span class="sq-mk">[${m}]</span>`;
function stemHTML(q,n){return`<div class="sq-stem">${n!=null?`<span class="sq-qn">${n}</span>`:''}${q.stem||''}${q.fig?H.fig(q.fig):''}</div>`}
function inputHTML(q,st,i,dis){const p=q.parts[i],a=st.ans[i],d=dis?' disabled':'',id=`sq-${q.id}-${i}`;
  if(p.k==='mcq')return`<div class="sq-opts" role="radiogroup">${st.order[i].map(k=>`<label class="sq-opt${String(a)===String(k)?' on':''}${dis&&st.done[i]?(k===0?' right':String(a)===String(k)?' wrong':''):''}"><input type="radio" name="${id}" value="${k}" data-sqin="${i}"${String(a)===String(k)?' checked':''}${d}><span>${p.o[k]}</span></label>`).join('')}</div>`;
  if(p.k==='open')return`<textarea class="sq-ta" rows="${Math.min(8,2+p.m)}" data-sqin="${i}" placeholder="Write your answer as you would in the exam"${d}>${esc(a)}</textarea>`;
  return`<div class="sq-line"><input class="sq-in${p.k==='num'?' num':''}" type="text" inputmode="${p.k==='num'?'decimal':'text'}" autocomplete="off" spellcheck="false" data-sqin="${i}" value="${esc(a)}" placeholder="${p.k==='num'?'Your answer':'Your answer'}"${d}>${p.unit?`<span class="sq-unit">${p.unit}</span>`:''}</div>${p.k==='num'?'<small class="sq-hint">Numbers like 0.0125, 1.25e-2 or 1.25 × 10^-2 all work.</small>':''}`}
function answerOf(p){if(p.k==='num')return`${fmtN(p.a)}${p.unit?' '+p.unit:''}`;if(p.k==='mcq')return p.o[0];if(p.k==='text')return esc(String(p.a[0]).replace(/^\/.*\/\w*$/,''))||'';return''}
function fmtN(x){x=+x;if(x===0)return'0';const a=Math.abs(x);if(a>=1e-3&&a<1e5)return String(+x.toPrecision(4));const e=Math.floor(Math.log10(a)),m=+(x/Math.pow(10,e)).toPrecision(3);return`${m} × 10<sup>${e}</sup>`}
function msHTML(q,st,i,editable){const p=q.parts[i],t=st.ticks[i]||[],o=st.opp&&st.opp[i]||[],own=(p.ms||[]).some(x=>Array.isArray(x)&&x[1]),blank=!String(st.ans[i]||'').trim();
  return`<div class="sq-ms"><b>Mark scheme</b>${editable?` <small>${own&&!blank?'<span class="sq-beta">Beta</span> '+(st.by&&st.by[i]==='kw'?'Ticked by key words.':'Marked by the Pro examiner.')+' It can get marks wrong, so change any tick that looks wrong.':'Tick each point your answer makes.'}</small>`:''}<ul>${(p.ms||[]).map((x,k)=>`<li><label><input type="checkbox" data-sqtick="${i}.${k}"${t[k]?' checked':''}${editable?'':' disabled'}><span>${msText(x)}${o[k]&&!t[k]?'<small class="sq-opp">Check this one: your answer may say the opposite.</small>':''}</span></label></li>`).join('')}</ul>${(p.ms||[]).length>p.m?`<small>Up to ${p.m} mark${p.m>1?'s':''}.</small>`:''}${own&&!blank&&editable&&st.by&&st.by[i]==='kw'?'<p class="sq-pro">The Pro examiner also understands your own wording and spelling slips, and notices when an answer says the opposite. <button type="button" class="linkbtn" data-sqpro>See Pro</button></p>':''}</div>`}
function verdictHTML(q,st,i){const p=q.parts[i],g=st.got[i]||0,ok=g===p.m;
  const cls=ok?'ok':g>0?'part':'bad';
  let v=p.k==='open'?`${g} out of ${p.m} mark${p.m>1?'s':''}.`:ok?'Correct.':`Not quite. The answer is: <b>${answerOf(p)}</b>`;
  if(p.k==='open'&&st.gave&&st.gave[i])v='Here is the mark scheme.';
  return`<div class="sq-fb ${cls}"><p class="sq-v"><span class="sq-score">${g}/${p.m}</span> ${v}</p>${p.k==='open'?msHTML(q,st,i,!st.lock):''}${p.why?`<div class="sq-why">${p.why}</div>`:''}</div>`}

/* ---------- practice: one part at a time, marked as you go ---------- */
function practice(el,q,opt){opt=opt||{};prep(q);const st=opt.state||newState(q);
  const render=()=>{const total=score(q,st),fin=st.done.every(Boolean);
    el.innerHTML=`<div class="sq sq-practice">
      <header class="sq-head"><div class="sq-kick">${esc(opt.kicker||'Structured question')} · ${q.max} marks</div><h2>${esc(q.title)}</h2></header>
      ${stemHTML(q)}
      <ol class="sq-parts">${q.parts.map((p,i)=>i>st.cur?'':`<li class="sq-part${st.done[i]?' done':''}${i===st.cur&&!fin?' cur':''}" data-sqp="${i}">
        ${p.ctx?`<div class="sq-ctx">${p.ctx}</div>`:''}
        <div class="sq-q"><span class="sq-l">(${LET[i]})</span><div>${p.q} ${mk(p.m)}</div></div>
        ${inputHTML(q,st,i,st.done[i])}
        ${st.done[i]?verdictHTML(q,st,i):`<div class="sq-act">${p.k==='open'?`<button class="btn primary small" data-sqgo="mark">Mark my answer</button>`:`<button class="btn primary small" data-sqgo="check">Check</button>`}<button class="linkbtn" data-sqgo="give">Show the answer</button></div>`}
      </li>`).join('')}</ol>
      ${fin?`<div class="sq-end"><p class="sq-total"><b>${total} out of ${q.max} marks</b> ${pctMsg(total/q.max)}</p>${opt.endHTML||''}</div>`:`<p class="sq-left">${q.parts.length-st.cur-1>0?`${q.parts.length-st.cur-1} more part${q.parts.length-st.cur-1>1?'s':''} after this one.`:'Last part.'}</p>`}
      ${rep(q)}
    </div>`;
    wire()};
  const wire=()=>{
    el.querySelectorAll('[data-sqin]').forEach(x=>{const i=+x.dataset.sqin;x.addEventListener(x.type==='radio'?'change':'input',()=>{st.ans[i]=x.value;if(x.type==='radio')el.querySelectorAll(`[name="${x.name}"]`).forEach(r=>r.parentNode.classList.toggle('on',r.checked))});
      if(x.tagName==='INPUT'&&x.type==='text')x.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();act('check')}})});
    el.querySelectorAll('[data-sqgo]').forEach(b=>b.onclick=()=>act(b.dataset.sqgo));
    el.querySelectorAll('[data-sqtick]').forEach(c=>c.onchange=()=>{const[i,k]=c.dataset.sqtick.split('.').map(Number);(st.ticks[i]=st.ticks[i]||[])[k]=c.checked;
      const before=st.got[i];st.got[i]=Math.min(q.parts[i].m,st.ticks[i].filter(Boolean).length);if(before!==st.got[i]){const fb=c.closest('.sq-fb'),sc=fb&&fb.querySelector('.sq-score'),v=fb&&fb.querySelector('.sq-v');
        if(v)v.innerHTML=`<span class="sq-score">${st.got[i]}/${q.parts[i].m}</span> ${st.got[i]} out of ${q.parts[i].m} mark${q.parts[i].m>1?'s':''}.`;if(fb)fb.className='sq-fb '+(st.got[i]===q.parts[i].m?'ok':st.got[i]?'part':'bad');
        const t=el.querySelector('.sq-total b');if(t)t.textContent=`${score(q,st)} out of ${q.max} marks`;if(opt.onChange)opt.onChange(score(q,st),q.max)}})};
  const act=k=>{const i=st.cur;if(st.done[i])return;const p=q.parts[i];
    if(k==='check'&&!String(st.ans[i]).trim()){const x=el.querySelector(`[data-sqp="${i}"] [data-sqin]`);if(x)x.focus();return}
    if(k==='mark'&&!String(st.ans[i]).trim()){const x=el.querySelector(`[data-sqp="${i}"] textarea`);if(x)x.focus();return}
    if(k==='give'){st.gave=st.gave||[];st.gave[i]=true;st.ticks[i]=(p.ms||[]).map(()=>false);st.got[i]=0}else markPart(q,st,i);
    st.done[i]=true;if(i<q.parts.length-1)st.cur=i+1;
    const fin=st.done.every(Boolean);if(fin){record(q,score(q,st));if(opt.onDone)opt.onDone(score(q,st),q.max)}
    render();const nx=el.querySelector(fin?'.sq-end':`[data-sqp="${st.cur}"]`),fb=el.querySelector(`[data-sqp="${i}"] .sq-fb`);
    if(fb&&fb.animate)fb.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
    if(nx)setTimeout(()=>{nx.scrollIntoView({block:'nearest',behavior:'smooth'});const f=!fin&&nx.querySelector('input[type=text],textarea');if(f)f.focus({preventScroll:true})},120)};
  render();return st}
function pctMsg(f){return f>=.9?'Excellent: full-mark territory.':f>=.7?'A strong answer. Check the marking points you missed.':f>=.5?'A pass. Read the worked answers for the parts you dropped.':'Read through the worked answers, then try it again tomorrow.'}

/* ---------- paper: every part on show, nothing marked until hand-in ---------- */
function paper(el,q,st,opt){opt=opt||{};prep(q);
  el.innerHTML=`<div class="sq sq-paper"><header class="sq-head"><div class="sq-kick">${esc(opt.kicker||'Section B · structured question')} · ${q.max} marks</div><h2>${esc(q.title)}</h2></header>${stemHTML(q)}
    <ol class="sq-parts">${q.parts.map((p,i)=>`<li class="sq-part">${p.ctx?`<div class="sq-ctx">${p.ctx}</div>`:''}<div class="sq-q"><span class="sq-l">(${LET[i]})</span><div>${p.q} ${mk(p.m)}</div></div>${inputHTML(q,st,i,false)}</li>`).join('')}</ol></div>`;
  el.querySelectorAll('[data-sqin]').forEach(x=>{const i=+x.dataset.sqin;x.addEventListener(x.type==='radio'?'change':'input',()=>{st.ans[i]=x.value;if(x.type==='radio')el.querySelectorAll(`[name="${x.name}"]`).forEach(r=>r.parentNode.classList.toggle('on',r.checked));if(opt.onChange)opt.onChange()})})}
function answered(q,st){return st.ans.filter(a=>String(a).trim()).length}

/* ---------- marking: after hand-in ---------- */
function markAll(q,st){prep(q);q.parts.forEach((p,i)=>{if(st.done[i])return;markPart(q,st,i);st.done[i]=true});return score(q,st)}
function markView(el,q,st,opt){opt=opt||{};prep(q);
  const render=()=>{el.innerHTML=`<div class="sq sq-mark"><header class="sq-head"><div class="sq-kick">${esc(opt.kicker||'Structured question')} · <b class="sq-tot">${score(q,st)}/${q.max}</b> marks</div><h2>${esc(q.title)}</h2></header>${stemHTML(q)}
    <ol class="sq-parts">${q.parts.map((p,i)=>`<li class="sq-part done">${p.ctx?`<div class="sq-ctx">${p.ctx}</div>`:''}<div class="sq-q"><span class="sq-l">(${LET[i]})</span><div>${p.q} ${mk(p.m)}</div></div>
      ${p.k==='mcq'?inputHTML(q,st,i,true):`<div class="sq-mine"><small>Your answer</small><div>${String(st.ans[i]).trim()?esc(st.ans[i]).replace(/\n/g,'<br>'):'<i>No answer</i>'}${p.unit&&String(st.ans[i]).trim()?' '+p.unit:''}</div></div>`}
      ${verdictHTML(q,st,i)}</li>`).join('')}</ol>${rep(q)}</div>`;
    el.querySelectorAll('[data-sqtick]').forEach(c=>c.onchange=()=>{const[i,k]=c.dataset.sqtick.split('.').map(Number);(st.ticks[i]=st.ticks[i]||[])[k]=c.checked;st.got[i]=Math.min(q.parts[i].m,st.ticks[i].filter(Boolean).length);render();if(opt.onChange)opt.onChange(score(q,st),q.max)})};
  render()}

/* ---------- the questions for a unit ---------- */
// Course letters: icho has its own units; the shared units use a s p i j n.
const LTR={cie:'a',stpm:'s',ap:'p',ib:'i',jee:'j',neet:'n'};
function fits(q,course){if(!q.only||course==='icho')return true;const l=LTR[course];return!l||q.only.includes(l)}
// Older exam-style questions (u.xp, written as [question, mark scheme, marks]) become self-marked structured questions.
function fromXp(u,x,k){const nvt=x.fmt==='nvt';
  return{id:`xp-${u.id}-${k}`,title:x.title,only:x.only,stem:x.stem||'',legacy:1,fmt:x.fmt,parts:x.parts.map(([q,a,m])=>{
    if(nvt){const n=intOf(a);if(n!=null)return{k:'num',q,a:n,tol:0,abs:0,m:4,why:a}}
    const pts=String(a).split(/\[(\d)\]/);const ms=[];for(let j=0;j<pts.length-1;j+=2){const t=pts[j].replace(/^[\s.;,]+/,'').trim();const n=+pts[j+1];if(t)for(let r=0;r<n;r++)ms.push(r?t+' (second mark)':t)}
    return{k:'open',q,m:m||Math.max(1,ms.length),ms:ms.length?ms:[a],why:''}})}}
function intOf(a){a=String(a).replace(/−/g,'-');let m=/answer is\s*(-?\d+)/i.exec(a)||/^\s*(-?\d+)\s*(?:\(|\.|$)/.exec(a);return m?+m[1]:null}
// A part can have its own only, so a course sees the question without the parts its syllabus leaves out.
function cut(q,course){if(!q.parts.some(p=>p.only))return q;const parts=q.parts.filter(p=>fits(p,course));return parts.length===q.parts.length?q:Object.assign({},q,{_p:0,parts})}
function forUnit(u,course){const S=window.BL_SQ||{},own=(S[u.id]||[]).filter(q=>fits(q,course)).map(q=>cut(q,course));
  const xp=(u.xp||[]).map((x,k)=>fromXp(u,x,k)).filter(q=>fits(q,course));own.forEach(prep);xp.forEach(prep);return own.concat(xp)}
function newOnly(u,course){return((window.BL_SQ||{})[u.id]||[]).filter(q=>fits(q,course)).map(q=>prep(cut(q,course)))}

window.BLSQ={H,practice,paper,markView,markAll,newState,score,answered,forUnit,newOnly,best,load,prep,parseNum,numOk,textOk,fmtN};

/* ---------- styles ---------- */
const css=`
.sq{font-size:15.5px;line-height:1.55}
.sq-head h2{margin:2px 0 10px;font-size:22px}
.sq-kick{font:600 12.5px/1.3 var(--font-ui,system-ui);color:var(--curl,#c2410c);text-transform:uppercase;letter-spacing:.04em}
.sq-stem{position:relative;padding:14px 16px;border:1px solid var(--line,#dfe3ea);border-left:4px solid var(--accent,#2563eb);border-radius:12px;background:var(--paper,#fff);margin:6px 0 14px}
.sq-stem p:first-child{margin-top:0}.sq-stem p:last-child{margin-bottom:0}
.sq-stem .nm-tablewrap{margin:10px 0}
.sq-qn{position:absolute;left:-2px;top:-12px;background:var(--accent,#2563eb);color:#fff;font:700 12px/1 var(--font-ui,system-ui);padding:5px 8px;border-radius:999px}
.sq-parts{list-style:none;padding:0;margin:0;counter-reset:none}
.sq-part{padding:12px 0 14px;border-top:1px dashed var(--line,#dfe3ea)}
.sq-part.cur{animation:sqIn .32s ease-out}
@keyframes sqIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.sq-ctx{padding:10px 14px;border-radius:10px;background:color-mix(in srgb,var(--accent,#2563eb) 7%,transparent);margin:0 0 10px}
.sq-ctx p{margin:4px 0}
.sq-q{display:flex;gap:10px;align-items:flex-start;margin-bottom:8px}
.sq-l{font:700 14px/1.6 var(--font-ui,system-ui);color:var(--accent,#2563eb);min-width:24px}
.sq-mk{color:var(--muted,#5a6878);font:600 13px var(--font-ui,system-ui);white-space:nowrap}
.sq-line{display:flex;align-items:center;gap:8px;margin-left:34px}
.sq-in{font:inherit;padding:9px 12px;border:1.5px solid var(--line,#cfd6e0);border-radius:10px;background:var(--surface,#fff);color:inherit;min-width:0;width:min(340px,100%)}
.sq-in.num{width:min(220px,100%);font-variant-numeric:tabular-nums}
.sq-in:focus,.sq-ta:focus{outline:none;border-color:var(--accent,#2563eb);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent,#2563eb) 18%,transparent)}
.sq-unit{color:var(--muted,#5a6878);font-weight:600}
.sq-hint{display:block;margin:4px 0 0 34px;color:var(--muted,#5a6878);font-size:12.5px}
.sq-ta{display:block;width:calc(100% - 34px);margin-left:34px;font:inherit;padding:10px 12px;border:1.5px solid var(--line,#cfd6e0);border-radius:10px;background:var(--surface,#fff);color:inherit;resize:vertical;box-sizing:border-box}
.sq-opts{display:grid;gap:6px;margin-left:34px}
.sq-opt{display:flex;gap:10px;align-items:flex-start;padding:8px 12px;border:1.5px solid var(--line,#dfe3ea);border-radius:10px;cursor:pointer;background:var(--surface,#fff)}
.sq-opt input{margin-top:4px;accent-color:var(--accent,#2563eb)}
.sq-opt.on{border-color:var(--accent,#2563eb)}
.sq-opt.right{border-color:#16a34a;background:color-mix(in srgb,#16a34a 9%,transparent)}
.sq-opt.wrong{border-color:#dc2626;background:color-mix(in srgb,#dc2626 8%,transparent)}
.sq-act{display:flex;gap:12px;align-items:center;margin:10px 0 0 34px}
.sq-fb{margin:10px 0 0 34px;padding:10px 14px;border-radius:12px;border:1px solid var(--line,#dfe3ea);background:var(--paper,#fff)}
.sq-fb.ok{border-color:color-mix(in srgb,#16a34a 45%,transparent);background:color-mix(in srgb,#16a34a 6%,var(--paper,#fff))}
.sq-fb.part{border-color:color-mix(in srgb,#d97706 45%,transparent);background:color-mix(in srgb,#d97706 6%,var(--paper,#fff))}
.sq-fb.bad{border-color:color-mix(in srgb,#dc2626 40%,transparent);background:color-mix(in srgb,#dc2626 5%,var(--paper,#fff))}
.sq-v{margin:0 0 6px;font-weight:600}
.sq-score{display:inline-block;min-width:38px;text-align:center;font:700 12.5px/1.6 var(--font-ui,system-ui);padding:0 7px;border-radius:999px;background:var(--ink,#1f2937);color:var(--paper,#fff);margin-right:4px}
.sq-why{font-size:14.5px}.sq-why p{margin:6px 0}
.sq-ms{margin:6px 0 8px;font-size:14.5px}.sq-ms ul{list-style:none;padding:0;margin:6px 0}.sq-ms li{margin:4px 0}
.sq-ms label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}.sq-ms input{margin-top:4px;accent-color:#16a34a}
.sq-beta{display:inline-block;padding:1px 7px;border:1px solid currentColor;border-radius:99px;font-size:11.5px;font-weight:600;line-height:1.5}
.sq-ms .sq-pro{margin:8px 0 0;font-size:13.5px;color:var(--muted,#5a6878)}
.sq-ms .sq-opp{display:block;color:var(--bad,#c2410c)}.sq-ms small{color:var(--muted,#5a6878);font-weight:400}
.sq-mine{margin-left:34px;padding:8px 12px;border-radius:10px;background:var(--surface,#f7f8fa);border:1px solid var(--line,#dfe3ea)}
.sq-mine small{display:block;color:var(--muted,#5a6878);font:600 12px var(--font-ui,system-ui);margin-bottom:2px}
.sq-left{color:var(--muted,#5a6878);font-size:13.5px;margin:4px 0 0}
.sq-end{margin-top:14px;padding:14px 16px;border-radius:14px;background:color-mix(in srgb,var(--accent,#2563eb) 7%,var(--paper,#fff));border:1px solid color-mix(in srgb,var(--accent,#2563eb) 25%,transparent)}
.sq-total{margin:0 0 8px}
.sq-list{display:grid;gap:10px;margin:10px 0}
.sq-card{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:12px 16px;border:1px solid var(--line,#dfe3ea);border-radius:14px;background:var(--paper,#fff)}
.sq-card b{display:block}.sq-card small{color:var(--muted,#5a6878)}
.sq-best{font:700 12.5px var(--font-ui,system-ui);padding:3px 8px;border-radius:999px;background:color-mix(in srgb,#16a34a 12%,transparent);color:#15803d;white-space:nowrap}
.sq-sec{margin:22px 0 6px;font:700 13px var(--font-ui,system-ui);text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#5a6878)}
@media (max-width:640px){.sq-line,.sq-hint,.sq-act,.sq-fb,.sq-opts,.sq-mine{margin-left:0}.sq-ta{margin-left:0;width:100%}}
@media (prefers-reduced-motion:reduce){.sq-part.cur{animation:none}}
`;
const s=document.createElement('style');s.id='sq-css';s.textContent=css;(document.head||document.documentElement).appendChild(s);
})();
