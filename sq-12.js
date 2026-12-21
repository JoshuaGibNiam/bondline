/* Bondline version 48: more structured exam questions, part 5 (IChO units). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why:`<p>${why}</p>`},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why:`<p>${why}</p>`},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why:`<p>${why}</p>`},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why:why?`<p>${why}</p>`:''},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const add=(u,...q)=>{S[u]=(S[u]||[]).concat(q)};

add('u1',{id:'ic1-mo',title:'Molecular orbitals of O₂ and its ions',
 stem:`<p>For O₂ the order of valence orbitals is σ2s, σ*2s, σ2p, π2p (two), π*2p (two), σ*2p.</p>${TB(['Species','O₂⁺','O₂','O₂⁻','O₂²⁻'],[['Bond length / pm','112','121','133','149']])}`,
 parts:[
  N('Calculate the bond order of O₂.',2,'',1,'(8 bonding − 4 antibonding)/2 = <b>2</b>.',{tol:0}),
  N('Calculate the bond order of O₂⁺.',2.5,'',1,'One π* electron is removed: (8 − 3)/2 = <b>2.5</b>.',{tol:0}),
  O('Explain the trend in bond length.',[['Each added electron goes into an antibonding π* orbital','antibond|π\\*'],['so the bond order falls (2.5, 2, 1.5, 1) and the bond gets longer','order|weaker|longer']],2),
  C('Which species is diamagnetic?',['O₂²⁻','O₂⁺','O₂','O₂⁻'],1,'Its π* orbitals are full, with no unpaired electrons.'),
  O('What property of O₂ does this model explain that the Lewis structure O=O does not?',[['O₂ is paramagnetic','paramagnet|magnet'],['because it has two unpaired electrons in the π* orbitals','unpaired']],2)]});
add('u2',{id:'ic2-meso',title:'Tartaric acid and Pasteur’s crystals',
 stem:`<p>Tartaric acid is HOOC–CH(OH)–CH(OH)–COOH. A solution of pure (2R,3R)-tartaric acid with concentration <b>0.200 g cm⁻³</b> in a <b>1.00 dm</b> tube rotates light by <b>+2.40°</b>.</p>`,
 parts:[
  N('How many stereoisomers does tartaric acid have?',3,'',2,'(R,R), (S,S) and one meso form, because (R,S) and (S,R) are the same compound: <b>3</b>.',{tol:0}),
  N('Calculate the specific rotation.',12,'° cm³ g⁻¹ dm⁻¹',1,'[α] = α/(l × c) = 2.40/(1.00 × 0.200) = <b>+12.0</b>.'),
  O('Explain why the (2R,3S) isomer is optically inactive.',[['It has an internal plane of symmetry (it is meso)','symmetry|meso'],['so it is the same as its mirror image; the rotations of the two halves cancel','mirror|cancel|achiral|superimpos']],2),
  N('A mixture of the (R,R) and (S,S) forms has a specific rotation of +7.2. Calculate its enantiomeric excess.',60,'%',1,'7.2/12.0 × 100 = <b>60%</b>.'),
  N('What percentage of this mixture is the (R,R) form?',80,'%',1,'60% excess plus half of the remaining 40%: <b>80%</b>.'),
  O('Outline how to separate a racemic mixture of tartaric acid using a chiral amine.',[['React it with one enantiomer of the amine to form two diastereomeric salts','diastereo|salt'],['which have different solubilities, so they can be separated by crystallisation','solub|crystal'],['then add strong acid to recover each tartaric acid','acid']],3)]});
add('u3',{id:'ic3-logk',title:'Acids and pK<sub>a</sub>: predicting equilibria',
 stem:`${TB(['Acid','Ethyne','Ammonia','Ethanol','Water','Ethyl 3-oxobutanoate','Acetic acid'],[['pK<sub>a</sub>','25','38','16','15.7','11','4.8']])}`,
 parts:[
  C('Which base fully deprotonates ethyne?',['NaNH₂','NaOH','NaOEt','CH₃COONa'],1,'The conjugate acid of the base must be weaker than ethyne: NH₃ has pK<sub>a</sub> 38.'),
  N('Calculate log₁₀K for the reaction of ethyl 3-oxobutanoate with ethoxide.',5,'',2,'log K = pK<sub>a</sub>(product acid) − pK<sub>a</sub>(starting acid) = 16 − 11 = <b>5</b>.',{tol:.001}),
  O('Explain why ethyl 3-oxobutanoate is far more acidic than propanone (pK<sub>a</sub> 19).',[['The negative charge of its enolate is delocalised onto two C=O oxygen atoms','two|both'],['which stabilises the conjugate base more than one C=O group does','stab']],2),
  O('Explain why ethyne is more acidic than ethene (pK<sub>a</sub> 44).',[['The lone pair of the ethynide ion is in an sp orbital (50% s character); ethene’s would be in sp²','sp|s.character'],['An orbital with more s character holds electrons closer to the nucleus, so the anion is more stable','closer|stab|nucleus|lower']],2),
  N('At pH 5.8, what is the ratio [CH₃COO⁻]/[CH₃COOH]?',10,'',1,'log ratio = 5.8 − 4.8 = 1, so <b>10</b>.')]});
add('u4',{id:'ic4-ngp',title:'When the neighbour helps',
 stem:`<p>The sulfide <b>ClCH₂CH₂SCH₂CH₃</b> reacts with water about 10⁴ times faster than ClCH₂CH₂OCH₂CH₃ does. The rate does not depend on added OH⁻.</p>`,
 parts:[
  C('What does the lack of dependence on [OH⁻] show?',['OH⁻ is not involved in the rate-determining step','The reaction is S<sub>N</sub>2 with OH⁻','OH⁻ is a catalyst','The reaction is at equilibrium'],1,'The slow step is within the molecule.'),
  O('Describe the first step of the mechanism.',[['The lone pair on sulfur attacks the carbon bearing Cl, from the back, inside the same molecule','sul(f|ph)ur|lone pair|intramolec'],['forming a three-membered ring (episulfonium ion) as Cl⁻ leaves','ring|episul|cyclic|thiiran']],2),
  O('Explain why the oxygen compound is much slower.',[['Oxygen is more electronegative and less polarisable, so it is a poorer nucleophile','electronegativ|nucleophil|polaris'],['and its positively charged ring ion would be less stable','less stable|unstable|strain']],2),
  C('(2S)-Substrate with a neighbouring group reacts at the chiral carbon. What is the overall stereochemical result?',['Retention, from two inversions','Inversion, from one step','Racemisation','No reaction'],1,'Neighbour attack inverts once; the nucleophile inverts it again.'),
  C('CH₃CH(SCH₂CH₃)CH₂Cl is heated in water, and some product has OH on the carbon that carried sulfur. Why?',['Water can open the cyclic ion at either carbon','A methyl shift happens','The C–S bond is oxidised','Cl⁻ attacks again'],1,'The sulfur migrates. This is strong evidence for the cyclic intermediate.')]});
add('u5',{id:'ic5-ozon',title:'Structure from ozonolysis',
 stem:`<p>Hydrocarbon <b>A</b>, C₁₀H₁₆, takes up <b>2 mol</b> of H₂ per mole with a catalyst. Ozonolysis of 1 mol of A with a reducing work-up gives <b>methanal</b> (1 mol) and <b>one</b> C₉ compound that contains three C=O groups.</p>`,
 parts:[
  N('Calculate the degree of unsaturation of A.',3,'',1,'(2 × 10 + 2 − 16)/2 = <b>3</b>.',{tol:0}),
  N('How many rings does A contain?',1,'',1,'2 C=C bonds use two degrees; <b>1</b> is left for a ring.',{tol:0}),
  O('Explain what the formation of methanal, and of only one other product, shows.',[['One C=C is a terminal =CH₂ group','CH2|CH₂|terminal'],['The other C=C is inside the ring, so breaking it opens the ring without splitting the molecule','ring|cyclic']],2),
  C('A is limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene. Which C=O groups does the C₉ product contain?',['Two ketones and one aldehyde','Three aldehydes','One ketone and two aldehydes','Three ketones'],2,'Ring C1 (with CH₃) gives a ketone, ring C2 (with H) an aldehyde, and the side chain a methyl ketone.'),
  C('One equivalent of peroxyacid is added to limonene. Which double bond reacts faster?',['The ring C=C, because it is more substituted','The side-chain C=C, because it is less hindered','Both at the same rate','Neither'],1,'Peroxyacids are electrophilic, so they prefer the more electron-rich (trisubstituted) alkene.')]});
add('u6',{id:'ic6-huckel',title:'Aromatic or not? Hückel’s rule',
 stem:`<p>Consider cyclopentadiene (pK<sub>a</sub> 16), cycloheptatriene (pK<sub>a</sub> 39), cyclobutadiene and cyclooctatetraene.</p>`,
 parts:[
  O('State the conditions for a molecule to be aromatic.',[['Cyclic and planar, with a p orbital on every ring atom (fully conjugated)','planar|cyclic|conjugat'],['4n + 2 π electrons','4n']],2),
  N('How many π electrons does the cyclopentadienyl anion have?',6,'',1,'Four from the C=C bonds and two from the lone pair: <b>6</b>.',{tol:0}),
  O('Explain the large difference in pK<sub>a</sub> between cyclopentadiene and cycloheptatriene.',[['Losing H⁺ from cyclopentadiene gives an aromatic 6π anion, which is very stable','aromatic|6'],['Losing H⁺ from cycloheptatriene gives an 8π anion, which is not aromatic (antiaromatic if planar)','8|antiaromatic|not aromatic']],2),
  C('Which ion of cycloheptatriene is unusually stable?',['The cation C₇H₇⁺','The anion C₇H₇⁻','The radical C₇H₇•','None'],1,'The tropylium ion has 6 π electrons in a planar ring.'),
  O('Cyclooctatetraene reacts with Br₂ like an alkene, and is tub-shaped. Explain.',[['With 8 π electrons it would be antiaromatic if planar','8|4n|antiaromatic'],['so it bends out of plane and its double bonds are separate, not delocalised','bend|tub|not planar|not deloc|localis']],2)]});
add('u7',{id:'ic7-claisen',title:'Claisen condensation and decarboxylation',
 stem:`<p>Ethyl ethanoate is treated with sodium ethoxide in ethanol, then acid, to give <b>B</b> (C₆H₁₀O₃). B is treated with NaOEt then bromomethane to give <b>C</b>. C is heated with aqueous acid to give <b>D</b> (C₄H₈O) and CO₂.</p>`,
 parts:[
  T('Name B.',['ethyl 3-oxobutanoate','ethyl acetoacetate'],1,'CH₃COCH₂COOEt: <b>ethyl 3-oxobutanoate</b>.'),
  O('Explain why ethoxide is used as the base, and not hydroxide.',[['Hydroxide would hydrolyse the ester','hydroly|saponif'],['Ethoxide attacking the ester just gives the same ester back','same ester|back|no change|identical']],2),
  O('A full equivalent of ethoxide is needed. Explain what drives the reaction to completion.',[['Ethoxide removes the acidic H between the two C=O groups of B','remov|deproton|acidic'],['giving a stabilised enolate, which pulls the equilibrium over','stab|enolate|equilib|irrevers']],2),
  C('What is C?',['Ethyl 2-methyl-3-oxobutanoate','Ethyl 3-oxopentanoate','Ethyl 4-methyl-3-oxobutanoate','Methyl 3-oxobutanoate'],1,'CH₃ goes on to the carbon between the C=O groups.'),
  T('Name D.',['butanone','butan-2-one'],1,'The ester is hydrolysed and the β-keto acid loses CO₂: CH₃COCH₂CH₃, <b>butanone</b>.')]});
add('u8',{id:'ic8-carothers',title:'Step-growth polymers and the Carothers equation',
 stem:`<p>For a step-growth polymer with equal amounts of the two groups, the average degree of polymerisation is X<sub>n</sub> = 1/(1 − p), where p is the fraction of groups that have reacted. With an imbalance r (less than 1), X<sub>n</sub> at p = 1 is (1 + r)/(1 − r).</p>`,
 parts:[
  N('Calculate X<sub>n</sub> at 95.0% conversion.',20,'',1,'1/(1 − 0.950) = <b>20</b>.'),
  N('What conversion, in %, is needed for X<sub>n</sub> = 200?',99.5,'%',1,'p = 1 − 1/200 = 0.995 = <b>99.5%</b>.',{tol:.001}),
  N('One monomer is short, with r = 0.980. Calculate the largest possible X<sub>n</sub>.',99,'',1,'1.980/0.020 = <b>99</b>.'),
  O('Explain why nylon 6,6 is made from a purified 1 : 1 salt of the diamine and the diacid.',[['The salt gives an exact 1 : 1 ratio of the two groups','1 ?: ?1|exact|equal|ratio'],['Any imbalance limits the chain length','limit|short|length|chain']],2),
  C('How does chain-growth (radical) polymerisation differ?',['Long chains are present even at low conversion','Chains grow only at the very end of the reaction','It always loses water','It needs two different monomers'],1,'Each radical adds many monomers quickly, then terminates.')]});
add('u9',{id:'ic9-pi',title:'Isoelectric points and electrophoresis',
 stem:`${TB(['Amino acid','pK<sub>a1</sub> (COOH)','pK<sub>a2</sub> (NH₃⁺)','pK<sub>a</sub> (side chain)'],[['Glycine','2.34','9.60','–'],['Aspartic acid','1.88','9.60','3.65'],['Lysine','2.18','8.95','10.53']])}`,
 parts:[
  N('Calculate the isoelectric point of glycine.',5.97,'',1,'(2.34 + 9.60)/2 = <b>5.97</b>.',{tol:.002}),
  N('Calculate the isoelectric point of aspartic acid.',(1.88+3.65)/2,'',1,'Average the two pK<sub>a</sub> values on either side of the neutral form: (1.88 + 3.65)/2 = <b>2.77</b>.',{tol:.004}),
  N('Calculate the isoelectric point of lysine.',9.74,'',1,'(8.95 + 10.53)/2 = <b>9.74</b>.',{tol:.002}),
  O('The three are placed in the middle of a gel at pH 6.0 and a voltage is applied. Describe where each moves.',[['Aspartic acid is negative and moves to the positive electrode','aspart.*(positive|anode)|positive electrode|anode'],['Lysine is positive and moves to the negative electrode','lysine.*(negative|cathode)|negative electrode|cathode'],['Glycine hardly moves (almost no net charge)','glycine.*(not|hardly|stay|middle|barely)|hardly|no net']],3),
  N('What fraction of aspartic acid side chains is ionised at pH 3.65?',.5,'',1,'pH = pK<sub>a</sub>, so half: <b>0.50</b>.')]});
add('u10',{id:'ic10-snar',title:'Benzyne and Meisenheimer complexes',
 stem:`<p>1-Chloro-2,4-dinitrobenzene reacts with NaOH at 100 °C. Chlorobenzene reacts only with NaNH₂ in liquid ammonia, or with NaOH at 350 °C.</p>`,
 parts:[
  O('Describe the two steps of the reaction of 1-chloro-2,4-dinitrobenzene.',[['OH⁻ adds to the carbon bearing Cl, giving a negatively charged (Meisenheimer) intermediate','add|attack|meisenheimer'],['Cl⁻ is lost and the ring becomes aromatic again','lost|leav|aromatic|eliminat']],2),
  O('Explain why the nitro groups must be ortho or para to the Cl.',[['In these positions the negative charge can be delocalised onto the NO₂ groups','delocali|resonance|onto'],['A meta nitro group cannot take the charge by resonance','meta']],2),
  C('For S<sub>N</sub>Ar the usual reactivity order is ArF > ArCl > ArBr. Why?',['Adding the nucleophile is the slow step, and F makes that carbon most δ+','The C–F bond is the weakest','F⁻ is the best leaving group','F is the largest halogen'],1,'The C–X bond is not broken in the slow step.'),
  O('Chlorobenzene with ¹⁴C at C1 reacts with NaNH₂. The phenylamine has NH₂ equally on C1 and C2. Explain.',[['HCl is eliminated to form benzyne','benzyne|aryne|eliminat'],['whose triple-bond carbons, C1 and C2, are attacked equally by NH₂⁻','equal|either|both']],2),
  C('1-Chloro-4-methylbenzene reacts with NaNH₂. What forms?',['3- and 4-methylphenylamine','2-methylphenylamine only','4-methylphenylamine only','No reaction'],1,'The benzyne is between C3 and C4.')]});
add('u11',{id:'ic11-newman',title:'Conformations of butane and E2 geometry',
 stem:`<p>For rotation about C2–C3 of butane, the gauche form is <b>3.8 kJ mol⁻¹</b> above the anti form. There are two gauche forms. R = 8.314 J K⁻¹ mol⁻¹; T = 298 K.</p>`,
 parts:[
  N('Calculate the ratio of one gauche form to the anti form.',Math.exp(-3800/(8.314*298)),'',2,'e^(−3800/(8.314 × 298)) = e^(−1.53) = <b>0.216</b>.',{tol:.03}),
  N('Calculate the percentage of molecules in the anti form.',100/(1+2*Math.exp(-3800/(8.314*298))),'%',2,'1/(1 + 2 × 0.216) = <b>69.9%</b>.'),
  O('State the geometry needed for an E2 elimination, and explain why.',[['The H and the leaving group must be anti-periplanar','anti'],['so the C–H bonding orbital overlaps the C–X antibonding orbital to form the π bond','overlap|orbital|σ|π']],2),
  C('Each diastereomer of 2-bromo-3-methylpentane gives a different E or Z isomer of 3-methylpent-2-ene by E2. This makes the reaction:',['stereospecific','racemising','not stereoselective','a radical reaction'],1,'The stereochemistry of the starting material fixes the stereochemistry of the product.'),
  O('In cyclohexanes, E2 needs the leaving group to be axial. Explain why.',[['Only an axial leaving group has an axial H anti-periplanar to it on the next carbon','axial|anti'],['An equatorial group is anti to ring C–C bonds, not to a C–H','equatorial|ring|C.C']],2)]});
add('u12',{id:'ic12-dbe',title:'Isotope patterns and coupling constants',
 stem:`<p>Compound <b>G</b> has molecular ions at m/z <b>182</b> and <b>184</b> of almost equal height, and contains only C, H and one halogen. Its ¹H NMR shows five aromatic H atoms and two alkene H atoms, each a doublet with <b>J = 14 Hz</b>.</p><p>A<sub>r</sub>: C 12, H 1</p>`,
 parts:[
  T('Which halogen does G contain?',['bromine','Br'],1,'⁷⁹Br and ⁸¹Br are almost equally common, giving M and M+2 peaks of equal height: <b>bromine</b>.'),
  T('Give the molecular formula of G.',['C8H7Br'],2,'182 − 79 = 103 = C₈H₇: <b>C₈H₇Br</b>.'),
  N('Calculate the degree of unsaturation of G.',5,'',1,'Count Br as H: (2 × 8 + 2 − 8)/2 = <b>5</b>: four for the ring and one for C=C.',{tol:0}),
  O('What does J = 14 Hz show about the alkene?',[['The two H atoms are trans (E isomer)','trans|E'],['because cis coupling is smaller, about 6–12 Hz','cis|small|1[0-2]|larger']],2),
  C('What is G?',['(E)-(2-bromoethenyl)benzene','(Z)-(2-bromoethenyl)benzene','(1-bromoethenyl)benzene','4-bromostyrene'],1,'C₆H₅–CH=CHBr. The 1-bromo isomer would show a much smaller geminal coupling (about 2 Hz).'),
  C('How would the molecular ion region look if the halogen were chlorine?',['Two peaks two units apart, in a 3 : 1 ratio','Two peaks of equal height','One peak only','Three peaks, 1 : 2 : 1'],1,'³⁵Cl : ³⁷Cl is 3 : 1.')]});
add('u13',{id:'ic13-inhibit',title:'Competitive inhibition',
 stem:`<p>An enzyme has <b>K<sub>M</sub> = 2.0 × 10⁻⁴ mol dm⁻³</b> and <b>V<sub>max</sub> = 5.0 × 10⁻⁶ mol dm⁻³ s⁻¹</b>, with [E]₀ = <b>1.0 × 10⁻⁸ mol dm⁻³</b>. With a competitive inhibitor, K<sub>M</sub>(app) = K<sub>M</sub>(1 + [I]/K<sub>I</sub>).</p>`,
 parts:[
  N('Calculate k<sub>cat</sub>.',500,'s⁻¹',1,'V<sub>max</sub>/[E]₀ = 5.0 × 10⁻⁶/1.0 × 10⁻⁸ = <b>500 s⁻¹</b>.'),
  N('Calculate the rate when [S] = 6.0 × 10⁻⁴ mol dm⁻³.',3.75e-6,'mol dm⁻³ s⁻¹',2,'v = V<sub>max</sub>[S]/(K<sub>M</sub> + [S]) = 5.0 × 10⁻⁶ × 6.0/(2.0 + 6.0) = <b>3.75 × 10⁻⁶ mol dm⁻³ s⁻¹</b>.'),
  N('An inhibitor with K<sub>I</sub> = 1.0 × 10⁻⁵ is added at 3.0 × 10⁻⁵ mol dm⁻³. Calculate K<sub>M</sub>(app).',8e-4,'mol dm⁻³',1,'2.0 × 10⁻⁴ × (1 + 3) = <b>8.0 × 10⁻⁴ mol dm⁻³</b>.'),
  O('Explain why adding a lot of substrate overcomes this inhibitor.',[['The inhibitor and substrate compete for the same active site','active site|compet'],['At high [S] the substrate wins almost every time, so V<sub>max</sub> does not change','vmax|V<sub>max|wins|outcompet|most']],2),
  C('On a Lineweaver–Burk plot (1/v against 1/[S]), what does a competitive inhibitor change?',['The slope, but not the y-intercept','The y-intercept, but not the slope','Neither','Both, with parallel lines'],1,'The y-intercept is 1/V<sub>max</sub>, which is unchanged.')]});
add('u14',{id:'ic14-periodate',title:'Finding ring size with periodate',
 stem:`<p>Periodate, IO₄⁻, breaks the C–C bond between two carbons that both carry OH groups. A CH(OH) group with an OH on both neighbours is released as methanoic acid. Methyl glucosides have an OCH₃ on C1.</p>`,
 parts:[
  N('How many moles of IO₄⁻ does 1 mol of methyl α-D-glucopyranoside (six-membered ring) use?',2,'',1,'Free OH groups on adjacent C2, C3 and C4: two C–C bonds break, so <b>2</b>.',{tol:0}),
  N('How many moles of methanoic acid form?',1,'',1,'Only C3 has an OH on both sides: <b>1</b>.',{tol:0}),
  O('The glucofuranoside (five-membered ring) gives methanal instead of methanoic acid. Explain.',[['In the furanose form the ring oxygen joins C4, so C5 and C6 both carry free OH groups','C5|C6|side chain'],['Breaking C5–C6 releases C6 (CH₂OH) as methanal','C6|CH2OH|CH₂OH|methanal']],2),
  C('Methyl glucoside does not react with Fehling’s solution. Why?',['It is an acetal, so it cannot open to an aldehyde','It has no OH groups','It is a ketose','It is insoluble in water'],1,'Acetals are stable in alkali.'),
  C('The specific rotation of α-D-glucose in water changes from +112 to +52.7. The β form is +18.7. What percentage is β at equilibrium? (Ignore the open chain.)',['64%','36%','50%','53%'],2,'112x + 18.7(1 − x) = 52.7 gives x = 0.364, so β is 64%.')]});
add('u15',{id:'ic15-crown',title:'Crown ethers and binding constants',
 stem:`<p>18-crown-6 binds K⁺ in methanol with <b>K = 1.0 × 10⁶ dm³ mol⁻¹</b> at 298 K. With Na⁺, K is <b>2.0 × 10⁴</b>. R = 8.314 J K⁻¹ mol⁻¹.</p>`,
 parts:[
  N('Calculate ΔG° for binding K⁺.',-8.314*298*Math.log(1e6)/1000,'kJ mol⁻¹',2,'−RT ln K = −8.314 × 298 × 13.8/1000 = <b>−34.2 kJ mol⁻¹</b>.'),
  N('Calculate the selectivity for K⁺ over Na⁺.',50,'',1,'1.0 × 10⁶/2.0 × 10⁴ = <b>50</b>.'),
  O('Explain why 18-crown-6 prefers K⁺.',[['The size of its cavity matches the K⁺ ion','size|cavity|fit|match'],['so all six oxygen atoms can bind it well (Na⁺ is too small)','oxygen|too small|six']],2),
  O('Explain why the crown ether binds K⁺ far better than an open-chain ether with six oxygen atoms.',[['It is already in the right shape for binding (preorganised)','preorgan|already|shape|right'],['so less entropy is lost (the macrocyclic effect)','entropy|macrocycl']],2),
  O('KMnO₄ does not dissolve in benzene, but it does when 18-crown-6 is added. Explain, and give a use.',[['The crown surrounds K⁺ with a non-polar outside, so it dissolves and MnO₄⁻ comes with it','surround|non.?polar|outside|wrap'],['It oxidises organic compounds in non-polar solvents (phase-transfer; the bare anion is very reactive)','oxidi|phase|reactive']],2),
  N('A solution has a free K⁺ concentration of 1.0 × 10⁻⁶ mol dm⁻³. What fraction of the crown is bound?',.5,'',1,'K[K⁺] = 1.0, so bound/free = 1: <b>0.50</b>.')]});
})();
