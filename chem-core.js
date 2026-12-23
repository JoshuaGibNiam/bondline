/* Bondline chemistry core: SMILES and name parsing, structure naming, spectra prediction and structure drawing,
   copied from app.js by tools/build-chem-core.mjs. Do not edit by hand: change app.js or tools/chem-core-api.js and rebuild. */
(function(){'use strict';
const W=720, L=30, FS=13, LS_KEY='bondline.notes.v1';
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=n=>Math.round(n*100)/100;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const angDiff=(a,b)=>{let x=Math.abs(a-b)%(2*Math.PI);return x>Math.PI?2*Math.PI-x:x};
function toward(a,b,r){const l=dist(a,b)||1;return{x:a.x+(b.x-a.x)/l*r,y:a.y+(b.y-a.y)/l*r}}
function qpt(s,c,t,u){const v=1-u;return{x:v*v*s.x+2*v*u*c.x+u*u*t.x,y:v*v*s.y+2*v*u*c.y+u*u*t.y}}
function chemSegs(s){
  const out=[];const push=(t,k)=>{const l=out[out.length-1];if(l&&l.k===k)l.t+=t;else out.push({t,k})};
  for(let i=0;i<s.length;i++){
    const ch=s[i],prev=s[i-1],next=s[i+1];
    if(/\d/.test(ch)&&prev&&/[A-Za-z\)\]]/.test(prev)&&(out.length&&out[out.length-1].k!=='sup')){push(ch,'sub');continue}
    if(/\d/.test(ch)&&out.length&&out[out.length-1].k==='sub'&&/\d/.test(prev)){push(ch,'sub');continue}
    if(/[+\-−]/.test(ch)&&prev&&/[A-Za-z0-9\)\]]/.test(prev)&&(next===undefined||/[\s,;\)]/.test(next))){push(ch==='-'?'−':ch,'sup');continue}
    push(ch,'');
  }
  return out;
}
function segsSVG(segs,fs){let o='',cur=0;for(const g of segs){const tg=g.k==='sub'?fs*.3:g.k==='sup'?-fs*.42:0;const dy=tg-cur;cur=tg;o+=`<tspan${dy?` dy="${f(dy)}"`:''}${g.k?` style="font-size:${f(fs*.72)}px"`:''}>${esc(g.t)}</tspan>`}return o}
function textW(t,fs){let w=0;for(const g of chemSegs(t||''))for(const c of g.t){const k=g.k?.72:1;w+=fs*k*(/[A-Z]/.test(c)?(c==='I'?.3:/[MW]/.test(c)?.82:.67):/[a-z]/.test(c)?(/[ilj]/.test(c)?.24:/[mw]/.test(c)?.78:.52):/\d/.test(c)?.56:c===' '?.28:.55)}return w}
const VAL={C:4,Si:4,N:3,P:3,B:3,O:2,S:2,F:1,Cl:1,Br:1,I:1,H:1};
function emptyScheme(h=240){return{h,atoms:[],bonds:[],arrows:[],curls:[],texts:[]}}
function cleanScheme(d){const num=v=>Number.isFinite(+v)?Math.max(-5000,Math.min(5000,+v)):0,str=(v,n)=>String(v==null?'':v).slice(0,n),ids=new Set();
  d.atoms=(Array.isArray(d.atoms)?d.atoms:[]).slice(0,2000).filter(a=>a&&a.id!=null).map(a=>{const o={id:str(a.id,40),x:num(a.x),y:num(a.y),el:str(a.el||'C',16).replace(/[<>"&]/g,'')||'C'};if(a.charge)o.charge=Math.max(-4,Math.min(4,Math.round(+a.charge)||0));if(a.lp)o.lp=Math.max(0,Math.min(3,Math.round(+a.lp)||0));if(a.rad)o.rad=Math.max(0,Math.min(2,Math.round(+a.rad)||0));if(a.show)o.show=true;ids.add(o.id);return o});
  d.bonds=(Array.isArray(d.bonds)?d.bonds:[]).slice(0,4000).filter(b=>b&&ids.has(String(b.a))&&ids.has(String(b.b))).map(b=>{const o={id:str(b.id,40),a:String(b.a),b:String(b.b),order:[1,2,3].includes(+b.order)?+b.order:1};if(b.stereo==='wedge'||b.stereo==='hash')o.stereo=b.stereo;return o});
  d.texts=(Array.isArray(d.texts)?d.texts:[]).slice(0,500).map(t=>({id:str(t.id,40),x:num(t.x),y:num(t.y),text:str(t.text,300)}));
  d.arrows=(Array.isArray(d.arrows)?d.arrows:[]).slice(0,200).map(a=>({id:str(a.id,40),kind:['arr','eq','res','retro'].includes(a.kind)?a.kind:'arr',x1:num(a.x1),y1:num(a.y1),x2:num(a.x2),y2:num(a.y2),above:str(a.above,200),below:str(a.below,200)}));
  d.curls=(Array.isArray(d.curls)?d.curls:[]).slice(0,300).filter(c=>c&&c.from&&c.to);
  if(Array.isArray(d.inks)&&d.inks.length)d.inks=d.inks.slice(0,300).filter(q=>q&&Array.isArray(q.p)&&q.p.length>3).map(q=>({id:str(q.id,40),p:q.p.slice(0,1600).map(num)}));else delete d.inks;
  return d}
function normScheme(d){d=cleanScheme(d||{});d.h=Math.max(120,Math.min(1200,+d.h||240));for(const k of['atoms','bonds','arrows','curls','texts'])if(!Array.isArray(d[k]))d[k]=[];return d}
const getAtom=(d,id)=>d.atoms.find(a=>a.id===id);
const bondsOf=(d,id)=>d.bonds.filter(b=>b.a===id||b.b===id);
const other=(b,id)=>b.a===id?b.b:b.a;
const nbrs=(d,id)=>bondsOf(d,id).map(b=>getAtom(d,other(b,id))).filter(Boolean);
const findBond=(d,a,b)=>d.bonds.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));
function addAtom(d,x,y,el='C'){const a={id:uid(),x:f(x),y:f(y),el};d.atoms.push(a);return a}
function addBond(d,a,b,order=1,stereo=null){if(!a||!b||a.id===b.id)return null;let bd=findBond(d,a.id,b.id);if(bd)return bd;bd={id:uid(),a:a.id,b:b.id,order};if(stereo)bd.stereo=stereo;d.bonds.push(bd);return bd}
function blocked(d,a,ang){const p={x:a.x+L*Math.cos(ang),y:a.y+L*Math.sin(ang)};return d.atoms.some(o=>o.id!==a.id&&dist(o,p)<10)}
function bestAngle(d,a){
  const nb=nbrs(d,a.id);
  if(!nb.length)return -Math.PI/6;
  if(nb.length===1){
    const n=nb[0],th=Math.atan2(a.y-n.y,a.x-n.x),vy=a.y-n.y,c1=th+Math.PI/3,c2=th-Math.PI/3;
    const pick=Math.abs(vy)<.5?(Math.sin(c1)<0?c1:c2):(Math.sign(Math.sin(c1))!==Math.sign(vy)?c1:c2);
    const alt=pick===c1?c2:c1;
    if(!blocked(d,a,pick))return pick;if(!blocked(d,a,alt))return alt;return pick;
  }
  const occ=nb.map(n=>Math.atan2(n.y-a.y,n.x-a.x));let best=0,sc=-9;
  for(let k=0;k<12;k++){const ang=k*Math.PI/6;let m=Math.min(...occ.map(o=>angDiff(o,ang)));if(blocked(d,a,ang))m-=1;if(m>sc+1e-6){sc=m;best=ang}}
  return best;
}
function fragment(d,id){const seen=new Set([id]),st=[id];while(st.length){const x=st.pop();for(const b of bondsOf(d,x)){const o=other(b,x);if(!seen.has(o)){seen.add(o);st.push(o)}}}return seen}
function anchorPos(d,an){if(an.kind==='atom'){const a=getAtom(d,an.id);return a?{x:a.x,y:a.y}:null}if(an.kind==='bond'){const b=d.bonds.find(x=>x.id===an.id);if(!b)return null;const A=getAtom(d,b.a),B=getAtom(d,b.b);if(!A||!B)return null;return{x:(A.x+B.x)/2,y:(A.y+B.y)/2}}return{x:an.x,y:an.y}}
function curlGeom(d,c){
  const s0=anchorPos(d,c.from),t0=anchorPos(d,c.to);if(!s0||!t0)return null;
  const dx=t0.x-s0.x,dy=t0.y-s0.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,off=(c.bend??.4)*Math.max(len,36);
  const cp={x:(s0.x+t0.x)/2+nx*off,y:(s0.y+t0.y)/2+ny*off};
  return{s:toward(s0,cp,c.from.kind==='atom'?8:3),t:toward(t0,cp,c.to.kind==='atom'?9:c.to.kind==='bond'?4:0),c:cp,len,nx,ny,m:{x:(s0.x+t0.x)/2,y:(s0.y+t0.y)/2}};
}
function hCount(a,bsum){
  let v=VAL[a.el];if(v==null)return 0;const c=a.charge||0;
  if(a.el==='C'||a.el==='Si')v=c?3:4;else if(a.el==='B')v=c===-1?4:c===1?2:3;
  else if(['N','O','S','P'].includes(a.el))v=v+c;else v=v-Math.abs(c);
  return Math.max(0,v-bsum-(a.rad||0));
}
function labelInfo(a,bonds,amap){
  const nb=bonds.map(b=>amap[other(b,a.id)]).filter(Boolean);
  if(a.el==='C'&&nb.length&&!a.show)return null;
  const bsum=bonds.reduce((s,b)=>s+(b.order||1),0),h=hCount(a,bsum);
  let toks=a.el.match(/[A-Z][a-z]?\d*|[a-z]+\d*|\d+|./g)||[a.el];
  if(/^(Boc|Cbz|Fmoc|Bn|Bz|Piv|Tr|Ts|Ms|Tf|Ac|Ph|Me|Et|Pr|Bu|tBu|iPr|nBu|TMS|TBS|TBDMS|TIPS|TBDPS|PMB|MOM|THP|Ar|Nu|LG|Lg|PG)$/.test(a.el))toks=[a.el];
  if(h)toks.splice(1,0,'H'+(h>1?h:''));
  let flip=false;
  if(toks.length>1){if(nb.length){const dx=nb.reduce((s,n)=>s+(n.x-a.x),0)/nb.length;flip=dx>L*.25}else flip=['O','S','F','Cl','Br','I'].includes(a.el)}
  if(flip)toks.reverse();
  const ai=flip?toks.length-1:0,ws=toks.map(t=>textW(t,FS)),before=ws.slice(0,ai).reduce((s,w)=>s+w,0),aw=ws[ai],total=ws.reduce((s,w)=>s+w,0);
  return{str:toks.join(''),x0:a.x-before-aw/2,aw,total,occ:toks.length>1?[flip?Math.PI:0]:[]};
}
function ctxOf(d){const amap={},bmap={},lab={};for(const a of d.atoms){amap[a.id]=a;bmap[a.id]=[]}for(const b of d.bonds)if(bmap[b.a]&&bmap[b.b]){bmap[b.a].push(b);bmap[b.b].push(b)}for(const a of d.atoms)lab[a.id]=labelInfo(a,bmap[a.id],amap);return{amap,bmap,lab}}
function trim(ctx,a,ux,uy){const l=ctx.lab[a.id];if(!l)return 0;const rx=l.aw/2+2.4,ry=7.4;return 1/Math.sqrt((ux/rx)**2+(uy/ry)**2)}
function freeAngles(occ,count){const cands=[-Math.PI/2,0,Math.PI/2,Math.PI,-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4],res=[],o=[...occ];for(let k=0;k<count;k++){let best=null,bs=-1;for(const c of cands){if(res.includes(c))continue;const s=o.length?Math.min(...o.map(x=>angDiff(x,c))):Math.PI;if(s>bs+1e-6){bs=s;best=c}}res.push(best);o.push(best)}return res}
const ln=(a,b,c,e)=>`<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(e)}"/>`;
function headPts(tx,ty,ux,uy,s){const nx=-uy,ny=ux;return[[tx,ty],[tx-ux*s+nx*s*.42,ty-uy*s+ny*s*.42],[tx-ux*s*.7,ty-uy*s*.7],[tx-ux*s-nx*s*.42,ty-uy*s-ny*s*.42]].map(p=>f(p[0])+','+f(p[1])).join(' ')}
function bondSVG(b,A,B,ctx,P){
  const len=dist(A,B)||1,ux=(B.x-A.x)/len,uy=(B.y-A.y)/len,nx=-uy,ny=ux,ta=trim(ctx,A,ux,uy),tb=trim(ctx,B,ux,uy);
  const x1=A.x+ux*ta,y1=A.y+uy*ta,x2=B.x-ux*tb,y2=B.y-uy*tb;
  if(b.stereo==='wedge'){const w=3.6;return`<polygon points="${f(x1)},${f(y1)} ${f(x2+nx*w)},${f(y2+ny*w)} ${f(x2-nx*w)},${f(y2-ny*w)}" style="fill:${P.ink};stroke:${P.ink};stroke-width:.6;stroke-linejoin:round"/>`}
  if(b.stereo==='hash'){const L2=Math.hypot(x2-x1,y2-y1),n=Math.max(4,Math.round(L2/3.3));let g='';for(let i=0;i<n;i++){const t=i/(n-1),px=x1+(x2-x1)*t,py=y1+(y2-y1)*t,h=.6+3.1*t;g+=ln(px+nx*h,py+ny*h,px-nx*h,py-ny*h)}return`<g style="stroke:${P.ink};stroke-width:1.2">${g}</g>`}
  const o=b.order||1;let g='';
  if(o===1)g=ln(x1,y1,x2,y2);
  else if(o===3)g=ln(x1,y1,x2,y2)+ln(x1+nx*4,y1+ny*4,x2+nx*4,y2+ny*4)+ln(x1-nx*4,y1-ny*4,x2-nx*4,y2-ny*4);
  else{
    const nA=ctx.bmap[A.id].filter(x=>x!==b).map(x=>ctx.amap[other(x,A.id)]),nB=ctx.bmap[B.id].filter(x=>x!==b).map(x=>ctx.amap[other(x,B.id)]);
    let s=0;for(const q of[...nA,...nB])s+=Math.sign((q.x-A.x)*nx+(q.y-A.y)*ny);
    if(!nA.length||!nB.length){g=ln(x1+nx*2.6,y1+ny*2.6,x2+nx*2.6,y2+ny*2.6)+ln(x1-nx*2.6,y1-ny*2.6,x2-nx*2.6,y2-ny*2.6)}
    else{const sd=s>=0?1:-1,sh=Math.min(5,len*.16);g=ln(x1,y1,x2,y2)+ln(x1+nx*5*sd+ux*sh,y1+ny*5*sd+uy*sh,x2+nx*5*sd-ux*sh,y2+ny*5*sd-uy*sh)}
  }
  return`<g style="stroke:${P.ink};stroke-width:1.6;stroke-linecap:round;fill:none">${g}</g>`;
}
function atomSVG(a,ctx,P){
  const l=ctx.lab[a.id],bonds=ctx.bmap[a.id];let s='';
  const occ=bonds.map(b=>{const o=ctx.amap[other(b,a.id)];return Math.atan2(o.y-a.y,o.x-a.x)});
  const ch=a.charge||0,chs=ch?(Math.abs(ch)>1?Math.abs(ch):'')+(ch>0?'+':'−'):'';
  if(l){
    const segs=chemSegs(l.str);if(chs)segs.push({t:chs,k:'sup'});
    s+=`<text x="${f(l.x0)}" y="${f(a.y+FS*.36)}" style="fill:${P.ink};font-size:${FS}px;font-family:${P.font}">${segsSVG(segs,FS)}</text>`;
    occ.push(...l.occ);if(chs)occ.push(-Math.PI/4,0);
  }else if(chs){
    const[ang]=freeAngles(occ,1),cx=a.x+10*Math.cos(ang),cy=a.y+10*Math.sin(ang);
    s+=`<g style="stroke:${P.ink};stroke-width:1;fill:none"><circle cx="${f(cx)}" cy="${f(cy)}" r="4.6"/>${ln(cx-2.4,cy,cx+2.4,cy)}${ch>0?ln(cx,cy-2.4,cx,cy+2.4):''}</g>`;
    if(Math.abs(ch)>1)s+=`<text x="${f(cx+5.5)}" y="${f(cy-3)}" style="fill:${P.ink};font-size:8px;font-family:${P.font}">${Math.abs(ch)}</text>`;
    occ.push(ang);
  }
  if(a.lp){
    for(const ang of freeAngles(occ,Math.min(3,a.lp))){
      const c=Math.cos(ang),sn=Math.sin(ang);let r=7.5;if(l){const rx=l.aw/2+4,ry=9.5;r=1/Math.sqrt((c/rx)**2+(sn/ry)**2)}
      const px=a.x+c*r,py=a.y+sn*r;
      s+=`<circle cx="${f(px-sn*2.3)}" cy="${f(py+c*2.3)}" r="1.25" style="fill:${P.ink}"/><circle cx="${f(px+sn*2.3)}" cy="${f(py-c*2.3)}" r="1.25" style="fill:${P.ink}"/>`;
    }
  }
  if(a.rad){
    const lpA=a.lp?freeAngles(occ,Math.min(3,a.lp)):[];
    for(const ang of freeAngles([...occ,...lpA],Math.min(2,a.rad))){const c=Math.cos(ang),sn=Math.sin(ang);let r=7;if(l){const rx=l.aw/2+4.5,ry=10;r=1/Math.sqrt((c/rx)**2+(sn/ry)**2)}
      s+=`<circle cx="${f(a.x+c*r)}" cy="${f(a.y+sn*r)}" r="1.7" style="fill:${P.ink}"/>`}
  }
  return s;
}
function arrowSVG(ar,P){
  const{x1,y1,x2,y2}=ar,len=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/len,uy=(y2-y1)/len,nx=-uy,ny=ux;
  const S=`style="stroke:${P.ink};stroke-width:1.5;fill:none;stroke-linecap:round;stroke-linejoin:round"`,F=`style="fill:${P.ink}"`;let g='';
  if(ar.kind==='eq'){const o=2.4,b=8,bs=4.5;
    g+=`<path ${S} d="M${f(x1-nx*o)} ${f(y1-ny*o)}L${f(x2-nx*o)} ${f(y2-ny*o)}l${f(-ux*b-nx*bs)} ${f(-uy*b-ny*bs)}M${f(x2+nx*o)} ${f(y2+ny*o)}L${f(x1+nx*o)} ${f(y1+ny*o)}l${f(ux*b+nx*bs)} ${f(uy*b+ny*bs)}"/>`}
  else if(ar.kind==='res'){g+=`<path ${S} d="M${f(x1+ux*6)} ${f(y1+uy*6)}L${f(x2-ux*6)} ${f(y2-uy*6)}"/><polygon ${F} points="${headPts(x2,y2,ux,uy,9)}"/><polygon ${F} points="${headPts(x1,y1,-ux,-uy,9)}"/>`}
  else if(ar.kind==='retro'){const o=3;g+=`<path ${S} d="M${f(x1+nx*o)} ${f(y1+ny*o)}L${f(x2+nx*o-ux*3.5)} ${f(y2+ny*o-uy*3.5)}M${f(x1-nx*o)} ${f(y1-ny*o)}L${f(x2-nx*o-ux*3.5)} ${f(y2-ny*o-uy*3.5)}M${f(x2-ux*8+nx*8)} ${f(y2-uy*8+ny*8)}L${f(x2)} ${f(y2)}L${f(x2-ux*8-nx*8)} ${f(y2-uy*8-ny*8)}"/>`}
  else{g+=`<path ${S} d="M${f(x1)} ${f(y1)}L${f(x2-ux*6)} ${f(y2-uy*6)}"/><polygon ${F} points="${headPts(x2,y2,ux,uy,9.5)}"/>`}
  const mx=(x1+x2)/2,my=(y1+y2)/2,fs=12,horiz=Math.abs(ux)>=.5;
  const lab=(t,x,y,anc)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anc}" style="fill:${P.ink};font-size:${fs}px;font-family:${P.font}">${segsSVG(chemSegs(t),fs)}</text>`;
  if(ar.above)g+=horiz?lab(ar.above,mx,my-8,'middle'):lab(ar.above,mx-9,my+4,'end');
  if(ar.below)g+=horiz?lab(ar.below,mx,my+18,'middle'):lab(ar.below,mx+9,my+4,'start');
  return g;
}
function curlSVG(d,c,P){
  const g=curlGeom(d,c);if(!g)return'';const{s,t}=g,cp=g.c,tl=Math.hypot(t.x-cp.x,t.y-cp.y)||1,ux=(t.x-cp.x)/tl,uy=(t.y-cp.y)/tl,hs=7.5,e={x:t.x-ux*hs*.7,y:t.y-uy*hs*.7};
  let o=`<path d="M${f(s.x)} ${f(s.y)}Q${f(cp.x)} ${f(cp.y)} ${f(e.x)} ${f(e.y)}" style="stroke:${P.curl};stroke-width:1.4;fill:none;stroke-linecap:round"/>`;
  if(c.half){const nx=-uy,ny=ux,side=((s.x-t.x)*nx+(s.y-t.y)*ny)>0?-1:1;o+=`<polygon points="${f(t.x)},${f(t.y)} ${f(t.x-ux*hs+nx*side*hs*.55)},${f(t.y-uy*hs+ny*side*hs*.55)} ${f(t.x-ux*hs*.72)},${f(t.y-uy*hs*.72)}" style="fill:${P.curl}"/>`}
  else o+=`<polygon points="${headPts(t.x,t.y,ux,uy,hs)}" style="fill:${P.curl}"/>`;
  return o;
}
function textSVG(t,P){return`<text x="${f(t.x)}" y="${f(t.y)}" style="fill:${P.ink};font-size:${FS}px;font-family:${P.font}">${segsSVG(chemSegs(t.text),FS)}</text>`}
function inkSVG(q,P){const p=q.p;let s='M'+f(p[0])+' '+f(p[1]);if(p.length<=4)s+='L'+f(p[2])+' '+f(p[3]);else{for(let i=2;i<p.length-2;i+=2)s+='Q'+f(p[i])+' '+f(p[i+1])+' '+f((p[i]+p[i+2])/2)+' '+f((p[i+1]+p[i+3])/2);s+='L'+f(p[p.length-2])+' '+f(p[p.length-1])}return`<path d="${s}" style="stroke:${P.ink};stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round"/>`}
function drawScheme(d,P){
  const ctx=ctxOf(d);let s='';
  for(const b of d.bonds){const A=ctx.amap[b.a],B=ctx.amap[b.b];if(A&&B)s+=bondSVG(b,A,B,ctx,P)}
  for(const a of d.atoms)s+=atomSVG(a,ctx,P);
  for(const a of d.arrows)s+=arrowSVG(a,P);
  for(const c of d.curls)s+=curlSVG(d,c,P);
  for(const t of d.texts)s+=textSVG(t,P);
  for(const q of d.inks||[])s+=inkSVG(q,P);
  if(d.cip)s+=cipLabelsSVG(d,P);
  return s;
}
function bbox(d){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(x,y)=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)};
  const ctx=ctxOf(d);
  for(const a of d.atoms){const l=ctx.lab[a.id];if(l){add(l.x0-4,a.y-12);add(l.x0+l.total+10,a.y+12)}else{add(a.x-10,a.y-10);add(a.x+10,a.y+10)}}
  for(const a of d.arrows){add(a.x1,a.y1);add(a.x2,a.y2);const mx=(a.x1+a.x2)/2,my=(a.y1+a.y2)/2,w=Math.max(textW(a.above,12),textW(a.below,12));if(a.above){add(mx-w/2-10,my-22);add(mx+w/2+10,my)}if(a.below){add(mx-w/2-10,my);add(mx+w/2+10,my+24)}add(a.x1-6,a.y1-8);add(a.x2+6,a.y2+8)}
  for(const t of d.texts){add(t.x,t.y-14);add(t.x+textW(t.text,FS),t.y+5)}
  for(const q of d.inks||[])for(let i=0;i<q.p.length;i+=2){add(q.p[i]-2,q.p[i+1]-2);add(q.p[i]+2,q.p[i+1]+2)}
  for(const c of d.curls){const g=curlGeom(d,c);if(!g)continue;for(let i=0;i<=10;i++){const p=qpt(g.s,g.c,g.t,i/10);add(p.x-6,p.y-6);add(p.x+6,p.y+6)}}
  return x1<x0?null:{x:x0,y:y0,w:x1-x0,h:y1-y0};
}
const THEME={ink:'currentColor',curl:'var(--curl)',font:'var(--font-chem)'};
const PRINT={ink:'#111111',curl:'#c4313a',a2:'#0b7d72',font:'Arial, Helvetica, sans-serif'};
const STD_VAL={B:[3],C:[4],N:[3,5],O:[2],P:[3,5],S:[2,4,6],F:[1],Cl:[1],Br:[1],I:[1]};
function parseSmiles(s){
  const atoms=[],bonds=[],ring={},stack=[];let prev=null,pend=null,i=0;
  const mk=(a,b,sym)=>{let order=1,dir=null,arom=false;
    if(sym==='=')order=2;else if(sym==='#')order=3;else if(sym==='/'||sym==='\\')dir=sym;
    else if(sym==null&&atoms[a].arom&&atoms[b].arom)arom=true;
    bonds.push({a,b,order,dir,arom});return bonds.length-1};
  while(i<s.length){
    const ch=s[i];
    if(ch==='('){stack.push(prev);i++;continue}
    if(ch===')'){prev=stack.pop();i++;continue}
    if(ch==='.'){prev=null;i++;continue}
    if('-=#/\\:'.includes(ch)){pend=ch===':'||ch==='-'?null:ch;i++;continue}
    if(/[0-9%]/.test(ch)){
      let num;if(ch==='%'){num=s.substr(i+1,2);i+=3}else{num=ch;i++}
      if(ring[num]){const r=ring[num],bi=mk(r.atom,prev,pend!=null?pend:r.sym);bonds[bi].ring=true;atoms[r.atom].nb[r.slot]=bi;atoms[prev].nb.push(bi);delete ring[num]}
      else{ring[num]={atom:prev,sym:pend,slot:atoms[prev].nb.length};atoms[prev].nb.push(null)}
      pend=null;continue;
    }
    const at={el:'',charge:0,h:null,arom:false,chir:null,nb:[],hasPrev:prev!==null};
    if(ch==='['){
      const j=s.indexOf(']',i),body=s.slice(i+1,j);i=j+1;
      const m=body.match(/^(\d+)?([A-Z][a-z]?|[a-z][a-z]?)(@@|@)?(H\d*)?(\+\d*|-\d*|\++|-+)?$/);
      if(!m)throw new Error('Bad atom ['+body+']');
      let el=m[2];if(/^[a-z]/.test(el)){at.arom=true;el=el[0].toUpperCase()+el.slice(1)}
      at.el=el;at.chir=m[3]||null;at.h=m[4]?(m[4].length>1?+m[4].slice(1):1):0;
      if(m[5]){const c=m[5],sg=c[0]==='+'?1:-1;at.charge=/\d/.test(c)?sg*+c.slice(1):sg*c.length}
    }else{
      const two=s.substr(i,2);
      if(two==='Cl'||two==='Br'){at.el=two;i+=2}
      else if('BCNOPSFI'.includes(ch)){at.el=ch;i++}
      else if('bcnops'.includes(ch)){at.el=ch.toUpperCase();at.arom=true;i++}
      else throw new Error('Unexpected "'+ch+'" in SMILES');
    }
    const idx=atoms.length;atoms.push(at);
    if(prev!==null){const bi=mk(prev,idx,pend);atoms[prev].nb.push(bi);at.nb.push(bi)}
    pend=null;prev=idx;
  }
  const m={atoms,bonds};kekulize(m);
  atoms.forEach((a,k)=>{if(a.h!==null){a.hImp=a.h;return}const v=bonds.reduce((s2,b)=>s2+((b.a===k||b.b===k)?b.order:0),0),vals=STD_VAL[a.el]||[0];const t=vals.find(x=>x>=v);a.hImp=t==null?0:t-v});
  return m;
}
function kekulize(m){
  const ab=m.bonds.filter(b=>b.arom);if(!ab.length)return;
  const deg=i=>m.bonds.filter(b=>b.a===i||b.b===i).length;
  const need=m.atoms.map((a,i)=>{
    if(!a.arom)return false;
    if(m.bonds.some(b=>!b.arom&&b.order===2&&(b.a===i||b.b===i)))return false;
    if(a.el==='C')return a.charge===0;
    if(a.el==='N'||a.el==='P')return (a.charge===0&&!a.h&&deg(i)===2)||(a.charge===1);
    return false;
  });
  ab.forEach(b=>b.order=1);
  const done=new Set(),order=m.atoms.map((_,i)=>i).filter(i=>need[i]);
  const solve=k=>{
    while(k<order.length&&done.has(order[k]))k++;
    if(k>=order.length)return true;
    const i=order[k];
    for(const b of ab){if(b.order===2)continue;const o=b.a===i?b.b:b.b===i?b.a:-1;if(o<0||!need[o]||done.has(o))continue;
      b.order=2;done.add(i);done.add(o);if(solve(k+1))return true;b.order=1;done.delete(i);done.delete(o)}
    return false;
  };
  solve(0);
}
function smilesToScheme(smi){
  const m=parseSmiles(smi),n=m.atoms.length,adj=m.atoms.map(()=>[]);
  m.bonds.forEach((b,bi)=>{adj[b.a].push(bi);adj[b.b].push(bi)});
  const oth=(bi,i)=>m.bonds[bi].a===i?m.bonds[bi].b:m.bonds[bi].a;
  const isSp=i=>{let d2=0;for(const bi of adj[i]){const o=m.bonds[bi].order;if(o===3)return true;if(o===2)d2++}return d2>=2};
  const rings=[];
  for(const rb of m.bonds.filter(b=>b.ring)){
    const pr=new Array(n).fill(-1);pr[rb.a]=rb.a;const q=[rb.a];
    while(q.length){const x=q.shift();if(x===rb.b)break;for(const bi of adj[x]){if(m.bonds[bi].ring)continue;const y=oth(bi,x);if(pr[y]<0){pr[y]=x;q.push(y)}}}
    const path=[];let x=rb.b;while(x!==rb.a){path.push(x);x=pr[x]}path.push(rb.a);rings.push(path.reverse());
  }
  if(rings.length>1){/* fused systems: swap any ring for a smaller one made by combining it with a neighbour, so naphthalene is two hexagons, not a hexagon and its perimeter */
    const bIx=(p,r)=>adj[p].find(bi=>oth(bi,p)===r),toE=r=>new Set(r.map((p,t)=>bIx(p,r[(t+1)%r.length]))),E=rings.map(toE);
    const walk=es=>{const at=new Map();for(const bi of es){for(const v of[m.bonds[bi].a,m.bonds[bi].b]){if(!at.has(v))at.set(v,[]);at.get(v).push(bi)}}
      for(const l of at.values())if(l.length!==2)return null;
      const first=m.bonds[[...es][0]].a,out=[first];let prevB=-1,cur=first;
      for(let g=0;g<es.size;g++){const nb=at.get(cur).find(bi=>bi!==prevB);prevB=nb;cur=oth(nb,cur);if(cur===first)break;out.push(cur)}
      return out.length===es.size?out:null};
    let better=true,guard=0;while(better&&guard++<40){better=false;for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){if(i===j)continue;
      const x=new Set(E[i]);for(const e of E[j]){if(x.has(e))x.delete(e);else x.add(e)}
      if(x.size<3||x.size>=E[i].size)continue;const w=walk(x);if(w){E[i]=x;rings[i]=w;better=true}}}
  }
  const ringOf=new Array(n).fill(-1);rings.forEach((r,k)=>r.forEach(i=>{if(ringOf[i]<0)ringOf[i]=k}));
  const d=emptyScheme(200),sa=new Array(n).fill(null),placedRing=new Set(),placedBond=new Set(),q=[];
  const mkAtom=(i,x,y)=>{const a=m.atoms[i],s=addAtom(d,x,y,a.el);if(a.charge)s.charge=a.charge;sa[i]=s;return s};
  const addSB=bi=>{if(placedBond.has(bi))return;const b=m.bonds[bi];if(!sa[b.a]||!sa[b.b])return;placedBond.add(bi);addBond(d,sa[b.a],sa[b.b],b.order)};
  const placeRing=(k,start,cx,cy,ang0)=>{const r=rings[k],N=r.length,R=L/(2*Math.sin(Math.PI/N)),st=2*Math.PI/N,j=r.indexOf(start),ord=r.slice(j).concat(r.slice(0,j));
    ord.forEach((ai,t)=>{if(!sa[ai])mkAtom(ai,cx+R*Math.cos(ang0+t*st),cy+R*Math.sin(ang0+t*st))});placedRing.add(k);ord.forEach(i=>q.push(i));fuse()};
  const fuse=()=>{let again=true;while(again){again=false;rings.forEach((r,k)=>{if(placedRing.has(k))return;const N=r.length,pl=r.map(i=>!!sa[i]),cnt=pl.filter(Boolean).length;
    if(cnt===N){placedRing.add(k);return}if(cnt<2)return;
    let t=-1;for(let x=0;x<N;x++)if(pl[x]&&pl[(x+1)%N]){t=x;break}if(t<0)return;
    /* the placed atoms must be one unbroken run round the ring (a simple fusion, not a bridge) */
    let run=0,x0=t;while(pl[(x0-1+N)%N]&&run<N){x0=(x0-1+N)%N;run++}run=0;for(let x=x0;pl[x%N]&&run<N;x++)run++;if(run!==cnt)return;
    const A=sa[r[x0]],B=sa[r[(x0+1)%N]],mx=(A.x+B.x)/2,my=(A.y+B.y)/2,dx=B.x-A.x,dy=B.y-A.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,ap=L/(2*Math.tan(Math.PI/N)),R=L/(2*Math.sin(Math.PI/N)),stp=2*Math.PI/N;
    let ox=0,oy=0,on=0;rings.forEach((r2,k2)=>{if(k2===k||!placedRing.has(k2)||!r2.includes(r[x0])||!r2.includes(r[(x0+1)%N]))return;r2.forEach(i=>{ox+=sa[i].x;oy+=sa[i].y;on++})});
    if(!on)return;ox/=on;oy/=on;const sg=((ox-mx)*nx+(oy-my)*ny)>0?-1:1,cx=mx+sg*nx*ap,cy=my+sg*ny*ap,a0=Math.atan2(A.y-cy,A.x-cx),aB=Math.atan2(B.y-cy,B.x-cx);
    let dir=Math.sin(aB-a0)>0?1:-1;
    for(let m2=0;m2<N;m2++){const ai=r[(x0+m2)%N];if(sa[ai]&&Math.hypot(sa[ai].x-cx-R*Math.cos(a0+dir*m2*stp),sa[ai].y-cy-R*Math.sin(a0+dir*m2*stp))>4)return}
    for(let m2=0;m2<N;m2++){const ai=r[(x0+m2)%N];if(!sa[ai])mkAtom(ai,cx+R*Math.cos(a0+dir*m2*stp),cy+R*Math.sin(a0+dir*m2*stp))}
    placedRing.add(k);r.forEach(i=>q.push(i));again=true})}};
  if(rings.length)placeRing(0,rings[0][0],0,0,-Math.PI/2);
  else{
    const far=s0=>{const dist=new Array(n).fill(-1),pr=new Array(n).fill(-1);dist[s0]=0;const qq=[s0];while(qq.length){const x=qq.shift();for(const bi of adj[x]){const y=oth(bi,x);if(dist[y]<0){dist[y]=dist[x]+1;pr[y]=x;qq.push(y)}}}let best=s0;for(let i=0;i<n;i++)if(dist[i]>dist[best])best=i;return{best,pr}};
    const a0=far(0).best,{best:a1,pr}=far(a0),path=[];let x=a1;while(x!==-1){path.push(x);x=pr[x]}
    let px=0,py=0,ang=-Math.PI/6;
    path.forEach((ai,t)=>{if(t>0){px+=L*Math.cos(ang);py+=L*Math.sin(ang)}mkAtom(ai,px,py);q.push(ai);if(t>0&&!isSp(ai))ang=Math.abs(ang)<1e-6?-Math.PI/6:-ang;else if(t===0&&isSp(ai))ang=0});
    if(path.length>1&&isSp(path[0])){}
  }
  for(let bi=0;bi<m.bonds.length;bi++)addSB(bi);
  while(q.length){
    const i=q.shift(),pl=adj[i].filter(bi=>sa[oth(bi,i)]),un=adj[i].filter(bi=>!sa[oth(bi,i)]);let preset=null,pk=0;
    if(adj[i].length===4&&!isSp(i)){
      const s=sa[i],dirs=pl.map(bi=>{const o=sa[oth(bi,i)];return Math.atan2(o.y-s.y,o.x-s.x)});
      if(pl.length===2&&un.length===2){const o=Math.atan2(-(Math.sin(dirs[0])+Math.sin(dirs[1])),-(Math.cos(dirs[0])+Math.cos(dirs[1])));preset=[o-Math.PI/6,o+Math.PI/6]}
      else if(pl.length===1&&un.length===3){const u=dirs[0];preset=[u+Math.PI/2,u+Math.PI,u-Math.PI/2]}
    }
    for(const bi of adj[i]){
      const j=oth(bi,i);if(sa[j]){addSB(bi);continue}
      const s=sa[i],pn=nbrs(d,s.id);
      const ang=preset?preset[pk++]:isSp(i)&&pn.length===1?Math.atan2(s.y-pn[0].y,s.x-pn[0].x):bestAngle(d,s);
      if(ringOf[j]>=0&&!placedRing.has(ringOf[j])){
        const k=ringOf[j],N=rings[k].length,R=L/(2*Math.sin(Math.PI/N)),jx=s.x+L*Math.cos(ang),jy=s.y+L*Math.sin(ang);
        if(rings[k].includes(i)){let ux=0,uy=0;for(const o of pn){const l=Math.hypot(o.x-s.x,o.y-s.y)||1;ux-=(o.x-s.x)/l;uy-=(o.y-s.y)/l}const a2=pn.length?Math.atan2(uy,ux):ang;placeRing(k,i,s.x+R*Math.cos(a2),s.y+R*Math.sin(a2),a2+Math.PI)}
        else placeRing(k,j,jx+R*Math.cos(ang),jy+R*Math.sin(ang),ang+Math.PI);
        for(let b2=0;b2<m.bonds.length;b2++)addSB(b2);
      }else{mkAtom(j,s.x+L*Math.cos(ang),s.y+L*Math.sin(ang));addSB(bi);q.push(j)}
    }
  }
  const flip=c=>c==='/'?'\\':'/';
  m.bonds.forEach((b,bi)=>{
    if(b.order!==2||(ringOf[b.a]>=0&&ringOf[b.a]===ringOf[b.b]))return;
    const A=b.a,B=b.b,side=atom=>{for(const x of adj[atom]){if(x===bi)continue;const bb=m.bonds[x];if(bb.dir)return{nbr:oth(x,atom),bond:bb}}return null};
    const sA=side(A),sB=side(B);if(!sA||!sB)return;
    const c1=sA.bond.b===A?sA.bond.dir:flip(sA.bond.dir),c2=sB.bond.a===B?sB.bond.dir:flip(sB.bond.dir),wantTrans=c1===c2;
    const pA=sa[A],pB=sa[B],cr=p=>(pB.x-pA.x)*(p.y-pA.y)-(pB.y-pA.y)*(p.x-pA.x),isTrans=cr(sa[sA.nbr])*cr(sa[sB.nbr])<0;
    if(isTrans===wantTrans)return;
    const set=new Set([B]),st=[B];while(st.length){const x=st.pop();for(const e of adj[x]){if(e===bi)continue;const y=oth(e,x);if(!set.has(y)){set.add(y);st.push(y)}}}
    set.delete(B);if(set.has(A))return;
    const dx=pB.x-pA.x,dy=pB.y-pA.y,l2=dx*dx+dy*dy;
    set.forEach(k=>{const p=sa[k],t=((p.x-pA.x)*dx+(p.y-pA.y)*dy)/l2,fx=pA.x+t*dx,fy=pA.y+t*dy;p.x=f(2*fx-p.x);p.y=f(2*fy-p.y)});
  });
  m.atoms.forEach((a,i)=>{
    if(!a.chir)return;
    const order=a.nb.map(bi=>oth(bi,i));
    if(a.h===1){if(a.hasPrev)order.splice(1,0,'H');else order.unshift('H')}
    if(order.length!==4)return;
    const c=sa[i],bIdx=o=>adj[i].find(bi=>oth(bi,i)===o);
    const cand=order.filter(o=>o!=='H').filter(o=>m.bonds[bIdx(o)].order===1&&!(ringOf[o]>=0&&ringOf[o]===ringOf[i])).sort((p,r)=>adj[p].length-adj[r].length);
    if(!cand.length)return;
    const w=cand[0];
    const P=o=>{if(o==='H'){let sx=0,sy=0;order.forEach(x=>{if(x==='H')return;const s=sa[x],l=Math.hypot(s.x-c.x,s.y-c.y)||1;sx+=(s.x-c.x)/l;sy+=(s.y-c.y)/l});return[-sx*.3,sy*.3,-1]}
      const s=sa[o];return[(s.x-c.x)/L,-(s.y-c.y)/L,o===w?.9:0]};
    const v=order.map(P),sub=(p,r)=>[p[0]-r[0],p[1]-r[1],p[2]-r[2]],u=sub(v[1],v[0]),vv=sub(v[2],v[0]),ww=sub(v[3],v[0]);
    const V=u[0]*(vv[1]*ww[2]-vv[2]*ww[1])-u[1]*(vv[0]*ww[2]-vv[2]*ww[0])+u[2]*(vv[0]*ww[1]-vv[1]*ww[0]);
    const sb=findBond(d,c.id,sa[w].id);sb.a=c.id;sb.b=sa[w].id;sb.stereo=((V<0)===(a.chir==='@'))?'wedge':'hash';
  });
  const bb=bbox(d);if(bb){const p=16;for(const a of d.atoms){a.x=f(a.x-bb.x+p);a.y=f(a.y-bb.y+p)}d.h=Math.ceil(bb.h+2*p)}
  SMI_MAP=sa;return d;
}
let SMI_MAP=null;
const _svgCache=new Map();
function structSVG(d,scale=1.25,cls='struct'){
  const bb=bbox(d);if(!bb)return'';const p=10,w=bb.w+2*p,h=bb.h+2*p;
  return`<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="${f(bb.x-p)} ${f(bb.y-p)} ${f(w)} ${f(h)}" width="${f(w*scale)}" height="${f(h*scale)}" role="img">${drawScheme(d,THEME)}</svg>`;
}
function smilesSVG(smi,scale,cls){const k=smi+'|'+scale+'|'+cls;if(!_svgCache.has(k))_svgCache.set(k,structSVG(smilesToScheme(smi),scale,cls));return _svgCache.get(k)}
const ELEMS=new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl K Ca Ti Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Pd Ag Cd In Sn Sb Te I Xe Cs Ba Pt Au Hg Pb Bi'.split(' '));
const PSEUDO_RE=/^(R\d*'{0,2}|Ar|Nu|E|X|Y|Z|LG|Lg|M|Base|PG|Pg|Ln)$/;
const GROUPS3={Boc:'C(=O)OC(C)(C)C',Cbz:'C(=O)OCc1ccccc1',Fmoc:'C(=O)OCC1c2ccccc2-c2ccccc21',PMB:'Cc1ccc(OC)cc1',Bz:'C(=O)c1ccccc1',Piv:'C(=O)C(C)(C)C',TBS:'[Si](C)(C)C(C)(C)C',TBDMS:'[Si](C)(C)C(C)(C)C',TIPS:'[Si](C(C)C)(C(C)C)C(C)C',TBDPS:'[Si](c1ccccc1)(c1ccccc1)C(C)(C)C',MOM:'COC',THP:'C1CCCCO1',Tr:'C(c1ccccc1)(c1ccccc1)c1ccccc1',Tf:'S(=O)(=O)C(F)(F)F',OBoc:'OC(=O)OC(C)(C)C',NHBoc:'NC(=O)OC(C)(C)C',OTBS:'O[Si](C)(C)C(C)(C)C',OBn:'OCc1ccccc1',OMe:'OC',MeO:'OC',OEt:'OCC',EtO:'OCC',OtBu:'OC(C)(C)C',tBuO:'OC(C)(C)C',OPh:'Oc1ccccc1',PhO:'Oc1ccccc1',OAc:'OC(C)=O',AcO:'OC(C)=O',Me:'C',Et:'CC',Pr:'CCC',nPr:'CCC',iPr:'C(C)C',Bu:'CCCC',nBu:'CCCC',tBu:'C(C)(C)C',Ph:'c1ccccc1',Bn:'Cc1ccccc1',Ac:'C(C)=O',COMe:'C(C)=O',CHO:'C=O',OHC:'C=O',CO2H:'C(=O)O',COOH:'C(=O)O',HO2C:'C(=O)O',HOOC:'C(=O)O',CO2Me:'C(=O)OC',COOMe:'C(=O)OC',MeO2C:'C(=O)OC',CO2Et:'C(=O)OCC',COOEt:'C(=O)OCC',EtO2C:'C(=O)OCC',CONH2:'C(N)=O',COCl:'C(Cl)=O',CN:'C#N',NC:'N#C',NO2:'[N+](=O)[O-]',O2N:'[N+](=O)[O-]',SO3H:'S(=O)(=O)O',SO3:'S(=O)(=O)[O-]',CF3:'C(F)(F)F',F3C:'C(F)(F)F',CCl3:'C(Cl)(Cl)Cl',MgBr:'[Mg]Br',MgCl:'[Mg]Cl',MgI:'[Mg]I',BrMg:'[Mg]Br',OMs:'OS(C)(=O)=O',MsO:'OS(C)(=O)=O',OTs:'OS(=O)(=O)c1ccc(C)cc1',TsO:'OS(=O)(=O)c1ccc(C)cc1',Ms:'S(C)(=O)=O',Ts:'S(=O)(=O)c1ccc(C)cc1',TMS:'[Si](C)(C)C',NMe2:'N(C)C',Me2N:'N(C)C',NEt2:'N(CC)CC',NHMe:'NC',SMe:'SC',MeS:'SC',BF3:'B(F)(F)F',N3:'N=[N+]=[N-]',NCO:'N=C=O',SCN:'SC#N'};
const VAL3={H:1,B:3,C:4,Si:4,N:3,P:3,O:2,S:2,F:1,Cl:1,Br:1,I:1,Al:3,Se:2};
function h3(el,charge,bsum){let v=VAL3[el];if(v==null)return 0;const c=charge||0;
  if(el==='C'||el==='Si')v=c?3:4;else if(el==='B'||el==='Al')v=c===-1?4:c===1?2:3;else if(['N','O','S','P','Se'].includes(el))v=v+c;else v=v-Math.abs(c);
  return Math.max(0,Math.round(v-bsum))}
function fromSmiles3(smi,charge){const m=parseSmiles(smi);return{atoms:m.atoms.map((a,k)=>({el:a.el,charge:a.charge+(k===0?charge:0),hFix:a.h!==null?a.h:null})),bonds:m.bonds.map(b=>[b.a,b.b,b.order])}}
function expandLabel(lab,charge){
  if(ELEMS.has(lab))return{atoms:[{el:lab,charge,hFix:null}],bonds:[]};
  if(lab==='NO2'&&charge===1)return fromSmiles3('[N+](=O)=O',0);
  if(GROUPS3[lab])return fromSmiles3(GROUPS3[lab],charge);
  if(PSEUDO_RE.test(lab))return{atoms:[{el:'*',pseudo:lab,charge}],bonds:[]};
  const toks=[...lab.matchAll(/([A-Z][a-z]?)(\d*)/g)];
  if(toks.length&&toks.map(t=>t[0]).join('')===lab&&toks.every(t=>ELEMS.has(t[1]))){
    const heavy=[];toks.forEach(t=>{const n=t[2]?+t[2]:1;if(t[1]!=='H')for(let k=0;k<n;k++)heavy.push(t[1])});
    if(!heavy.length)return{atoms:[{el:'H',charge,hFix:null}],bonds:[]};
    return{atoms:heavy.map((el,k)=>({el,charge:k===0?charge:0,hFix:null})),bonds:heavy.slice(1).map((_,k)=>[0,k+1,1])};
  }
  return{atoms:[{el:'*',pseudo:lab,charge}],bonds:[]};
}
const AW={H:1.008,He:4.0026,Li:6.94,Be:9.0122,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.180,Na:22.990,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.95,K:39.098,Ca:40.078,Ti:47.867,Cr:51.996,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,Ga:69.723,Ge:72.630,As:74.922,Se:78.971,Br:79.904,Kr:83.798,Rb:85.468,Sr:87.62,Pd:106.42,Ag:107.87,Cd:112.41,In:114.82,Sn:118.71,Sb:121.76,Te:127.60,I:126.90,Xe:131.29,Cs:132.91,Ba:137.33,Os:190.23,Pt:195.08,Au:196.97,Hg:200.59,Pb:207.2,Bi:208.98};
const ZNUM={H:1,He:2,Li:3,Be:4,B:5,C:6,N:7,O:8,F:9,Ne:10,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,Ar:18,K:19,Ca:20,Ti:22,Cr:24,Mn:25,Fe:26,Co:27,Ni:28,Cu:29,Zn:30,Ga:31,Ge:32,As:33,Se:34,Br:35,Kr:36,Rb:37,Sr:38,Pd:46,Ag:47,Cd:48,In:49,Sn:50,Sb:51,Te:52,I:53,Xe:54,Cs:55,Ba:56,Os:76,Pt:78,Au:79,Hg:80,Pb:82,Bi:83};
function maxValence(el,c){
  c=c||0;
  if(el==='C'||el==='Si')return c?3:4;
  if(el==='N'||el==='P')return el==='P'?5+c:3+c;
  if(el==='O')return 2+c;
  if(el==='S')return 6;
  if(el==='B'||el==='Al')return c<0?4:3;
  if(el==='H')return 1;
  if(el==='F')return 1;
  if(el==='Cl'||el==='Br'||el==='I')return 7;
  return null;
}
function buildMol(d,ids){
  const set=new Set(ids),atoms=[],bonds=[],anchor={};
  for(const id of ids){
    const a=getAtom(d,id);if(!a)continue;
    const ex=expandLabel(a.el||'C',a.charge||0),base=atoms.length;
    ex.atoms.forEach((g,k)=>atoms.push({el:g.el,charge:g.charge||0,pseudo:g.pseudo||null,hFix:g.hFix!=null?g.hFix:null,src:k===0?id:null,rad:k===0?(a.rad||0):0,x:a.x,y:a.y,inLabel:ex.atoms.length>1}));
    ex.bonds.forEach(([i,j,o])=>bonds.push({a:base+i,b:base+j,o,stereo:null}));
    anchor[id]=base;
  }
  for(const b of d.bonds){if(!set.has(b.a)||!set.has(b.b))continue;bonds.push({a:anchor[b.a],b:anchor[b.b],o:b.order||1,stereo:b.stereo||null,src:b.id})}
  const bs=atoms.map(()=>0);bonds.forEach(b=>{bs[b.a]+=b.o;bs[b.b]+=b.o});
  atoms.forEach((a,i)=>{a.bs=bs[i];a.h=a.el==='*'?0:a.hFix!=null?a.hFix:Math.max(0,h3(a.el,a.charge,bs[i])-(a.rad||0))});
  const adj=atoms.map(()=>[]);bonds.forEach((b,bi)=>{adj[b.a].push({to:b.b,o:b.o,bi});adj[b.b].push({to:b.a,o:b.o,bi})});
  return{atoms,bonds,adj,anchor};
}
function foldH(m){
  const keep=[],map=new Map();
  m.atoms.forEach((a,i)=>{const nb=m.adj[i];if(a.el==='H'&&!a.charge&&nb.length===1&&m.atoms[nb[0].to].el!=='H'&&nb[0].o===1)return;map.set(i,keep.length);keep.push(i)});
  const atoms=keep.map(i=>Object.assign({},m.atoms[i],{orig:i}));
  m.atoms.forEach((a,i)=>{if(map.has(i))return;const p=m.adj[i][0].to;atoms[map.get(p)].h+=1});
  const bonds=[];m.bonds.forEach(b=>{if(map.has(b.a)&&map.has(b.b))bonds.push(Object.assign({},b,{a:map.get(b.a),b:map.get(b.b)}))});
  const adj=atoms.map(()=>[]);bonds.forEach((b,bi)=>{adj[b.a].push({to:b.b,o:b.o,bi});adj[b.b].push({to:b.a,o:b.o,bi})});
  return{atoms,bonds,adj,map};
}
function molComponents(d){
  const seen=new Set(),out=[];
  for(const a of d.atoms){if(seen.has(a.id))continue;const ids=[...fragment(d,a.id)];ids.forEach(x=>seen.add(x));
    const pts=ids.map(x=>getAtom(d,x));out.push({ids,cx:pts.reduce((s,p)=>s+p.x,0)/pts.length,cy:pts.reduce((s,p)=>s+p.y,0)/pts.length,
      x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y)),y1:Math.max(...pts.map(p=>p.y))})}
  const ROW=60;out.sort((p,q)=>Math.abs(p.cy-q.cy)<ROW?p.cx-q.cx:p.cy-q.cy);
  return out;
}
function molFormula(m){
  const c={},pseudo=[];let q=0;
  m.atoms.forEach(a=>{if(a.el==='*'){pseudo.push(a.pseudo||'R');return}c[a.el]=(c[a.el]||0)+1;if(a.h)c.H=(c.H||0)+a.h;q+=a.charge||0});
  const keys=Object.keys(c).sort((x,y)=>{if(c.C){if(x==='C')return -1;if(y==='C')return 1;if(x==='H')return -1;if(y==='H')return 1}return x<y?-1:x>y?1:0});
  let mass=0,known=!pseudo.length;keys.forEach(k=>{if(AW[k]==null)known=false;else mass+=AW[k]*c[k]});
  let dbe=null;
  if(c.C&&!pseudo.length&&keys.every(k=>'C H N O S P F Cl Br I Si'.split(' ').includes(k))){
    const X=(c.F||0)+(c.Cl||0)+(c.Br||0)+(c.I||0);dbe=(c.C+(c.Si||0))+1+((c.N||0)+(c.P||0))/2-((c.H||0)+X)/2-0;
    if(q)dbe=null;
  }
  const text=keys.map(k=>k+(c[k]>1?c[k]:'')).join('')+pseudo.join('');
  return{counts:c,charge:q,pseudo,text,mass:known?mass:null,dbe};
}
function molChecks(m){
  const issues=[];
  m.atoms.forEach((a,i)=>{
    if(a.el==='*')return;const mx=maxValence(a.el,a.charge);if(mx==null)return;
    const tot=a.bs+(a.hFix!=null?a.hFix:0);
    if(tot>mx)issues.push({atom:i,src:a.src,kind:'valence',msg:`${a.el}${a.charge?(a.charge>0?'⁺':'⁻'):''} has ${tot} bonds; it can have at most ${mx}.`});
  });
  if(m.atoms.some(a=>a.el==='*')){const labs=[...new Set(m.atoms.filter(a=>a.el==='*').map(a=>a.pseudo||'R'))];issues.push({kind:'pseudo',msg:`Contains ${labs.join(', ')}, which Bondline can't turn into atoms, so the formula is incomplete.`})}
  return issues;
}
const CIP_MAXD=12;
function cipZ(el){return el==='*'?0:(ZNUM[el]||0)}
function cipCtx(m){return{m,budget:60000}}
function cipNode(C,atom,from,path,depth){return{z:cipZ(C.m.atoms[atom].el),atom,from,path,depth,dup:false}}
function cipKids(C,n){
  if(n.kids)return n.kids;
  const k=[];
  if(n.atom>=0&&!n.dup&&n.depth<CIP_MAXD){
    if(--C.budget<0)throw new Error('cip-budget');
    const A=C.m.atoms[n.atom];
    for(const e of C.m.adj[n.atom]){
      if(e.to===n.from){for(let t=1;t<e.o;t++)k.push({z:cipZ(C.m.atoms[e.to].el),atom:e.to,dup:true,depth:n.depth+1});continue}
      if(n.path.includes(e.to)){for(let t=0;t<e.o;t++)k.push({z:cipZ(C.m.atoms[e.to].el),atom:e.to,dup:true,depth:n.depth+1});continue}
      k.push(cipNode(C,e.to,n.atom,n.path.concat(e.to),n.depth+1));
      for(let t=1;t<e.o;t++)k.push({z:cipZ(C.m.atoms[e.to].el),atom:e.to,dup:true,depth:n.depth+1});
    }
    for(let t=0;t<(A.h||0);t++)k.push({z:1,atom:-1,depth:n.depth+1});
  }
  n.kids=k;k.sort((a,b)=>cipCmp(C,b,a));
  return k;
}
function cipCmp(C,a,b){
  if(a.z!==b.z)return a.z-b.z;
  let LA=[[a]],LB=[[b]];
  for(let lvl=0;lvl<CIP_MAXD+1;lvl++){
    const NA=[],NB=[];
    for(const s of LA)for(const n of s)NA.push(cipKids(C,n));
    for(const s of LB)for(const n of s)NB.push(cipKids(C,n));
    const len=Math.max(NA.length,NB.length);let any=false;
    for(let i=0;i<len;i++){const sa=NA[i]||[],sb=NB[i]||[],l=Math.max(sa.length,sb.length);
      for(let j=0;j<l;j++){const za=sa[j]?sa[j].z:0,zb=sb[j]?sb[j].z:0;if(za!==zb)return za-zb;if(za||zb)any=true}}
    if(!any)return 0;LA=NA;LB=NB;
  }
  return 0;
}
function cipRank(C,atom,skip){
  const br=[];
  for(const e of C.m.adj[atom]){if(e.to===skip)continue;br.push({n:cipNode(C,e.to,atom,[atom,e.to],1),to:e.to})}
  for(let t=0;t<(C.m.atoms[atom].h||0);t++)br.push({n:{z:1,atom:-1,depth:1},to:-1});
  br.sort((p,q)=>cipCmp(C,q.n,p.n));
  for(let i=1;i<br.length;i++)if(cipCmp(C,br[i-1].n,br[i].n)===0)return{ranked:br,tie:true};
  return{ranked:br,tie:false};
}
function ringBondSmall(m,a,b,max){
  // is there another path a→b of at most max-1 bonds (bond a-b lies in a ring of size ≤ max)?
  const seen=new Map([[a,0]]),q=[a];
  while(q.length){const x=q.shift(),dx=seen.get(x);if(dx>=max-1)continue;
    for(const e of m.adj[x]){if((x===a&&e.to===b)||(x===b&&e.to===a))continue;if(e.to===b&&dx+1<=max-1)return true;if(!seen.has(e.to)){seen.set(e.to,dx+1);q.push(e.to)}}}
  return false;
}
function stereoCandidates(m){
  const C=cipCtx(m),centres=[],dbs=[];
  m.atoms.forEach((a,i)=>{
    if(a.el!=='C'&&a.el!=='Si')return;
    const nb=m.adj[i];if(nb.some(e=>e.o!==1))return;
    if(nb.length+(a.h||0)!==4||(a.h||0)>1)return;
    const r=cipRank(C,i,-1);if(r.tie)return;
    centres.push({atom:i,ranked:r.ranked.map(x=>x.to)});
  });
  m.bonds.forEach((b,bi)=>{
    if(b.o!==2)return;const A=m.atoms[b.a],B=m.atoms[b.b];
    if(!['C','N'].includes(A.el)||!['C','N'].includes(B.el))return;
    if(A.el==='N'||B.el==='N')return;
    const sa=m.adj[b.a].length-1+(A.h||0),sb=m.adj[b.b].length-1+(B.h||0);
    if(sa!==2||sb!==2)return;
    if(ringBondSmall(m,b.a,b.b,7))return;
    const ra=cipRank(C,b.a,b.b),rb=cipRank(C,b.b,b.a);if(ra.tie||rb.tie)return;
    dbs.push({bond:bi,a:b.a,b:b.b,ra:ra.ranked.map(x=>x.to),rb:rb.ranked.map(x=>x.to)});
  });
  return{centres,dbs};
}
function cipFromDrawing(m){
  let cand;try{cand=stereoCandidates(m)}catch(e){return{centres:[],dbs:[],failed:true}}
  const P=i=>({x:m.atoms[i].x,y:m.atoms[i].y});
  const centres=cand.centres.map(c=>{
    const i=c.atom,O=P(i),vec={};let anyZ=false;
    for(const e of m.adj[i]){
      const b=m.bonds[e.bi],p=P(e.to),dx=p.x-O.x,dy=-(p.y-O.y),l=Math.hypot(dx,dy);
      if(l<1e-6)return{atom:i,label:null,ranked:c.ranked};
      let z=0;if(b.stereo&&b.a===i){z=b.stereo==='wedge'?.85:-.85;anyZ=true}
      vec[e.to]=[dx/l,dy/l,z];
    }
    if(!anyZ)return{atom:i,label:null,ranked:c.ranked};
    if(c.ranked.includes(-1)){
      const vs=Object.values(vec),s=vs.reduce((t,v)=>[t[0]+v[0],t[1]+v[1],t[2]+v[2]],[0,0,0]),l=Math.hypot(...s);
      vec[-1]=l<1e-6?[0,0,-1]:[-s[0]/l,-s[1]/l,-s[2]/l];
    }
    const [a,b,cc,d]=c.ranked.map(k=>vec[k]);
    const sub=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],u=sub(b,a),v=sub(cc,a);
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],s=n[0]*d[0]+n[1]*d[1]+n[2]*d[2];
    return{atom:i,label:Math.abs(s)<1e-4?null:(s>0?'R':'S'),ranked:c.ranked};
  });
  const dbs=cand.dbs.map(x=>{
    const A=P(x.a),B=P(x.b),side=p=>{const v=(B.x-A.x)*(p.y-A.y)-(B.y-A.y)*(p.x-A.x);return Math.abs(v)<1e-3?0:Math.sign(v)};
    const sd=(ranked)=>{const hi=ranked[0],lo=ranked[1];if(hi===-1){const s=side(P(lo));return -s}return side(P(hi))};
    const s1=sd(x.ra),s2=sd(x.rb);
    return Object.assign(x,{label:!s1||!s2?null:(s1===s2?'Z':'E')});
  });
  return{centres,dbs};
}
function toSmiles(G,stereo){
  stereo=stereo||{};
  const n=G.atoms.length;if(!n)return'';
  const C=cipCtx(G);
  const visited=new Array(n).fill(false),pos=new Array(n).fill(-1),parent=new Array(n).fill(-1),kids=G.atoms.map(()=>[]),rc=G.atoms.map(()=>[]),closureBi=new Set(),roots=[];
  let counter=0;
  for(let s0=0;s0<n;s0++){
    if(visited[s0])continue;
    const comp=[],st=[s0],seen=new Set([s0]);while(st.length){const x=st.pop();comp.push(x);for(const e of G.adj[x])if(!seen.has(e.to)){seen.add(e.to);st.push(e.to)}}
    comp.sort((a,b)=>G.adj[a].length-G.adj[b].length||a-b);const root=comp[0];roots.push(root);
    const onStack=new Set();
    const dfs=v=>{visited[v]=true;pos[v]=counter++;onStack.add(v);
      for(const e of G.adj[v]){const u=e.to;if(u===parent[v])continue;
        if(visited[u]){if(onStack.has(u)&&!closureBi.has(e.bi)){closureBi.add(e.bi);const c={open:u,close:v,bi:e.bi,o:e.o};rc[u].push(c);rc[v].push(c)}continue}
        parent[u]=v;kids[v].push(u);dfs(u)}
      onStack.delete(v)};
    dfs(root);
  }
  const other=(c,v)=>c.open===v?c.close:c.open;
  rc.forEach((list,v)=>list.sort((p,q)=>pos[other(p,v)]-pos[other(q,v)]));
  const nbOrder=v=>{const o=[];if(parent[v]>=0)o.push(parent[v]);if(G.atoms[v].h)o.push(-1);rc[v].forEach(c=>o.push(other(c,v)));kids[v].forEach(k=>o.push(k));return o};
  // directional single bonds for E/Z
  const dir=new Map(),bkey=(a,b)=>G.adj[a].find(e=>e.to===b).bi;
  const aFirst=(a,b)=>parent[b]===a?true:parent[a]===b?false:pos[a]<pos[b];
  const sideOf=(A,R)=>{const d=dir.get(bkey(A,R));if(!d)return 0;return aFirst(A,R)?(d==='/'?1:-1):(d==='/'?-1:1)};
  const setSide=(A,R,s)=>dir.set(bkey(A,R),aFirst(A,R)?(s>0?'/':'\\'):(s>0?'\\':'/'));
  for(const[bis,lab]of Object.entries(stereo.dbs||{})){
    const b=G.bonds[+bis];if(!b||b.o!==2)continue;
    const ra=cipRank(C,b.a,b.b),rb=cipRank(C,b.b,b.a);if(ra.tie||rb.tie)continue;
    const pick=(x,y)=>{const c=G.adj[x].filter(e=>e.to!==y&&e.o===1&&!closureBi.has(e.bi)).map(e=>e.to);const pre=c.find(t=>dir.has(bkey(x,t)));return pre!=null?pre:c[0]};
    const r1=pick(b.a,b.b),r2=pick(b.b,b.a);if(r1==null||r2==null)continue;
    const cis=((lab==='Z')!==(r1!==ra.ranked[0].to))!==(r2!==rb.ranked[0].to);
    let s1=sideOf(b.a,r1),s2=sideOf(b.b,r2);
    if(!s1&&!s2){setSide(b.a,r1,1);setSide(b.b,r2,cis?1:-1)}
    else if(s1&&!s2)setSide(b.b,r2,cis?s1:-s1);
    else if(!s1&&s2)setSide(b.a,r1,cis?s2:-s2);
  }
  const tag=new Map();
  for(const[as,lab]of Object.entries(stereo.centres||{})){
    const v=+as,r=cipRank(C,v,-1);if(r.tie||r.ranked.length!==4)continue;
    const pr=r.ranked.map(x=>x.to),ref=[pr[3],pr[0],pr[1],pr[2]],o=nbOrder(v);if(o.length!==4)continue;
    const p=o.map(x=>ref.indexOf(x));if(p.includes(-1))continue;
    let par=0;for(let i=0;i<4;i++)while(p[i]!==i){const j=p[i];[p[i],p[j]]=[p[j],p[i]];par^=1}
    tag.set(v,(lab==='R')!==(par===1)?'@':'@@');
  }
  const used=new Set(),num=new Map();
  const bch=(o,bi)=>o===2?'=':o===3?'#':(dir.get(bi)||'');
  const sym=v=>{const a=G.atoms[v];let s='['+a.el+(tag.get(v)||'');if(a.h)s+='H'+(a.h>1?a.h:'');if(a.charge)s+=(a.charge>0?'+':'-')+(Math.abs(a.charge)>1?Math.abs(a.charge):'');return s+']'};
  const emit=v=>{
    let s=sym(v);const free=[];
    for(const c of rc[v]){
      if(c.open===v){let k=1;while(used.has(k))k++;used.add(k);num.set(c,k);s+=bch(c.o,c.bi)+(k>9?'%'+k:k)}
      else{const k=num.get(c);free.push(k);s+=(k>9?'%'+k:k)}
    }
    free.forEach(k=>used.delete(k));
    kids[v].forEach((u,i)=>{const e=G.adj[v].find(x=>x.to===u);const piece=bch(e.o,e.bi)+emit(u);s+=i<kids[v].length-1?'('+piece+')':piece});
    return s;
  };
  return roots.map(emit).join('.');
}
function NameErr(msg){const e=new Error(msg);e.nameErr=true;return e}
const STEMS=['','meth','eth','prop','but','pent','hex','hept','oct','non','dec','undec','dodec','tridec','tetradec','pentadec','hexadec','heptadec','octadec','nonadec','icos'];
const MULT=['','','di','tri','tetra','penta','hexa','hepta','octa','nona','deca'];
const MULTC=['','','bis','tris','tetrakis','pentakis','hexakis','heptakis','octakis'];
const HALO={F:'fluoro',Cl:'chloro',Br:'bromo',I:'iodo'},HALIDE={F:'fluoride',Cl:'chloride',Br:'bromide',I:'iodide'};
const PRIO=['acid','ester','halide','amide','nitrile','aldehyde','ketone','alcohol','amine'];
const CTYPE=new Set(['acid','ester','halide','amide','nitrile','aldehyde']);
const SFX_CHAIN={acid:['oic acid','dioic acid'],ester:['oate','dioate'],amide:['amide','diamide'],nitrile:['nitrile','dinitrile'],aldehyde:['al','dial']};
const SFX_RING={acid:'carboxylic acid',ester:'carboxylate',halide:'carbonyl',amide:'carboxamide',nitrile:'carbonitrile',aldehyde:'carbaldehyde'};
const RETAINED_BZ={acid:'benzoic acid',ester:'benzoate',halide:'benzoyl',amide:'benzamide',nitrile:'benzonitrile',aldehyde:'benzaldehyde',alcohol:'phenol',amine:'aniline'};
const COMMON_NAMES={'methanenitrile':'hydrogen cyanide','2-hydroxypropanenitrile':'acetaldehyde cyanohydrin','2-hydroxy-2-methylpropanenitrile':'acetone cyanohydrin','ethanoic acid':'acetic acid','methanoic acid':'formic acid','propanone':'acetone','ethanal':'acetaldehyde','methanal':'formaldehyde','methylbenzene':'toluene','ethenylbenzene':'styrene','phenylmethanol':'benzyl alcohol','1-phenylethan-1-one':'acetophenone','ethoxyethane':'diethyl ether','methoxymethane':'dimethyl ether','ethanenitrile':'acetonitrile','trichloromethane':'chloroform','dichloromethane':'methylene chloride (DCM)','tetrachloromethane':'carbon tetrachloride','propan-2-ol':'isopropyl alcohol','2-methylpropan-2-ol':'tert-butanol','ethane-1,2-diol':'ethylene glycol','propane-1,2,3-triol':'glycerol','ethyl ethanoate':'ethyl acetate','methyl ethanoate':'methyl acetate','ethanamide':'acetamide','ethanoyl chloride':'acetyl chloride','benzene-1,2-dicarboxylic acid':'phthalic acid','benzene-1,4-dicarboxylic acid':'terephthalic acid','2-hydroxypropanoic acid':'lactic acid','ethene':'ethylene','ethyne':'acetylene','propene':'propylene','2-hydroxybenzoic acid':'salicylic acid','1,2-dimethylbenzene':'o-xylene','1,3-dimethylbenzene':'m-xylene','1,4-dimethylbenzene':'p-xylene','butanedioic acid':'succinic acid','ethanedioic acid':'oxalic acid','propanedioic acid':'malonic acid','hexanedioic acid':'adipic acid','2-aminoethanoic acid':'glycine','methoxybenzene':'anisole','N,N-dimethylmethanamine':'trimethylamine','N-ethylethanamine':'diethylamine','N,N-diethylethanamine':'triethylamine','buta-1,3-diene':'butadiene','2-methylbuta-1,3-diene':'isoprene','prop-2-enal':'acrolein','prop-2-enoic acid':'acrylic acid','2-methylprop-2-enoic acid':'methacrylic acid','N,N-dimethylmethanamide':'DMF (dimethylformamide)','butan-2-one':'methyl ethyl ketone (MEK)','4-methylpentan-2-one':'methyl isobutyl ketone','propane-1,2-diol':'propylene glycol','benzene-1,2-diol':'catechol','benzene-1,3-diol':'resorcinol','benzene-1,4-diol':'hydroquinone','4-methylphenol':'p-cresol','2-methylphenol':'o-cresol','3-methylphenol':'m-cresol','methyl 2-hydroxybenzoate':'methyl salicylate','2-(acetyloxy)benzoic acid':'aspirin','ethylbenzene':'ethylbenzene','propan-2-ylbenzene':'cumene','isopropylbenzene':'cumene','cyclohexa-1,3-diene':'1,3-cyclohexadiene','2-methylpropane':'isobutane','2,2-dimethylpropane':'neopentane','2-methylbutane':'isopentane','hexane-1,6-diamine':'hexamethylenediamine','ethane-1,2-diamine':'ethylenediamine','methanamide':'formamide','3-methylbutyl ethanoate':'isoamyl acetate (banana oil)','2-aminopropanoic acid':'alanine','(S)-2-aminopropanoic acid':'L-alanine','4-hydroxybenzoic acid':'p-hydroxybenzoic acid','benzenecarboxylic acid':'benzoic acid','N-phenylethanamide':'acetanilide','N-methylaniline':'N-methylaniline','1,1,1-trichloroethane':'methyl chloroform','chloroethene':'vinyl chloride','tetrafluoroethene':'tetrafluoroethylene (TFE)','prop-2-enenitrile':'acrylonitrile','propanoic acid':'propionic acid','butanoic acid':'butyric acid','pentanoic acid':'valeric acid','octadecanoic acid':'stearic acid','hexadecanoic acid':'palmitic acid','2-oxopropanoic acid':'pyruvic acid','3-oxobutanoic acid':'acetoacetic acid','2-hydroxypropane-1,2,3-tricarboxylic acid':'citric acid'};
function nmCmpArr(a,b){const n=Math.max(a.length,b.length);for(let i=0;i<n;i++){const x=a[i],y=b[i];if(x===undefined)return -1;if(y===undefined)return 1;if(Array.isArray(x)){const c=nmCmpArr(x,y);if(c)return c;continue}if(typeof x==='string'||typeof y==='string'){const c=String(x)<String(y)?-1:String(x)>String(y)?1:0;if(c)return c;continue}if(x!==y)return x-y}return 0}
const sortNum=a=>a.slice().sort((x,y)=>x-y);
function locJoin(locs){const nums=locs.filter(x=>typeof x==='number').sort((a,b)=>a-b),ns=locs.filter(x=>typeof x!=='number').sort();return ns.concat(nums).join(',')}
function nameMolecule(G,stereo){
  stereo=stereo||{centres:{},dbs:{}};
  const A=G.atoms,adj=G.adj,n=A.length,notes=[];
  /* ---- validation ---- */
  if(!n)throw NameErr('Nothing to name.');
  if(A.some(a=>a.el==='*'))throw NameErr('Replace R, X or other placeholder groups with real atoms to get a name.');
  const bad=A.find(a=>!['C','N','O','F','Cl','Br','I'].includes(a.el));
  if(bad)throw NameErr(bad.el==='H'?'Bondline can only name molecules made of C, H, N, O and halogens.':`Bondline can't name compounds containing ${bad.el} yet.`);
  if(!A.some(a=>a.el==='C'))throw NameErr('Draw an organic compound (one with carbon) to get a name.');
  const nb=i=>adj[i],deg=i=>adj[i].length,bo=(i,j)=>{const e=adj[i].find(x=>x.to===j);return e?e.o:0};
  const isNitroN=i=>A[i].el==='N'&&A[i].charge===1&&nb(i).filter(e=>A[e.to].el==='O').length===2&&nb(i).some(e=>e.o===2&&A[e.to].el==='O')&&nb(i).some(e=>e.o===1&&A[e.to].el==='O'&&A[e.to].charge===-1)&&nb(i).filter(e=>A[e.to].el==='C').length===1&&deg(i)===3;
  const nitroO=new Set();A.forEach((a,i)=>{if(isNitroN(i))nb(i).forEach(e=>{if(A[e.to].el==='O')nitroO.add(e.to)})});
  A.forEach((a,i)=>{
    if(a.charge&&!(isNitroN(i)||nitroO.has(i)))throw NameErr('Bondline can\'t name ions or charged species yet.');
    if(a.el==='O'&&!nitroO.has(i)){if(nb(i).some(e=>A[e.to].el!=='C'))throw NameErr('Bondline can\'t name compounds with O–O or N–O bonds yet.');}
    if(a.el==='N'&&!isNitroN(i)){
      if(nb(i).some(e=>A[e.to].el!=='C'))throw NameErr('Bondline can\'t name compounds with N–N, N–O or N–halogen bonds yet.');
      if(nb(i).some(e=>e.o===2))throw NameErr('Bondline can\'t name imines (C=N) yet.');
      if(nb(i).some(e=>e.o===3)&&deg(i)!==1)throw NameErr('Bondline can\'t name this nitrogen group yet.');
    }
    if(HALO[a.el]&&(deg(i)!==1||nb(i)[0].o!==1))throw NameErr(`${a.el} should have exactly one single bond.`);
    if(a.el==='C'&&nb(i).some(e=>e.o>1&&A[e.to].el==='N')&&!nb(i).some(e=>e.o===3&&A[e.to].el==='N'&&deg(e.to)===1))throw NameErr('Bondline can\'t name imines (C=N) yet.');
  });
  /* ---- rings ---- */
  const tin=new Array(n).fill(-1),low=new Array(n).fill(0);let tm=0;const bridge=new Set();
  const dfsB=(v,pe)=>{tin[v]=low[v]=tm++;for(const e of adj[v]){if(e.bi===pe)continue;if(tin[e.to]>=0)low[v]=Math.min(low[v],tin[e.to]);else{dfsB(e.to,e.bi);low[v]=Math.min(low[v],low[e.to]);if(low[e.to]>tin[v])bridge.add(e.bi)}}};
  for(let i=0;i<n;i++)if(tin[i]<0)dfsB(i,-1);
  const ringAdj=A.map(()=>[]);G.bonds.forEach((b,bi)=>{if(!bridge.has(bi)){ringAdj[b.a].push(b.b);ringAdj[b.b].push(b.a)}});
  const ringOf=new Array(n).fill(-1),rings=[];
  for(let i=0;i<n;i++){
    if(!ringAdj[i].length||ringOf[i]>=0)continue;
    const comp=[],st=[i],seen=new Set([i]);while(st.length){const x=st.pop();comp.push(x);for(const y of ringAdj[x])if(!seen.has(y)){seen.add(y);st.push(y)}}
    if(comp.some(x=>ringAdj[x].length!==2))throw NameErr('Bondline can\'t name fused, bridged or spiro ring systems yet.');
    if(comp.some(x=>A[x].el!=='C'))throw NameErr('Bondline can\'t name rings containing N or O (heterocycles) yet.');
    const cyc=[i];let prev=-1,cur=i;for(;;){const nx=ringAdj[cur].find(y=>y!==prev&&(cyc.length<2||y!==cyc[cyc.length-2]));if(nx===i||nx==null)break;cyc.push(nx);prev=cur;cur=nx;if(cyc.length>comp.length)break}
    const k=rings.length;cyc.forEach(x=>ringOf[x]=k);
    const bondsO=cyc.map((x,t)=>bo(x,cyc[(t+1)%cyc.length]));
    const benz=cyc.length===6&&bondsO.filter(o=>o===2).length===3&&bondsO.every((o,t)=>o!==bondsO[(t+1)%6]);
    if(cyc.length>20)throw NameErr('That ring is too large for Bondline to name.');
    rings.push({atoms:cyc,benz,size:cyc.length,mb:benz?3:bondsO.filter(o=>o>1).length});
  }
  G.bonds.forEach(b=>{const r1=rings[ringOf[b.a]],r2=rings[ringOf[b.b]];if(ringOf[b.a]>=0&&ringOf[b.b]>=0&&ringOf[b.a]!==ringOf[b.b]&&r1.size===r2.size&&r1.benz===r2.benz&&r1.mb===r2.mb)throw NameErr('Bondline can\'t name ring assemblies (two rings joined directly, like biphenyl) yet.')});
  /* ---- functional groups ---- */
  const grp=[],cType=new Array(n).fill(null);
  const oDbl=c=>nb(c).find(e=>e.o===2&&A[e.to].el==='O');
  const acylC=c=>A[c].el==='C'&&!!oDbl(c);
  A.forEach((a,c)=>{
    if(a.el!=='C')return;const od=oDbl(c);
    const tripN=nb(c).find(e=>e.o===3&&A[e.to].el==='N');
    if(tripN){if(ringOf[c]>=0)throw NameErr('Bondline can\'t name this ring.');grp.push({type:'nitrile',X:c,parts:[tripN.to]});cType[c]='nitrile';return}
    if(!od)return;
    const het=nb(c).filter(e=>e.o===1&&A[e.to].el!=='C');
    if(ringOf[c]>=0){if(het.length)throw NameErr('Bondline can\'t name lactones, lactams or other heterocycles yet.');grp.push({type:'ketone',X:c,parts:[od.to]});cType[c]='ketone';return}
    if(het.length>1)throw NameErr('Bondline can\'t name carbonates, carbamates or ureas yet.');
    if(!het.length){const cn=nb(c).filter(e=>A[e.to].el==='C').length;if(cn>=2){grp.push({type:'ketone',X:c,parts:[od.to]});cType[c]='ketone'}else{grp.push({type:'aldehyde',X:c,parts:[od.to]});cType[c]='aldehyde'}return}
    const h=het[0].to,he=A[h].el;
    if(he==='O'){
      const other=nb(h).find(e=>e.to!==c);
      if(!other){grp.push({type:'acid',X:c,parts:[od.to,h]});cType[c]='acid';return}
      if(acylC(other.to))throw NameErr('Bondline can\'t name acid anhydrides yet.');
      grp.push({type:'ester',X:c,parts:[od.to,h],O:h,R:other.to});cType[c]='ester';return}
    if(he==='N'){if(isNitroN(h))throw NameErr('Bondline can\'t name this group yet.');if(nb(h).filter(e=>acylC(e.to)).length>1)throw NameErr('Bondline can\'t name imides yet.');grp.push({type:'amide',X:c,parts:[od.to,h],N:h});cType[c]='amide';return}
    if(HALO[he]){grp.push({type:'halide',X:c,parts:[od.to,h],hal:he});cType[c]='halide';return}
    throw NameErr('Bondline can\'t name this group yet.');
  });
  A.forEach((a,i)=>{
    if(a.el==='O'&&!nitroO.has(i)&&deg(i)===1&&nb(i)[0].o===1&&!acylC(nb(i)[0].to))grp.push({type:'alcohol',C:nb(i)[0].to,parts:[i],O:i});
    if(a.el==='N'&&!isNitroN(i)&&nb(i).every(e=>e.o===1)&&!nb(i).some(e=>acylC(e.to)))grp.push({type:'amine',N:i,parts:[i],Cs:nb(i).map(e=>e.to)});
  });
  const pType=PRIO.find(t=>grp.some(g=>g.type===t))||null;
  const pGroups=grp.filter(g=>g.type===pType);
  /* carbons that may not be part of a parent chain */
  const EX=new Set();
  grp.forEach(g=>{if((CTYPE.has(g.type)&&g.type!=='aldehyde')&&g.type!==pType)EX.add(g.X)});
  if(pType==='ester'){
    const acidCs=new Set(pGroups.map(g=>g.X));
    pGroups.forEach(g=>{const st=[g.R],seen=new Set([g.R,g.O]);while(st.length){const x=st.pop();EX.add(x);if(acidCs.has(x))throw NameErr('Bondline can\'t name this ester yet (it links two acid groups).');for(const e of nb(x))if(!seen.has(e.to)){seen.add(e.to);st.push(e.to)}}});
  }
  const halEls=new Set(pGroups.filter(g=>g.type==='halide').map(g=>g.hal));if(halEls.size>1)throw NameErr('Bondline can\'t name mixed acid halides yet.');
  /* ---- substituent naming ---- */
  const memo=new Map();
  const isSimple=s=>s.simple;
  function subName(q,from,order){
    const key=q+'|'+from+'|'+order;if(memo.has(key))return memo.get(key);
    const r=subName0(q,from,order);r.key=r.simple?r.name.replace(/^(tert|sec)-/,''):r.name.replace(/[^a-z]/gi,'').toLowerCase();memo.set(key,r);return r;
  }
  function subName0(q,from,order){
    const a=A[q];
    if(HALO[a.el])return{name:HALO[a.el],simple:true};
    if(a.el==='O'){
      if(order!==1)throw NameErr('Bondline can\'t name this group yet.');
      const o=nb(q).find(e=>e.to!==from);if(!o)return{name:'hydroxy',simple:true};
      if(acylC(o.to))return{name:acylName(o.to,q).name+'oxy',simple:false};
      return alkoxy(o.to,q);
    }
    if(a.el==='N'){
      if(isNitroN(q))return{name:'nitro',simple:true};
      const others=nb(q).filter(e=>e.to!==from).map(e=>e.to);
      const acyl=others.filter(acylC);
      if(acyl.length){if(others.length>1)throw NameErr('Bondline can\'t name this amide group yet.');const an=acylName(acyl[0],q);if(!an.amido)throw NameErr('Bondline can\'t name this amide group yet.');return{name:an.amido,simple:!!an.simple}}
      if(!others.length)return{name:'amino',simple:true};
      return{name:groupWords(others.map(c=>subName(c,q,1)))+'amino',simple:false};
    }
    // carbon
    if(ringOf[q]>=0)return ringSub(q,from,order,order===2?'ylidene':'yl');
    if(order===1){
      if(cType[q]==='nitrile')return{name:'cyano',simple:true};
      if(oDbl(q)){
        const t=cType[q];
        if(t==='acid')return{name:'carboxy',simple:true};
        if(t==='ester'){const g=grp.find(x=>x.X===q),ak=alkoxy(g.R,g.O);return{name:(ak.simple?ak.name:'('+ak.name+')')+'carbonyl',simple:false}}
        if(t==='halide'){const g=grp.find(x=>x.X===q);return{name:HALO[g.hal]+'carbonyl',simple:false}}
        if(t==='amide'){const g=grp.find(x=>x.X===q),subs=nb(g.N).filter(e=>e.to!==q).map(e=>subName(e.to,g.N,1));return subs.length?{name:groupWords(subs)+'carbamoyl',simple:false}:{name:'carbamoyl',simple:true}}
        if(t==='aldehyde'&&!nb(q).some(e=>e.to!==from&&A[e.to].el==='C'))return{name:'formyl',simple:true};
        return acylName(q,from);
      }
    }
    return chainSub(q,from,order,order===2?'ylidene':'yl');
  }
  function groupWords(subs){
    // e.g. methyl, methyl → dimethyl ; ethyl, methyl → ethyl(methyl)
    const by=new Map();subs.forEach(s=>{if(!by.has(s.name))by.set(s.name,{s,c:0});by.get(s.name).c++});
    const items=[...by.values()].sort((x,y)=>x.s.key<y.s.key?-1:x.s.key>y.s.key?1:0);
    const one=(it)=>{const m=it.c>1?(it.s.simple?MULT[it.c]:MULTC[it.c]):'';return m+(it.s.simple?it.s.name:'('+it.s.name+')')};
    return items.map((it,k)=>k===0?one(it):'('+(it.c>1?(it.s.simple?MULT[it.c]:MULTC[it.c]):'')+it.s.name+')').join('');
  }
  function alkoxy(r,o){
    const s=subName(r,o,1),nm=s.name;
    const map={isopropyl:'isopropoxy','tert-butyl':'tert-butoxy','sec-butyl':'sec-butoxy',isobutyl:'isobutoxy',benzyl:'benzyloxy',phenyl:'phenoxy'};
    if(map[nm])return{name:map[nm],simple:true};
    if(ringOf[r]<0&&/(meth|eth|prop|but)yl$/.test(nm)&&!/-yl$/.test(nm)&&!/en|yn/.test(nm.replace(/(meth|eth|prop|but)yl$/,'')))return{name:nm.replace(/yl$/,'oxy'),simple:s.simple};
    if(/phenyl$/.test(nm))return{name:nm.replace(/phenyl$/,'phenoxy'),simple:s.simple};
    return{name:(s.simple?nm:'('+nm+')')+'oxy',simple:false};
  }
  function acylName(X,from){
    const r=nb(X).filter(e=>e.to!==from&&A[e.to].el==='C');
    if(!r.length)return{name:'formyl',simple:true,amido:'formamido'};
    if(ringOf[r[0].to]>=0){const rs=ringSub(r[0].to,X,1,'carbonyl');return Object.assign(rs,{amido:rs.name==='benzoyl'?'benzamido':null})}
    const cs=chainSub(X,from,1,'oyl');
    return cs;
  }
  /* collect prefixes on a set of skeleton atoms (path or ring), skipping `skip` atoms */
  function prefixesOn(atoms,skipSet,consumed,from){
    const inSet=new Set(atoms),out=[];
    atoms.forEach(p=>{for(const e of nb(p)){const q=e.to;if(inSet.has(q)||q===from||skipSet.has(q)||consumed.has(q))continue;
      if(e.o===2&&A[q].el==='O'){out.push({atom:p,name:'oxo',simple:true,key:'oxo'});continue}
      if(e.o===3)throw NameErr('Bondline can\'t name this structure yet.');
      const s=subName(q,p,e.o);out.push({atom:p,name:s.name,simple:s.simple,key:s.key})}});
    return out;
  }
  function chainSub(q,from,order,kind){
    // longest chain starting at q among acyclic carbons that are not acid-type/nitrile (except q itself for acyl)
    const ok=x=>A[x].el==='C'&&ringOf[x]<0&&(x===q||!(cType[x]&&cType[x]!=='aldehyde'&&cType[x]!=='ketone'));
    const paths=[];const walk=(v,path)=>{paths.push(path);for(const e of nb(v)){if(e.to===from||path.includes(e.to)||!ok(e.to))continue;walk(e.to,path.concat(e.to))}};
    walk(q,[q]);
    let best=null;
    for(const P of paths){try{
      const unsat=[];for(let i=0;i+1<P.length;i++){const o=bo(P[i],P[i+1]);if(o>1)unsat.push({loc:i+1,o})}
      const consumed=new Set();if(kind==='oyl'){const od=oDbl(q);if(od)consumed.add(od.to)}
      const pre=prefixesOn(P,new Set(),consumed,from).map(x=>Object.assign(x,{loc:P.indexOf(x.atom)+1}));
      const alpha=pre.slice().sort((x,y)=>x.key<y.key?-1:x.key>y.key?1:x.loc-y.loc).map(x=>x.loc);
      const k=[-P.length,-unsat.length,-unsat.filter(u=>u.o===2).length,sortNum(unsat.map(u=>u.loc)),sortNum(unsat.filter(u=>u.o===2).map(u=>u.loc)),-pre.length,sortNum(pre.map(x=>x.loc)),alpha,pre.map(x=>x.key).sort()];
      if(!best||nmCmpArr(k,best.k)<0)best={P,unsat,pre,k};
    }catch(e){if(!e.nameErr)throw e}}
    if(!best)throw NameErr('Bondline can\'t name this structure yet.');
    const{P,unsat,pre}=best,len=P.length;if(len>20)throw NameErr('That chain is too long for Bondline to name.');
    const showLoc=len>1;
    const pstr=formatPrefixes(pre.map(x=>({loc:x.loc,name:x.name,simple:x.simple,key:x.key})),showLoc);
    const enes=unsat.filter(u=>u.o===2).map(u=>u.loc),ynes=unsat.filter(u=>u.o===3).map(u=>u.loc);
    if(kind==='oyl'){
      if(len===2&&!unsat.length&&!pre.length)return{name:'acetyl',simple:true,amido:'acetamido'};
      const core=unsat.length?unsatCore(STEMS[len],enes,ynes,true):STEMS[len]+'an';
      return{name:pstr+core+'oyl',simple:!pre.length&&!unsat.length,amido:pre.length?null:core+'amido'};
    }
    const suf=kind==='ylidene'?'ylidene':'yl';
    let name;
    if(!unsat.length)name=pstr+STEMS[len]+suf;
    else if(len===2)name=pstr+STEMS[2]+(enes.length?'en':'yn')+suf;
    else name=pstr+unsatCore(STEMS[len],enes,ynes,true)+'-1-'+suf;
    const map={'1-methylethyl':'isopropyl','1,1-dimethylethyl':'tert-butyl','2-methylpropyl':'isobutyl','1-methylpropyl':'sec-butyl','phenylmethyl':'benzyl'};
    if(map[name])return{name:map[name],simple:true};
    return{name,simple:!pre.length&&(!unsat.length||len===2)};
  }
  function unsatCore(stem,enes,ynes,show){
    const needA=enes.length>1||(!enes.length&&ynes.length>1);let s=stem+(needA?'a':'');
    if(enes.length)s+=(show?'-'+enes.join(',')+'-':'')+MULT[enes.length]+'en';
    if(ynes.length)s+=(show?'-'+ynes.join(',')+'-':'')+MULT[ynes.length]+'yn';
    if(!enes.length&&!ynes.length)s+='an';
    return s;
  }
  function ringNumberings(R,startAtom){
    const cyc=R.atoms,N=cyc.length,out=[];
    const starts=startAtom!=null?[cyc.indexOf(startAtom)]:cyc.map((_,i)=>i);
    for(const s of starts)for(const d of [1,-1]){const o=[];for(let t=0;t<N;t++)o.push(cyc[((s+d*t)%N+N)%N]);out.push(o)}
    return out;
  }
  function ringUnsat(R,order){if(R.benz)return[];const N=order.length,u=[];for(let i=0;i<N;i++){const o=bo(order[i],order[(i+1)%N]);if(o>1)u.push({loc:i+1,o})}return u}
  function ringSub(q,from,order,kind){
    const R=rings[ringOf[q]];let best=null;
    for(const O of ringNumberings(R,q)){
      const unsat=ringUnsat(R,O);
      const pre=prefixesOn(O,new Set(),new Set(),from).map(x=>Object.assign(x,{loc:O.indexOf(x.atom)+1}));
      const alpha=pre.slice().sort((x,y)=>x.key<y.key?-1:x.key>y.key?1:x.loc-y.loc).map(x=>x.loc);
      const k=[sortNum(unsat.map(u=>u.loc)),sortNum(pre.map(x=>x.loc)),alpha];
      if(!best||nmCmpArr(k,best.k)<0)best={O,unsat,pre,k};
    }
    const{unsat,pre}=best;const pstr=formatPrefixes(pre.map(x=>({loc:x.loc,name:x.name,simple:x.simple,key:x.key})),true);
    const enes=unsat.filter(u=>u.o===2).map(u=>u.loc),ynes=unsat.filter(u=>u.o===3).map(u=>u.loc);
    let name;
    if(R.benz){if(kind==='ylidene')throw NameErr('Bondline can\'t name this structure.');name=pstr+(kind==='carbonyl'?'benzoyl':'phenyl')}
    else{
      const stem='cyclo'+STEMS[R.size];
      if(kind==='carbonyl')name=pstr+(unsat.length?unsatCore(stem,enes,ynes,true)+'e-1-carbonyl':stem+'anecarbonyl');
      else if(!unsat.length)name=pstr+stem+(kind==='ylidene'?'ylidene':'yl');
      else name=pstr+unsatCore(stem,enes,ynes,true)+'-1-'+(kind==='ylidene'?'ylidene':'yl');
    }
    return{name,simple:!pre.length&&!unsat.length};
  }
  function formatPrefixes(list,showLoc){
    const by=new Map();list.forEach(x=>{if(!by.has(x.name))by.set(x.name,{name:x.name,simple:x.simple,key:x.key,locs:[]});by.get(x.name).locs.push(x.loc)});
    const items=[...by.values()].sort((x,y)=>x.key<y.key?-1:x.key>y.key?1:x.name<y.name?-1:1);
    let s='';
    items.forEach(it=>{
      const c=it.locs.length,amb=!showLoc&&s&&!/^(fluoro|chloro|bromo|iodo|hydroxy|amino|nitro|oxo|cyano|formyl|carboxy|carbamoyl)$/.test(it.name),mult=c>1?(it.simple?MULT[c]:MULTC[c]):'',nm=it.simple&&!amb?it.name:'('+it.name+')';
      const show=showLoc||it.locs.some(l=>typeof l!=='number');
      const locs=showLoc?it.locs:it.locs.filter(l=>typeof l!=='number');
      const piece=(show&&locs.length?locJoin(locs)+'-':'')+mult+nm;
      s+=(s&&/^[0-9N]/.test(piece)?'-':'')+piece;
    });
    return s;
  }
  /* ---- parent candidates ---- */
  const cands=[];
  rings.forEach((R,k)=>{if(R.atoms.some(x=>EX.has(x)))return;cands.push({ring:true,R,atoms:R.atoms})});
  const chainOK=x=>A[x].el==='C'&&ringOf[x]<0&&!EX.has(x);
  const cc=[];for(let i=0;i<n;i++)if(chainOK(i))cc.push(i);
  const cadj=new Map(cc.map(i=>[i,nb(i).filter(e=>chainOK(e.to)).map(e=>e.to)]));
  for(const u of cc){
    const par=new Map([[u,-1]]),q=[u];while(q.length){const x=q.shift();for(const y of cadj.get(x))if(!par.has(y)){par.set(y,x);q.push(y)}}
    for(const v of cc){if(v<u||!par.has(v))continue;const P=[];let x=v;while(x!==-1){P.push(x);x=par.get(x)}cands.push({ring:false,atoms:P.reverse()})}
  }
  const inCand=(c,set)=>{const S=c.set||(c.set=new Set(c.atoms));return set.filter(x=>S.has(x))};
  function pInCand(c){
    const S=c.set||(c.set=new Set(c.atoms));
    return pGroups.filter(g=>{
      if(CTYPE.has(g.type)){if(!c.ring)return S.has(g.X);return nb(g.X).some(e=>S.has(e.to))}
      if(g.type==='ketone')return S.has(g.X);
      if(g.type==='alcohol')return S.has(g.C);
      if(g.type==='amine')return g.Cs.some(x=>S.has(x));
      return false});
  }
  cands.forEach(c=>{c.pg=pInCand(c);c.pc=c.pg.length;
    if(c.ring){c.size=c.R.size;c.mb=c.R.mb;c.db=c.R.benz?3:0}
    else{let mb=0,db=0;for(let i=0;i+1<c.atoms.length;i++){const o=bo(c.atoms[i],c.atoms[i+1]);if(o>1)mb++;if(o===2)db++}c.size=c.atoms.length;c.mb=mb;c.db=db}
    if(!c.ring&&c.pg.filter(g=>CTYPE.has(g.type)).length>2)c.bad=true;
  });
  let pool=cands.filter(c=>!c.bad);
  if(!pool.length)throw NameErr('Bondline can\'t find a parent chain for this structure.');
  const maxpc=Math.max(...pool.map(c=>c.pc));pool=pool.filter(c=>c.pc===maxpc);
  if(pool.some(c=>c.ring))pool=pool.filter(c=>c.ring);
  const k0=c=>[-c.size,-c.mb,-c.db];
  pool.sort((x,y)=>nmCmpArr(k0(x),k0(y)));pool=pool.filter(c=>nmCmpArr(k0(c),k0(pool[0]))===0);
  /* ---- evaluate numbering for remaining candidates ---- */
  function evalCand(c){
    const S=new Set(c.atoms),consumed=new Set(),words=[],nPre=[];
    c.pg.forEach(g=>{
      g.parts.forEach(x=>consumed.add(x));
      if(c.ring&&CTYPE.has(g.type)){consumed.add(g.X);g.parts.forEach(x=>consumed.add(x))}
      if(g.type==='ester'){const st=[g.R],seen=new Set([g.R,g.O]);while(st.length){const x=st.pop();consumed.add(x);for(const e of nb(x))if(!seen.has(e.to)){seen.add(e.to);st.push(e.to)}}words.push(subName(g.R,g.O,1))}
      if(g.type==='amide'){nb(g.N).forEach(e=>{if(e.to!==g.X)nPre.push({att:g.X,...pick(subName(e.to,g.N,1))})})}
      if(g.type==='amine'){const att=g.Cs.find(x=>S.has(x));nb(g.N).forEach(e=>{if(!S.has(e.to))nPre.push({att,...pick(subName(e.to,g.N,1))})});g.Cs.forEach(x=>{if(!S.has(x))consumed.add(x)})}
    });
    const multiN=c.pg.filter(g=>g.type==='amine'||g.type==='amide').length>1;
    if(multiN&&nPre.length){const at=c.pg.filter(g=>g.type==='amine'||g.type==='amide').map(g=>g.type==='amide'?(c.ring?nb(g.X).find(e=>S.has(e.to)).to:g.X):g.Cs.find(x=>S.has(x)));if(new Set(at).size<at.length)throw NameErr('Bondline can\'t name this compound yet (two substituted N groups on one carbon).')}
    const pre0=prefixesOn(c.atoms,new Set(),consumed,-1);
    const nums=c.ring?ringNumberings(c.R,null):(c.atoms.length>1?[c.atoms,c.atoms.slice().reverse()]:[c.atoms]);
    let best=null;
    for(const O of nums){
      const loc=x=>O.indexOf(x)+1;
      const pl=sortNum(c.pg.map(g=>{if(CTYPE.has(g.type)){if(!c.ring)return loc(g.X);return loc(nb(g.X).find(e=>S.has(e.to)).to)}if(g.type==='ketone')return loc(g.X);if(g.type==='alcohol')return loc(g.C);return loc(g.Cs.find(x=>S.has(x)))}));
      const unsat=c.ring?ringUnsat(c.R,O):(()=>{const u=[];for(let i=0;i+1<O.length;i++){const o=bo(O[i],O[i+1]);if(o>1)u.push({loc:i+1,o})}return u})();
      const pre=pre0.map(x=>Object.assign({},x,{loc:loc(x.atom)}));
      const npre=nPre.map(x=>Object.assign({},x,{loc:multiN?'N'+(c.ring&&x.att!=null&&!S.has(x.att)?loc(nb(x.att).find(e=>S.has(e.to)).to):loc(x.att)):'N'}));
      const alpha=pre.slice().sort((x,y)=>x.key<y.key?-1:x.key>y.key?1:x.loc-y.loc).map(x=>x.loc);
      const sd=stereoDesc(O,c);
      const k=[pl,sortNum(unsat.map(u=>u.loc)),sortNum(unsat.filter(u=>u.o===2).map(u=>u.loc)),-(pre.length+nPre.length),sortNum(pre.map(x=>x.loc)),alpha,sd.order];
      if(!best||nmCmpArr(k,best.k)<0)best={O,pl,unsat,pre,npre,k,sd};
    }
    return Object.assign(best,{words,c});
  }
  function pick(s){return{name:s.name,simple:s.simple,key:s.key}}
  function stereoDesc(O,c){
    const loc=x=>O.indexOf(x)+1,list=[];let outside=0;
    for(const[as,lab]of Object.entries(stereo.centres||{})){const a=+as;if(O.includes(a))list.push({loc:loc(a),lab});else{outside++;list.push({loc:null,lab})}}
    for(const[bs,lab]of Object.entries(stereo.dbs||{})){const b=G.bonds[+bs];if(!b)continue;const i=O.indexOf(b.a),j=O.indexOf(b.b);
      if(i>=0&&j>=0&&(Math.abs(i-j)===1||(c.ring&&Math.abs(i-j)===O.length-1))){const l=Math.abs(i-j)===1?Math.min(i,j)+1:O.length;list.push({loc:l,lab})}else{outside++;list.push({loc:null,lab})}}
    list.sort((x,y)=>(x.loc||99)-(y.loc||99));
    return{list,outside,order:list.map(x=>({Z:0,E:1,R:0,S:1})[x.lab])};
  }
  const evals=[];let lastErr=null;for(const c of pool){try{evals.push(evalCand(c))}catch(e){if(!e.nameErr)throw e;lastErr=e}}
  if(!evals.length)throw lastErr||NameErr('Bondline can\'t name this structure yet.');
  evals.sort((x,y)=>nmCmpArr(x.k,y.k)||nmCmpArr(x.pre.map(p=>p.key).sort(),y.pre.map(p=>p.key).sort()));
  const E=evals[0],c=E.c,N=c.atoms.length;
  /* ---- assemble ---- */
  const pg=c.pg,pk=pg.length;
  const isBz=c.ring&&c.R.benz,ringC=c.ring&&!isBz;
  const numPre=E.pre.length,ene=E.unsat.filter(u=>u.o===2).map(u=>u.loc),yne=E.unsat.filter(u=>u.o===3).map(u=>u.loc);
  const nFeat=pk+E.unsat.length+numPre;
  let showPre=true,showSfx=true,showUns=true;
  if(!c.ring){
    if(N===1){showPre=showSfx=showUns=false}
    else if(N===2&&nFeat===1){showPre=showSfx=showUns=false}
    else{if(nFeat===1&&pType==='ketone'&&N===3&&pk===1)showSfx=false;if(nFeat===1&&E.unsat.length===1&&N<=3)showUns=false}
  }else if(ringC){
    if(nFeat===1){showPre=showSfx=showUns=false}
    if(ene.length===1&&!yne.length&&ene[0]===1&&!pk)showUns=false;
  }else{ // benzene
    if(!pk&&numPre===1)showPre=false;
  }
  if(pType&&CTYPE.has(pType)&&!c.ring)showSfx=false;
  const allPre=E.pre.map(x=>({loc:x.loc,name:x.name,simple:x.simple,key:x.key})).concat(E.npre.map(x=>({loc:x.loc,name:x.name,simple:x.simple,key:x.key})));
  const pstr=formatPrefixes(allPre,showPre);
  let parent;
  const sfxLocs=E.pl;
  if(isBz){
    if(!pk)parent='benzene';
    else if(pk===1&&RETAINED_BZ[pType]){parent=RETAINED_BZ[pType];if(pType==='halide')parent+=' '+HALIDE[pg[0].hal]}
    else{
      if(pType==='ketone')throw NameErr('Bondline can\'t name this structure.');
      const base=CTYPE.has(pType)?SFX_RING[pType]:(pType==='alcohol'?'ol':'amine');
      let sf=MULT[pk]+base;if(pType==='halide')sf+=' '+MULT[pk]+HALIDE[pg[0].hal];
      parent='benzene-'+sfxLocs.join(',')+'-'+sf;
    }
  }else{
    const stem=(ringC?'cyclo':'')+STEMS[N];if(N>20)throw NameErr('That chain is too long for Bondline to name.');
    let core=unsatCore(stem,ene,yne,showUns);
    let sf='';
    if(pType){
      if(c.ring&&CTYPE.has(pType)){sf=(pk>1?MULT[pk]:'')+SFX_RING[pType];if(pType==='halide')sf+=' '+(pk>1?MULT[pk]:'')+HALIDE[pg[0].hal]}
      else if(CTYPE.has(pType)){sf=pType==='halide'?(pk>1?'dioyl '+MULT[pk]+HALIDE[pg[0].hal]:'oyl '+HALIDE[pg[0].hal]):SFX_CHAIN[pType][pk>1?1:0]}
      else sf=MULT[pk]+({ketone:'one',alcohol:'ol',amine:'amine'})[pType];
      if(pType==='ester'&&c.ring)sf=(pk>1?MULT[pk]:'')+'carboxylate';
    }
    if(!sf)parent=core+'e';
    else{
      const vowel=/^[aeiouy]/.test(sf);
      const locPart=(showSfx&&(c.ring||!CTYPE.has(pType)))?'-'+sfxLocs.join(',')+'-':'';
      parent=core+(vowel?'':'e')+locPart+sf;
      if(locPart&&vowel)parent=core+locPart+sf;
    }
  }
  let name=pstr+parent;
  const sd=E.sd;let sp='';
  if(sd.list.length===1)sp='('+sd.list[0].lab+')-';
  else if(sd.list.length>1){if(sd.outside)notes.push('Some stereocentres are outside the main chain, so R/S and E/Z labels are left out of this name.');else sp='('+sd.list.map(x=>x.loc+x.lab).join(',')+')-'}
  if(pType==='ester'){
    const S=new Set(c.atoms),locOf=g=>{const at=c.ring?nb(g.X).find(e=>S.has(e.to)).to:g.X;return E.O.indexOf(at)+1};
    const ws=pg.map(g=>({w:subName(g.R,g.O,1),loc:locOf(g)}));
    const names=new Set(ws.map(x=>x.w.name));
    let words;
    if(names.size===1){const w=ws[0].w,k=ws.length;words=k>1?(w.simple?MULT[k]+w.name:MULTC[k]+'('+w.name+')'):w.name}
    else words=ws.sort((x,y)=>x.w.key<y.w.key?-1:x.w.key>y.w.key?1:x.loc-y.loc).map(x=>x.loc+'-'+(x.w.simple?x.w.name:'('+x.w.name+')')).join(' ');
    // a single stereocentre in the alkyl (alcohol) part belongs in front of that word
    const rAtoms=new Set();pg.forEach(g=>{const st=[g.R],seen=new Set([g.R,g.O]);while(st.length){const x=st.pop();rAtoms.add(x);for(const e of nb(x))if(!seen.has(e.to)){seen.add(e.to);st.push(e.to)}}});
    const inR=Object.keys(stereo.centres||{}).filter(a=>rAtoms.has(+a)).length+Object.keys(stereo.dbs||{}).filter(b=>{const bb=G.bonds[+b];return bb&&rAtoms.has(bb.a)}).length;
    if(sd.list.length===1&&inR===1)name=sp+words+' '+name;
    else if(inR>0&&sd.list.length>1){notes.push('Some stereocentres are in the ester\'s alkyl group, so R/S and E/Z labels are left out of this name.');name=words+' '+name}
    else name=words+' '+sp+name;
  }else name=sp+name;
  const plain=name.replace(/^\([^)]*\)-/,'');
  const common=COMMON_NAMES[name]||COMMON_NAMES[plain]||null;
  return{name,common:common&&common!==name?common:null,notes};
}
function analyseDrawing(d){
  const out=[];
  for(const comp of molComponents(d)){
    const m=buildMol(d,comp.ids),F=molFormula(m),issues=molChecks(m).concat(extraChecks(m,d));
    const cip=cipFromDrawing(m);
    const G=foldH(m),st={centres:{},dbs:{}};
    cip.centres.forEach(c=>{if(c.label&&G.map.has(c.atom))st.centres[G.map.get(c.atom)]=c.label});
    cip.dbs.forEach(x=>{if(!x.label)return;const b=m.bonds[x.bond],ga=G.map.get(b.a),gb=G.map.get(b.b);const bi=G.bonds.findIndex(q=>(q.a===ga&&q.b===gb)||(q.a===gb&&q.b===ga));if(bi>=0)st.dbs[bi]=x.label});
    let nm=null,err=null;
    if(!issues.some(i=>i.kind==='valence')){try{nm=nameMolecule(G,st)}catch(e){err=e.nameErr?e.message:'Bondline couldn\'t name this structure.';if(!e.nameErr)console.warn(e)}}
    else err='Fix the bonding problem to get a name.';
    const undef=cip.centres.filter(c=>!c.label).length+cip.dbs.filter(x=>!x.label).length;
    const labelled=new Set(cip.centres.filter(c=>c.label).map(c=>c.atom));
    const wedgedUnlabelled=m.bonds.some(b=>b.stereo&&!labelled.has(b.a)&&m.atoms[b.a].el!=='H');
    if(nm&&wedgedUnlabelled)nm.notes.push('Bondline can\'t include ring cis/trans (or this kind of stereocentre) in names yet, so the name doesn\'t say which isomer this is.');
    let smiles=null;try{smiles=toSmiles(G,st)}catch(e){}
    out.push({comp,m,formula:F,issues,cip,name:nm,nameErr:err,undefStereo:undef,smiles});
  }
  return out;
}
const NP_STEMS=STEMS.slice(1).map((s,i)=>[s,i+1]).concat([['eicos',20]]).sort((a,b)=>b[0].length-a[0].length);
const NP_MULT={di:2,tri:3,tetra:4,penta:5,hexa:6,bis:2,tris:3,tetrakis:4};
const NP_COMMON={
  'acetic acid':'CC(=O)O','formic acid':'OC=O','acetone':'CC(C)=O','acetaldehyde':'CC=O','formaldehyde':'C=O','toluene':'Cc1ccccc1','styrene':'C=Cc1ccccc1',
  'benzyl alcohol':'OCc1ccccc1','acetophenone':'CC(=O)c1ccccc1','diethyl ether':'CCOCC','ether':'CCOCC','dimethyl ether':'COC','acetonitrile':'CC#N','chloroform':'ClC(Cl)Cl',
  'dcm':'ClCCl','methylene chloride':'ClCCl','carbon tetrachloride':'ClC(Cl)(Cl)Cl','isopropanol':'CC(C)O','isopropyl alcohol':'CC(C)O','ipa':'CC(C)O','tert-butanol':'CC(C)(C)O','t-butanol':'CC(C)(C)O','tert-butyl alcohol':'CC(C)(C)O',
  'ethylene glycol':'OCCO','glycerol':'OCC(O)CO','glycerine':'OCC(O)CO','ethyl acetate':'CCOC(C)=O','methyl acetate':'COC(C)=O','acetamide':'CC(N)=O','acetyl chloride':'CC(Cl)=O',
  'phthalic acid':'OC(=O)c1ccccc1C(=O)O','terephthalic acid':'OC(=O)c1ccc(C(=O)O)cc1','lactic acid':'CC(O)C(=O)O','ethylene':'C=C','acetylene':'C#C','propylene':'CC=C',
  'salicylic acid':'OC(=O)c1ccccc1O','o-xylene':'Cc1ccccc1C','m-xylene':'Cc1cccc(C)c1','p-xylene':'Cc1ccc(C)cc1','succinic acid':'OC(=O)CCC(=O)O','oxalic acid':'OC(=O)C(=O)O',
  'malonic acid':'OC(=O)CC(=O)O','adipic acid':'OC(=O)CCCCC(=O)O','glycine':'NCC(=O)O','anisole':'COc1ccccc1','trimethylamine':'CN(C)C','diethylamine':'CCNCC','triethylamine':'CCN(CC)CC',
  'butadiene':'C=CC=C','isoprene':'C=CC(C)=C','acrolein':'C=CC=O','acrylic acid':'C=CC(=O)O','methacrylic acid':'C=C(C)C(=O)O','dmf':'CN(C)C=O','dimethylformamide':'CN(C)C=O',
  'mek':'CCC(C)=O','methyl ethyl ketone':'CCC(C)=O','ethyl methyl ketone':'CCC(C)=O','methyl isobutyl ketone':'CC(=O)CC(C)C','propylene glycol':'CC(O)CO','catechol':'Oc1ccccc1O','resorcinol':'Oc1cccc(O)c1','hydroquinone':'Oc1ccc(O)cc1',
  'p-cresol':'Cc1ccc(O)cc1','o-cresol':'Cc1ccccc1O','m-cresol':'Cc1cccc(O)c1','methyl salicylate':'COC(=O)c1ccccc1O','aspirin':'CC(=O)Oc1ccccc1C(=O)O','acetylsalicylic acid':'CC(=O)Oc1ccccc1C(=O)O',
  'cumene':'CC(C)c1ccccc1','isobutane':'CC(C)C','neopentane':'CC(C)(C)C','isopentane':'CCC(C)C','acetanilide':'CC(=O)Nc1ccccc1','vinyl chloride':'C=CCl','acrylonitrile':'C=CC#N',
  'propionic acid':'CCC(=O)O','butyric acid':'CCCC(=O)O','valeric acid':'CCCCC(=O)O','stearic acid':'CCCCCCCCCCCCCCCCCC(=O)O','palmitic acid':'CCCCCCCCCCCCCCCC(=O)O','pyruvic acid':'CC(=O)C(=O)O','citric acid':'OC(=O)CC(O)(CC(=O)O)C(=O)O',
  'benzene':'c1ccccc1','phenol':'Oc1ccccc1','aniline':'Nc1ccccc1','benzoic acid':'OC(=O)c1ccccc1','benzaldehyde':'O=Cc1ccccc1','nitrobenzene':'O=[N+]([O-])c1ccccc1','benzonitrile':'N#Cc1ccccc1','benzamide':'NC(=O)c1ccccc1',
  'pyridine':'c1ccncc1','pyrrole':'c1cc[nH]c1','furan':'c1ccoc1','thiophene':'c1ccsc1','imidazole':'c1c[nH]cn1','indole':'c1ccc2[nH]ccc2c1','naphthalene':'c1ccc2ccccc2c1','anthracene':'c1ccc2cc3ccccc3cc2c1',
  'quinoline':'c1ccc2ncccc2c1','thf':'C1CCOC1','tetrahydrofuran':'C1CCOC1','dioxane':'C1COCCO1','1,4-dioxane':'C1COCCO1','dmso':'CS(C)=O','dimethyl sulfoxide':'CS(C)=O','dmap':'CN(C)c1ccncc1','4-dimethylaminopyridine':'CN(C)c1ccncc1',
  'paracetamol':'CC(=O)Nc1ccc(O)cc1','acetaminophen':'CC(=O)Nc1ccc(O)cc1','ibuprofen':'CC(C)Cc1ccc(C(C)C(=O)O)cc1','caffeine':'Cn1c(=O)c2c(ncn2C)n(C)c1=O','urea':'NC(N)=O','water':'O','ammonia':'N','methane':'C',
  'l-alanine':'C[C@H](N)C(=O)O','alanine':'C[C@H](N)C(=O)O','d-alanine':'C[C@@H](N)C(=O)O','l-serine':'N[C@@H](CO)C(=O)O','serine':'N[C@@H](CO)C(=O)O','l-valine':'CC(C)[C@H](N)C(=O)O','valine':'CC(C)[C@H](N)C(=O)O',
  'l-leucine':'CC(C)C[C@H](N)C(=O)O','leucine':'CC(C)C[C@H](N)C(=O)O','l-phenylalanine':'N[C@@H](Cc1ccccc1)C(=O)O','phenylalanine':'N[C@@H](Cc1ccccc1)C(=O)O','l-cysteine':'N[C@@H](CS)C(=O)O','cysteine':'N[C@@H](CS)C(=O)O',
  'l-aspartic acid':'N[C@@H](CC(=O)O)C(=O)O','aspartic acid':'N[C@@H](CC(=O)O)C(=O)O','l-glutamic acid':'N[C@@H](CCC(=O)O)C(=O)O','glutamic acid':'N[C@@H](CCC(=O)O)C(=O)O','l-lysine':'NCCCC[C@H](N)C(=O)O','lysine':'NCCCC[C@H](N)C(=O)O',
  'l-proline':'OC(=O)[C@@H]1CCCN1','proline':'OC(=O)[C@@H]1CCCN1','l-tyrosine':'N[C@@H](Cc1ccc(O)cc1)C(=O)O','tyrosine':'N[C@@H](Cc1ccc(O)cc1)C(=O)O','glucose':'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O',
  'ethanol':'CCO','methanol':'CO','acetic anhydride':'CC(=O)OC(C)=O','benzoyl chloride':'O=C(Cl)c1ccccc1','mcpba':'OOC(=O)c1cccc(Cl)c1','nbs':'O=C1CCC(=O)N1Br','lda':'[Li+].CC(C)[N-]C(C)C','n-butyllithium':'CCCC[Li]','nbuli':'CCCC[Li]','n-buli':'CCCC[Li]',
  'sodium borohydride':'[Na+].[BH4-]','nabh4':'[Na+].[BH4-]','lithium aluminium hydride':'[Li+].[AlH4-]','lithium aluminum hydride':'[Li+].[AlH4-]','lialh4':'[Li+].[AlH4-]','methylmagnesium bromide':'C[Mg]Br','phenylmagnesium bromide':'Br[Mg]c1ccccc1','sodium hydride':'[Na+].[H-]',
  'n,n-dimethylacetamide':'CC(=O)N(C)C','dma':'CC(=O)N(C)C','benzophenone':'O=C(c1ccccc1)c1ccccc1','benzylamine':'NCc1ccccc1','butyraldehyde':'CCCC=O','butyronitrile':'CCCC#N','propionaldehyde':'CCC=O','valeraldehyde':'CCCCC=O',
  'ethanolamine':'NCCO','ethylamine':'CCN','methylamine':'CN','dimethylamine':'CNC','propylamine':'CCCN','isopropylamine':'CC(C)N','isobutyric acid':'CC(C)C(=O)O','isooctane':'CC(C)CC(C)(C)C','isovaleraldehyde':'CC(C)CC=O','isobutylene':'C=C(C)C',
  'meta-xylene':'Cc1cccc(C)c1','ortho-xylene':'Cc1ccccc1C','para-xylene':'Cc1ccc(C)cc1','methylacetylene':'CC#C','phenylamine':'Nc1ccccc1','allyl alcohol':'C=CCO','propargyl alcohol':'C#CCO','vinyl acetate':'C=COC(C)=O','ethylene oxide':'C1CO1',
  'cis-but-2-ene':'C/C=C\\C','cis-2-butene':'C/C=C\\C','trans-but-2-ene':'C/C=C/C','trans-2-butene':'C/C=C/C'
};
function npNorm(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/[‐-―−]/g,'-').replace(/[‘’′]/g,"'").replace(/\s*-\s*/g,'-').replace(/\s*,\s*/g,',').replace(/\(\s+/g,'(').replace(/\s+\)/g,')').replace(/\s+/g,' ').replace(/^\s|\s$|\.$/g,'').trim()}
function NPMol(){this.atoms=[];this.bonds=[]}
NPMol.prototype.add=function(el,charge){this.atoms.push({el,charge:charge||0});return this.atoms.length-1};
NPMol.prototype.bond=function(a,b,o){this.bonds.push({a,b,o:o||1})};
NPMol.prototype.frag=function(smi){const m=parseSmiles(smi),base=this.atoms.length;m.atoms.forEach(a=>this.add(a.el,a.charge));m.bonds.forEach(b=>this.bond(base+b.a,base+b.b,b.order));return base};
function npFail(msg){const e=new Error(msg||'');e.np=true;return e}
const NP_LEX=(()=>{
  const L={fluoro:'F',chloro:'Cl',bromo:'Br',iodo:'I',hydroxy:'O',amino:'N',nitro:'[N+](=O)[O-]',cyano:'C#N',
    isopropyl:'C(C)C','tert-butyl':'C(C)(C)C','t-butyl':'C(C)(C)C','sec-butyl':'C(C)CC',isobutyl:'CC(C)C',isopentyl:'CCC(C)C',neopentyl:'CC(C)(C)C',
    phenyl:'c1ccccc1',benzyl:'Cc1ccccc1',vinyl:'C=C',ethenyl:'C=C',ethynyl:'C#C',allyl:'CC=C',
    methoxy:'OC',ethoxy:'OCC',propoxy:'OCCC',butoxy:'OCCCC',isopropoxy:'OC(C)C','propan-2-yl':'C(C)C','butan-2-yl':'C(C)CC','2-methylpropan-2-yl':'C(C)(C)C','2-methylpropyl':'CC(C)C','1-methylethyl':'C(C)C','1,1-dimethylethyl':'C(C)(C)C','tert-butoxy':'OC(C)(C)C',isobutoxy:'OCC(C)C','sec-butoxy':'OC(C)CC',phenoxy:'Oc1ccccc1',benzyloxy:'OCc1ccccc1',
    formyl:'C=O',acetyl:'C(C)=O',benzoyl:'C(=O)c1ccccc1',carboxy:'C(=O)O',carbamoyl:'C(N)=O',methoxycarbonyl:'C(=O)OC',ethoxycarbonyl:'C(=O)OCC',
    acetyloxy:'OC(C)=O',acetoxy:'OC(C)=O',benzoyloxy:'OC(=O)c1ccccc1',acetamido:'NC(C)=O',benzamido:'NC(=O)c1ccccc1',formamido:'NC=O',
    methylamino:'NC',dimethylamino:'N(C)C',ethylamino:'NCC',diethylamino:'N(CC)CC',chlorocarbonyl:'C(Cl)=O',trifluoromethyl:'C(F)(F)F',mercapto:'S',sulfanyl:'S',methylsulfanyl:'SC'};
  const out={};for(const[k,v]of Object.entries(L))out[k]={smi:v,o:1};
  out.oxo={smi:'O',o:2};out.methylidene={smi:'C',o:2};out.methylene={smi:'C',o:2};out.ethylidene={smi:'CC',o:2};
  STEMS.slice(1).forEach((s,i)=>{out[s+'yl']={smi:'C'.repeat(i+1),o:1};out[s+'ylidene']={smi:'C'.repeat(i+1),o:2};if(i>0&&i<12){out[s+'anoyl']={smi:'C(=O)'+'C'.repeat(i),o:1};out[s+'anamido']={smi:'NC(=O)'+'C'.repeat(i),o:1}}});
  for(let n=3;n<=12;n++)out['cyclo'+STEMS[n]+'yl']={smi:'C1'+'C'.repeat(n-1)+'1',o:1};
  return out;
})();
const NP_LEX_KEYS=Object.keys(NP_LEX).sort((a,b)=>b.length-a.length);
const NP_SFX=['oic acid','oyl chloride','oyl bromide','oyl iodide','oyl fluoride','oyl dichloride','oyl dibromide','carboxylic acid','carboxylate','carbonyl chloride','carbonyl bromide','carbonyl iodide','carbonyl fluoride','carbonyl dichloride','carbonyl dibromide','carboxamide','carbonitrile','carbaldehyde','oate','amide','nitrile','amine','one','al','ol'];
function npParseSkeleton(p){
  // returns {cyclo,n,ene:[...],yne:[...],sfx,sfxN,sfxLocs,noUnsatLoc}
  let m=p.match(/^(cyclo)?/),i=m[0].length;const cyclo=!!m[1];
  const st=NP_STEMS.find(([s])=>p.startsWith(s,i));if(!st)return null;const n=st[1];i+=st[0].length;
  if(p[i]==='a'&&p.slice(i,i+2)!=='an')i++;
  const rest=p.slice(i);
  const re=/^(?:(an)|(?:-([\d,]+)-)?(di|tri|tetra)?en(?:(?:-([\d,]+)-)?(di|tri|tetra)?(yn))?|(?:-([\d,]+)-)?(di|tri|tetra)?(yn))(e)?(?:-([\d,]+)-)?(di|tri|tetra)?(.*)$/;
  const r=rest.match(re);if(!r)return null;
  let ene=[],yne=[];
  const cnt=w=>w?NP_MULT[w]:1,locs=s=>s?s.split(',').map(Number):null;
  if(!r[1]){
    if(r[9]){yne=locs(r[7])||null;if(yne&&yne.length!==cnt(r[8]))return null;if(!yne)yne=Array(cnt(r[8])).fill(null)}
    else{ene=locs(r[2])||null;if(ene&&ene.length!==cnt(r[3]))return null;if(!ene)ene=Array(cnt(r[3])).fill(null);
      if(r[6]){yne=locs(r[4])||null;if(yne&&yne.length!==cnt(r[5]))return null;if(!yne)yne=Array(cnt(r[5])).fill(null)}else if(r[4]||r[5])return null}
  }
  let sfx=r[13]||'';if(sfx&&!NP_SFX.includes(sfx))return null;
  const sfxN=cnt(r[12]);const sfxLocs=locs(r[11]);if(sfxLocs&&sfxLocs.length!==sfxN)return null;
  if(!sfx&&(r[11]||r[12]))return null;
  if(!sfx&&!r[10])return null; // hydrides end in -e
  if(sfx&&/^[aeiouy]/.test(sfx)&&r[10]&&!r[12])return null;
  return{cyclo,n,ene,yne,sfx,sfxN,sfxLocs};
}
const NP_BZ={'benzenecarbaldehyde':'carbaldehyde','benzenecarbonitrile':'carbonitrile','benzenecarboxylic acid':'carboxylic acid','benzene':null,'phenol':'ol','aniline':'amine','benzenamine':'amine','benzenol':'ol','benzoic acid':'carboxylic acid','benzaldehyde':'carbaldehyde','benzonitrile':'carbonitrile','benzamide':'carboxamide','benzoate':'carboxylate','benzoyl chloride':'carbonyl chloride','benzoyl bromide':'carbonyl bromide','toluene':'TOL'};
const NP_ALIAS={'acetic acid':'ethanoic acid','acetate':'ethanoate','acetamide':'ethanamide','acetaldehyde':'ethanal','acetonitrile':'ethanenitrile','acetyl chloride':'ethanoyl chloride','formic acid':'methanoic acid','formate':'methanoate','formamide':'methanamide','propionic acid':'propanoic acid','propionate':'propanoate','butyric acid':'butanoic acid','butyrate':'butanoate','acetone':'propanone','ethylene':'ethene','acetylene':'ethyne','propylene':'propene'};
function npParseParent(p){
  if(NP_ALIAS[p])p=NP_ALIAS[p];
  p=p.replace(/carboxaldehyde$/,'carbaldehyde');
  if(p in NP_BZ){const s=NP_BZ[p];return{benz:true,n:6,sfx:s==='TOL'?null:s,sfxN:s&&s!=='TOL'?1:0,sfxLocs:s&&s!=='TOL'?[1]:null,tol:s==='TOL',ene:[],yne:[]}}
  const bm=p.match(/^benzene-([\d,]+)-(di|tri|tetra)?(.*)$/);
  if(bm){const locs=bm[1].split(',').map(Number),k=bm[2]?NP_MULT[bm[2]]:1;if(locs.length!==k||!NP_SFX.includes(bm[3]))return null;return{benz:true,n:6,sfx:bm[3],sfxN:k,sfxLocs:locs,ene:[],yne:[]}}
  const s=npParseSkeleton(p);if(!s)return null;
  if(!s.cyclo&&(['carboxylic acid','carboxylate','carboxamide','carbonitrile','carbaldehyde'].includes(s.sfx)||(s.sfx||'').startsWith('carbonyl')))return null;
  if(s.cyclo&&s.n<3)return null;
  if(s.cyclo&&(['oic acid','oate','amide','nitrile','al'].includes(s.sfx)||(s.sfx||'').startsWith('oyl')))return null;
  return s;
}
function npBuildParent(M,P,esterO){
  const loc=[null],n=P.n,ring=P.benz||P.cyclo;
  for(let i=1;i<=n;i++)loc.push(M.add('C'));
  for(let i=1;i<n;i++)M.bond(loc[i],loc[i+1],1);if(ring)M.bond(loc[n],loc[1],1);
  const setO=(a,b,o)=>{const bd=M.bonds.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));if(!bd)throw npFail();bd.o=o};
  if(P.benz){setO(loc[1],loc[2],2);setO(loc[3],loc[4],2);setO(loc[5],loc[6],2)}
  const place=(arr,o)=>arr.forEach((l,k)=>{let L=l;if(L==null)L=arr.length===1?1:k*2+1;if(L<1||L>n||(!ring&&L>=n))throw npFail('locant');setO(loc[L],L===n?loc[1]:loc[L+1],o)});
  place(P.ene||[],2);place(P.yne||[],3);
  const N={},Ns=[];const sf=P.sfx;let carbonType=false;
  if(sf){
    const k=P.sfxN;let locs=P.sfxLocs;
    const chainC=['oic acid','oate','amide','nitrile','al'].includes(sf)||sf.startsWith('oyl');
    if(chainC&&!ring){carbonType=true;locs=k===1?[1]:k===2?[1,n]:null;if(!locs||(k===2&&n<2))throw npFail()}
    if(!locs)locs=k===1?[sf==='one'&&!ring?(n>=3?2:1):1]:null;
    if(!locs)throw npFail('Add locants to say where the groups are.');
    locs.forEach(L=>{
      if(L<1||L>n)throw npFail('locant');let X=loc[L];
      const ringC=ring&&(['carboxylic acid','carboxylate','carboxamide','carbonitrile','carbaldehyde'].includes(sf)||sf.startsWith('carbonyl'));
      if(ringC){const c=M.add('C');M.bond(X,c,1);X=c}
      const halo=sf.match(/(chloride|bromide|iodide|fluoride)$/);
      if(['oic acid','carboxylic acid'].includes(sf)){M.bond(X,M.add('O'),2);M.bond(X,M.add('O'),1)}
      else if(['oate','carboxylate'].includes(sf)){M.bond(X,M.add('O'),2);const o=M.add('O');M.bond(X,o,1);esterO.push({o,loc:L})}
      else if(halo){M.bond(X,M.add('O'),2);M.bond(X,M.add({chloride:'Cl',bromide:'Br',iodide:'I',fluoride:'F'}[halo[1]]),1)}
      else if(['amide','carboxamide'].includes(sf)){M.bond(X,M.add('O'),2);const nn=M.add('N');M.bond(X,nn,1);Ns.push({n:nn,loc:L})}
      else if(['nitrile','carbonitrile'].includes(sf)){M.bond(X,M.add('N'),3)}
      else if(['al','carbaldehyde'].includes(sf)){M.bond(X,M.add('O'),2)}
      else if(sf==='one'){M.bond(X,M.add('O'),2)}
      else if(sf==='ol'){M.bond(X,M.add('O'),1)}
      else if(sf==='amine'){const nn=M.add('N');M.bond(X,nn,1);Ns.push({n:nn,loc:L})}
    });
  }
  if(P.tol)M.bond(loc[1],M.add('C'),1);
  return{loc,Ns,n,ring,carbonType};
}
function npParsePrefixes(h){
  // returns {items:[{locs,count,sub}],dangling} or null
  const res=[];let dangling=null;
  const go=(i)=>{
    if(i>=h.length)return true;
    if(h[i]==='-')i++;
    if(i>=h.length)return true;
    let locs=null;const lm=h.slice(i).match(/^((?:n\d*'*|\d+'*)(?:,(?:n\d*'*|\d+'*))*)-/);
    if(lm){locs=lm[1].split(',');i+=lm[0].length;if(i>=h.length){dangling=locs;return true}}
    const opts=[];
    const tryAt=(j,mult)=>{
      if(h[j]==='('){let d=0,k=j;for(;k<h.length;k++){if(h[k]==='(')d++;else if(h[k]===')'){d--;if(!d)break}}if(d)return;opts.push({end:k+1,inner:h.slice(j+1,k),mult})}
      else for(const key of NP_LEX_KEYS)if(h.startsWith(key,j))opts.push({end:j+key.length,lex:key,mult});
    };
    tryAt(i,null);
    for(const[w,c]of Object.entries(NP_MULT))if(h.startsWith(w,i))tryAt(i+w.length,w);
    for(const op of opts){
      const count=op.mult?NP_MULT[op.mult]:1;
      if(locs&&locs.length!==count)continue;
      let sub;if(op.lex)sub={lex:op.lex};else{sub={inner:op.inner};if(!npParseSub(op.inner))continue}
      res.push({locs,count,sub});
      if(go(op.end))return true;
      res.pop();
    }
    return false;
  };
  if(!go(0))return null;
  return{items:res,dangling};
}
const npSubCache=new Map();
function npParseSub(s){
  if(npSubCache.has(s))return npSubCache.get(s);
  let r=null;
  if(NP_LEX[s]){const L=NP_LEX[s];r={build:M=>({att:M.frag(L.smi),o:L.o})}}
  else{
    for(let i=0;i<s.length&&!r;i++){
      const tail=s.slice(i),core=npSubParent(tail);if(!core)continue;
      const pre=npParsePrefixes(s.slice(0,i));if(!pre||pre.dangling)continue;
      r={build:M=>{const c=core(M);npApplyPrefixes(M,pre.items,c.loc,c.N?[{n:c.N,loc:null}]:[],c.defLoc||1);return c}};
    }
  }
  npSubCache.set(s,r);return r;
}
function npSubParent(t){
  // simple parents for substituents; each returns (M) => {att,o,loc:[null,a1,a2..],N?}
  if(t==='phenyl'||t==='phenoxy'||t==='benzoyl'){return M=>{const P=npBuildParent(M,{benz:true,n:6,ene:[],yne:[]},[]);let att=P.loc[1];if(t==='phenoxy'){const o=M.add('O');M.bond(o,att,1);att=o}if(t==='benzoyl'){const c=M.add('C');M.bond(c,att,1);M.bond(c,M.add('O'),2);att=c}return{att,o:1,loc:P.loc}}}
  if(t==='amino')return M=>{const n=M.add('N');return{att:n,o:1,loc:[null],N:n,defLoc:'n'}};
  if(t==='carbamoyl')return M=>{const c=M.add('C'),n=M.add('N');M.bond(c,M.add('O'),2);M.bond(c,n,1);return{att:c,o:1,loc:[null],N:n,defLoc:'n'}};
  if(t==='carbonyl')return M=>{const c=M.add('C');M.bond(c,M.add('O'),2);return{att:c,o:1,loc:[null,c],defLoc:1}};
  if(t==='oxy')return M=>{const o=M.add('O');return{att:o,o:1,loc:[null,o],defLoc:1}};
  let m;
  // propan-2-yl style
  if((m=t.match(/^(.+?)an-(\d+)-yl(idene)?$/))){const st=NP_STEMS.find(([x])=>x===m[1]);if(!st)return null;const k=+m[2];if(k<1||k>st[1])return null;return M=>{const P=npBuildParent(M,{n:st[1],ene:[],yne:[]},[]);return{att:P.loc[k],o:m[3]?2:1,loc:P.loc}}}
  // alkoxy: methoxy..butoxy with prefixes, (…yl)oxy
  if((m=t.match(/^(meth|eth|prop|but)oxy$/))){const n=STEMS.indexOf(m[1]);return M=>{const P=npBuildParent(M,{n,ene:[],yne:[]},[]);const o=M.add('O');M.bond(o,P.loc[1],1);return{att:o,o:1,loc:P.loc}}}
  if((m=t.match(/^(.+yl)oxy$/))&&!t.endsWith('oyloxy')){const inner=npSubParent(m[1]);if(!inner)return null;return M=>{const c=inner(M);const o=M.add('O');M.bond(o,c.att,1);return{att:o,o:1,loc:c.loc}}}
  if((m=t.match(/^(.+oyl)oxy$/))){const inner=npSubParent(m[1]);if(!inner)return null;return M=>{const c=inner(M);const o=M.add('O');M.bond(o,c.att,1);return{att:o,o:1,loc:c.loc}}}
  if((m=t.match(/^(.+)amido$/))){const inner=npSubParent(m[1]+'oyl')||(m[1]==='acet'?npSubParent('acetyl'):null);if(!inner)return null;return M=>{const c=inner(M);const nn=M.add('N');M.bond(nn,c.att,1);return{att:nn,o:1,loc:c.loc}}}
  if(t==='acetyl')return M=>{const P=npBuildParent(M,{n:2,ene:[],yne:[]},[]);M.bond(P.loc[1],M.add('O'),2);return{att:P.loc[1],o:1,loc:P.loc}};
  // cyclo…carbonyl
  if((m=t.match(/^(cyclo.+?)(?:-1-)?carbonyl$/))){const sk=npParseSkeleton(m[1].replace(/e$/,'e'));if(!sk||!sk.cyclo||sk.sfx)return null;return M=>{const P=npBuildParent(M,sk,[]);const c=M.add('C');M.bond(c,P.loc[1],1);M.bond(c,M.add('O'),2);return{att:c,o:1,loc:P.loc}}}
  // acyl: propanoyl, but-2-enoyl
  if((m=t.match(/^(.+?)oyl$/))){const sk=npParseSkeleton(m[1]+'e');if(!sk||sk.cyclo||sk.sfx)return null;return M=>{const P=npBuildParent(M,sk,[]);M.bond(P.loc[1],M.add('O'),2);return{att:P.loc[1],o:1,loc:P.loc}}}
  // alkyl / alkenyl / ylidene (attachment at C1)
  if((m=t.match(/^(.+?)(?:-1-)?(yl|ylidene)$/))){
    let base=m[1];const o=m[2]==='ylidene'?2:1;
    let sk=npParseSkeleton(base+'e');if(!sk){sk=npParseSkeleton(base+'ane');}
    if(!sk||sk.sfx)return null;
    return M=>{const P=npBuildParent(M,sk,[]);return{att:P.loc[1],o,loc:P.loc}};
  }
  return null;
}
function npApplyPrefixes(M,items,loc,Ns,defLoc){
  for(const it of items){
    const targets=[];
    for(let k=0;k<it.count;k++){
      let L=it.locs?it.locs[k]:null;
      if(L==null){L=defLoc;}
      if(typeof L==='string'&&L[0]==='n'){const sub=L.slice(1).replace(/'/g,'');const g=sub?Ns.find(x=>String(x.loc)===sub):Ns[0];if(!g)throw npFail('No N atom for an N-locant.');targets.push(g.n);continue}
      const ln=typeof L==='string'?+L.replace(/'/g,''):L;if(loc[ln]==null)throw npFail('A locant points past the end of the chain.');targets.push(loc[ln]);
    }
    for(const t of targets){
      const sb=it.sub.lex?{build:M2=>({att:M2.frag(NP_LEX[it.sub.lex].smi),o:NP_LEX[it.sub.lex].o})}:npParseSub(it.sub.inner);
      if(!sb)throw npFail();const r=sb.build(M);M.bond(t,r.att,r.o);
    }
  }
}
function npStereo(s){
  const m=s.match(/^\(([0-9a-z,'±]+)\)-?(.*)$/);
  if(m&&/^((\d+'*)?[rsez]|±|rs)(,((\d+'*)?[rsez]))*$/.test(m[1]))return{desc:m[1]==='±'||m[1]==='rs'?[]:m[1].split(',').map(x=>({loc:x.slice(0,-1)?+x.slice(0,-1).replace(/'/g,''):null,lab:x.slice(-1).toUpperCase()})),rest:m[2]};
  let c=s.match(/^(cis|trans|[ezrs])-(.*)$/);if(c)return{desc:[{loc:null,lab:c[1].length===1?c[1].toUpperCase():c[1]}],rest:c[2]};
  return{desc:[],rest:s};
}
function npParseWord(M,w,esterO){
  // prefixes + parent
  for(let i=0;i<=w.length;i++){
    const P=npParsePrefixes(w.slice(0,i));if(!P)continue;
    const par=npParseParent(w.slice(i));if(!par)continue;
    // old style "2-butanol": dangling locant applies to suffix, else to the multiple bond
    if(P.dangling){const L=P.dangling.map(Number);if(L.some(isNaN))continue;
      if(par.sfx&&!['oic acid','oate','amide','nitrile','al'].includes(par.sfx)&&!par.sfx.startsWith('oyl')&&!par.sfxLocs&&L.length===par.sfxN)par.sfxLocs=L;
      else if((par.ene||[]).length===L.length&&par.ene.every(x=>x==null))par.ene=L;
      else if((par.yne||[]).length===L.length&&par.yne.every(x=>x==null))par.yne=L;
      else continue}
    const snap={a:M.atoms.length,b:M.bonds.length,e:esterO.length};
    try{
      const B=npBuildParent(M,par,esterO);
      const def=B.carbonType&&B.n>=2?2:1;
      npApplyPrefixes(M,P.items,B.loc,B.Ns,def);
      return B;
    }catch(e){if(!e.np)throw e;M.atoms.length=snap.a;M.bonds.length=snap.b;esterO.length=snap.e;continue}
  }
  return null;
}
function nameToSmiles(input){
  let s=npNorm(input);if(!s)throw npFail('Type a name first.');
  {const st0=npStereo(s);if(st0.desc.length&&NP_COMMON[st0.rest]&&!NP_COMMON[s])return npApplyStereoSmiles(NP_COMMON[st0.rest],st0.desc)}
  if(NP_COMMON[s])return{smiles:NP_COMMON[s],via:'common'};
  {const om=s.match(/^(o|ortho|m|meta|p|para)-(.+)$/);if(om){const k={o:2,ortho:2,m:3,meta:3,p:4,para:4}[om[1]];let r=om[2];const di=r.match(/^(di|bis)(.+)$/);r=di?'1,'+k+'-di'+di[2]:k+'-'+r;try{return nameToSmiles(r)}catch(e){if(!e.np)throw e}}}
  {const w2=s.split(' ');const lastW=w2[w2.length-1];
   if(w2.length===2&&['chloride','bromide','iodide','fluoride','cyanide'].includes(lastW)&&npParseSub(w2[0])&&!/(oyl|carbonyl)$/.test(w2[0])){const M=new NPMol(),r=npParseSub(w2[0]).build(M);if(lastW==='cyanide')M.bond(r.att,M.frag('C#N'),1);else M.bond(r.att,M.add({chloride:'Cl',bromide:'Br',iodide:'I',fluoride:'F'}[lastW]),1);return npFinish(M,null,[])}
   if(w2.length>=2&&lastW==='ketone'){const subs=[];w2.slice(0,-1).forEach(a=>{const m=a.match(/^(di)?(.+)$/);const sb=npParseSub(m[2]);if(!sb)throw npFail();subs.push(sb);if(m[1])subs.push(sb)});if(subs.length!==2)throw npFail();const M=new NPMol(),c=M.add('C');M.bond(c,M.add('O'),2);subs.forEach(sb=>{const r=sb.build(M);M.bond(c,r.att,1)});return npFinish(M,null,[])}
   if(w2.length===1&&/amine$/.test(s)){const head=s.slice(0,-5);const P=head&&npParsePrefixes(head);if(P&&!P.dangling&&P.items.length&&P.items.every(it=>!it.locs)){try{const M0=new NPMol();const B0=npParseWord(M0,s,[]);if(B0)return npFinish(M0,B0,[])}catch(e){if(!e.np)throw e}
     const M=new NPMol(),nn=M.add('N');npApplyPrefixes(M,P.items,[null],[{n:nn,loc:null}],'n');return npFinish(M,null,[])}}}
  for(const[sys,com]of Object.entries(COMMON_NAMES))if(npNorm(com)===s&&npNorm(sys)!==s&&!NP_COMMON[s])return nameToSmiles(sys);
  const ST=npStereo(s);s=ST.rest;let desc=ST.desc;
  const M=new NPMol();const esterO=[];let B=null;
  let words=s.split(' ');
  // "X acid", "X chloride", "X ether", "X alcohol", esters
  let last=words[words.length-1];
  if(words.length>=2&&['acid','chloride','bromide','iodide','fluoride','dichloride'].includes(last)&&/(oic|carboxylic|oyl|carbonyl|dioyl|benzoic|benzoyl|acetic|formic|propionic|butyric|acetyl)$/.test(words[words.length-2])){words=words.slice(0,-2).concat(words.slice(-2).join(' '))}
  if(words.length>=2&&last==='ether'){
    const alk=words.slice(0,-1);const subs=[];alk.forEach(a=>{const m=a.match(/^(di)?(.+)$/);const sb=npParseSub(m[2]);if(!sb)throw npFail();subs.push(sb);if(m[1])subs.push(sb)});
    if(subs.length!==2)throw npFail('Name the two groups on the oxygen, e.g. ethyl methyl ether.');
    const o=M.add('O');subs.forEach(sb=>{const r=sb.build(M);M.bond(o,r.att,1)});
  }else if(words.length===2&&last==='alcohol'){const sb=npParseSub(words[0]);if(!sb)throw npFail();const r=sb.build(M);M.bond(r.att,M.add('O'),1)}
  else if(words.length>=2){
    let acidWord=words[words.length-1];const aw=npStereo(acidWord);if(aw.desc.length){desc=desc.concat(aw.desc);acidWord=aw.rest}
    B=npParseWord(M,acidWord,esterO);if(!B||!esterO.length)throw npFail();
    // alkyl words, possibly with locants ("1-ethyl 4-methyl") or a multiplier ("diethyl")
    const alks=[];for(let w of words.slice(0,-1)){
      const ws=npStereo(w);if(ws.desc.length){desc=desc.concat(ws.desc);w=ws.rest}
      let m=w.match(/^(\d+)-(.+)$/),L=null;if(m&&!npParseSub(w)){L=+m[1];w=m[2]}
      let mult=1;const mm=w.match(/^(di|tri|tetra|bis|tris)\(?(.+?)\)?$/);
      if(mm&&!npParseSub(w)){mult=NP_MULT[mm[1]];w=mm[2]}
      for(let k=0;k<mult;k++)alks.push({L,w});
    }
    if(alks.length!==esterO.length)throw npFail('The number of alkyl groups doesn\'t match the number of ester groups.');
    alks.forEach((a,k)=>{const sb=npParseSub(a.w.replace(/^\((.*)\)$/,'$1'));if(!sb)throw npFail();const tgt=a.L!=null?esterO.find(x=>x.loc===a.L&&!x.used):esterO.find(x=>!x.used);if(!tgt)throw npFail();tgt.used=true;const r=sb.build(M);M.bond(tgt.o,r.att,1)});
  }else{
    B=npParseWord(M,s,esterO);if(!B)throw npFail();
    if(esterO.length)throw npFail('Add the alkyl group for the ester, e.g. "methyl ethanoate".');
  }
  return npFinish(M,B,desc);
}
function npGraph(M){
  const G={atoms:M.atoms.map(a=>({el:a.el,charge:a.charge,h:0})),bonds:M.bonds.map(b=>({a:b.a,b:b.b,o:b.o})),adj:null};
  G.adj=G.atoms.map(()=>[]);G.bonds.forEach((b,bi)=>{G.adj[b.a].push({to:b.b,o:b.o,bi});G.adj[b.b].push({to:b.a,o:b.o,bi})});
  G.atoms.forEach((a,i)=>{const bs=G.adj[i].reduce((t,e)=>t+e.o,0);const mx=maxValence(a.el,a.charge);if(mx!=null&&bs>mx)throw npFail('That name gives an atom too many bonds. Check the locants.');a.h=h3(a.el,a.charge,bs)});
  return G;
}
function npFinish(M,B,desc){
  const G=npGraph(M);const st={centres:{},dbs:{}};
  if(desc&&desc.length){
    const cand=stereoCandidates(G);
    for(const d of desc){
      if(d.lab==='R'||d.lab==='S'){
        let c;if(d.loc!=null){const at=B&&B.loc[d.loc];c=cand.centres.find(x=>x.atom===at)}else c=cand.centres.length===1?cand.centres[0]:null;
        if(!c)throw npFail(`There's no stereocentre${d.loc!=null?' at C'+d.loc:''} to label ${d.lab}.`);st.centres[c.atom]=d.lab;
      }else{
        let x;if(d.loc!=null){const a1=B&&B.loc[d.loc],a2=B&&B.loc[d.loc+1];x=cand.dbs.find(q=>(q.a===a1&&q.b===a2)||(q.a===a2&&q.b===a1))}else x=cand.dbs.length===1?cand.dbs[0]:null;
        if(!x)throw npFail(`There's no double bond${d.loc!=null?' at C'+d.loc:''} that can be ${d.lab}.`);
        let lab=d.lab;
        if(lab==='cis'||lab==='trans'){
          const inP=new Set(B?B.loc.filter(v=>v!=null):[]);
          const ra=G.adj[x.a].map(e=>e.to).find(t=>t!==x.b&&inP.has(t)),rb=G.adj[x.b].map(e=>e.to).find(t=>t!==x.a&&inP.has(t));
          if(ra==null||rb==null)throw npFail('cis/trans needs the double bond inside the main chain.');
          const same=lab==='cis',flip=(x.ra[0]!==ra)!==(x.rb[0]!==rb);lab=(same!==flip)?'Z':'E';
        }
        st.dbs[x.bond]=lab;
      }
    }
  }
  return{smiles:toSmiles(G,st),via:'name'};
}
function npApplyStereoSmiles(smi,desc){
  const M=new NPMol();M.frag(smi);return npFinish(M,null,desc.map(d=>Object.assign({},d,{loc:null})));
}
const _anCache=new Map();
function compKey(d,ids){
  const S=new Set(ids),a0=getAtom(d,ids[0]);
  return ids.map(id=>{const a=getAtom(d,id);return a.el+(a.charge||'')+':'+Math.round(a.x-a0.x)+','+Math.round(a.y-a0.y)}).join('|')+'#'+d.bonds.filter(b=>S.has(b.a)).map(b=>ids.indexOf(b.a)+'-'+ids.indexOf(b.b)+':'+b.order+(b.stereo||'')).join('|');
}
function analyseCached(d){
  const comps=molComponents(d),out=[];
  for(const comp of comps){
    const k=compKey(d,comp.ids);let r=_anCache.get(k);
    if(!r){const tmp={atoms:comp.ids.map(id=>getAtom(d,id)),bonds:d.bonds,arrows:[],curls:[],texts:[]};try{r=analyseDrawing(tmp)[0]}catch(e){console.warn(e);r=null}if(_anCache.size>300)_anCache.clear();_anCache.set(k,r)}
    if(r)out.push(Object.assign({},r,{comp}));
  }
  return out;
}
function cipLabelsSVG(d,P){
  let s='';const col=P===THEME?'var(--accent2)':PRINT.a2;
  let res;try{res=analyseCached(d)}catch(e){return''}
  for(const r of res){
    const m=r.m;
    for(const c of r.cip.centres){if(!c.label)continue;const a=m.atoms[c.atom];if(!a||!a.src)continue;const A=getAtom(d,a.src);if(!A)continue;
      const occ=nbrs(d,A.id).map(n=>Math.atan2(n.y-A.y,n.x-A.x)),[ang]=freeAngles(occ,1),x=A.x+15*Math.cos(ang),y=A.y+15*Math.sin(ang)+4;
      s+=`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" style="fill:${col};font-size:10.5px;font-style:italic;font-weight:700;font-family:${P.font}">(${c.label})</text>`}
    for(const x of r.cip.dbs){if(!x.label)continue;const b=m.bonds[x.bond];if(!b||!b.src)continue;const B=d.bonds.find(q=>q.id===b.src);if(!B)continue;const A1=getAtom(d,B.a),A2=getAtom(d,B.b);
      const mx=(A1.x+A2.x)/2,my=(A1.y+A2.y)/2,l=Math.hypot(A2.x-A1.x,A2.y-A1.y)||1,nx=-(A2.y-A1.y)/l,ny=(A2.x-A1.x)/l;
      const side=nbrs(d,A1.id).concat(nbrs(d,A2.id)).reduce((t,q)=>t+Math.sign((q.x-mx)*nx+(q.y-my)*ny),0)>0?-1:1;
      s+=`<text x="${f(mx+nx*13*side)}" y="${f(my+ny*13*side+4)}" text-anchor="middle" style="fill:${col};font-size:10.5px;font-style:italic;font-weight:700;font-family:${P.font}">(${x.label})</text>`}
  }
  return s;
}
function specGraph(m){
  const G=foldH(m),n=G.atoms.length;
  /* aromatic six-membered rings drawn as Kekulé structures: treat their bonds as 1.5 so symmetry isn't broken by where the double bonds were drawn */
  const ord=G.bonds.map(b=>b.o),arom=new Array(n).fill(false);
  const nb=i=>G.adj[i].map(e=>e.to);
  const seen=new Set();
  for(let s=0;s<n;s++){const st=[[s,[s]]];while(st.length){const[x,p]=st.pop();if(p.length===6){if(nb(x).includes(s)){const ring=p,key=[...ring].sort((a,b)=>a-b).join(',');if(seen.has(key))continue;seen.add(key);
        const bis=ring.map((a,i)=>G.adj[a].find(e=>e.to===ring[(i+1)%6]).bi),os=bis.map(bi=>G.bonds[bi].o);
        const alt=os.every((o,i)=>o!==os[(i+1)%6]&&(o===1||o===2))||os.every(o=>o===1.5);
        if(alt&&ring.every(a=>['C','N'].includes(G.atoms[a].el))){ring.forEach(a=>arom[a]=true);bis.forEach(bi=>ord[bi]=1.5)}}continue}
      for(const y of nb(x))if(y>s&&!p.includes(y))st.push([y,p.concat(y)])}}
  /* Weisfeiler–Lehman refinement → topologically equivalent atoms */
  let lab=G.atoms.map((a,i)=>[a.el,a.charge||0,a.h||0,G.adj[i].length,arom[i]?1:0].join('|'));
  for(let it=0;it<n+1;it++){
    const next=G.atoms.map((a,i)=>lab[i]+'['+G.adj[i].map(e=>ord[e.bi]+':'+lab[e.to]).sort().join(',')+']');
    const uniq=[...new Set(next)].sort(),id=new Map(uniq.map((x,k)=>[x,'c'+k]));const nl=next.map(x=>id.get(x));
    const same=new Set(nl).size===new Set(lab).size;lab=nl;if(same&&it>0)break}
  return{G,ord,arom,cls:lab}}
const SPMULT=['s','d','t','q','quintet','sextet','septet'];
const SPMULT_LONG={s:'singlet',d:'doublet',t:'triplet',q:'quartet'};
function hasDouble(G,ord,i,el){return G.adj[i].some(e=>ord[e.bi]===2&&G.atoms[e.to].el===el)}
function isCarbonyl(G,ord,i){return G.atoms[i].el==='C'&&hasDouble(G,ord,i,'O')}
const A2=(G,j)=>{const e=G.atoms[j].el;return e==='O'?'O':e==='N'?'N':['F','Cl','Br','I'].includes(e)?e:null};
function hShift(G,ord,arom,i){
  const a=G.atoms[i],nbs=G.adj[i].map(e=>({j:e.to,o:ord[e.bi],a:G.atoms[e.to]}));
  if(a.el==='O'){const c=nbs[0];if(c&&isCarbonyl(G,ord,c.j))return['10–12','carboxylic acid O–H (broad)'];if(c&&arom[c.j])return['4–7','phenol O–H (broad)'];return['1–5','alcohol O–H (broad, position varies)']}
  if(a.el==='N'){const c=nbs.find(x=>isCarbonyl(G,ord,x.j));return c?['5–8','amide N–H (broad)']:['1–3','amine N–H (broad, position varies)']}
  if(a.el==='S')return['1–2','thiol S–H'];
  if(a.el!=='C')return['?',''];
  if(arom[i])return['6.5–8','aromatic C–H'];
  if(hasDouble(G,ord,i,'O'))return['9–10','aldehyde C–H'];
  if(nbs.some(x=>x.o===3))return['2–3','alkyne C–H'];
  if(nbs.some(x=>x.o===2&&x.a.el==='C'))return['4.5–6.5','alkene C–H'];
  const near=[];for(const x of nbs){const e=x.a.el;if(e==='O')near.push(G.adj[x.j].some(y=>y.to!==i&&isCarbonyl(G,ord,y.to))?['3.7–4.1','next to the O of an ester']:['3.3–4','next to O']);else if(e==='N')near.push(['2.2–2.9','next to N']);else if(e==='F')near.push(['4.2–4.5','next to F']);else if(e==='Cl')near.push(['3.4–3.6','next to Cl']);else if(e==='Br')near.push(['3.2–3.5','next to Br']);else if(e==='I')near.push(['3.0–3.2','next to I']);
    else if(e==='C'){if(isCarbonyl(G,ord,x.j))near.push(['2.0–2.7','next to C=O']);else if(arom[x.j])near.push(['2.2–2.9','next to a benzene ring']);else if(G.adj[x.j].some(y=>ord[y.bi]===3&&G.atoms[y.to].el==='N'))near.push(['2.0–2.5','next to C≡N']);else if(G.adj[x.j].some(y=>ord[y.bi]===2&&G.atoms[y.to].el==='C'))near.push(['1.6–2.3','next to C=C'])}}
  const lo=x=>parseFloat(x[0]);near.sort((p,q)=>lo(q)-lo(p));
  if(near.length>1&&lo(near[0])>=2.5)return[near[0][0].replace(/–.*/,'')+'–'+(parseFloat(near[0][0].split('–')[1])+1).toFixed(1),near.map(x=>x[1]).join(', ')];
  if(near.length)return near[0];
  const beta=nbs.filter(x=>x.a.el==='C').map(x=>G.adj[x.j].filter(y=>y.to!==i).map(y=>A2(G,y.to)).find(Boolean)).find(Boolean);if(beta)return['1.0–2.0','one carbon away from '+beta];
  return a.h===3?['0.8–1.0','CH₃ on an alkyl chain']:a.h===2?['1.2–1.4','CH₂ on an alkyl chain']:['1.4–1.7','CH on an alkyl chain']}
function cShift(G,ord,arom,i){
  const nbs=G.adj[i].map(e=>({j:e.to,o:ord[e.bi],a:G.atoms[e.to]}));
  if(isCarbonyl(G,ord,i)){const het=nbs.filter(x=>x.o===1&&['O','N','Cl','Br'].includes(x.a.el));return het.length?['160–185','C=O of an acid, ester, amide or acyl chloride']:['190–220','C=O of a ketone or aldehyde']}
  if(nbs.some(x=>x.o===3&&x.a.el==='N'))return['115–125','nitrile C≡N'];
  if(nbs.some(x=>x.o===3))return['65–90','alkyne C'];
  if(arom[i])return nbs.some(x=>x.a.el==='O'||x.a.el==='N')?['140–160','aromatic C bonded to O or N']:['110–150','aromatic C'];
  if(nbs.some(x=>x.o===2))return['100–150','alkene C'];
  if(nbs.some(x=>x.a.el==='O'))return['50–90','C–O'];
  if(nbs.some(x=>x.a.el==='N'))return['30–65','C–N'];
  if(nbs.some(x=>x.a.el==='Cl'))return['30–50','C–Cl'];if(nbs.some(x=>x.a.el==='Br'))return['25–40','C–Br'];if(nbs.some(x=>x.a.el==='I'))return['0–20','C–I'];if(nbs.some(x=>x.a.el==='F'))return['80–95','C–F'];
  return['0–50','alkyl C']}
function irPeaks(G,ord,arom){
  const P=[],add=(r,t,s)=>{if(!P.some(p=>p[1]===t))P.push([r,t,s||''])};const A=G.atoms;
  A.forEach((a,i)=>{const nbs=G.adj[i].map(e=>({j:e.to,o:ord[e.bi],a:A[e.to]}));
    if(a.el==='O'&&a.h){const c=nbs[0];if(c&&isCarbonyl(G,ord,c.j))add('2500–3300','O–H (carboxylic acid)','very broad');else add('3200–3550','O–H (alcohol or phenol)','broad, strong')}
    if(a.el==='N'&&a.h)add('3300–3500','N–H',a.h>=2?'two bands (NH₂)':'one band');
    if(a.el==='C'&&a.h){if(arom[i]||nbs.some(x=>x.o===2&&x.a.el==='C'))add('3000–3100','C–H (sp², alkene or aromatic)');else if(nbs.some(x=>x.o===3))add('≈3300','C–H (alkyne, sharp)');else if(!hasDouble(G,ord,i,'O'))add('2850–2960','C–H (sp³)')}
    if(a.el==='C'&&a.h&&hasDouble(G,ord,i,'O'))add('2720 and 2820','C–H (aldehyde)','two weak peaks');
    if(a.el==='C'&&nbs.some(x=>x.o===3&&x.a.el==='N'))add('2210–2260','C≡N','sharp');
    if(a.el==='C'&&nbs.some(x=>x.o===3&&x.a.el==='C'))add('2100–2260','C≡C','weak');
    if(isCarbonyl(G,ord,i)){const s=nbs.filter(x=>x.o===1);const has=el=>s.some(x=>x.a.el===el);
      if(has('Cl'))add('1785–1815','C=O (acyl chloride)','strong');
      else if(has('N'))add('1630–1690','C=O (amide)','strong');
      else if(has('O')){const o=s.find(x=>x.a.el==='O');if(o.a.h)add('1700–1725','C=O (carboxylic acid)','strong');else if(G.adj[o.j].some(y=>y.to!==i&&isCarbonyl(G,ord,y.to)))add('1820 and 1760','C=O (anhydride)','two strong peaks');else add('1735–1750','C=O (ester)','strong')}
      else if(a.h)add('1720–1740','C=O (aldehyde)','strong');else add('1705–1725','C=O (ketone)','strong')}
    if(a.el==='C'&&!arom[i]&&nbs.some(x=>x.o===2&&x.a.el==='C'))add('1620–1680','C=C (alkene)','medium');
    if(arom[i])add('1450–1600','C=C (aromatic ring)','several peaks');
    if(a.el==='N'&&(a.charge===1)&&nbs.filter(x=>x.a.el==='O').length===2)add('1515–1560 and 1345–1385','N–O (nitro)','two strong peaks');
    if(a.el==='O'&&nbs.length&&nbs.every(x=>x.o===1&&(x.a.el==='C')))add('1000–1300','C–O','strong');
    if(a.el==='Cl'&&nbs[0]&&nbs[0].a.el==='C')add('600–800','C–Cl','fingerprint region');if(a.el==='Br'&&nbs[0]&&nbs[0].a.el==='C')add('500–600','C–Br','fingerprint region');
  });
  return P.sort((p,q)=>parseFloat(q[0].replace('≈',''))-parseFloat(p[0].replace('≈','')))}
const MONO={H:1,C:12,N:14,O:16,F:19,Si:28,P:31,S:32,Cl:35,Br:79,I:127,B:11,Na:23,K:39,Li:7,Mg:24};
function msPattern(F){
  const c=F.counts;if(Object.keys(c).some(k=>MONO[k]==null)||F.pseudo.length)return null;
  let M=0;for(const[k,v]of Object.entries(c))M+=MONO[k]*v;
  let dist=[1];const conv=(p,step)=>{const out=new Array(dist.length+step).fill(0);dist.forEach((x,i)=>p.forEach((y,j)=>{out[i+j*step]+=x*y}));dist=out};
  for(let k=0;k<(c.Cl||0);k++)conv([1,0.3199],2);for(let k=0;k<(c.Br||0);k++)conv([1,0.9728],2);for(let k=0;k<(c.S||0);k++)conv([1,0.0443],2);
  const m1=0.0108*(c.C||0)+0.0037*(c.N||0),peaks=[];
  const mx=Math.max(...dist);dist.forEach((v,i)=>{if(v/mx>0.005)peaks.push([M+i,v/mx])});
  peaks.splice(1,0,[M+1,peaks[0][1]*m1]);peaks.sort((a,b)=>a[0]-b[0]);
  const merged=[];for(const p of peaks){const q=merged.find(x=>x[0]===p[0]);if(q)q[1]+=p[1];else merged.push(p.slice())}
  const top=Math.max(...merged.map(p=>p[1]));return{M,peaks:merged.map(p=>[p[0],p[1]/top]).filter(p=>p[1]>0.01)}}
function predictSpectra(r){
  const{G,ord,arom,cls}=specGraph(r.m);const A=G.atoms;
  if(A.some(a=>a.el==='*'))return{err:'Spectra can\'t be predicted for structures with R groups or abbreviations.'};
  if(A.reduce((s,a)=>s+(a.charge||0),0))return{err:'Spectra are only predicted for neutral molecules.'};
  /* 1H */
  const H=new Map();A.forEach((a,i)=>{if(!a.h)return;const k=cls[i];if(!H.has(k))H.set(k,{i,n:0,atoms:[]});const e=H.get(k);e.n+=a.h;e.atoms.push(i)});
  const hRows=[...H.values()].map(e=>{const i=e.i,a=A[i];const ex=a.el!=='C';let n=0,multi=false;
    if(!ex&&!arom[i]){const seenCls=new Set();for(const x of G.adj[i]){const b=A[x.to];if(b.el==='C'&&b.h&&cls[x.to]!==cls[i]){n+=b.h;seenCls.add(cls[x.to])}}multi=seenCls.size>1}
    const[sh,why]=hShift(G,ord,arom,i);const mult=ex?'broad s':arom[i]?'m':n<=6?SPMULT[n]:'m';
    return{sh,why,n:e.n,mult,lbl:ex?'broad singlet (exchangeable)':arom[i]?'multiplet':mult==='m'?'multiplet':(SPMULT_LONG[mult]||mult),nbH:n,multi,el:a.el}}).sort((p,q)=>parseFloat(q.sh)-parseFloat(p.sh));
  /* 13C */
  const C=new Map();A.forEach((a,i)=>{if(a.el!=='C')return;const k=cls[i];if(!C.has(k))C.set(k,{i,n:0});C.get(k).n++});
  const cRows=[...C.values()].map(e=>{const[sh,why]=cShift(G,ord,arom,e.i);return{sh,why,n:e.n}}).sort((p,q)=>parseFloat(q.sh)-parseFloat(p.sh));
  return{hRows,cRows,ir:irPeaks(G,ord,arom),ms:msPattern(r.formula)}}
function extraChecks(m,d){
  const out=[];const A=m.atoms;
  A.forEach((a,i)=>{if(!a.src||a.el==='*')return;const nb=m.adj[i];
    if(['Cl','Br','I'].includes(a.el)&&a.bs>1&&!nb.some(e=>A[e.to].el==='O')&&!a.charge)out.push({atom:i,src:a.src,kind:'valence',msg:`${a.el} normally forms only one bond (unless it is bonded to oxygen).`});
    if(a.el==='C'&&!a.charge&&a.bs===3&&a.hFix===0)out.push({atom:i,src:a.src,kind:'warn',msg:'This carbon has only three bonds and no charge. Add a charge or a hydrogen.'});
    if(a.el==='C'&&Math.abs(a.charge||0)>1)out.push({atom:i,src:a.src,kind:'valence',msg:'Carbon with a charge of 2 or more is not realistic.'});
    if((a.el==='O'||a.el==='N')&&(a.charge||0)<-1)out.push({atom:i,src:a.src,kind:'warn',msg:`${a.el} with a ${a.charge} charge is very unusual.`});
  });
  /* triple bond in a small ring */
  m.bonds.forEach(b=>{if(b.o!==3)return;const ring=ringSizeThrough(m,b.a,b.b);if(ring&&ring<8)out.push({atom:b.a,src:A[b.a].src,kind:'warn',msg:`A triple bond in a ${ring}-membered ring is too strained to exist (C≡C needs a straight line).`})});
  /* atoms drawn on top of each other */
  if(d){const pts=m.atoms.filter(a=>a.src&&!a.inLabel).map(a=>getAtom(d,a.src)).filter(Boolean);for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)if(Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y)<4){out.push({src:pts[i].id,kind:'warn',msg:'Two atoms are drawn on top of each other. Drag one away or delete it.'});break}}
  return out}
function ringSizeThrough(m,a,b){/* shortest path a→b not using the a–b bond */const dist=new Map([[a,0]]),q=[a];while(q.length){const x=q.shift();for(const e of m.adj[x]){if((x===a&&e.to===b)||(x===b&&e.to===a))continue;if(!dist.has(e.to)){dist.set(e.to,dist.get(x)+1);if(e.to===b)return dist.get(e.to)+1;q.push(e.to)}}}return 0}
/* Public API appended to chem-core.js by tools/build-chem-core.mjs. Runs inside the same closure as the
   app.js functions it uses (nameToSmiles, parseSmiles, smilesToScheme, analyseDrawing, specGraph, predictSpectra, smilesSVG). */
function blInput(text){
  text=String(text||'').trim();if(!text)return{err:'Type a name or a SMILES string.'};
  let smi=null,how='';
  try{const r=nameToSmiles(text);if(r&&typeof r==='object'&&r.smiles)smi=r.smiles;else if(typeof r==='string'&&r)smi=r;if(smi)how='name'}catch(e){}
  if(!smi&&/^[A-Za-z0-9@+\-\[\]\(\)=#\/\\%.:]+$/.test(text)){try{const m=parseSmiles(text);if(m.atoms.length){smi=text;how='smiles'}}catch(e){}}
  if(!smi)return{err:'Bondline couldn’t read “'+text.slice(0,60)+'”. Try a systematic name (2-methylpropan-1-ol), a common name (aspirin) or a SMILES string (CC(C)CO).'};
  return{smiles:smi,how};
}
function blOne(smi){
  const d=smilesToScheme(smi);const res=analyseDrawing(d).filter(r=>r.m.atoms.length);
  if(!res.length)return{err:'No molecule found.'};
  if(res.length>1)return{err:'That’s more than one molecule. Use one structure at a time.'};
  const r=res[0];
  if(r.issues.some(i=>i.kind==='valence'))return{err:r.issues.find(i=>i.kind==='valence').msg};
  return{d,r};
}
function blAnalyse(smi){
  const o=blOne(smi);if(o.err)return o;const r=o.r,S=predictSpectra(r);
  if(S.err)return{err:S.err};
  let svg='';try{svg=smilesSVG(smi,1,'')}catch(e){}
  return{smiles:r.smiles||smi,name:r.name?r.name.name:null,common:r.name?r.name.common:null,formula:r.formula.text,mass:r.formula.mass,counts:r.formula.counts,charge:r.formula.charge,dbe:r.formula.dbe,hRows:S.hRows,cRows:S.cRows,ir:S.ir,ms:S.ms,svg};
}
/* Hydrogen-suppressed graph with symmetry classes and 2D coordinates, for predictors and custom drawings. */
function blGraph(smi){
  const o=blOne(smi);if(o.err)return o;const d=o.d,r=o.r;
  if(r.formula.pseudo.length)return{err:'Use real atoms only (no R groups or abbreviations).'};
  const sg=specGraph(r.m),G=sg.G;
  const byId={};d.atoms.forEach(a=>byId[a.id]=a);
  const atoms=G.atoms.map(a=>{const src=r.m.atoms[a.orig]&&r.m.atoms[a.orig].src,p=src&&byId[src];return{el:a.el,h:a.h||0,charge:a.charge||0,x:p?p.x:0,y:p?p.y:0}});
  const bonds=G.bonds.map((b,bi)=>({a:b.a,b:b.b,o:sg.ord[bi]}));
  const adj=G.adj.map(l=>l.map(e=>({to:e.to,o:sg.ord[e.bi],bi:e.bi})));
  return{smiles:r.smiles||smi,name:r.name?r.name.name:null,common:r.name?r.name.common:null,formula:r.formula.text,mass:r.formula.mass,counts:r.formula.counts,charge:r.formula.charge,dbe:r.formula.dbe,atoms,bonds,adj,arom:sg.arom,cls:sg.cls};
}
/* A drawing (atoms, bonds) → structure, name, formula and a tidy redrawn version. Used by sketch to structure. */
function blScheme(d){
  const res=analyseDrawing(d).filter(r=>r.m.atoms.length);if(!res.length)return{err:'Nothing recognised yet.'};
  const one=r=>{let tidy=null,svg='';try{tidy=smilesToScheme(r.smiles);svg=smilesSVG(r.smiles,1.35,'')}catch(e){}
    return{smiles:r.smiles||null,name:r.name?r.name.name:null,common:r.name?r.name.common:null,nameErr:r.nameErr||null,formula:r.formula.text,mass:r.formula.mass,charge:r.formula.charge||0,issues:r.issues.map(i=>i.msg),tidy,svg}};
  return{parts:res.map(one)};
}
/* The drawing itself (arrows, notes and all) as SVG markup, for the pen pad. */
const BLPAL={ink:'#121a24',curl:'#c4313a',a2:'#0b7d72',font:'Arial, Helvetica, sans-serif'};
function blDraw(d){return drawScheme(d,BLPAL)}
function blSVG(d){const b=bbox(d);if(!b)return'';const p=14,w=Math.ceil(b.w+2*p),h=Math.ceil(b.h+2*p);return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+f(b.x-p)+' '+f(b.y-p)+' '+w+' '+h+'" width="'+w+'" height="'+h+'">'+drawScheme(d,BLPAL)+'</svg>'}
window.BondlineChem={draw:blDraw,svg:blSVG,textW:t=>textW(t,FS),scheme:blScheme,input:blInput,analyse:blAnalyse,graph:blGraph,parseSmiles:parseSmiles,version:'152'};
})();
