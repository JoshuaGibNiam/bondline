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
