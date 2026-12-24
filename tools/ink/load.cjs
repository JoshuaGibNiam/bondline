// chem-core + pen in node
const fs=require('fs');const R=process.env.REPO||require('path').join(__dirname,'../../');global.window=globalThis;
const nav={};globalThis.document=globalThis.document||{documentElement:{classList:{contains(){return false}}},createElement(){return{getContext(){return{measureText:t=>({width:t.length*8})}},style:{},setAttribute(){},appendChild(){}}},querySelector(){return null},addEventListener(){},body:{classList:{contains(){}}}};
(0,eval)(fs.readFileSync(R+'chem-core.js','utf8').replace('window.BondlineChem={','window.BondlineChem={s2s:smilesToScheme,'));
module.exports=(root)=>{root=root||R;const S=eval;const load=f=>(0,eval)(fs.readFileSync(root+'assets/'+f,'utf8'));load('sketch2mol.js');load('ink.js');load('inktext.js');const b=fs.readFileSync(root+'assets/inktext.bin');window.BLInkText.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));return{S:BLSketch,I:BLInk,T:BLInkText,C:BondlineChem}};
