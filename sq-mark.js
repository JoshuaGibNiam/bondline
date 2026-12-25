/* Bondline: marks written answers against a mark scheme, with fixed rules and no AI (window.BLMark).
   Each marking point in sq-*.js is ['what the examiner looks for', 'rule']. The rule is matched against a tidied copy of
   the answer: lower case, UK spelling, plain digits (H2O, Mg2+), common short forms written out, small typos corrected.

   Rules
     insoluble|not dissolve     a regular expression; each match has to start a word, and doesn't count if the student negates it
     a + b                      both in the same sentence
     a & b                      both somewhere in the answer
     a & !b                     a, and b must not be claimed anywhere (a contradiction loses the point, whichever OR side was met)
     a OR b                     either is enough (lowest precedence)
     up(x)  down(x)             x is said to rise / fall (or be larger / smaller, stronger / weaker)
     cmp(A;B;size-)             A is smaller than B, or B is larger than A. Kinds: size, str, more, fast, each with + or -
     cmp(A;B;more+;x)           A has more x than B
     eqn(2h2 + o2 -> 2h2o)      a balanced equation, in any multiple; write a/b for either formula
     raw:…                      a regular expression with no word-start or "not" check
   Spaces around + & OR matter. tools/check/marking.mjs tests all this against sample answers. */
(function(root){
'use strict';
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+','₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','₊':'+','₋':'-'};
const GREEK={'α':'alpha ','β':'beta ','π':'pi ','σ':'sigma ','λ':'lambda ','ν':'nu ','μ':'mu ','θ':'theta '};
const NUM={two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12};

/* ---------- tidy the answer ---------- */
const SUBS=[
  [/\b(ca|wo|do|does|did|is|are|was|were|has|have|had|could|would|should)n['’]?t\b/g,(m,a)=>(a==='ca'?'can':a==='wo'?'will':a)+' not'],
  [/\b(it|that|there|what|he|she)['’]s\b/g,'$1 is'],[/\b(they|we|you)['’]re\b/g,'$1 are'],[/\bcannot\b/g,'can not'],[/\b(can|will) not\b/g,'$1 not'],[/\bunable to\b/g,'can not'],
  [/\b(cuz|cos|bc|b\/c|coz)\b/g,'because'],[/\bw\/o\b/g,'without'],[/&/g,' and '],
  // spelling
  [/sulph/g,'sulf'],[/\baluminum/g,'aluminium'],[/\bcolor/g,'colour'],[/colorless/g,'colourless'],[/\bvapou?r(?!i[sz])/g,'vapour'],[/\bvapouri[sz]/g,'vaporis'],[/hemoglobin|haemaglobin/g,'haemoglobin'],[/\bcent(er|re)/g,'centre'],
  [/([a-z]{3,})iz(e|ed|es|ing|ation|ations|er|ers|able)\b/g,'$1is$2'],[/([a-z]{3})yz(e|ed|es|ing)\b/g,'$1ys$2'],
  // hyphens inside words and names
  [/([a-z])-(?=[a-z0-9])/g,'$1 '],[/(\d)-(?=[a-z])/g,'$1 '],
  // short forms and names for the same thing
  [/(^|[^a-z])((?:n|o|p|c|s|si|b) )?h bond/g,(m,a,b)=>b?m:a+'hydrogen bond'],[/\bhydrogen bonding\b/g,'hydrogen bonds'],[/\bimfs?\b/g,'intermolecular forces'],[/\bintermolecular (attraction|interaction|bond)/g,'intermolecular force'],
  [/\b(attractions?|forces?|interactions?|bonds?) between (the |its |their |different )*molecules\b/g,'intermolecular forces between molecules'],
  [/\b(v\.?d\.?w\.?|van der waal'?s?'?|vanderwaals?)\b( dispersion)?/g,'london'],[/\b(london )?dispersion\b/g,'london'],
  [/\b(instantaneous|temporary|id id|momentary)( dipole)?( ?(and|to|-|–)? ?induced)?( dipoles?)?( ?(and|to|-)? ?dipole)?\b/g,'london'],[/\binduced dipoles?( ?-? ?(induced )?dipoles?)?\b/g,'london'],[/\blondon london\b/g,'london'],
  [/\bpd ?-? ?pd\b/g,'permanent dipole dipole'],
  [/\brds\b|\brate (determining|limiting|controlling)( step)?|\bslowest step/g,'slow step'],[/\bslow slow step/g,'slow step'],[/\bslow step \(slow( step)?\)( step)?/g,'slow step'],
  [/\b(ea|e a|eact)\b/g,'activation energy'],[/\beq[mb]\b|\bequilib\b/g,'equilibrium'],[/\bppte?\b|\bprecip\b/g,'precipitate'],[/\bm\.?p\.?t?\b/g,'melting point'],[/\bb\.?p\.?t?\b/g,'boiling point'],
  [/\bco ?ordinat(e|ion)( covalent)? bond/g,'dative bond'],[/\bco ordinat/g,'coordinat'],[/\bde localis/g,'delocalis'],[/\bnon ?bonding pair/g,'lone pair'],[/\blone (electron )?pairs?( of electrons)?/g,'lone pair'],[/\bcarb(onium|enium)( ion)?/g,'carbocation'],
  [/\btemps?\b/g,'temperature'],[/\bconcs?\b\.?/g,'conc'],[/\bapprox\b\.?/g,'about'],[/\be\.g\.?/g,'eg'],[/\bi\.e\.?/g,'ie'],[/\bvs\b\.?/g,'versus'],[/\betc\b\.?/g,''],[/\baq\./g,'aq'],
  [/\belec\b\.?|\be-s\b/g,'electron'],[/\benthalpy change\b/g,'enthalpy change'],
  [/\b(partial(ly)?|slight(ly)?) (positive|\+(ve)?)( charge)?/g,'delta+'],[/\b(partial(ly)?|slight(ly)?) (negative|-(ve)?)( charge)?/g,'delta-'],[/\bdelta (positive|plus|\+)/g,'delta+'],[/\bdelta (negative|minus|-)/g,'delta-'],[/\+ve\b/g,'positive'],[/(^|\s)-ve\b/g,'$1negative'],
  [/\b(t ?)?delta ([ghs])\b/g,(m,t,x)=>(t?'t':'')+'d'+x],[/\bt ?delta?([ghs])\b/g,'td$1'],[/\bdelta([ghs])\b/g,'d$1'],
  // comparisons
  [/\b(go|goes|going|went|gone) up\b/g,'increases'],[/\b(go|goes|going|went|gone|come|comes) down\b/g,'decreases'],
  [/\b(not|never) (as|so|quite as) (strong(ly)?|tight(ly)?|firmly)\b/g,'weaker'],[/\bnot (as|so) (large|big|great)\b/g,'smaller'],[/\bnot (as|so) (high|much)\b/g,'lower'],[/\bnot (as|so) many\b/g,'fewer'],[/\bnot (as|so) (small)\b/g,'larger'],[/\bnot (as|so) (weak)\b/g,'stronger'],[/\bnot (as|so) (fast|quick(ly)?|readily|easily)\b/g,'slower'],[/\bnot (as|so) (?=[a-z])/g,'less '],
  [/\bmore (strongly|tightly|firmly|strong|tight)\b|\b(tighter|firmer)\b/g,'stronger'],[/\bless (strongly|tightly|firmly|strong|tight)\b/g,'weaker'],[/\b(more quickly|more rapidly|quicker)\b/g,'faster'],[/\bless (quickly|rapidly)\b|\bmore slowly\b/g,'slower'],[/\bgreater number of|\ba higher number of|\blarger number of/g,'more'],[/\b(smaller|lower) number of/g,'fewer'],[/\b(farther|more distant)\b/g,'further'],[/\bnearer\b/g,'closer'],
];
function tidy(s){
  s=String(s==null?'':s).normalize('NFC').replace(/<su[bp]>|<\/su[bp]>/g,'').replace(/<\/?[a-z][^>]*>/gi,' ');
  s=s.replace(/[⁰¹²³⁴-⁹⁻⁺₀-₉₊₋]/g,c=>SUP[c]||c).replace(/(\d)\s?½/g,'$1.5').replace(/½/g,'0.5').replace(/¼/g,'0.25').replace(/¾/g,'0.75').replace(/\b1\/2\s*(?=[A-Z])/g,'0.5');
  s=s.replace(/⇋|<-+>|<=+>|↔|⟷/g,'⇌').replace(/→|⟶|➔|➝|⇒|-+>|=+>/g,' -> ').replace(/⇌/g,' <=> ').replace(/[−–—‐‑]/g,'-').replace(/[‘’′]/g,"'").replace(/[“”]/g,'"').replace(/[×✕]/g,'x').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/≈|~/g,' about ').replace(/≠/g,' not equal ').replace(/≡/g,' triple ').replace(/[•·∙●]/g,'•');
  s=s.replace(/[Δ∆]\s*([GHST])/g,(m,x)=>'d'+x).replace(/δ\s*\+/g,' delta+').replace(/δ\s*-/g,' delta-').replace(/[δΔ∆]/g,' delta ').replace(/[αβπσλνμθ]/g,c=>GREEK[c]).toLowerCase();
  s=s.replace(/°\s*c?\b|\bdegrees?( celsius| centigrade| c)?\b/g,' c ').replace(/°/g,'');
  s=s.replace(/(\d)c\b/g,'$1 c');
  s=s.replace(/([a-z][\d)\]]+) (\d[+-])(?=[\s,.)]|$)/g,'$1$2');
  for(const[r,t]of SUBS)s=s.replace(r,t);
  s=s.replace(/\b(two|three|four|five|six|seven|eight|nine|ten|twelve)\b/g,m=>NUM[m]);
  return s.replace(/[ \t]+/g,' ').trim()}

/* ---------- typos: an unknown long word becomes the closest known one ---------- */
const COMMON='couplings slowed initiated initiates environment alternating phosphide nitride condenses condense splint decolourises delocalises polarise denatured acidify acidified intramolecular autocatalytic coiled coils statues restore restores readings frequently fluorescence conduct conducted deficiency stereocentre cyclohexanone bromination chlorination pyrimidine purine pocket proportional neutron neutrons inserts couples reductive oxidative acylation alkylation regenerates regenerate combustion evaporates evaporated evaporation condensation distillation filtration crystals crystallise precipitate precipitates effervescence fizzing bubbles bubbling squeaky smoky cloudy milky colourful alcohols acidic alkaline anions cations isotopes enzymes catalysts catalyse catalyses iodine bromine chlorine fluorine cellulase amylase protease electrode electrodes cathode anode nitrite nitrate nitrile sulfate sulfite sulfide chlorate chlorite chloride bromide iodide oxide peroxide hydroxide ethane ethene ethyne methane methanol methanal ethanol ethanal ethanoic propane propene propanol butane butene phenol amine amide ester ether ketone aldehyde alkane alkene alkyne alkyl phenyl methyl ethyl about above absorbed accept accepted across added after again against almost along already although always amount another answer around attack attacked attacks attract attracted attraction attractive attracts away because become becomes before being below better between bigger bonded bonding boiling break breaking breaks broken cannot carry carried cause caused causes change changed changes charge charged charges clear close closer collide collisions colour coloured colourless compared completely concentrated concentration constant contain contains could decrease decreased decreases decreasing different difficult dissolve dissolved dissolves distance donate donated donates donating easier easily either electron electrons empty endothermic energy enough equal equally equation equilibrium escape every exothermic experiment faster fewer filled first fixed force forces formed forming forms forward further giant gives giving going greater group happen happens harder heated heating higher highest highly however hydrogen increase increased increases increasing inside instead insoluble intermolecular inner ionic large larger largest layer layers leave leaves leaving lower lowest makes making measure measured melting metal metallic middle molecule molecules moles moving needed needs negative negatively never neutral nothing nuclear nucleus number other outer outside overcome oxidation oxidise oxidised oxidising oxygen particles pairs place point positive positively possible pressure probably produce produced produces product products proton protons pulled pushes quickly rather react reaction reactive reactivity reacts really reduce reduced reduces reducing reduction release released releases remove removed removes repel repels repulsion require required requires reverse saturated separate separated shared shell shells shielding shift shifts shorter should similar since single slightly slower slowly smaller smell soluble solution something stable stability stronger strongest strongly structure student substance surface temperature their there therefore these thing think those through together towards turns under unsaturated unreactive unstable unlikely until using usually value volume water weaker weakest weakly where whereas which while white without would yellow yield'.split(' ');
let LEX=null,LEXN=-1;
function lexicon(){const B=root.BL_SQ||{},n=Object.values(B).reduce((t,u)=>t+u.length,0);if(LEX&&LEXN===n)return LEX;LEXN=n;LEX=new Set(COMMON);
  for(const u in B)for(const q of B[u]){const T=[q.title,q.stem];for(const p of q.parts){T.push(p.q,p.why,p.ctx);if(p.ms)for(const m of p.ms)T.push(Array.isArray(m)?m[0]:m);if(p.o)T.push(...p.o)}
    for(const w of tidy(T.filter(Boolean).join(' ')).match(/[a-z]{5,}/g)||[])LEX.add(w)}
  return LEX}
function dist(a,b,max){const n=a.length,m=b.length;if(Math.abs(n-m)>max)return 9;let p=[],q=[],o=[];for(let j=0;j<=m;j++)p[j]=j;
  for(let i=1;i<=n;i++){q=[i];let lo=i;for(let j=1;j<=m;j++){let d=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d=Math.min(d,o[j-2]+1);q[j]=d;if(d<lo)lo=d}
    if(lo>max)return 9;o=p;p=q}
  return p[m]}
const PRE=/^(un|in|im|ir|il|dis|de|non|anti|re|over|under|out|sub|bi|di|tri|mono|poly)/;
const stem=w=>w.replace(/(ings?|ed|es|s|ly|er|est)$/,'');
// Ethane and ethene are both real, so a word that differs only in its chemical ending is left alone.
const END=/(anone|anol|anal|ane|ene|yne|ide|ine|ate|ite|ium|one|ol|al|yl)s?$/;
const other=(a,b)=>{const x=END.exec(a),y=END.exec(b);return x&&y&&x[1]!==y[1]};
function fixTypos(s,own){const L=lexicon();return s.replace(/[a-z]{6,}/g,w=>{if(L.has(w)||L.has(stem(w))||L.has(stem(w)+'e'))return w;
  const max=w.length>=9?2:1;let best=null,bd=max+1;
  for(const set of[own,L]){if(!set)continue;for(const v of set){if(v.length<5||v[0]!==w[0]&&v[1]!==w[1]||Math.abs(v.length-w.length)>max)continue;
      if(w.endsWith(v)&&PRE.test(w)||v.endsWith(w)&&PRE.test(v)||other(w,v))continue;const d=dist(w,v,max);if(d<bd){bd=d;best=v}}
    if(best)break}
  return best||w})}

/* ---------- sentences, clauses and "not" ---------- */
function sentences(s){return s.split(/[\n;]+|[.!?]+(?=\s|$)/).map(x=>x.trim()).filter(Boolean)}
const STOP=/(,|:|\(|\)|\b(but|whereas|while|because|so|since|hence|therefore|although|though|however|instead|and|or else|unlike|then|which|when|if|as|only|rather|->)\b)/g;
const NEG=/\b(not|no|never|without|none|neither|nor|lacks?|lacking|cease|stops?|prevents?|absence of|instead of(?! \d)|rather than(?! \d)|less likely)\b(?! (only|just|doubt|matter|longer than))/g;
function lastEnd(re,s){let m,e=0;re.lastIndex=0;while((m=re.exec(s)))e=m.index+m[0].length;return e}
function negatedAt(s,i,len,no){
  const hit=s.slice(i,i+len);if(/\b(not|no|never|without|none|nor)\b/.test(hit))return!no;if(/^(stop|prevent|lack)/.test(hit))return false;
  const b=s.slice(0,i).replace(/\b(that|which|who) (has|have|had|did|do|does|is|are|was|were) not (been )?\S+/g,'');   // "the gases that did not react are recycled"
  const cl=b.slice(lastEnd(STOP,b));NEG.lastIndex=0;let m,at=-1,w='';while((m=NEG.exec(cl))){at=m.index+m[0].length;w=m[0]}
  if(at>=0&&(cl.slice(at).match(/\S+/g)||[]).length<=(w==='no'?3:5))return true;
  if(/\b(instead of|rather than)\s+(?!\d+[ ,.])(\S+\s+){0,3}$/.test(b))return true;
  return/^\S*\s+(\S+\s+)?((is|are|do|does|was|were|has|have|can|will|did) not|never)\s+(\S+\s+)?(present|form(ed)?|exist|involved|needed|happen|occur|there|made|produced|possible)/.test(s.slice(i+len))}

/* ---------- rules ---------- */
function split(s,sep){const out=[];let d=0,a=0,k=0;for(let i=0;i<s.length;i++){const c=s[i];if(c==='\\'){i++;continue}if(k){if(c===']')k=0;continue}if(c==='['&&/^\[[^\]]*\](?!\d*[+-])/.test(s.slice(i))&&/[-^:=]/.test(s.slice(i,s.indexOf(']',i)))){k=1;continue}if(c==='(')d++;else if(c===')')d--;else if(!d&&s.startsWith(sep,i)){out.push(s.slice(a,i));i+=sep.length-1;a=i+1}}out.push(s.slice(a));return out.map(x=>x.trim()).filter(Boolean)}
const cache=new Map();
function compile(rule){if(cache.has(rule))return cache.get(rule);
  const r=split(rule,' OR ').map(alt=>split(alt,' & ').map(g=>{const not=g[0]==='!';if(not)g=g.slice(1).trim();return{not,all:split(g,' + ').map(a=>atom(a,not))}}));
  const no=r.flat().filter(g=>g.not),out=r.map(alt=>alt.filter(g=>!g.not).concat(no));cache.set(rule,out);return out}
function atom(a,not){let m;
  if((m=/^(up|down)\((.*)\)$/.exec(a)))return{t:'dir',up:m[1]==='up',re:word(m[2])};
  if((m=/^cmp\((.*)\)$/.exec(a))){const[A,B,k,n]=split(m[1],';');return{t:'cmp',A:word(A),B:word(B),kind:k.slice(0,-1),up:k.slice(-1)==='+',noun:n?word(n):null}}
  if((m=/^eqn\((.*)\)$/.exec(a)))return{t:'eqn',eq:parseEq(m[1])};
  if(a.startsWith('raw:'))return{t:'raw',re:new RegExp(a.slice(4))};
  return{t:'re',re:word(a,not),no:/^(.*\|)?(no|not|without)(\\b)?(\||$)/.test(a)}}
// Matches have to start a word: "ion" must not be found in "reaction". A number in front is fine, as in 2NaOH.
// A single letter (o, s, n) has to be the whole word.
// (\w+ ){0,3} in a rule skips up to three words of any kind, commas, brackets and charges included (but not in a !rule).
function word(s,tight){return split(s,'|').map(a=>{if(/^[a-z]$/.test(a))a+='(?![a-z])';const r=new RegExp('(^|[^a-z])(?:'+(tight?a:a.replace(/\( \\w\+/g,'([,:)]* [^\\s]+').replace(/\(\\w\+ /g,'([^\\s]+ '))+')','g');
  r.no=/\b(not|no|never|without|none|nor)\b/.test(a.replace(/\\b/g,' '));return r})}
function finds(res,s){const out=[];for(const re of res){let m;re.lastIndex=0;while((m=re.exec(s))){const k=m[1].length,i=m.index+k;out.push({i,n:m[0].length-k,e:i+m[0].length-k,no:re.no});re.lastIndex=m.index+k+1}}return out.sort((a,b)=>a.i-b.i)}

const W={size:['larger?|largest|bigg?(?:er|est)?|greater|huge|bulk(?:y|ier)|expand\\w*','small(?:er|est)?|tiny|compact|shrink\\w*|contract\\w*'],
  str:['strong(?:er|est|ly)?|greater|more|higher|larger|increas\\w*','weak(?:er|est|ly)?|less|lower|smaller|decreas\\w*|reduc\\w*'],
  more:['more|most|greater|high(?:er|est|ly)?|larger|bigger|better|extra|additional|increas\\w*|doubled?|twice|longer|stronger','less|least|fewer|worse|poor(?:er)?|bad|low(?:er|est)?|smaller|decreas\\w*|reduc\\w*|half|shorter|weaker'],
  fast:['fast(?:er|est)?|quick\\w*|rapid\\w*|sooner|first|higher|greater','slow(?:er|est|ly)?|later|last|lower|longer']};
const UP=word('increas\\w*|ris(?:es?|ing)|rose|go(?:es|ing)? up|larg(?:er|e)|bigg?(?:er)?|great(?:er)?|grow\\w*|high(?:er)?|more|strong(?:er)?|stronger|longer|rais\\w*|gain\\w*|faster|speeds? up|double[sd]?|positive ds|climb\\w*|expand\\w*|too (?:high|large|big|much)|overestimate\\w*|bulk\\w*|increment\\w*');
const DOWN=word('decreas\\w*|fall(?:s|ing)?|fell|go(?:es|ing)? down|small(?:er)?|low(?:er|ers|ered|ering)?|less|weak(?:er|ens|ened)?|fewer|drop\\w*|reduc\\w*|shorter|declin\\w*|slower|diminish\\w*|lost|too (?:low|small|little)|underestimate\\w*|halved?|shrink\\w*|minimis\\w*');
const CL=/,|;|\b(?:but|whereas|while|because|so|since|hence|therefore|although|however|and|which|as|when|if|then|even though)\b/;
// Splits a sentence into clauses, keeping "as" and "and" from cutting off a clause that has no direction word.
function clauses(s){return s.split(CL).map(x=>x.trim()).filter(Boolean)}
// Which way x goes: the direction word closest to it in its own clause, or else in the sentence.
function dirOf(re,s){let yes=0,no=0;const look=t=>{const X=finds(re,t);if(!X.length)return false;
    const D=[];for(const h of finds(UP,t))D.push({i:h.i,e:h.e,u:1,g:negatedAt(t,h.i,h.n)});for(const h of finds(DOWN,t))D.push({i:h.i,e:h.e,u:0,g:negatedAt(t,h.i,h.n)});
    if(!D.length)return null;for(const x of X){let b=null,bd=1e9;for(const d of D){const gap=d.i>=x.e?(d.i-x.e):(x.i-d.e)*0.8;if(d.i<x.e&&d.e>x.i)continue;if(gap<bd){bd=gap;b=d}}if(b&&!b.g){if(b.u)yes++;else no++}}return true};
  let seen=false,miss=false;for(const c of clauses(s)){const r=look(c);if(r)seen=true;else if(r===null)miss=true}
  if(!seen&&miss)look(s);return{up:yes,down:no}}

function cmpOf(a,s){let ok=0,bad=0;const[U,D]=W[a.kind]||W.more,wu=word(U),wd=word(D);
  for(const c of s.split(/\b(?:whereas|while|but|however|although)\b/)){
    const E=[];for(const h of finds(a.A,c))E.push({i:h.i,e:h.e,A:1});for(const h of finds(a.B,c))E.push({i:h.i,e:h.e,A:0});
    for(const e of E)if(E.some(f=>f!==e&&f.i<=e.i&&f.e>=e.e&&(f.e-f.i)>(e.e-e.i)))e.x=1;
    const ent=E.filter(e=>!e.x).sort((p,q)=>p.i-q.i);
    let Ws=[];for(const h of finds(wu,c))Ws.push({i:h.i,e:h.e,u:1,g:negatedAt(c,h.i,h.n)});for(const h of finds(wd,c))Ws.push({i:h.i,e:h.e,u:0,g:negatedAt(c,h.i,h.n)});
    if(a.noun){const N=finds(a.noun,c);if(!N.length)continue;const keep=new Set();for(const n of N){let b=null,bd=1e9;for(const w of Ws){const g=w.i>=n.e?w.i-n.e:(n.i-w.e)*0.7;if(w.i<n.e&&w.e>n.i)continue;if(g<bd){bd=g;b=w}}if(b)keep.add(b)}Ws=[...keep]}
    for(const w of Ws){if(w.g)continue;
      let sub=null;const than=/\b(than|compared (?:to|with)|relative to|versus)\b/g;than.lastIndex=w.e;const tm=than.exec(c);
      const before=ent.filter(e=>e.e<=w.i),isRef=e=>/\b(than|compared (to|with)|relative to|unlike)( (the|a|an|in|that|those|of|for))*\s*$/.test(c.slice(0,e.i));
      if(before.length){const l=before[before.length-1];sub=isRef(l)?!l.A:!!l.A;
        // "the attraction between Mg and O is stronger than for Na": the thing after than settles it
        if(tm){const o=ent.find(e=>e.i>=tm.index);if(o)sub=!o.A}}
      else if(tm){const o=ent.find(e=>e.i>=tm.index),n=ent.find(e=>e.i>=w.e&&e.e<=tm.index);sub=o?!o.A:n?!!n.A:true}
      else{const n=ent.find(e=>e.i>=w.e);sub=n?!!n.A:true}
      if((sub===!!w.u)===a.up)ok++;else bad++}}
  return{ok,bad}}

/* ---------- equations ---------- */
function species(x){x=x.replace(/\((aq|s|l|g)\)/g,'').replace(/\b(heat|light|uv|energy|hv)\b/g,'').replace(/[•\s*^]/g,'').replace(/\.+$/,'').replace(/^\.(?=[a-z])/,'');const m=/^(\d+(?:\.\d+)?|n(?=c[h\d]))?(.*)$/.exec(x);return{n:m[1]?parseFloat(m[1])||1:1,f:m[2]}}
function side(x){return x.replace(/\((aq|s|l|g)\)/g,'').split(/\+(?=\s*[\d.•]*\s*[a-z[(])/).map(species).filter(o=>o.f)}
function parseEq(s){const[l,r]=s.toLowerCase().split('->');return[side(l),side(r)]}
function sideOk(want,got,k){return want.length===got.length&&want.every(w=>got.some(g=>w.f.split('/').includes(g.f)&&Math.abs(g.n-w.n*k)<1e-6))}
function eqOk(eq,text){for(const line of text.split(/[\n;]|[.](?=\s|$)|,(?=\s)|\(or\b|\b(?:and|or|then)\b(?=[^;.\n]*(?:->|<=>|=))/)){const parts=line.split(/<=>|->/).length>1?line.split(/<=>|->/):line.split(/\s=\s|=(?=\s)/);if(parts.length<2)continue;
    for(let i=0;i+1<parts.length;i++){const L=side(parts[i].replace(/^.*:/,'')),R=side(parts[i+1]);if(!L.length||!R.length)continue;
      // words before or after the equation
      L[0]=species(trimWords(parts[i].replace(/^.*:/,''),L[0],1));R[R.length-1]=species(trimWords(parts[i+1],R[R.length-1],0));
      for(const k of[1,2,3,4,.5,1/3,.25])if(sideOk(eq[0],L,k)&&sideOk(eq[1],R,k))return true}}
  return false}
function trimWords(part,sp,first){const bits=part.replace(/\((aq|s|l|g)\)/g,'').split(/\+(?=\s*[\d.•]*\s*[a-z[(])/);const b=(first?bits[0]:bits[bits.length-1]).trim();
  if(first){const m=/(?:^|\s)((?:\d+(?:\.\d+)?\s*)?\S+)$/.exec(b);return m?m[1]:b}
  const m=/^((?:\d+(?:\.\d+)?\s*)?\S+)/.exec(b);return m?m[1].replace(/[,:]$/,''):b}

/* ---------- the opposite of the marking point's own words ---------- */
// If the point says "strong covalent bonds" and the answer only ever says "weak covalent bonds", it is not the same point.
// Only words that can't depend on which substance is meant: "stronger/weaker" is left to cmp() in the rules.
const OPP=[['strong(?:ly)?','weak(?:ly)?'],['positive(?:ly)?|delta\\+','negative(?:ly)?|delta-'],['stable','unstable'],['high','low'],['acidic','alkaline|basic'],['polar','non ?polar'],['planar|flat','tetrahedral|non ?planar'],
  ['soluble','insoluble'],['fast|quick(?:ly)?|rapid(?:ly)?','slow(?:ly)?'],['electrophilic','nucleophilic'],['exothermic','endothermic'],['right','left'],['anode','cathode'],['reactive','unreactive'],['forwards?','backwards?|reverse'],['endothermic','exothermic'],
  ['donat\\w*|push\\w*|releas\\w*|giv(?:es?|ing)','withdraw\\w*|pull\\w*|draws?|tak(?:es?|ing)'],['lower(?:s|ed|ing)|decreas\\w*|reduc(?:es|ed|ing)','rais(?:es?|ed|ing)|increas\\w*']];
const ATOM=/^[hcon]$/,DULL=/^(reaction|direction|that|this|with|from|than|into|have|been|very|more|less|most|much|which|there|their|they|them|these|when|where|because|side|will|would|makes?|only|also|each|both|other|same|so|to|of|in|on|at|the|and|or|is|are|it|a|an|as|by|for|no|not|be|has|if|but|its|up|one|even|just|value|reading|enough|electro|electrode|terminal|end|plate|pressures?)$/;
// [word, the words it describes]
function sayings(re,s){const out=[],r=new RegExp('(?<![a-z+-])(?<!non )(?:'+re+')(?![a-z])','g');let m;while((m=r.exec(s))){
    if(/\b(not|no|never|without|instead of|rather than|than|less|least|if|were|too)\s+(\S+\s+)?$/.test(s.slice(0,m.index)))continue;
    const after=s.slice(m.index+m[0].length).split(/[,.;:()]|\b(?:and|so|but|because|than|which)\b/)[0].trim().split(/\s+/).slice(0,2),b=s.slice(0,m.index).split(/[,.;:()]|\b(?:so|but|because|which)\b/).pop().trim();
    const set=new Set();for(const w of after)if((w.length>2||ATOM.test(w))&&!DULL.test(w))set.add(stem(w).slice(0,6));
    const k=/(\S+\s+)?(\S+)\s+(?:is|are|be|becomes?|was|were|being|has a|have a|(?:shift|mov|go)\w* to the)(?:\s+(?:so|really|quite|slightly|partially|extra|extremely|very|strongly|highly|more|especially|well|a bit))*$/.exec(b);if(k&&!(/ to the$/.test(k[0])&&!/right|left|forward|back|reverse/.test(re)))for(const w of[k[1],k[2]]){const v=(w||'').trim();if((v.length>2||ATOM.test(v))&&!DULL.test(v))set.add(stem(v).slice(0,6))}
    out.push(set)}
  return out}
// others: the part's other marking points. If one of them says "fast step", an answer that does isn't contradicting this point's "slow step".
function reversed(model,ans,others=[]){for(const[a,b]of OPP)for(const[x,y]of[[a,b],[b,a]]){const M=sayings(x,model);if(!M.length)continue;const N=new Set(M.flatMap(z=>[...z]));for(const z of sayings(y,model))for(const n of z)N.delete(n);for(const o of N.size?others:[])for(const z of sayings(y,o))for(const n of z)N.delete(n);if(!N.size)continue;
    const good=sayings(x,ans);if(good.some(z=>[...z].some(n=>N.has(n))))continue;if(sayings(y,ans).some(z=>[...z].some(n=>N.has(n))))return true}
  return false}

// "stronger London forces" against "so weaker London forces". Which substance is meant matters here ("HCl has weaker forces" may be right),
// so this only counts when the clause names nothing: it is just the noun, the comparison and plain linking words.
const MORE=/^(stronger|greater|larger|higher|bigger|more|increases?|increased|increasing)$/,LESS=/^(weaker|smaller|lower|less|fewer|decreases?|decreased|decreasing)$/;
const THING=/^(london|forces?|attractions?|attracted|held|intermolecular|electrostatic|shielding|shielded|repulsion|repel|nuclear|charge|density|bonds?|bonding|polarised|distorted)$/,
  LINK=/^(so|the|there|are|is|was|be|will|would|it|its|they|them|their|has|have|having|with|means?|meaning|makes?|making|gets?|becomes?|and|this|that|therefore|hence|of|in|to|by|as|also|which|between|more|much|a|an|molecules?|electrons?|outer|nucleus|down|group|across|period|amount|strength|causing|gives?|giving|results?|resulting|electron)$/;
function weigh(re,t){const out=new Set();for(const c of t.split(/[,.;:()]|\b(?:so|because|but|since|whereas|while|although|than|therefore|hence)\b/)){const w=c.trim().split(/\s+/);if(w.some(x=>re.test(x)))for(const x of w)if(THING.test(x))out.add(stem(x))}return out}
function weakened(model,ans){for(const[a,b]of[[MORE,LESS],[LESS,MORE]]){const N=weigh(a,model);for(const n of weigh(b,model))N.delete(n);if(!N.size)continue;
    const good=weigh(a,ans);if([...good].some(n=>N.has(n)))continue;
    for(const c of ans.split(/[,.;:()]|\b(?:so|because|but|since|whereas|while|although|therefore|hence)\b/)){const w=c.trim().split(/\s+/).filter(Boolean);
      if(w.some(x=>b.test(x))&&!w.some(x=>/^(not|no|than)$/.test(x))&&w.some(x=>THING.test(x)&&N.has(stem(x)))&&w.every(x=>b.test(x)||THING.test(x)||LINK.test(x)))return true}}
  return false}

// "The covalent bonds get stronger" is not a point about London forces: the kind of bond named has to be one the mark scheme (or question) is about.
const KIND={covalent:[/\bcovalent bonds?/,/covalent|[a-z]\d*[ =≡][a-z]+ (bond|link)|c c\b|c h\b|c=c/],ionic:[/\bionic (bonds?|attractions?|forces?)/,/ionic|\bions?\b|lattice|\d[+-]/],metallic:[/\bmetallic (bonds?|attractions?)/,/metal|sea of|delocalised electrons|cations/],
  hydrogen:[/(?<!no )\bhydrogen bonds?/,/hydrogen bond|h bond/],london:[/\b(london|dispersion|van der waals)( \w+)?/,/london|dispersion|van der waals|intermolecular|dipole/]};
function wrongBond(model,all,ans){if(!/attract|forces?\b|bonds?\b|strong|weak/.test(model))return false;let bad=false;
  for(const k in KIND){const[r,ok]=KIND[k];const m=r.exec(ans);if(!m)continue;if(ok.test(all))return false;if(!negatedAt(ans,m.index,m[0].length)&&/\b(strong|weak|break|broken|hold|held|more|less|get)/.test(ans))bad=true}
  return bad}

/* ---------- marking ---------- */
// 1 claimed, 0 not there, -1 said the opposite
function test(a,s,deny){
  if(a.t==='re'){let neg=0;for(const h of finds(a.re,s)){if(deny||!negatedAt(s,h.i,h.n,h.no))return 1;neg=1}return neg?-1:0}
  if(a.t==='raw')return a.re.test(s)?1:0;
  if(a.t==='dir'){const d=dirOf(a.re,s);const y=a.up?d.up:d.down,n=a.up?d.down:d.up;return y&&y>=n?1:n?-1:0}
  if(a.t==='cmp'){const c=cmpOf(a,s);return c.ok&&!c.bad?1:c.bad?-1:0}
  return eqOk(a.eq,s)?1:0}
function groupOn(g,S,whole){let opp=0;
  if(g.all.length===1&&(g.all[0].t==='eqn'||g.all[0].t==='raw'))return test(g.all[0],whole);
  if(g.all[0].t==='cmp'&&g.all.length===1){let y=0,n=0;for(const s of S){const r=test(g.all[0],s);if(r>0)y++;else if(r<0)n++}return n?-1:y?1:0}
  if(g.all[0].t==='dir'&&g.all.length===1){let y=0,n=0;for(const s of S){const r=test(g.all[0],s);if(r>0)y++;else if(r<0)n++}return y&&y>=n?1:n?-1:0}
  // In "no|without + forces" the student is meant to deny the second part.
  const no=g.all.some(a=>a.no);
  for(const s of S){const deny=no||g.all.length>1&&g.all.some(a=>a.t==='re'&&finds(a.re,s).some(h=>h.no&&/\b(not|no|without)\b/.test(s.slice(h.i,h.e))));let ok=true;for(const a of g.all){const r=a.t==='eqn'?test(a,whole):test(a,s,deny);if(r<=0){ok=false;if(r<0)opp=1;break}}if(ok)return 1}
  return opp?-1:0}
function point(rule,text){const S=sentences(text);let opp=false;
  for(const alt of compile(rule)){let ok=true;for(const g of alt){const r=groupOn(g,S,text);if(g.not?r>0:r<=0){ok=false;if(g.not||r<0)opp=true;break}}if(ok)return 1}
  return opp?-1:0}
function prepare(answer,context){let own=null;if(context){own=new Set((tidy(context).match(/[a-z]{6,}/g)||[]))}return tidy(fixTypos(tidy(answer),own))}
// ms: the part's marking points; context: the question. Gives 1 (made), 0 (not found) or -1 (seems to say the opposite) for each.
function mark(ms,answer,context){if(!String(answer||'').trim())return ms.map(()=>0);
  let t=prepare(answer,(context||'')+' '+ms.map(m=>Array.isArray(m)?m[0]:m).join(' '));
  // Copying the question out earns nothing.
  if(context){const q=tidy(context).replace(/[.?!]+(?=\s|$)/g,' ').replace(/\s+/g,' ');t=sentences(t).filter(x=>x.split(' ').length<6||!q.includes(x)).join('. ')}
  const all=tidy((context||'')+' '+ms.map(m=>Array.isArray(m)?m[0]:m).join(' '));
  const T=ms.map(m=>tidy(Array.isArray(m)?m[0]:m));
  return ms.map((m,i)=>{const r=Array.isArray(m)&&m[1];if(!r)return 0;try{const v=point(r,t);return v>0&&(reversed(T[i],t,T.filter((x,k)=>k!==i))||weakened(tidy(m[0]),t)||wrongBond(tidy(m[0]),all,t))?-1:v}catch(e){return 0}})}
// The free marker looks for each point's key words (sq-kw.js). Equations, comparisons, "rises or falls" and points that need two
// ideas in one sentence (BOTH) are too hard for key words, so they use the rule, as does a point without key words.
const BOTH=/eqn\(|cmp\(|(^|\W)(up|down)\(| \+ /;
function quick(ms,kw,answer,context){const a=String(answer||'');if(!a.trim())return ms.map(()=>0);const forms=[a,a.replace(/[⁰¹²³⁴-⁹⁻⁺₀-₉₊₋]/g,c=>SUP[c]||c),tidy(a)];let full=null;
  return ms.map((m,i)=>{if(!kw||!kw[i]||BOTH.test(m[1])){full=full||mark(ms,answer,context);return full[i]>0?1:0}try{const r=new RegExp(kw[i],'i');return forms.some(s=>r.test(s))?1:0}catch(e){return 0}})}
root.BLMark={mark,quick,point,tidy,prepare,compile};
})(typeof window!=='undefined'?window:globalThis);
