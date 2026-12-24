/* Bondline version 48: more structured exam questions, part 3 (atomic structure, bonding and the AP units). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why:`<p>${why}</p>`},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why:`<p>${why}</p>`},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why:`<p>${why}</p>`},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why:why?`<p>${why}</p>`:''},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const add=(u,...q)=>{S[u]=(S[u]||[]).concat(q)};

/* ---------- Atoms ---------- */
add('pu-atom',
{id:'atom-boron',title:'Isotopes of boron and magnesium',
 stem:`<p>Boron has two stable isotopes, ¹⁰B (mass 10.013) and ¹¹B (mass 11.009). Its relative atomic mass is 10.81.</p>`,
 parts:[
  O('Define <i>relative atomic mass</i>.',[['The weighted average mass of the atoms of an element','average|mean + mass\\w*|isotopes?|atoms?|weighted'],['relative to 1/12 of the mass of a carbon-12 atom','12|carbon 12|c 12']],2),
  N('Calculate the percentage abundance of ¹¹B.',(10.81-10.013)/(11.009-10.013)*100,'%',2,'10.81 = 11.009x + 10.013(1 − x), so x = 0.797/0.996 = <b>80.0%</b>.'),
  T('How many neutrons are in an ¹¹B³⁺ ion?',['6','six'],1,'11 − 5 = <b>6</b>. Losing electrons does not change the nucleus.'),
  C('Why do ¹⁰B and ¹¹B react in the same way?',['They have the same number and arrangement of electrons','They have the same number of neutrons','They have the same mass','They have different nuclear charges'],1,'Chemical reactions depend on electrons.'),
  C('Naturally occurring BCl₃ contains ³⁵Cl and ³⁷Cl as well. How many different molecular masses can BCl₃ have, using whole-number masses?',['8','6','4','2'],2,'The chlorines can total 105, 107, 109 or 111. Each can pair with 10 or 11: 115, 116, 117, 118, 119, 120, 121, 122. That is <b>8</b>.')]},
{id:'atom-tof',title:'Time-of-flight mass spectrometry',
 stem:`<p>In a time-of-flight mass spectrometer every 1+ ion is given the same kinetic energy, then drifts along a tube to a detector. In one experiment the kinetic energy is <b>1.60 × 10⁻¹⁶ J</b> and the tube is <b>1.20 m</b> long.</p><p>L = 6.02 × 10²³ mol⁻¹; E = ½mv²</p>`,
 parts:[
  N('Calculate the mass, in kg, of one ⁴⁰Ar⁺ ion.',.04/6.02e23,'kg',1,'0.0400 kg mol⁻¹/6.02 × 10²³ = <b>6.64 × 10⁻²⁶ kg</b>.'),
  N('Calculate the speed of the ion.',Math.sqrt(2*1.6e-16/(.04/6.02e23)),'m s⁻¹',2,'v = √(2E/m) = √(3.20 × 10⁻¹⁶/6.64 × 10⁻²⁶) = <b>6.94 × 10⁴ m s⁻¹</b>.'),
  N('Calculate its time of flight.',1.2/Math.sqrt(2*1.6e-16/(.04/6.02e23)),'s',1,'t = 1.20/(6.94 × 10⁴) = <b>1.73 × 10⁻⁵ s</b>.'),
  O('Explain whether ³⁶Ar⁺ arrives before or after ⁴⁰Ar⁺.',[['Before','before|first|earlier|sooner|quicker|less time|shorter time & !(after|later|second)\\b'],['With the same kinetic energy, the lighter ion travels faster','light\\w*|smaller mass|less mass|lower mass|36\\w*|it + fast\\w*|speed|velocity|quick\\w*|less time OR faster']],2),
  C('Why must the atoms be ionised?',['Only charged particles can be accelerated and detected','To make them heavier','To break up molecules','To cool the sample'],1,'The electric field acts only on charge.')]});

/* ---------- Orbitals ---------- */
add('pu-orb',
{id:'orb-quantum',title:'Shells, subshells and orbitals',
 stem:`<p>Consider the elements nitrogen (Z = 7), oxygen (Z = 8), iron (Z = 26) and copper (Z = 29).</p>`,
 parts:[
  N('How many electrons can the n = 3 shell hold in total?',18,'',1,'3s (2) + 3p (6) + 3d (10) = <b>18</b>.',{tol:0}),
  C('Describe the shape of a p orbital.',['Two lobes on either side of the nucleus (a dumb-bell)','A sphere','Four lobes in a cross','A ring'],1,'There are three of them in a subshell: p<sub>x</sub>, p<sub>y</sub> and p<sub>z</sub>.'),
  C('Give the electron configuration of Fe³⁺.',['[Ar] 3d⁵','[Ar] 3d³ 4s²','[Ar] 3d⁶','[Ar] 3d⁴ 4s¹'],1,'Fe is [Ar] 3d⁶4s². The two 4s electrons go first, then one 3d electron.'),
  C('Which is the ground-state configuration of copper?',['[Ar] 3d¹⁰ 4s¹','[Ar] 3d⁹ 4s²','[Ar] 3d¹¹','[Ar] 3d⁸ 4s² 4p¹'],1,'A full 3d subshell gives the lower-energy arrangement.'),
  N('How many unpaired electrons does an oxygen atom have?',2,'',1,'2p⁴: one pair and <b>2</b> single electrons.',{tol:0}),
  O('State Hund’s rule and use it to explain the 2p electrons in nitrogen.',[['Electrons occupy orbitals of the same energy singly before pairing (with parallel spins)','rather be alone|(alone|1) (\\w+ ){0,4}before (\\w+ ){0,3}(double|pair)\\w* OR singl\\w*|(before|then|until|unless) (\\w+ ){0,5}pair\\w*|(1|one) (electron )?(\\w+ ){0,3}(each|every|separate)|parallel|own orbital|same spin|separate orbitals|unpaired|not pair\\w*'],['so nitrogen has one electron in each of its three 2p orbitals','n|nitrogen|2p3|3|2p + (1|one) (\\w+ ){0,5}(each|every|2px|orbital|per)|each|3 (\\w+ )?(unpaired|orbitals|single|electrons)|unpaired|separate|singl\\w*|2px1']],2)]},
{id:'orb-spectrum',title:'The hydrogen emission spectrum',
 stem:`<p>The energy levels of hydrogen are given by E<sub>n</sub> = −2.18 × 10⁻¹⁸/n² J.</p><p>h = 6.63 × 10⁻³⁴ J s; c = 3.00 × 10⁸ m s⁻¹; L = 6.02 × 10²³ mol⁻¹</p>`,
 parts:[
  O('Explain why the spectrum is made of separate lines and not a continuous band.',[['Electrons can only be in fixed (quantised) energy levels','fixed|quantis\\w*|discrete|certain|specific|definite|particular|set|distinct|only exist in + energ\\w*|levels?|shells?|orbits?'],['so only photons with energies equal to the gaps between levels are given out','(gap|difference|drop|fall|transition|jump|photon|specific|particular|certain|fixed|return)\\w* + photon\\w*|light|energ\\w*|wavelength\\w*|frequenc\\w*|emit\\w* + emit\\w*|given|giv\\w*|releas\\w*|line\\w*|correspond\\w*|equal\\w*|photon\\w*|produc\\w*|match\\w*']],2),
  N('Calculate the energy released, in J, when an electron falls from n = 3 to n = 2. Give a positive number.',2.18e-18*(1/4-1/9),'J',2,'2.18 × 10⁻¹⁸ × (1/4 − 1/9) = <b>3.03 × 10⁻¹⁹ J</b>.'),
  N('Calculate the wavelength of this light in nm.',6.63e-34*3e8/(2.18e-18*(1/4-1/9))*1e9,'nm',2,'λ = hc/E = 1.989 × 10⁻²⁵/3.03 × 10⁻¹⁹ = 6.57 × 10⁻⁷ m = <b>657 nm</b>, which is red.'),
  N('Calculate the first ionisation energy of hydrogen in kJ mol⁻¹.',2.18e-18*6.02e23/1000,'kJ mol⁻¹',2,'n = 1 to n = ∞ needs 2.18 × 10⁻¹⁸ J per atom. × 6.02 × 10²³/1000 = <b>1312 kJ mol⁻¹</b>.'),
  C('Why do the lines get closer together towards higher frequency?',['The energy levels converge (get closer) as n increases','The electrons slow down','The nucleus loses protons','The light is absorbed by the air'],1,'The convergence limit corresponds to ionisation.')]});

/* ---------- Ionisation energy ---------- */
add('pu-ie',
{id:'ie-period',title:'First ionisation energies across Period 3',
 stem:`${TB(['Element','Na','Mg','Al','Si','P','S','Cl','Ar'],[['First ionisation energy / kJ mol⁻¹','496','738','578','789','1012','1000','1251','1521']])}`,
 parts:[
  C('Which equation represents the first ionisation energy of magnesium?',['Mg(g) → Mg⁺(g) + e⁻','Mg(s) → Mg⁺(g) + e⁻','Mg(g) + e⁻ → Mg⁻(g)','Mg⁺(g) → Mg²⁺(g) + e⁻'],1,'One mole of electrons is removed from one mole of gaseous atoms.'),
  O('Explain the general increase across the period.',[['Nuclear charge increases','nuclear charge|protons?|atomic number|charge (\\w+ ){0,3}nucleus + increas\\w*|more|greater|higher|extra|rises?|added|larger|bigger|gain\\w* & !(nuclear charge|protons) (\\w+ )?decreas\\w*'],['with similar shielding (same outer shell), so the outer electron is held more strongly','same (\\w+ ){0,3}(shell|energy level|level|number of (\\w+ )?shells)|shield\\w* (\\w+ ){0,5}(same|similar|constant|not|little|unchanged)|(same|similar|constant) (\\w+ ){0,2}shield\\w*|no (extra |more |additional |change in )(shell|shield)\\w*|not (\\w+ ){0,3}(shells?|shield\\w*) OR attract\\w*|held|pull\\w*|hold + stronger|strong|more|greater|increas\\w*|closer|higher & !shield\\w* (\\w+ ){0,3}(increas\\w*|decreas\\w*) & !less (strongly|tightly)']],2),
  O('Explain why aluminium is lower than magnesium.',[['The outer electron of Al is in a 3p orbital','3p|p (orbital|sub\\w*|electron)|3p1|p1'],['which is higher in energy than (and shielded by) 3s, so it is easier to remove','higher (\\w+ )?(energy|level|orbital)|higher in energy|shield\\w*|easier|easily|less energy|further|weaker|energy (\\w+ ){0,3}higher & !lower (in )?energy (than|orbital)|harder to remove|smaller radius']],2),
  O('Explain why sulfur is lower than phosphorus.',[['Sulfur has a pair of electrons in one 3p orbital','pair\\w*|2 electrons (\\w+ ){0,3}(orbital|same)|3p4|orbital (\\w+ ){0,3}2 electrons|2 (\\w+ )?electrons (\\w+ ){0,5}orbital|(share|same) (an |the )?orbital & !phosphorus (\\w+ ){0,4}(a pair|paired)'],['which repel each other, so one is easier to remove','repel\\w*|repuls\\w*']],2),
  C('The next element is potassium. What is its first ionisation energy most likely to be?',['419 kJ mol⁻¹','1680 kJ mol⁻¹','1521 kJ mol⁻¹','900 kJ mol⁻¹'],1,'A new shell starts, so there is a large drop, to below sodium.')]},
{id:'ie-group',title:'Identifying an element from its ionisation energies',
 stem:`${TB(['Ionisation','1st','2nd','3rd','4th','5th','6th'],[['X / kJ mol⁻¹','1086','2353','4621','6223','37 832','47 278'],['Y / kJ mol⁻¹','590','1145','4912','6474','8144','10 496']])}`,
 parts:[
  T('In which group is X?',['14','4','IV','group 14','group 4'],1,'The big jump is after the 4th electron, so X has four outer electrons: Group <b>14</b>.'),
  T('In which group is Y?',['2','II','group 2'],1,'The big jump is after the 2nd: Group <b>2</b>.'),
  T('Give the formula of the compound Y forms with chlorine, writing Y as the symbol.',['YCl2'],1,'Y forms Y²⁺: <b>YCl₂</b>.'),
  O('Explain why every successive ionisation energy of an element is larger than the one before.',[['Each electron is removed from an ion that is more positive','(more|increas\\w*|already|greater|higher|larger|from an?|from the) (\\w+ ){0,3}(positive\\w*|charge|ion)|positive (ion|charge)\\w*|cation|ion (\\w+ ){0,5}positive|positively charged & !negative ion & !(ion|charge)( [a-z]+){0,3} (less positive|negative)'],['so the remaining electrons are attracted more strongly (less repulsion, smaller radius)','(attract|held|hold|pull|force)\\w* + stronger|strong|more|greater|increas\\w*|closer|higher|fewer OR (less|fewer|reduc\\w*|decreas\\w*) (\\w+ ){0,4}(repuls|repel|shield)\\w*|(radius|ion|size) (\\w+ ){0,3}smaller|smaller (\\w+ )?(radius|ion)|closer to the nucleus|same (number of )?protons (\\w+ ){0,4}(fewer|less) & !attracted less|less attraction|weaker attraction|(attracted|held) weaker|more repulsion']],2),
  N('Calculate the energy, in kJ, needed to turn 0.100 mol of Y(g) into Y²⁺(g).',.1*(590+1145),'kJ',1,'0.100 × (590 + 1145) = <b>174 kJ</b>.')]});

/* ---------- Bonding ---------- */
add('pu-bond',
{id:'bond-metal',title:'Metallic and ionic bonding compared',
 stem:`${TB(['Substance','Na','Mg','Al','NaCl','MgO'],[['Melting point / °C','98','650','660','801','2852']])}`,
 parts:[
  O('Describe metallic bonding.',[['Positive metal ions in a lattice','positive\\w* (\\w+ ){0,3}ions?|cations?|metal ions?|ions (\\w+ ){0,3}positive|lattice of (\\w+ )?ions & !negative ions & !negative (\\w+ )?ions'],['attracted to a sea of delocalised electrons','delocalis\\w*|sea of (\\w+ )?electrons|free (moving )?electrons|mobile electrons']],2),
  O('Explain why magnesium melts at a much higher temperature than sodium.',[['Mg²⁺ has a higher charge (and is smaller) than Na⁺','cmp(mg2\\+|magnesium|mg;na\\+|sodium|na;more+;charge\\w*|charge density) OR mg2\\+ + na\\+|than OR cmp(mg2\\+|magnesium|mg;na\\+|sodium|na;size-;ion\\w*|radius|mg2\\+) OR (magnesium|mg)( [a-z]+){0,4} 2\\+ OR 2\\+ (\\w+ ){0,3}charge|charge of 2\\+|higher charge|greater charge & !(magnesium|mg|mg2\\+)( [a-z]+){0,3} (lower|smaller) (\\w+ )?charge'],['Mg gives two delocalised electrons per atom, not one','cmp(mg2\\+|magnesium|mg;na\\+|sodium|na;more+;electrons?) OR (magnesium|mg|it|each( \\w+)?)( \\w+){0,5} 2 (\\w+ ){0,3}electrons?|more (\\w+ ){0,3}electrons?|2 (\\w+ ){0,3}electrons? (\\w+ ){0,3}(per atom|each|compared)|twice (\\w+ ){0,4}electrons'],['so the metallic attraction is stronger','attract\\w*|bond\\w*|force\\w* + stronger|strong|greater|more|higher & !(magnesium|mg)( [a-z0-9+]+){0,5} weaker|london|intermolecular']],3),
  O('Metals bend, but ionic crystals shatter when hit. Explain the difference.',[['In a metal, layers of ions slide and the delocalised electrons still hold them together','metal\\w*|layers|ions|atoms|they + slid\\w*|slip\\w*|move (\\w+ )?(over|past)|shift\\w*|roll\\w* OR layers (\\w+ )?(slid|move)\\w*'],['In an ionic crystal, sliding brings ions of the same charge next to each other, so they repel and split apart','repel\\w*|repuls\\w*|(like|same|similar) (\\w+ ){0,2}charge\\w*|same charge']],2),
  C('How many electrons does the Mg²⁺ ion have?',['10','12','14','8'],1,'12 − 2 = 10, the neon arrangement.')]},
{id:'bond-dative',title:'Coordinate bonds, sigma and pi bonds',
 stem:`<p>This question is about CO, NH₄⁺, C₂H₄ and N₂.</p>`,
 parts:[
  O('Explain what is meant by a coordinate (dative covalent) bond.',[['A shared pair of electrons (covalent bond)','(pair (of )?|pairs?|electrons) + (shar\\w*|bond) OR covalent bond|bond\\w* & !transfer\\w*'],['in which both electrons come from the same atom','both (\\w+ ){0,5}(from|by|donat|provid|suppl)\\w*|(1|one|same|single|only one) (\\w+ )?(atom|species|side|molecule|of the)|lone pair + both|1|one|same|donat\\w*|provid\\w*|suppl\\w*|from & !(1|one) (electron )?(from )?each (atom)?$|each atom (gives|provides|donates) & !transfer\\w*']],2),
  C('In CO, which atom gives both electrons for the coordinate bond?',['Oxygen','Carbon','Both equally','Neither: CO has no coordinate bond'],1,'C and O share two pairs normally; the third pair comes from <b>oxygen</b>.'),
  C('How many sigma and pi bonds are in one C₂H₄ molecule?',['5 σ and 1 π','4 σ and 2 π','6 σ and 0 π','5 σ and 2 π'],1,'Four C–H σ, one C–C σ, one C=C π.'),
  O('Describe how the sigma and pi bonds in C=C form.',[['σ: orbitals overlap end-on (head-on), along the line between the nuclei','sigma|first|single|one|it|s bond + end on|head on|direct\\w*|along|between the (2 )?nuclei|axial|end to end|linear|end & !sigma( [a-z]+){0,5} side\\w*'],['π: p orbitals overlap sideways, above and below that line','pi|second|p orbitals?|other|it + side\\w*|above|parallel|lateral\\w*|below & !pi( [a-z]+){0,5} (head on|end on|end to end)']],2),
  C('N₂ and CO have the same number of electrons. Why is CO more reactive?',['CO is polar (and carbon has an available lone pair), while N₂ is non-polar','CO has a weaker triple bond than any other molecule','N₂ has no lone pairs','CO is ionic'],1,'The bond energy of CO is actually higher. Its polarity and carbon lone pair let it bind to metals such as iron in haemoglobin.')]});

/* ---------- Shapes ---------- */
add('pu-shape',
{id:'shape-expanded',title:'Beyond the octet: PCl₅, SF₄ and ClF₃',
 stem:`<p>Elements in Period 3 and below can have more than eight electrons around them. Use VSEPR.</p>`,
 parts:[
  C('What is the shape of PCl₅ as a gas?',['Trigonal bipyramidal','Square pyramidal','Octahedral','Pentagonal planar'],1,'Five bonding pairs, no lone pair: angles of 90° and 120°.'),
  C('How many lone pairs are on sulfur in SF₄?',['1','0','2','3'],1,'S has 6 outer electrons and uses 4: one lone pair.'),
  T('State the shape of ClF₃.',['T-shaped','T shape','T'],1,'Three bonding pairs and two lone pairs: <b>T-shaped</b>.'),
  O('Solid PCl₅ is made of PCl₄⁺ and PCl₆⁻ ions. State the shape of each.',[['PCl₄⁺ is tetrahedral','(pcl4\\+?|cation|positive\\w*)[ -=:(]*(\\w+ ){0,5}tetrahedral|tetrahedral & tetrahedral & !pcl4\\+? (is |= ?|: ?)?(octahedral|square)'],['PCl₆⁻ is octahedral','octahedral & !pcl6-? (is |= ?|: ?)?(tetrahedral|square)']],2),
  O('Explain why nitrogen forms NCl₃ but not NCl₅.',[['Nitrogen is in Period 2 and can have at most eight electrons in its outer shell','not (\\w+ ){0,3}more than 8|not (\\w+ ){0,2}expand|8 (\\w+ )?(outer |valence )?electrons?|octet|period 2|(maximum|max|only|at most|up to|more than|limit\\w*) (\\w+ ){0,3}8|second period|n ?= ?2 & !at least 8'],['It has no low-energy d orbitals (or is too small for five Cl atoms)','(no|not) (\\w+ ){0,3}d (orbitals?|sub ?shell)|d orbitals?|too small|small|fit|d sub ?shell|2d|room|space']],2)]},
{id:'shape-hybrid',title:'Hybridisation and bond angles in propanenitrile',
 stem:`<p>Propanenitrile is CH₃CH₂C≡N. Its carbon atoms are numbered C1 (the nitrile carbon), C2 and C3.</p>`,
 parts:[
  T('What is the hybridisation of C1?',['sp'],1,'Two groups of electrons around it: <b>sp</b>.'),
  T('What is the hybridisation of C3?',['sp3'],1,'Four single bonds: <b>sp³</b>.'),
  N('Give the C2–C1–N bond angle, in degrees.',180,'°',1,'sp carbon is linear: <b>180</b>°.',{tol:.005}),
  C('How many sigma bonds are in the molecule?',['8','9','7','10'],2,'C–H: 5. C–C: 2. C–N: 1. Total <b>8</b>, plus two π bonds.'),
  O('The nitrile is reduced to an amine, CH₃CH₂CH₂NH₂. Explain how the bond angle at C1 changes.',[['C1 changes from sp to sp³ (from two to four electron groups)','sp3|4 (\\w+ )?(groups|pairs|bond\\w*|areas|regions)|tetrahedral & !sp3 (to|->) sp\\b'],['so the angle falls from 180° to about 109.5°','109\\w* & !angle( [a-z]+){0,2} (increas|ris|bigger|larger|gets bigger)\\w*']],2)]});

/* ---------- Intermolecular forces ---------- */
add('pu-imf',
{id:'imf-water',title:'The odd behaviour of water',
 stem:`${TB(['Compound','CH₄','NH₃','H₂O','HF'],[['Boiling point / °C','−161','−33','100','20']])}`,
 parts:[
  O('Explain how a hydrogen bond forms between two water molecules.',[['The O–H bond is very polar, so H is δ+','polar|delta\\+|electronegativ\\w*|dipole'],['H is attracted to a lone pair on the oxygen of another molecule','lone pair']],2),
  O('HF has a stronger hydrogen bond than water, yet water boils at a higher temperature. Explain why.',[['Water can form up to four hydrogen bonds per molecule (average of two each)','(water|h2o|it)( \\w+){0,8} (4|2|more|twice|double)( \\w+){0,4} (hydrogen bonds?|per)|more hydrogen bonds?|(4|2) hydrogen bonds?|extensive|3d network|twice as many & !hf (\\w+ ){0,4}more hydrogen'],['HF can form only half as many (one per molecule on average)','hf|hydrogen fluoride|it|only|fluoride + (1|one|2|half|fewer|less|chain\\w*|single)|only (1|2|one) & !hf (\\w+ ){0,4}(more|4) (\\w+ )?hydrogen']],2),
  O('Explain why ice floats on water.',[['In ice the hydrogen bonds hold molecules in an open lattice','open|lattice|further|apart|space\\w*|gaps?|cage|tetrahedral\\w*|hexagon\\w*|spread out & !ice (\\w+ ){0,5}closer|closer (together )?in ice'],['so ice is less dense than liquid water','less dense|lower (\\w+ )?density|density (\\w+ ){0,5}(less|lower|smaller|decreas)\\w*|cmp OR cmp(ice|solid;water|liquid;more-;den\\w*) & !ice (is )?(\\w+ )?(more dense|denser)']],2),
  C('Which of these can form hydrogen bonds with other molecules of itself?',['CH₃NH₂','CH₃F','CH₃OCH₃','CH₃CHO'],1,'It needs H bonded directly to N, O or F. Only the amine has that.'),
  C('Which force acts between methane molecules?',['London (dispersion) forces only','Hydrogen bonds','Permanent dipole forces','Covalent bonds'],1,'Methane is non-polar.')]},
{id:'imf-isomers',title:'Same formula, different boiling points',
 stem:`${TB(['Compound (M<sub>r</sub> about 72–74)','Pentane','2,2-dimethylpropane','Butanal','Butan-1-ol'],[['Boiling point / °C','36','10','75','118']])}`,
 parts:[
  O('Explain why pentane boils at a higher temperature than its isomer 2,2-dimethylpropane.',[['Pentane is unbranched, so its molecules have more surface contact','pentane|unbranched|straight|it|linear|chain\\w*|its|they|branch\\w*|surface|dimethylpropane + (surface|contact|pack|close|touch|area)\\w* & !branch\\w* (\\w+ ){0,5}(more|larger|greater) (\\w+ )?(surface|contact)|pentane (has |have )?(\\w+ )?(less|smaller) (\\w+ )?(surface|contact) & !(pentane|it)( [a-z]+){0,5} (less|smaller) (\\w+ )?(contact|surface|area)|pentane( [^ ]+){0,8} (less|smaller) surface'],['so its London forces are stronger','london|intermolecular forces?|induced dipole + stronger|strong|more|greater|higher|weaker|increas\\w*|larger & !pentane (\\w+ ){0,3}weaker|covalent bonds? (\\w+ )?(broken|break) & !pentane( [a-z]+){0,3} weaker|dimethylpropane( [a-z]+){0,3} (stronger|more)|^so its london( [a-z]+){0,3} weaker|pentane has( [a-z]+){0,2} weaker']],2),
  O('Explain why butanal boils at a higher temperature than pentane.',[['Butanal is polar because of its C=O group','butanal|it|c=o|carbonyl|aldehyde|oxygen|group + polar|electronegativ\\w*|delta\\+ OR c=o|carbonyl|aldehyde group & !pentane is polar'],['so it has permanent dipole–dipole forces as well as London forces','permanent dipole|dipole dipole|dipole']],2),
  O('Explain why butan-1-ol has the highest boiling point.',[['It has an O–H group, so it forms hydrogen bonds','hydrogen bond'],['which are the strongest of these intermolecular forces','strongest|strong|stronger|more energy|most energy|higher energy & !hydrogen bonds? (\\w+ )?weak\\w* & !covalent (\\w+ ){0,3}strong\\w*|strong\\w* covalent']],2),
  C('Which compound mixes best with water?',['Butan-1-ol','Pentane','2,2-dimethylpropane','They all mix equally'],1,'Its O–H group can hydrogen-bond with water. The four-carbon chain limits how much dissolves.')]});

/* ================= AP ================= */
add('ap-gas',
{id:'apg-collect',title:'Collecting hydrogen over water',
 stem:`<p>A student reacts magnesium with excess hydrochloric acid and collects <b>245 mL</b> of gas over water at <b>25.0 °C</b>. The atmospheric pressure is <b>0.992 atm</b>, and the vapor pressure of water at 25.0 °C is <b>0.0313 atm</b>.</p><p>R = 0.08206 L atm mol⁻¹ K⁻¹; Mg = 24.31 g mol⁻¹</p>`,
 parts:[
  N('Calculate the partial pressure of hydrogen.',.992-.0313,'atm',1,'0.992 − 0.0313 = <b>0.961 atm</b>.',{tol:.005}),
  N('Calculate the moles of hydrogen collected.',(.992-.0313)*.245/(.08206*298.15),'mol',2,'n = PV/RT = (0.961)(0.245)/[(0.08206)(298.15)] = <b>9.62 × 10⁻³ mol</b>.'),
  N('Calculate the mass of magnesium that reacted.',(.992-.0313)*.245/(.08206*298.15)*24.31,'g',1,'Mg : H₂ is 1 : 1. 9.62 × 10⁻³ × 24.31 = <b>0.234 g</b>.'),
  O('The student forgets to subtract the vapor pressure of water. Does the calculated mass of Mg come out too high or too low? Justify your answer.',[['Too high','too high|too large|too big|too much|higher|overestimat\\w*|high|greater & !^too low|mass (\\w+ ){0,3}(too low|lower|low)'],['The pressure used for hydrogen would be too large, so the calculated moles of H₂ (and of Mg) would be too large','pressure|moles|n|p|hydrogen|h2 + high\\w*|large\\w*|great\\w*|more|too|overestimat\\w*|include\\w*|bigger|extra & !(moles|pressure)( \\w+){0,5} (too low|lower|smaller) & !too low']],2),
  C('Compared with H₂ molecules in the flask, the water vapor molecules have:',['the same average kinetic energy and a lower average speed','a higher average kinetic energy','the same average speed','a lower average kinetic energy'],1,'Same temperature means the same average kinetic energy. H₂O is heavier, so it is slower.')]},
{id:'apg-solution',title:'Solubility, particle diagrams and polarity',
 stem:`<p>A student has iodine crystals, sodium chloride, water and hexane.</p>`,
 parts:[
  O('Predict which solvent dissolves iodine better, and justify your answer in terms of intermolecular forces.',[['Hexane','hexane & !water (is |would )?(\\w+ )?(better|dissolves? iodine)|^water$|^water (is|would be) (the )?better'],['I₂ and hexane are both nonpolar and interact by London dispersion forces; water would have to break its hydrogen bonds','london|non ?polar|like dissolves like & !iodine is polar']],2),
  O('Describe the particles around a dissolved Na⁺ ion in water.',[['Water molecules surround the ion','water|h2o + surround\\w*|around|cluster\\w*|attract\\w*|molecules|shell|orient\\w*|cage|hydrat\\w*|ring'],['with their oxygen (partially negative) ends pointing toward the Na⁺','(oxygen|o|delta-|negative|partially negative)( \\w+| ,| \\(\\w+\\)|-){0,10} (toward|point|fac|attract|closest|near|next|na|to|ion|sodium)\\w*|(toward|point|fac|attract)\\w* (\\w+ ){0,6}(oxygen|delta-|negative)|oxygens? & !(hydrogens?|h|delta\\+|positive ends?)( \\w+| \\(\\w+\\)){0,4} (point|fac|toward|closest)\\w* & !hydrogens?( [a-z]+){0,5} (na\\+|sodium)|(delta\\+|positive) (oxygen|o)\\b']],2),
  N('Calculate the mass of NaCl (58.44 g mol⁻¹) needed to make 250.0 mL of 0.150 M solution.',.25*.15*58.44,'g',1,'0.2500 × 0.150 × 58.44 = <b>2.19 g</b>.'),
  N('What volume of the 0.150 M solution is needed to make 100.0 mL of 0.0300 M solution?',.03*100/.15,'mL',1,'V = (0.0300)(100.0)/(0.150) = <b>20.0 mL</b>.'),
  C('Which glassware should be used to measure that volume most precisely?',['A volumetric pipet','A beaker','An Erlenmeyer flask','A 100 mL graduated cylinder'],1,'Volumetric glassware has the smallest uncertainty.')]});
add('ap-rxn',
{id:'apr-net',title:'Net ionic equations and predicting products',
 stem:`<p>A student mixes pairs of 0.10 M solutions.</p>${TB(['Trial','Solutions mixed'],[['1','Pb(NO₃)₂ and KI'],['2','HC₂H₃O₂ and NaOH'],['3','NaCl and KNO₃']])}`,
 parts:[
  C('What is the net ionic equation for trial 1?',['Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)','Pb²⁺(aq) + I⁻(aq) → PbI(s)','K⁺(aq) + NO₃⁻(aq) → KNO₃(s)','Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)'],1,'A bright yellow precipitate forms. K⁺ and NO₃⁻ are spectators.'),
  C('What is the net ionic equation for trial 2?',['HC₂H₃O₂(aq) + OH⁻(aq) → C₂H₃O₂⁻(aq) + H₂O(l)','H⁺(aq) + OH⁻(aq) → H₂O(l)','HC₂H₃O₂(aq) + NaOH(aq) → NaC₂H₃O₂(s) + H₂O(l)','Na⁺(aq) + C₂H₃O₂⁻(aq) → NaC₂H₃O₂(s)'],1,'A weak acid is mostly un-ionized, so it is written as a molecule.'),
  O('Explain why no reaction is seen in trial 3.',[['All possible products (KCl, NaNO₃) are soluble','(all|both|everything|products?|salts|compounds|kcl|nano3|they|possible|combinations?)( \\w+| ,| and){0,10} (soluble|dissolv)\\w*|soluble|no (insoluble|precipitate|solid)( \\w+){0,3} & !(is|are) insoluble'],['so all the ions stay in solution (no net ionic equation)','(ions?|they|everything)( \\w+){0,6} (in (the )?(water|solution)|solution|aqueous|dissolved|spectat|free|apart|separate|not react|unchanged)\\w*|spectator\\w*|no net (ionic )?(equation|reaction)|(remain|stay)s? (\\w+ ){0,3}(solution|dissolved|ions|aqueous)']],2),
  N('In trial 1, 30.0 mL of 0.10 M Pb(NO₃)₂ is mixed with 40.0 mL of 0.10 M KI. Calculate the moles of PbI₂ that form.',.002,'mol',2,'Pb²⁺ 0.0030 mol; I⁻ 0.0040 mol. I⁻ is limiting: 0.0040/2 = <b>2.0 × 10⁻³ mol</b>.'),
  N('Calculate the concentration of Pb²⁺ left in solution after the reaction.',.001/.07,'M',2,'0.0030 − 0.0020 = 0.0010 mol in 70.0 mL = <b>0.014 M</b>.',{tol:.03})]},
{id:'apr-redoxt',title:'A redox titration of hydrogen peroxide',
 stem:`<p>5 H₂O₂ + 2 MnO₄⁻ + 6 H⁺ → 5 O₂ + 2 Mn²⁺ + 8 H₂O</p><p>A <b>10.00 mL</b> sample of diluted peroxide needs <b>16.40 mL</b> of <b>0.0200 M</b> KMnO₄.</p>`,
 parts:[
  O('Identify the element that is oxidized and give its change in oxidation number.',[['Oxygen (in H₂O₂)','oxygen|o\\b|o in h2o2'],['from −1 to 0','raw:- ?1[^.]*(to|->|→)[^.]*\\b0\\b|- ?1[^.]*zero|1- (to|->) 0 & !(fe|iron|mn|manganese)']],2),
  N('Calculate the moles of MnO₄⁻ used.',.0164*.02,'mol',1,'0.01640 × 0.0200 = <b>3.28 × 10⁻⁴ mol</b>.'),
  N('Calculate the molarity of H₂O₂ in the sample.',.0164*.02*2.5/.01,'M',2,'3.28 × 10⁻⁴ × 5/2 = 8.20 × 10⁻⁴ mol in 0.01000 L = <b>0.0820 M</b>.'),
  O('How does the student know the end point has been reached? No indicator is added.',[['The first permanent pale pink (purple) color stays','pink|purple|colour + stay\\w*|remain\\w*|permanent\\w*|persist\\w*|first|not (\\w+ )?(disappear|fade)|turns?|goes|appear\\w*|last\\w*|faint|pale|light|becom\\w* & !(pink|purple)( \\w+){0,3} (to colourless|disappears)'],['because MnO₄⁻ is no longer being used up (it is its own indicator)','excess|own indicator|self indicat\\w*|no longer|(all|no more|none)( \\w+){0,5} (reacted|used|left|remain|h2o2|peroxide|fe2\\+|react|gone)\\w*|used up|not (\\w+ ){0,3}(react|used)\\w*|unreacted|left over|extra']],2),
  C('The buret was rinsed with water but not with KMnO₄ solution. What is the effect on the calculated molarity of H₂O₂?',['Too high','Too low','No effect','It depends on the flask'],1,'The titrant is slightly diluted, so more volume is needed: the result is <b>too high</b>.')]});
add('ap-kin',
{id:'apk-mechanism',title:'A mechanism with a fast equilibrium',
 stem:`<p>2 NO(g) + O₂(g) → 2 NO₂(g)  rate = k[NO]²[O₂]</p><p>Proposed mechanism:<br>Step 1: NO + NO ⇌ N₂O₂ (fast equilibrium)<br>Step 2: N₂O₂ + O₂ → 2 NO₂ (slow)</p>`,
 parts:[
  C('What is the role of N₂O₂?',['Intermediate','Catalyst','Product','Reactant'],1,'It is made in step 1 and used in step 2.'),
  O('Show that the mechanism agrees with the rate law.',[['The slow step gives rate = k₂[N₂O₂][O₂]','raw:k2? ?\\[n2o2\\] ?\\[o2\\]'],['From the fast equilibrium, [N₂O₂] = K[NO]²','raw:\\[n2o2\\] ?= ?[^,.]*\\[no\\] ?\\^?2|k(1|c|eq)? ?= ?\\[n2o2\\] ?\\/ ?\\[no\\]|\\[n2o2\\][^.]{0,40}(proportional|∝)[^.]{0,8}\\[no\\]'],['Substituting gives rate = k[NO]²[O₂]','raw:(k\\w*(\'|2k|k1)? ?\\[no\\] ?\\^?2 ?\\[o2\\])|k2? ?k\\w* ?\\[no\\]2|substitut']],3),
  O('Explain why a one-step reaction of 2 NO with O₂ is unlikely.',[['It would need three molecules to collide at the same moment','(3|termolecular|ter molecular) (\\w+ ){0,3}(molecule|particle|collision|bod|species|reactant)\\w*|3 (\\w+ )?collid\\w*|termolecular|(all|3) (\\w+ ){0,4}(same time|at once|simultaneous\\w*)'],['with the right orientation and energy, which is very improbable','improbable|unlikely|rare\\w*|orientation|low (chance|probability)|very (small|low) (chance|probability)|not (\\w+ )?likely']],2),
  N('[NO] is doubled and [O₂] is halved. By what factor does the rate change?',2,'',1,'2² × ½ = <b>2</b>.',{tol:0}),
  C('What are the units of k if concentration is in M and time in s?',['M⁻² s⁻¹','M⁻¹ s⁻¹','s⁻¹','M s⁻¹'],1,'M s⁻¹ ÷ M³ = M⁻² s⁻¹.')]},
{id:'apk-arrhenius',title:'Activation energy from two temperatures',
 stem:`<p>The rate constant for a first-order decomposition is <b>1.20 × 10⁻³ s⁻¹</b> at 300. K and <b>9.60 × 10⁻³ s⁻¹</b> at 330. K.</p><p>R = 8.314 J mol⁻¹ K⁻¹; ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂)</p>`,
 parts:[
  N('Calculate the activation energy in kJ mol⁻¹.',8.314*Math.log(8)/(1/300-1/330)/1000,'kJ mol⁻¹',2,'ln 8.00 = 2.079. 1/300 − 1/330 = 3.03 × 10⁻⁴. E<sub>a</sub> = 8.314 × 2.079/(3.03 × 10⁻⁴) = 5.71 × 10⁴ J = <b>57.1 kJ mol⁻¹</b>.'),
  N('Calculate the half-life at 300. K.',Math.LN2/1.2e-3,'s',1,'0.693/(1.20 × 10⁻³) = <b>578 s</b>.'),
  C('Which graph gives a straight line for this reaction?',['ln[A] against time','[A] against time','1/[A] against time','[A]² against time'],1,'First order: ln[A] = −kt + ln[A]₀.'),
  O('Explain, in terms of particles, why the rate rises so much for a 30 K increase.',[['A larger fraction of molecules has energy above the activation energy','(proportion|fraction|more|greater|larger|higher|percentage|number|many)( \\w+){0,8} (activation energy|above|>=|exceed\\w*|enough energy|sufficient energy|energy) & !activation energy (\\w+ )?(smaller|lower|less|decreas\\w*)|(smaller|lower|fewer|less) (\\w+ )?(fraction|proportion|number|activation energy)'],['so there are more successful collisions per second (collision frequency rises only slightly)','collisions?|collid\\w* + success\\w*|effective\\w*|more|frequen\\w*|per (second|unit) & !(less|fewer) (\\w+ ){0,2}(collision|success)\\w*']],2),
  C('A catalyst is added. What changes?',['The activation energy falls and k increases','ΔH falls','The equilibrium constant increases','The average kinetic energy increases'],1,'It gives a different pathway. ΔH and K stay the same.')]});
add('ap-thermo',
{id:'apt-heating',title:'Heating curves and phase changes',
 stem:`<p>For water: ΔH<sub>fus</sub> = 6.01 kJ mol⁻¹, ΔH<sub>vap</sub> = 40.7 kJ mol⁻¹, c(ice) = 2.09, c(water) = 4.18 J g⁻¹ °C⁻¹. M = 18.02 g mol⁻¹.</p><p>A <b>36.04 g</b> ice cube at <b>−10.0 °C</b> is heated.</p>`,
 parts:[
  N('Calculate the heat, in kJ, needed to warm the ice to 0 °C.',36.04*2.09*10/1000,'kJ',1,'36.04 × 2.09 × 10.0 = 753 J = <b>0.753 kJ</b>.'),
  N('Calculate the heat, in kJ, needed to melt it at 0 °C.',2*6.01,'kJ',1,'2.000 mol × 6.01 = <b>12.0 kJ</b>.'),
  N('Calculate the total heat, in kJ, to take it from ice at −10.0 °C to liquid at 25.0 °C.',.7532+12.02+36.04*4.18*25/1000,'kJ',2,'0.753 + 12.02 + 36.04 × 4.18 × 25.0/1000 (3.77) = <b>16.5 kJ</b>.'),
  O('Explain, in terms of particles, why the temperature stays constant while ice melts.',[['The energy goes into overcoming attractions (hydrogen bonds) between molecules','(energy|heat|used|it)( \\w+){0,8} (break|overcom|separat|disrupt|weaken|loosen)\\w*|(break|overcom|separat|disrupt|loosen)\\w* (\\w+ ){0,6}(hydrogen bonds?|attractions?|forces?|bonds?|lattice)|potential energy & !break\\w* (\\w+ ){0,3}(covalent|o h)'],['not into raising the average kinetic energy','(not|no|without|rather than|instead of|average|constant|unchanged|same)( \\w+){0,10} (kinetic|speed|faster)( energy)?|kinetic energy (\\w+ ){0,5}(not|same|constant|unchanged) & !(increas\\w*|rais\\w*) (the )?(\\w+ )?kinetic energy (of|while)']],2),
  O('Explain why ΔH<sub>vap</sub> is so much larger than ΔH<sub>fus</sub>.',[['Melting overcomes only some of the attractions','only some (\\w+ ){0,5}(break|broken|overcome) OR (melt\\w*|fusion|dhfus|solid|liquid|ice)( \\w+){0,12} (some|partly|partial\\w*|few|only|close|weaken|loosen|small|part|touching|still|less)\\w*|(some|few|only part|partly|partially)( \\w+){0,8} (melt|fus|liquid)\\w*|(some|few|only part|partly|partially)( \\w+){0,8} (melt|fus|liquid)\\w*'],['Vaporizing separates the molecules almost completely','(vaporis|boil|evaporat|gas|dhvap|vapour|vaporiz)\\w*( \\w+){0,14} (all|complete|completely|nearly|almost|fully|every|entirely|far|total|totally|remaining|rest)|(all|complete|completely|almost all|fully|entirely)( \\w+){0,8} (vapor|vapour|boil|gas|separat|broken|overcome|break)\\w*']],2)]},
{id:'apt-metal',title:'Finding the specific heat of a metal',
 stem:`<p>A <b>50.0 g</b> piece of metal at <b>100.0 °C</b> is dropped into <b>75.0 g</b> of water at <b>22.0 °C</b> in a coffee-cup calorimeter. The final temperature is <b>26.6 °C</b>. c(water) = 4.18 J g⁻¹ °C⁻¹.</p>${TB(['Metal','Al','Fe','Cu','Pb'],[['c / J g⁻¹ °C⁻¹','0.897','0.449','0.385','0.129']])}`,
 parts:[
  N('Calculate the heat gained by the water, in J.',75*4.18*4.6,'J',1,'75.0 × 4.18 × 4.6 = <b>1440 J</b>.'),
  N('Calculate the specific heat of the metal.',75*4.18*4.6/(50*73.4),'J g⁻¹ °C⁻¹',2,'1442/(50.0 × 73.4) = <b>0.393 J g⁻¹ °C⁻¹</b>.'),
  C('Which metal is it most likely to be?',['Cu','Al','Fe','Pb'],1,'0.393 is closest to copper, 0.385.'),
  O('Some heat escapes to the room during the experiment. Does this make the calculated specific heat too high or too low? Justify your answer.',[['Too low','too low|lower|low|too small|smaller|underestimat\\w* & !^too high|(specific heat|value|it|c) (\\w+ ){0,4}(too high|higher)'],['The water warms less, so the calculated heat given by the metal is too small','water|temperature|dt|q|calculated|thermometer + less|smaller|lower|underestimat\\w*|not as|small|not (\\w+ ){0,4}(heat|warm|high|hot|rise|much)\\w* & !too high & !too (big|large|high)|water( [a-z]+){0,2} (warms|heats) (up )?more']],2),
  O('At the final temperature, compare the average kinetic energy of the metal atoms and the water molecules.',[['They are equal, because the temperature is the same (thermal equilibrium)','same|equal\\w*|identical & !not (the )?(same|equal)|higher|lower|greater|more']],1)]});
add('ap-eq',
{id:'ape-ksp',title:'K<sub>sp</sub> and the common ion effect',
 stem:`<p>PbCl₂(s) ⇌ Pb²⁺(aq) + 2 Cl⁻(aq)  K<sub>sp</sub> = 1.7 × 10⁻⁵ at 25 °C</p>`,
 parts:[
  C('Write the expression for K<sub>sp</sub>.',['[Pb²⁺][Cl⁻]²','[Pb²⁺][Cl⁻]','[Pb²⁺][2Cl⁻]²','[Pb²⁺][Cl⁻]²/[PbCl₂]'],1,'The solid does not appear.'),
  N('Calculate the molar solubility in pure water.',Math.cbrt(1.7e-5/4),'M',2,'4s³ = 1.7 × 10⁻⁵, so s = <b>0.016 M</b>.',{tol:.03}),
  N('Calculate the molar solubility in 0.50 M NaCl.',1.7e-5/.25,'M',2,'s = 1.7 × 10⁻⁵/(0.50)² = <b>6.8 × 10⁻⁵ M</b>.',{tol:.03}),
  O('Explain the difference between your two answers.',[['Cl⁻ is already present (a common ion)','common ion|already|(cl-|chloride)( \\w+){0,8} (present|there|from|solution|nacl|added|more|extra|increas|higher)\\w*|(more|extra|higher) (\\w+ ){0,3}(cl-|chloride)'],['so Q would exceed K<sub>sp</sub> and the equilibrium shifts toward the solid','(shift|mov|push)\\w* (\\w+ ){0,5}(left|solid|reactants?|back\\w*|agcl|pbcl2)|exceed\\w*|q ?(>|is greater than|would)|le chatelier\\w*|suppress\\w*|(less|lower|reduc\\w*|decreas\\w*) (\\w+ ){0,5}(dissolv|solub)\\w*|left & !(shift)\\w* (\\w+ ){0,3}right']],2),
  N('Equal volumes of 0.020 M Pb(NO₃)₂ and 0.020 M NaCl are mixed. Calculate Q.',.01*.01**2,'',1,'Both dilute to 0.010 M. Q = (0.010)(0.010)² = <b>1.0 × 10⁻⁶</b>.',{tol:.03}),
  C('Does a precipitate form?',['No, because Q < K_sp'.replace('K_sp','K<sub>sp</sub>'),'Yes, because Q > K<sub>sp</sub>','Yes, because all lead salts are insoluble','No, because Q = K<sub>sp</sub>'],1,'1.0 × 10⁻⁶ is smaller than 1.7 × 10⁻⁵.')]},
{id:'ape-combine',title:'Combining equilibrium constants',
 stem:`<p>At a certain temperature:</p><p>(1) N₂(g) + O₂(g) ⇌ 2 NO(g)  K₁ = 4.0 × 10⁻⁴<br>(2) 2 NO(g) + O₂(g) ⇌ 2 NO₂(g)  K₂ = 2.5 × 10³</p>`,
 parts:[
  N('Calculate K for N₂(g) + 2 O₂(g) ⇌ 2 NO₂(g).',1,'',1,'Adding reactions multiplies K: 4.0 × 10⁻⁴ × 2.5 × 10³ = <b>1.0</b>.'),
  N('Calculate K for NO(g) ⇌ ½ N₂(g) + ½ O₂(g).',1/Math.sqrt(4e-4),'',2,'Reverse (1/K) and halve (square root): 1/√(4.0 × 10⁻⁴) = <b>50</b>.'),
  C('What does the size of K₁ tell you?',['At equilibrium there is mostly N₂ and O₂','At equilibrium there is mostly NO','The reaction is fast','The reaction is exothermic'],1,'K much less than 1 favors reactants. K says nothing about speed.'),
  O('The volume of a container of reaction (1) at equilibrium is halved. Explain what happens to the position of equilibrium.',[['There is no shift','no (shift|change|effect|movement)|not (\\w+ ){0,3}(shift|chang|mov|affect)\\w*|(stays?|remains?) (\\w+ )?(same|unchanged|where|put)|unchanged|unaffected|nothing'],['because there are equal moles of gas on both sides','(equal|same|2)( \\w+){0,5} (moles?|molecules?|gas|sides?|number|particles) OR raw:2[^.]{0,30}2 & !more moles|fewer']],2),
  O('K₁ gets larger as temperature rises. Is reaction (1) exothermic or endothermic? Justify your answer.',[['Endothermic','endothermic & !exothermic'],['Raising the temperature shifts the equilibrium toward products, as if heat were a reactant','(shift|favour|mov|more|towards|form|proceed)\\w* (\\w+ ){0,5}(products?|right|forward)|(products?|forward)( \\w+){0,4} (favour|increas)\\w*|heat( \\w+){0,5} reactant|(products?|forward|endothermic)( \\w+){0,5} (favour|form)\\w* & !exothermic']],2)]});
add('ap-acid',
{id:'apa-buffer',title:'Preparing and testing a buffer',
 stem:`<p>A student wants <b>pH 4.90</b> using acetic acid (K<sub>a</sub> = 1.8 × 10⁻⁵) and sodium acetate. She has 500. mL of 0.200 M acetic acid.</p>`,
 parts:[
  N('Calculate the ratio [C₂H₃O₂⁻]/[HC₂H₃O₂] needed.',10**(4.9+Math.log10(1.8e-5)),'',2,'pK<sub>a</sub> = 4.74. log ratio = 0.155, so the ratio is <b>1.43</b>.',{tol:.03}),
  N('Calculate the moles of sodium acetate to add. (Ignore any volume change.)',.1*10**(4.9+Math.log10(1.8e-5)),'mol',1,'0.100 mol of acid × 1.43 = <b>0.143 mol</b>.',{tol:.03}),
  O('Write the net ionic equation for the reaction when a little NaOH is added, and explain why the pH barely changes.',[['HC₂H₃O₂ + OH⁻ → C₂H₃O₂⁻ + H₂O','eqn(hc2h3o2/ch3cooh/ha/ch3co2h + oh- -> c2h3o2-/ch3coo-/a-/ch3co2- + h2o)'],['The OH⁻ is used up and the ratio of base to acid changes only slightly','ratio|used up|consum\\w*|neutralis\\w*|(small|slight|little|minor|hardly|barely|not)( \\w+){0,4} (change|amount)\\w*|(remov|absorb|react)\\w* (\\w+ ){0,4}(oh-|hydroxide|by)|(oh-|hydroxide)( \\w+){0,5} (remov|react|absorb|neutralis|convert)\\w*']],2),
  C('Which change gives a buffer of the same pH but greater capacity?',['Doubling the amounts of both acetic acid and sodium acetate','Adding water','Adding only sodium acetate','Adding only HCl'],1,'pH depends on the ratio; capacity depends on the amounts.'),
  C('Which pair would NOT make a buffer?',['HCl and NaCl','NH₃ and NH₄Cl','HF and NaF','H₂CO₃ and NaHCO₃'],1,'HCl is strong, so Cl⁻ is not a useful base.')]},
{id:'apa-salt',title:'Salts and percent ionization',
 stem:`<p>K<sub>a</sub>(HF) = 6.8 × 10⁻⁴; K<sub>w</sub> = 1.0 × 10⁻¹⁴ at 25 °C.</p>`,
 parts:[
  N('Calculate K<sub>b</sub> for F⁻.',1e-14/6.8e-4,'',1,'1.0 × 10⁻¹⁴/6.8 × 10⁻⁴ = <b>1.5 × 10⁻¹¹</b>.',{tol:.03}),
  N('Calculate the pH of 0.20 M NaF.',14+Math.log10(Math.sqrt(1e-14/6.8e-4*.2)),'',2,'[OH⁻] = √(1.47 × 10⁻¹¹ × 0.20) = 1.7 × 10⁻⁶. pOH 5.77, pH = <b>8.23</b>.',{tol:.006}),
  C('Which 0.10 M solution is acidic?',['NH₄Cl','KNO₃','NaCN','NaCl'],1,'NH₄⁺ is a weak acid; Cl⁻ is neutral.'),
  O('A solution of HF is diluted. Explain what happens to its percent ionization and to its pH.',[['Percent ionization increases, because dilution shifts the equilibrium to the side with more particles','(percent\\w*|%|degree|fraction|ionis\\w*|dissociat\\w*|it)( \\w+){0,5} (increas|ris|higher|greater|more|larger|goes up)\\w*|(increas|higher|greater|larger|more)\\w* (\\w+ ){0,4}(ionis|dissociat)\\w* OR raw:% ?ionisation[^.]*(increas|ris|higher|greater|goes up) & !(percent\\w*|%)( \\w+){0,4} (decreas|lower|fall)\\w*'],['The pH rises, because [H₃O⁺] still falls overall','ph( \\w+){0,5} (ris|increas|higher|go(es)? up|larger|greater)\\w*|(increas|ris|rais|higher)\\w* (\\w+ ){0,2}ph|\\[?h(3o)?\\+\\]?( \\w+){0,6} (fall|decreas|lower|less|smaller|drop)\\w* & !ph( \\w+){0,4} (decreas|fall|lower|drop)\\w*']],2),
  O('HClO is a weaker acid than HClO₂. Explain this using structure.',[['HClO₂ has an extra oxygen atom, which is electronegative and pulls electron density from the O–H bond','(extra|more|additional|another|2|second)( \\w+){0,4} (oxygens?|o|o atoms?)|electronegativ\\w*|(oxygens?|o)( \\w+){0,8} (pull|withdraw|draw|attract)\\w* & !cmp(hclo\\b;hclo2;more+;oxygens?)'],['so the O–H bond is more polar and H⁺ leaves more easily (the anion is more stable)','(o h|bond|oh)( \\w+){0,5} (weak|polar|break|easier)\\w*|weaken\\w*|(h\\+|proton)( \\w+){0,5} (easier|easily|readily|leav|los|releas|donat)\\w*|(los|releas|donat|giv)\\w* (\\w+ ){0,3}(h\\+|proton)( \\w+){0,3}|(anion|clo2-|conjugate base|ion|it|charge)( \\w+){0,5} (stab|spread|delocalis)\\w*|stab\\w* (\\w+ ){0,3}(anion|conjugate|charge|clo2-)|delocalis\\w* & !less easily|less polar']],2)]});
add('ap-app',
{id:'app-gibbs',title:'Is it thermodynamically favorable?',
 stem:`<p>2 H₂O₂(l) → 2 H₂O(l) + O₂(g)</p>${TB(['','H₂O₂(l)','H₂O(l)','O₂(g)'],[['ΔH<sub>f</sub>° / kJ mol⁻¹','−187.8','−285.8','0'],['S° / J mol⁻¹ K⁻¹','109.6','69.9','205.2']])}<p>R = 8.314 J mol⁻¹ K⁻¹</p>`,
 parts:[
  N('Calculate ΔH° for the reaction.',2*-285.8+2*187.8,'kJ/mol<sub>rxn</sub>',1,'2(−285.8) − 2(−187.8) = <b>−196.0 kJ</b>.',{tol:.005}),
  N('Calculate ΔS° for the reaction.',2*69.9+205.2-2*109.6,'J K⁻¹',1,'2(69.9) + 205.2 − 2(109.6) = <b>125.8 J K⁻¹</b>.',{tol:.005}),
  N('Calculate ΔG° at 298 K.',-196-298*.1258,'kJ',2,'−196.0 − 298(0.1258) = <b>−233.5 kJ</b>.',{tol:.005}),
  O('A bottle of hydrogen peroxide lasts for months. Explain how this fits with your answer.',[['ΔG° is negative, so the reaction is thermodynamically favorable','(dg|gibbs|thermodynamic\\w*|reaction|it|decomposition)( \\w+| =){0,5} (negative|favou?r\\w*|spontaneous\\w*|feasible)|thermodynamic\\w*|spontaneous\\w*|unstable & !dg (is )?positive|not (\\w+ )?(spontaneous|favou?r\\w*|feasible)'],['but it is slow because of a high activation energy (kinetic control)','slow\\w*|activation energy|kinetic\\w*|rate & !low activation']],2),
  C('At what temperatures is this reaction favorable?',['At all temperatures','Only at high temperatures','Only at low temperatures','At no temperature'],1,'ΔH is negative and ΔS is positive.')]},
{id:'app-nernst',title:'Cells that are not at standard conditions',
 stem:`<p>Zn(s) + Ni²⁺(aq) → Zn²⁺(aq) + Ni(s)</p><p>E°: Ni²⁺/Ni = −0.25 V; Zn²⁺/Zn = −0.76 V. F = 96 485 C mol⁻¹</p>`,
 parts:[
  N('Calculate E°<sub>cell</sub>.',.51,'V',1,'−0.25 − (−0.76) = <b>+0.51 V</b>.',{tol:.005}),
  N('Calculate ΔG° in kJ mol⁻¹.',-2*96485*.51/1000,'kJ mol⁻¹',1,'−nFE° = −2 × 96 485 × 0.51 = <b>−98 kJ mol⁻¹</b>.'),
  O('[Zn²⁺] is raised to 2.0 M while [Ni²⁺] stays at 1.0 M. Explain, using Q, what happens to the cell voltage.',[['Q = [Zn²⁺]/[Ni²⁺] is now greater than 1','q (is|becomes|goes to|equals) (now )?2|q( \\w+| =| now){0,8} (great|larg|high|increas|bigger|>|more than|above|ris)\\w*|q ?(=|>) ?[12]\\b|(increas|rais|higher|larger|greater)\\w* (\\w+ ){0,3}q\\b & !q( \\w+){0,3} (decreas|less than|smaller|lower)\\w*'],['so the cell is closer to equilibrium and the voltage is lower than E°','(voltage|e|ecell|cell|potential|emf|it|e cell)( \\w+){0,6} (lower|decreas|less|smaller|drop|fall|reduc|below|goes down)\\w*|(lower|decreas|smaller|reduc|less)\\w* (\\w+ ){0,4}(voltage|potential|emf|e\\b|ecell)|closer to (\\w+ )?equilibrium & !(voltage|potential|emf|e|ecell)( \\w+){0,3} (increas|ris|higher|larger)\\w*']],2),
  C('Which electrode gains mass as the cell runs?',['Ni, the cathode','Zn, the anode','Ni, the anode','Zn, the cathode'],1,'Ni²⁺ is reduced to Ni on the cathode.'),
  C('What happens in the salt bridge?',['Anions move toward the zinc half-cell','Electrons flow through it','Cations move toward the zinc half-cell','Zn²⁺ is reduced in it'],1,'Zn²⁺ builds up at the anode, so anions move there to balance the charge.'),
  N('Calculate the mass of nickel (58.69 g mol⁻¹) plated by a current of 0.250 A in 2.00 hours.',.25*7200/96485/2*58.69,'g',2,'1800 C/96 485 = 0.01866 mol e⁻; ÷2 = 0.00933 mol; × 58.69 = <b>0.547 g</b>.')]});
})();
