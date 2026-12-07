/* Bondline version 47: structured exam questions, part 7 (IChO course, olympiad-style theory problems).
   Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

S.u1=[{id:'ic1-amide',title:'Resonance in amides',
 stem:`<p>In <i>N</i>-methylethanamide, CH₃CONHCH₃, the C–N bond (1.33 Å) is much shorter than a typical C–N single bond (1.47 Å). Rotation about it is slow at room temperature.</p>`,
 parts:[
  O('Draw (in words) the two main resonance structures of the amide group.',[['C=O with a lone pair on N (neutral form)','lone pair|neutral|C=O'],['C–O⁻ with C=N⁺ (charge-separated form)','O⁻|N⁺|C=N|charge.separat']],2,''),
  O('Use the resonance structures to explain the short C–N bond and the slow rotation.',[['The C–N bond has partial double-bond character','partial double|double.bond character'],['Rotation would break the overlap of the N lone pair with the C=O π system, which costs energy','overlap|π|break|energy|planar']],2,''),
  N('The barrier to rotation is 75 kJ mol⁻¹. Using k = (k<sub>B</sub>T/h) e<sup>−ΔG‡/RT</sup>, estimate the rotation rate constant at 298 K, in s⁻¹. (k<sub>B</sub>T/h = 6.21 × 10¹² s⁻¹ at 298 K)',0.44,'s⁻¹',3,'<p>ΔG‡/RT = 75 000 ÷ (8.314 × 298) = 30.27. e<sup>−30.27</sup> = 7.1 × 10⁻¹⁴. k = 6.21 × 10¹² × 7.1 × 10⁻¹⁴ ≈ <b>0.44 s⁻¹</b>: roughly one rotation every two seconds, slow on the NMR timescale.</p>',{tol:0.15}),
  O('Explain why the ¹H NMR spectrum of <i>N</i>,<i>N</i>-dimethylmethanamide, HCON(CH₃)₂, shows two separate CH₃ signals at room temperature.',[['The two methyl groups are in different environments: one cis and one trans to the C=O oxygen','different environment|cis|trans'],['Rotation about C–N is too slow to swap them on the NMR timescale','slow|timescale']],2,''),
  C('Which is the most basic site of an amide?',['The oxygen','The nitrogen','The carbonyl carbon','The N–H hydrogen'],1,'<p>Protonating N would destroy the resonance; protonating O keeps it (the cation is delocalised). Amides protonate on oxygen.</p>')]}];

S.u2=[{id:'ic2-stereo',title:'Counting and naming stereoisomers',
 stem:`<p>Consider 2,3-dibromobutane, CH₃CHBrCHBrCH₃, and 2-bromo-3-chlorobutane, CH₃CHBrCHClCH₃.</p>`,
 parts:[
  N('How many stereoisomers does 2-bromo-3-chlorobutane have?',4,'',1,'<p>Two different stereocentres: 2² = <b>4</b> (two pairs of enantiomers).</p>',{tol:0}),
  N('How many stereoisomers does 2,3-dibromobutane have?',3,'',2,'<p>(2R,3R) and (2S,3S) are enantiomers; (2R,3S) is identical to (2S,3R): a meso compound with an internal mirror plane. Total <b>3</b>.</p>',{tol:0}),
  O('Explain why the meso form is optically inactive even though it contains stereocentres.',[['It has an internal plane of symmetry (mirror plane)','plane of symmetry|mirror plane|internal'],['so it is superimposable on its mirror image (achiral); the rotations of the two halves cancel','superimposable|achiral|cancel']],2,''),
  O('Assign CIP priorities to the groups on C-2 of 2-bromo-3-chlorobutane.',[['Br highest (largest atomic number)','Br'],['then CHClCH₃ (C attached to Cl) above CH₃, with H lowest','CHCl|Cl.*CH.?3|H lowest']],2,''),
  C('trans-2-butene adds Br₂ (anti addition). Which product forms?',['meso-2,3-dibromobutane','racemic (2R,3R)/(2S,3S)-2,3-dibromobutane','Only (2R,3R)','A mixture of all three'],1,'<p>Anti addition to the <i>trans</i> alkene gives the <b>meso</b> product; anti addition to the <i>cis</i> alkene gives the racemate.</p>')]}];

S.u3=[{id:'ic3-pka',title:'Acidity and substituent effects',
 stem:`${TB(['Acid','pK<sub>a</sub>'],[['CH₃COOH','4.76'],['ClCH₂COOH','2.86'],['Cl₂CHCOOH','1.29'],['CH₃CH₂COOH','4.87'],['C₆H₅OH','10.0'],['4-nitrophenol','7.15']])}`,
 parts:[
  O('Explain the trend in pK<sub>a</sub> from ethanoic acid to dichloroethanoic acid.',[['Cl is electronegative and withdraws electron density (negative inductive effect)','electronegativ|withdraw|inductive|−I|-I'],['This spreads out / stabilises the negative charge of the carboxylate anion, so the acid dissociates more','stabilis|spread|delocalis']],2,''),
  N('Calculate the ratio of K<sub>a</sub> values, K<sub>a</sub>(ClCH₂COOH) ÷ K<sub>a</sub>(CH₃COOH).',79,'',2,'<p>10<sup>(4.76 − 2.86)</sup> = 10<sup>1.90</sup> = <b>79</b>. One chlorine makes the acid about 80 times stronger.</p>',{tol:0.03}),
  O('Explain why 4-nitrophenol is a much stronger acid than phenol.',[['The nitro group withdraws electrons by resonance (−M) as well as induction','resonance|mesomeric|−M|-M'],['The negative charge of the phenoxide can be delocalised onto the oxygens of the NO₂ group at the para position','delocalis.*NO|onto.*nitro|para']],2,''),
  N('Calculate the pH of 0.0100 M chloroethanoic acid. Solve the quadratic (do not assume x ≪ c).',2.51,'',3,'<p>K<sub>a</sub> = 10<sup>−2.86</sup> = 1.38 × 10⁻³. x² + 1.38 × 10⁻³x − 1.38 × 10⁻⁵ = 0 → x = [−1.38 × 10⁻³ + √(1.90 × 10⁻⁶ + 5.52 × 10⁻⁵)] ÷ 2 = (−1.38 + 7.56) × 10⁻³ ÷ 2 = 3.09 × 10⁻³. pH = <b>2.51</b>. The approximation would give 2.43, a noticeable error.</p>',{tol:0,abs:0.03})]}];

S.u4=[{id:'ic4-sn',title:'S<sub>N</sub>1, S<sub>N</sub>2, E1 and E2 under different conditions',
 stem:`<p>(R)-2-bromobutane is treated in four separate experiments.</p>${TB(['Experiment','Conditions'],[['A','NaI in propanone, 25 °C'],['B','Water/ethanol, 25 °C, no base'],['C','Potassium tert-butoxide in tert-butanol, 70 °C'],['D','NaOH in ethanol, 70 °C']])}`,
 parts:[
  O('Predict the main product and its stereochemistry in experiment A, and name the mechanism.',[['(S)-2-iodobutane','(S)|S.?2.?iodo|inversion'],['S<sub>N</sub>2: backside attack with inversion of configuration (Walden inversion)','SN2|S.?N.?2|backside|inversion']],2,''),
  O('Explain what happens to optical activity in experiment B.',[['S<sub>N</sub>1 through a planar carbocation (solvolysis in a polar protic solvent, weak nucleophile)','SN1|S.?N.?1|carbocation|planar'],['Attack from both faces gives (mostly) racemic butan-2-ol (and ethers), so optical activity is largely lost','racem|both faces|lost']],2,''),
  O('In experiment C, the major alkene is but-1-ene, not but-2-ene. Explain.',[['tert-butoxide is a bulky base','bulky|hindered'],['It removes the more accessible H from the CH₃ group (Hofmann product), not the internal CH₂','accessible|less hindered|hofmann|terminal']],2,''),
  C('In experiment D, which alkene is the major product?',['(E)-but-2-ene','(Z)-but-2-ene','But-1-ene','2-methylpropene'],1,'<p>A small base gives the Zaitsev product (more substituted alkene); of the two but-2-enes, the E isomer is more stable (less steric strain) and forms faster through the anti-periplanar transition state.</p>'),
  O('Explain why E2 needs the H and Br to be anti-periplanar.',[['The C–H σ bond must be aligned (parallel) with the C–Br σ* orbital','σ\\*|antibonding|align|parallel'],['so the new π bond can form as Br leaves, in a single concerted step','concerted|π|single step']],2,'')]}];

S.u5=[{id:'ic5-redox',title:'Alkynes and the redox ladder',
 stem:`<p>But-2-yne can be reduced to either alkene isomer, depending on the reagent.</p>`,
 parts:[
  C('Which reagent converts but-2-yne into (Z)-but-2-ene?',['H₂ with Lindlar’s catalyst','Na in liquid NH₃','H₂ with Pt, excess','LiAlH₄'],1,'<p>Lindlar’s catalyst (poisoned Pd) gives syn addition of H₂ and stops at the alkene: the <i>cis</i> (Z) product.</p>'),
  O('Explain how Na in liquid ammonia gives the (E)-alkene.',[['Electron transfer from Na gives a radical anion, then protonation by NH₃ (a vinyl radical/anion)','radical anion|electron transfer|dissolving metal'],['The intermediate adopts the more stable trans geometry (bulky groups apart) before the second protonation','trans|more stable|apart']],2,''),
  O('Arrange CH₄, CH₃OH, HCHO, HCOOH and CO₂ in order of carbon oxidation state and give the oxidation state of C in each.',[['CH₄ −4','-4|−4'],['CH₃OH −2, HCHO 0','-2|−2'],['HCOOH +2, CO₂ +4','\\+2.*\\+4|\\+4']],3,''),
  N('Terminal alkynes are much more acidic than alkenes. The pK<sub>a</sub> of ethyne is 25 and of ethene 44. By what factor is ethyne more acidic? Give the answer as a power of ten exponent (e.g. 19).',19,'',1,'<p>44 − 25 = 19, so 10¹⁹ times more acidic. The C–H carbon is sp hybridised (50% s character), holding the lone pair of the anion closer to the nucleus.</p>',{tol:0})]}];

S.u6=[{id:'ic6-eas',title:'Directing effects in aromatic substitution',
 stem:`<p>A chemist wants 3-nitrobromobenzene and 4-nitrobromobenzene, both starting from benzene.</p>`,
 parts:[
  O('Explain why a bromine substituent is deactivating but ortho/para directing.',[['Br withdraws electron density inductively, so the ring is less reactive (deactivating)','inductive|withdraw|deactivat'],['A lone pair on Br can stabilise the arenium ion (σ complex) by resonance only for ortho/para attack','lone pair|resonance|σ.complex|arenium|ortho.para']],2,''),
  C('To make 3-nitrobromobenzene, which order of steps is needed?',['Nitrate first, then brominate','Brominate first, then nitrate','Either order works','Neither: it cannot be made by substitution'],1,'<p>NO₂ is a meta director, so nitrating first and then brominating puts Br at the 3-position.</p>'),
  O('Give the reagents for each step to make 4-nitrobromobenzene, and explain how you would separate it from the 2-isomer.',[['Br₂ with FeBr₃ (or Fe), then conc. HNO₃/H₂SO₄','FeBr|Fe|AlBr'],['The 2- and 4-isomers form; separate by recrystallisation (the para isomer is more symmetrical, higher melting and less soluble)','recrystall|crystall|melting|chromatograph']],2,''),
  O('Explain why Friedel–Crafts alkylation of nitrobenzene fails.',[['The NO₂ group strongly deactivates the ring','deactivat|electron.poor'],['The ring is not nucleophilic enough to attack the carbocation/complex (and the Lewis acid may complex with NO₂)','not nucleophilic|too slow|complex']],2,'')]}];

S.u7=[{id:'ic7-aldol',title:'Enolates, aldol reactions and conjugate addition',
 stem:`<p>Propanal is treated with dilute NaOH at 5 °C, then the product is heated.</p>`,
 parts:[
  O('Describe the first step: formation of the nucleophile.',[['OH⁻ removes an α-hydrogen (on C-2)','α|alpha|C.?2'],['giving a resonance-stabilised enolate ion (charge shared by C and O)','enolate|resonance']],2,''),
  T('Name the aldol product formed at 5 °C.',['3-hydroxy-2-methylpentanal','3hydroxy2methylpentanal'],2,'<p>The enolate of propanal attacks C=O of a second propanal: CH₃CH₂CH(OH)CH(CH₃)CHO, <b>3-hydroxy-2-methylpentanal</b>.</p>'),
  T('On heating, water is lost. Name the product.',['2-methylpent-2-enal','2methylpent2enal'],1,'<p>Dehydration gives the conjugated α,β-unsaturated aldehyde, <b>2-methylpent-2-enal</b>.</p>'),
  O('Explain why dehydration happens easily and gives the conjugated product.',[['The α-H is acidic, so elimination goes via the enolate (E1cB)','E1cB|enolate|acidic'],['The C=C is conjugated with C=O, which is extra stable (delocalisation)','conjugat|delocalis|stable']],2,''),
  C('A Gilman reagent, (CH₃)₂CuLi, reacts with the enal. Where does the methyl group add?',['To the β-carbon (1,4-addition)','To the carbonyl carbon (1,2-addition)','To the α-carbon','To the oxygen'],1,'<p>Soft cuprates add conjugate (1,4); hard reagents like CH₃Li or Grignards prefer 1,2-addition to C=O.</p>')]}];

S.u8=[{id:'ic8-mn',title:'Molar mass of a polymer',
 stem:`<p>A polymer sample contains three fractions.</p>${TB(['Fraction','Number of chains / mol','Molar mass / g mol⁻¹'],[['1','0.10','10 000'],['2','0.30','30 000'],['3','0.10','100 000']])}`,
 parts:[
  N('Calculate the number-average molar mass, M<sub>n</sub>.',40000,'g mol⁻¹',2,'<p>M<sub>n</sub> = Σn<sub>i</sub>M<sub>i</sub> ÷ Σn<sub>i</sub> = (1000 + 9000 + 10 000) ÷ 0.50 = <b>40 000 g mol⁻¹</b>.</p>',{tol:0.005}),
  N('Calculate the weight-average molar mass, M<sub>w</sub>.',64000,'g mol⁻¹',2,'<p>M<sub>w</sub> = Σn<sub>i</sub>M<sub>i</sub>² ÷ Σn<sub>i</sub>M<sub>i</sub> = (10⁷ + 2.7 × 10⁸ + 10⁹) ÷ 20 000 = 1.28 × 10⁹ ÷ 20 000 = <b>64 000 g mol⁻¹</b>.</p>',{tol:0.01}),
  N('Calculate the dispersity Đ = M<sub>w</sub>/M<sub>n</sub>.',1.6,'',1,'<p>64 000 ÷ 40 000 = <b>1.6</b>.</p>',{tol:0.03}),
  O('Explain why surfactant molecules such as sodium dodecyl sulfate form micelles in water above a certain concentration.',[['The molecule has a hydrophilic (ionic) head and a long hydrophobic tail','hydrophilic|hydrophobic|head|tail'],['Above the critical micelle concentration, tails cluster inside away from water and heads face the water, which is favoured by entropy (water released)','critical|cluster|inside|entropy']],2,'')]}];

S.u9=[{id:'ic9-pep',title:'Peptide sequencing',
 stem:`<p>A pentapeptide is analysed. Complete hydrolysis gives Ala, Gly, Phe, Lys and Ser in equal amounts. Edman degradation removes Gly first. Trypsin (cuts after Lys) gives a dipeptide and a tripeptide. Chymotrypsin (cuts after Phe) gives Gly-Phe and a tripeptide.</p>`,
 parts:[
  O('Explain what Edman degradation tells you and why it is useful.',[['It removes and identifies the N-terminal amino acid one at a time','N.?terminal|first|one at a time'],['so repeating it reads the sequence from the N-terminus','sequence|repeat']],2,''),
  T('Deduce the sequence (use three-letter codes separated by hyphens, e.g. Gly-Ala-…).',['Gly-Phe-Lys-Ala-Ser','Gly-Phe-Lys-Ser-Ala','/Gly-?Phe-?Lys-?(Ala-?Ser|Ser-?Ala)/i'],3,'<p>Gly is first and chymotrypsin gives Gly-Phe, so Gly-Phe-… Trypsin cuts after Lys giving a tripeptide and a dipeptide: Gly-Phe-Lys | X-Y. The data cannot tell Ala-Ser from Ser-Ala; both are accepted.</p>'),
  O('Suggest one further experiment to decide the order of the last two residues.',[['Carboxypeptidase, which removes the C-terminal amino acid','carboxypeptidase|C.?terminal'],['or continue Edman degradation for four cycles / mass spectrometry fragmentation','edman|mass spec']],1,''),
  N('Ser has pK<sub>a</sub> values 2.2 and 9.2. Calculate its isoelectric point.',5.7,'',1,'<p>pI = (2.2 + 9.2) ÷ 2 = <b>5.7</b>.</p>',{tol:0.01})]}];

S.u10=[{id:'ic10-pyr',title:'Pyridine, pyrrole and SNAr',
 stem:`<p>Pyridine (pK<sub>aH</sub> 5.2) is basic, but pyrrole (pK<sub>aH</sub> about −3.8) is hardly basic at all.</p>`,
 parts:[
  O('Explain the difference in basicity.',[['In pyridine, the N lone pair is in an sp² orbital in the plane of the ring, not part of the aromatic sextet','sp2|sp²|in the plane|not part'],['In pyrrole, the N lone pair is part of the aromatic 6π system; protonating it destroys aromaticity','part of|aromatic|6.?π|destroy']],3,''),
  C('Where does pyridine undergo nucleophilic substitution (e.g. Chichibabin with NaNH₂)?',['C-2 (and C-4)','C-3','N','C-3 and C-5'],1,'<p>Attack at C-2 or C-4 puts the negative charge of the intermediate on the electronegative nitrogen.</p>'),
  O('2,4-dinitrochlorobenzene reacts with NaOH at room temperature, but chlorobenzene does not. Explain.',[['SNAr: addition–elimination through a negatively charged Meisenheimer complex','meisenheimer|addition.elimination|SNAr'],['The nitro groups ortho and para stabilise the negative charge by resonance','nitro|stabilis|ortho|para']],2,''),
  N('Calculate the percentage of pyridine protonated in a buffer at pH 5.2.',50,'%',1,'<p>At pH = pK<sub>aH</sub>, [pyH⁺] = [py]: <b>50%</b>.</p>',{tol:0.01})]}];

S.u11=[{id:'ic11-chair',title:'Chair conformations of substituted cyclohexanes',
 stem:`<p>The energy difference (A-value) between axial and equatorial positions is 7.3 kJ mol⁻¹ for CH₃ and about 21 kJ mol⁻¹ for C(CH₃)₃.</p>`,
 parts:[
  O('Explain why substituents prefer the equatorial position.',[['Axial groups suffer 1,3-diaxial interactions (steric strain) with axial H atoms on the same side','1,3.diaxial|steric|axial H'],['Equatorial groups point away from the ring, avoiding these clashes','away|less strain|avoid']],2,''),
  N('Calculate K = [equatorial]/[axial] for methylcyclohexane at 298 K. (R = 8.314 J K⁻¹ mol⁻¹)',19,'',2,'<p>K = e<sup>ΔG/RT</sup> = e<sup>7300/(8.314 × 298)</sup> = e<sup>2.95</sup> = <b>19</b>. About 95% of molecules have the methyl equatorial.</p>',{tol:0.06}),
  O('In <i>cis</i>-4-tert-butyl-1-methylcyclohexane, explain which group is axial in the preferred conformation.',[['In the cis isomer, one group must be axial and one equatorial','one axial|cis'],['The tert-butyl group is much larger (21 vs 7.3 kJ mol⁻¹), so it takes the equatorial position and methyl is axial','tert.butyl.*equatorial|methyl.*axial|larger']],2,''),
  C('Which conformer of trans-1,2-dimethylcyclohexane is more stable?',['Diequatorial','Diaxial','They are equal','Neither: it is planar'],1,'<p>Trans-1,2 can be diequatorial or diaxial; diequatorial avoids four 1,3-diaxial interactions.</p>')]}];

S.u12=[{id:'ic12-nmr',title:'Solving a structure from combined spectra',
 stem:`<p>Compound Z, C₉H₁₀O, shows a strong IR peak at 1685 cm⁻¹. ¹H NMR (CDCl₃): δ 7.95 (2H, d), 7.25 (2H, d), 2.55 (3H, s), 2.40 (3H, s). ¹³C NMR shows 7 signals.</p>`,
 parts:[
  N('Calculate the number of degrees of unsaturation (double-bond equivalents).',5,'',1,'<p>DBE = (2C + 2 − H) ÷ 2 = (18 + 2 − 10) ÷ 2 = <b>5</b>: a benzene ring (4) and one C=O.</p>',{tol:0}),
  O('What does 1685 cm⁻¹ suggest, compared with a typical ketone at 1715 cm⁻¹?',[['A C=O (ketone) group','C=O|ketone|carbonyl'],['The lower wavenumber shows the C=O is conjugated with the aromatic ring (weaker C=O bond)','conjugat|aryl|aromatic']],2,''),
  O('What does the pattern of two doublets (2H each) in the aromatic region tell you?',[['A para-disubstituted (1,4-) benzene ring','para|1,4'],['with two different substituents (an AA′BB′ pattern)','two different|different substituents']],2,''),
  T('Name compound Z.',['4-methylacetophenone','1-(4-methylphenyl)ethanone','4′-methylacetophenone','4\'-methylacetophenone','p-methylacetophenone','1-(4-methylphenyl)ethan-1-one'],2,'<p>CH₃C₆H₄COCH₃: <b>1-(4-methylphenyl)ethanone</b>. The singlet at 2.55 is COCH₃; the singlet at 2.40 is the aryl CH₃.</p>'),
  O('Explain why there are 7 ¹³C signals for 9 carbons.',[['The para ring has symmetry: only 4 different ring carbons','symmetr|4 ring|four'],['plus C=O, COCH₃ and the aryl CH₃ (4 + 3 = 7)','C=O|3']],2,'')]}];

S.u13=[{id:'ic13-mm',title:'Michaelis–Menten enzyme kinetics',
 stem:`<p>An enzyme has K<sub>M</sub> = 2.0 mM and V<sub>max</sub> = 50 μM s⁻¹ at a total enzyme concentration of 0.010 μM.</p><p>v = V<sub>max</sub>[S] ÷ (K<sub>M</sub> + [S])</p>`,
 parts:[
  N('Calculate the rate when [S] = 2.0 mM, in μM s⁻¹.',25,'μM s⁻¹',1,'<p>[S] = K<sub>M</sub>, so v = V<sub>max</sub>/2 = <b>25 μM s⁻¹</b>.</p>',{tol:0.01}),
  N('Calculate the rate when [S] = 18 mM.',45,'μM s⁻¹',1,'<p>v = 50 × 18 ÷ (2 + 18) = <b>45 μM s⁻¹</b>.</p>',{tol:0.01}),
  N('Calculate the turnover number k<sub>cat</sub>, in s⁻¹.',5000,'s⁻¹',2,'<p>k<sub>cat</sub> = V<sub>max</sub> ÷ [E]<sub>total</sub> = 50 ÷ 0.010 = <b>5000 s⁻¹</b>.</p>',{tol:0.01}),
  O('A competitive inhibitor is added. Explain how K<sub>M</sub> and V<sub>max</sub> change, and why.',[['K<sub>M</sub> (apparent) increases; V<sub>max</sub> is unchanged','K.?M.*increase|V.?max.*(unchanged|same)'],['The inhibitor competes for the active site, but enough substrate can outcompete it','compete|active site|outcompete|high substrate']],2,''),
  O('Explain why the rate levels off at high [S].',[['All the active sites are occupied / the enzyme is saturated','saturat|all.*occupied|active sites'],['The rate is then limited by k<sub>cat</sub>, the speed at which each enzyme converts substrate','limited|k.?cat|turnover']],2,'')]}];

S.u14=[{id:'ic14-dna',title:'Sugars and DNA',
 stem:`<p>D-glucose in water exists as an equilibrium of α- and β-pyranose forms (36% α, 64% β), through the open-chain aldehyde.</p>`,
 parts:[
  O('Explain why β-D-glucopyranose is the major form.',[['In the β anomer all substituents, including the anomeric OH, are equatorial','equatorial'],['which minimises steric strain (1,3-diaxial interactions)','steric|1,3|strain']],2,''),
  N('Pure α-glucose has [α]<sub>D</sub> = +112° and pure β-glucose +18.7°. Calculate the specific rotation of the equilibrium mixture.',52,'°',2,'<p>0.36 × 112 + 0.64 × 18.7 = 40.3 + 12.0 = <b>+52.3°</b> (mutarotation reaches +52.7° in practice).</p>',{tol:0.02}),
  O('In double-stranded DNA, the percentage of guanine is 21%. Calculate the percentage of adenine and explain your reasoning.',[['G pairs with C, so C = 21% and G + C = 42%','G.*C|42'],['A = T = (100 − 42) ÷ 2 = 29%','29']],2,''),
  O('Explain why DNA with a high G–C content has a higher melting temperature.',[['G–C pairs have three hydrogen bonds; A–T pairs have two','three|3 hydrogen'],['(and stronger base stacking), so more energy is needed to separate the strands','more energy|stronger|stacking']],2,'')]}];

S.u15=[{id:'ic15-host',title:'Supramolecular hosts and living polymerisation',
 stem:`<p>18-crown-6 binds K⁺ strongly. In living anionic polymerisation of styrene, the chains keep growing until a terminating agent is added.</p>`,
 parts:[
  O('Explain why 18-crown-6 binds K⁺ more strongly than Na⁺ or Li⁺.',[['The cavity size of 18-crown-6 matches the radius of K⁺','cavity|size|fit|match'],['K⁺ can interact with all six oxygen lone pairs at once; smaller ions cannot reach all of them','six oxygen|lone pair|all']],2,''),
  O('Explain why adding 18-crown-6 makes KF in benzene a much better source of nucleophilic fluoride.',[['The crown ether dissolves K⁺ in the organic solvent, dragging F⁻ along','dissolve|solubil|organic'],['The F⁻ is "naked" (not solvated or ion-paired), so it is very reactive','naked|unsolvated|not solvated|reactive']],2,''),
  N('Styrene (10.4 g, M = 104 g mol⁻¹) is polymerised with 1.00 × 10⁻³ mol of initiator, one chain per initiator. Calculate the number-average degree of polymerisation.',100,'',2,'<p>n(styrene) = 0.100 mol. Units per chain = 0.100 ÷ 1.00 × 10⁻³ = <b>100</b>.</p>',{tol:0.01}),
  O('Explain why living polymerisation gives polymers with dispersity close to 1.',[['All chains start at the same time (fast initiation)','same time|fast initiation|simultaneous'],['and grow at the same rate without termination or chain transfer, so they end up the same length','no termination|same length|same rate']],2,'')]}];
})();
