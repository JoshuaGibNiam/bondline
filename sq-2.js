/* Bondline version 47: structured exam questions, part 2 (kinetics, solutions, periodicity, Group 2, Group 17,
   nitrogen and sulfur, p-block, transition elements, coordination compounds). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- Reaction kinetics ---------- */
S['pu-kin']=[
{id:'kin-rate',title:'Finding a rate equation from initial rates',
 stem:`<p>The reaction 2NO(g) + O₂(g) → 2NO₂(g) was studied at a fixed temperature.</p>${TB(['Experiment','[NO] / mol dm⁻³','[O₂] / mol dm⁻³','Initial rate / mol dm⁻³ s⁻¹'],[['1','0.010','0.010','2.5 × 10⁻⁵'],['2','0.020','0.010','1.0 × 10⁻⁴'],['3','0.020','0.020','2.0 × 10⁻⁴']])}`,
 parts:[
  N('Deduce the order of reaction with respect to NO.',2,'',1,'<p>Experiments 1 → 2: [NO] doubles, [O₂] constant, rate × 4 (= 2²). So the order in NO is <b>2</b>.</p>',{tol:0}),
  N('Deduce the order with respect to O₂.',1,'',1,'<p>Experiments 2 → 3: [O₂] doubles, [NO] constant, rate × 2. First order in O₂.</p>',{tol:0}),
  T('Write the rate equation.',['rate=k[NO]2[O2]','/rate\\s*=\\s*k\\s*\\[NO\\]\\s*(\\^?\\s*2|²)\\s*\\[O[2₂]\\]/i','/rate\\s*=\\s*k\\s*\\[O[2₂]\\]\\s*\\[NO\\]\\s*(\\^?\\s*2|²)/i'],1,'<p>rate = k[NO]²[O₂]. Third order overall.</p>'),
  N('Calculate the rate constant k from experiment 1.',25,'dm⁶ mol⁻² s⁻¹',2,'<p>k = rate ÷ ([NO]²[O₂]) = 2.5 × 10⁻⁵ ÷ (0.010² × 0.010) = 2.5 × 10⁻⁵ ÷ 1.0 × 10⁻⁶ = <b>25 dm⁶ mol⁻² s⁻¹</b>.</p>',{tol:0.01}),
  C('What are the units of k?',['dm⁶ mol⁻² s⁻¹','mol dm⁻³ s⁻¹','dm³ mol⁻¹ s⁻¹','s⁻¹'],1,'<p>k = (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)³ = mol⁻² dm⁶ s⁻¹.</p>'),
  O('Explain why the rate equation suggests the reaction does not happen in a single step involving all three molecules.',[['A collision of three particles at the same moment (termolecular) is very unlikely','three|termolecular|unlikely|simultaneous'],['The reaction probably goes through more than one step; the rate equation shows the species in the slowest (rate-determining) step','step|mechanism|rate.determining|slow']],2,'')]},
{id:'kin-arr',title:'Temperature, catalysts and the Arrhenius equation',
 stem:`<p>The rate constant for the decomposition of hydrogen peroxide is measured at two temperatures.</p>${TB(['Temperature / K','k / s⁻¹'],[['293','1.20 × 10⁻⁵'],['313','6.00 × 10⁻⁵']])}<p>ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂), R = 8.31 J K⁻¹ mol⁻¹</p>`,
 parts:[
  O('Use collision theory and the Boltzmann distribution to explain why a 20 K rise increases the rate so much.',[['Particles have more kinetic energy and collide more often','more.*(energy|often|frequent)'],['The Boltzmann distribution shifts to the right / flattens','shift|right|flatten|boltzmann'],['A much larger proportion of collisions have energy ≥ E<sub>a</sub>, which matters far more than the extra collisions','proportion|fraction|more.*activation|≥|exceed']],3,''),
  N('Calculate the activation energy in kJ mol⁻¹.',61.3,'kJ mol⁻¹',3,'<p>ln(6.00/1.20) = ln 5 = 1.609. 1/293 − 1/313 = 3.413 × 10⁻³ − 3.195 × 10⁻³ = 2.181 × 10⁻⁴ K⁻¹.<br>E<sub>a</sub> = 1.609 × 8.31 ÷ 2.181 × 10⁻⁴ = 61 300 J mol⁻¹ = <b>61.3 kJ mol⁻¹</b>.</p>',{tol:0.02}),
  O('Manganese(IV) oxide catalyses this reaction. Explain, using the Boltzmann distribution, how a catalyst increases the rate.',[['It provides an alternative route (mechanism) with a lower activation energy','alternative|route|pathway|lower activation'],['A greater proportion of particles now have energy above the new, lower E<sub>a</sub>','proportion|more particles|greater fraction']],2,''),
  C('MnO₂ is a heterogeneous catalyst. What does this mean?',['It is in a different phase from the reactants','It is in the same phase as the reactants','It is used up and regenerated','It changes the equilibrium position'],1,'<p>Heterogeneous: a solid catalyst for a reaction in solution. Reactants adsorb onto its surface.</p>'),
  N('The half-life at 313 K is constant during the reaction. Calculate it, in minutes, using t½ = 0.693/k.',192.5,'min',1,'<p>t½ = 0.693 ÷ 6.00 × 10⁻⁵ = 11 550 s = <b>193 min</b>. A constant half-life tells you the reaction is first order.</p>',{tol:0.02})]}
];

/* ---------- Solutions and colligative properties ---------- */
S['pu-solutions']=[
{id:'sol-coll',title:'Freezing point depression and molar mass',
 stem:`<p>When 1.50 g of an unknown non-volatile, non-electrolyte solute is dissolved in 50.0 g of water, the freezing point falls to −0.465 °C.</p><p>K<sub>f</sub> (water) = 1.86 K kg mol⁻¹</p>`,
 parts:[
  N('Calculate the molality of the solution.',0.250,'mol kg⁻¹',2,'<p>ΔT<sub>f</sub> = K<sub>f</sub> × m, so m = 0.465 ÷ 1.86 = <b>0.250 mol kg⁻¹</b>.</p>'),
  N('Calculate the molar mass of the solute.',120,'g mol⁻¹',2,'<p>Moles in 50.0 g water = 0.250 × 0.0500 kg = 0.0125 mol. M = 1.50 ÷ 0.0125 = <b>120 g mol⁻¹</b>.</p>'),
  N('Predict the freezing point if the same number of moles of NaCl had been used instead (assume full dissociation). Give it in °C.',-0.930,'°C',2,'<p>NaCl gives two particles per formula unit (i = 2), so ΔT = 2 × 0.465 = 0.930 K. Freezing point <b>−0.930 °C</b>.</p>',{tol:0.01}),
  O('Explain why salt is spread on icy roads in winter.',[['Dissolved salt lowers the freezing point of water','lower.*freezing|freezing point.*lower|depress'],['so the ice melts at temperatures below 0 °C / water does not freeze until a lower temperature','below 0|melt|lower temperature']],2,''),
  O('Explain why colligative properties depend on the number of solute particles rather than on what they are.',[['Solute particles reduce the proportion of solvent molecules at the surface / dilute the solvent','dilut|fewer solvent|proportion|surface'],['This lowers the vapour pressure / the tendency to escape or freeze by an amount set by the mole fraction, not the identity','vapour pressure|mole fraction|number']],2,'')]}
];

/* ---------- The Periodic Table and periodicity ---------- */
S['pu-period']=[
{id:'per-p3',title:'Trends across Period 3',
 stem:`${TB(['Element','Na','Mg','Al','Si','P','S','Cl','Ar'],[['Melting point / K','371','923','933','1687','317','388','172','84']])}`,
 parts:[
  O('Explain why the melting point rises from Na to Al.',[['They have metallic bonding','metallic'],['The number of delocalised electrons per atom increases (1, 2, 3) and the ions get smaller / more highly charged','delocalised|electrons|charge|smaller'],['so the attraction between the cations and the sea of electrons gets stronger','attraction|stronger']],3,''),
  O('Explain why silicon has the highest melting point.',[['Giant covalent (macromolecular) structure','giant|macromolecular|lattice|network'],['Many strong covalent bonds must be broken to melt it','covalent bonds|strong']],2,''),
  C('Which of P, S and Cl has the highest melting point, and why?',['S, because S₈ molecules are larger, giving stronger London forces','P, because P₄ has more electrons','Cl, because it is the most electronegative','S, because it has hydrogen bonding'],1,'<p>All three are simple molecules: P₄, S₈, Cl₂. S₈ has the most electrons, so the strongest instantaneous dipole–induced dipole forces.</p>'),
  O('Write equations for the reactions of sodium oxide and sulfur trioxide with water, and state the approximate pH of each solution.',[['Na₂O + H₂O → 2NaOH, pH about 13–14','Na.?2.?O.*NaOH|13|14'],['SO₃ + H₂O → H₂SO₄, pH about 0–1','SO.?3.*H.?2.?SO.?4|pH.*[01]\\b']],2,''),
  O('Aluminium oxide is described as amphoteric. Explain this with two equations.',[['It reacts with acids: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O','HCl|acid'],['and with bases: Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄','NaOH|base|alkali|Al\\(OH\\)4']],2,'')]}
];

/* ---------- Group 2 ---------- */
S['pu-g2']=[
{id:'g2-carb',title:'Thermal stability of Group 2 carbonates',
 stem:`<p>A student heats equal amounts of four Group 2 carbonates in turn and times how long it takes for the gas given off to turn limewater cloudy.</p>${TB(['Carbonate','MgCO₃','CaCO₃','SrCO₃','BaCO₃'],[['Time / s','25','110','340','No change after 600 s']])}`,
 parts:[
  T('Name the gas that turns limewater cloudy.',['carbon dioxide','co2','co₂'],1,'<p>Carbon dioxide: MCO₃ → MO + CO₂.</p>'),
  O('Describe and explain the trend in thermal stability down the group.',[['Stability increases down the group (the carbonate needs more heating)','increase|more stable'],['The cation gets larger (same 2+ charge), so its charge density falls','larger|charge density|ionic radius'],['so it polarises (distorts) the carbonate ion’s electron cloud less, weakening the C–O bonds less','polaris|distort']],3,''),
  N('2.10 g of MgCO₃ is heated to constant mass. Calculate the mass of solid left. (M<sub>r</sub>: MgCO₃ = 84.3, MgO = 40.3)',1.00,'g',2,'<p>n = 2.10 ÷ 84.3 = 0.0249 mol, giving 0.0249 mol MgO = 0.0249 × 40.3 = <b>1.00 g</b>.</p>',{tol:0.02}),
  C('Which describes the trend in solubility of the Group 2 hydroxides and sulfates going down the group?',['Hydroxides become more soluble; sulfates become less soluble','Both become more soluble','Both become less soluble','Hydroxides become less soluble; sulfates become more soluble'],1,'<p>Mg(OH)₂ is almost insoluble and Ba(OH)₂ fairly soluble; BaSO₄ is so insoluble it is used in barium meals.</p>'),
  O('Explain why barium sulfate can be swallowed safely for an X-ray, even though barium ions are toxic.',[['Barium sulfate is (very) insoluble','insoluble'],['so (almost) no Ba²⁺ ions dissolve and get absorbed into the body','ions|absorb|dissolve']],2,'')]}
];

/* ---------- Group 17 ---------- */
S['pu-g17']=[
{id:'g17-halide',title:'Halide ions with silver nitrate and sulfuric acid',
 stem:`<p>Three unlabelled solutions each contain one of NaCl, NaBr and NaI. A student adds acidified silver nitrate to a sample of each, then ammonia solution. In a separate test, she adds concentrated sulfuric acid to the solid salts.</p>`,
 parts:[
  O('Give the colour of each silver halide precipitate.',[['AgCl white','white'],['AgBr cream','cream'],['AgI yellow','yellow']],3,''),
  O('Explain how ammonia solution is used to confirm which halide is present.',[['AgCl dissolves in dilute ammonia','chloride.*dilute|AgCl.*dilute|dilute.*AgCl'],['AgBr dissolves only in concentrated ammonia','bromide.*conc|AgBr.*conc|conc.*AgBr'],['AgI does not dissolve even in concentrated ammonia','iodide.*(not|in)soluble|AgI.*not|insoluble']],3,''),
  C('Why is the silver nitrate acidified with nitric acid first?',['To remove carbonate and other ions that would also form precipitates','To make the precipitates form faster','To oxidise the halide ions','Hydrochloric acid would work just as well'],1,'<p>Nitric acid removes carbonate (and hydroxide) ions, which would also give precipitates with Ag⁺. HCl must not be used: it adds Cl⁻.</p>'),
  O('With concentrated sulfuric acid, NaI gives purple fumes and a smell of bad eggs, but NaCl gives only steamy fumes. Explain.',[['I⁻ is a much stronger reducing agent than Cl⁻ (it is larger, so its outer electron is lost more easily)','reducing|larger|lose'],['I⁻ reduces H₂SO₄ to H₂S (bad eggs) and is oxidised to I₂ (purple)','H.?2.?S|iodine|I.?2'],['Cl⁻ cannot reduce H₂SO₄, so only HCl (steamy fumes) forms in an acid–base reaction','HCl|acid.base|cannot reduce|not.*reduc']],3,''),
  T('State the oxidation number of sulfur in H₂S.',['-2','−2'],1,'<p>H is +1, so S is <b>−2</b>, down from +6 in H₂SO₄: a gain of 8 electrons per sulfur.</p>')]},
{id:'g17-chlorine',title:'Chlorine in water treatment',
 stem:`<p>Chlorine is added to drinking water in small amounts.</p><p>Cl₂(aq) + H₂O(l) ⇌ HCl(aq) + HClO(aq)</p>`,
 parts:[
  O('Give the oxidation numbers of chlorine in Cl₂, HCl and HClO, and use them to explain why this is a disproportionation.',[['0 in Cl₂, −1 in HCl, +1 in HClO','0.*-1.*\\+1|0.*−1.*\\+1'],['Chlorine is both oxidised and reduced in the same reaction','both.*oxidis.*reduc|oxidised and reduced|simultaneously']],2,''),
  O('Give one benefit and one risk of adding chlorine to water.',[['Benefit: kills bacteria / prevents diseases like cholera','bacteria|kill|disease|microb'],['Risk: chlorine is toxic, or it forms chlorinated organic compounds that may cause cancer','toxic|chlorinated|carcinogen|cancer']],2,''),
  O('Chlorine reacts with cold dilute NaOH. Write the equation and give the oxidation number of chlorine in the chlorine-containing product other than NaCl.',[['Cl₂ + 2NaOH → NaCl + NaClO + H₂O','NaClO|NaOCl'],['+1 in NaClO (chlorate(I))','\\+1|\\+ ?1|I\\)']],2,''),
  C('With hot concentrated NaOH, the products are NaCl and NaClO₃. What is the oxidation number of Cl in NaClO₃?',['+5','+3','+7','+1'],1,'<p>Na +1, O 3 × (−2) = −6, so Cl = +5. It is sodium chlorate(V): 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O.</p>')]}
];

/* ---------- Nitrogen and sulfur ---------- */
S['pu-ns']=[
{id:'ns-contact',title:'The Contact process and acid rain',
 stem:`<p>2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   ΔH = −197 kJ mol⁻¹</p><p>The Contact process uses about 450 °C, 1–2 atm and a vanadium(V) oxide catalyst.</p>`,
 parts:[
  O('Explain why only 1–2 atm is used even though higher pressure would increase the yield.',[['The conversion is already very high (over 99%) at low pressure','already|high|99'],['High pressure is expensive (equipment, energy, safety) for very little gain','expens|cost|safety']],2,''),
  O('Vanadium(V) oxide acts as a catalyst by changing oxidation state. Write the two equations that show this.',[['SO₂ + V₂O₅ → SO₃ + V₂O₄','V.?2.?O.?4'],['2V₂O₄ + O₂ → 2V₂O₅ (the catalyst is regenerated)','regenerat|O.?2.*V.?2.?O.?5']],2,''),
  O('SO₃ is dissolved in concentrated sulfuric acid rather than in water. Explain why, and give the next step.',[['SO₃ reacts with water very exothermically, making a mist of acid that is hard to collect','exotherm|mist|fog'],['It forms oleum, H₂S₂O₇, which is then diluted with water to give sulfuric acid','oleum|H.?2.?S.?2.?O.?7']],2,''),
  O('Explain how nitrogen oxides from car engines form, and how NO acts as a catalyst in the oxidation of SO₂ in the air.',[['The high temperature in the engine makes N₂ and O₂ react: N₂ + O₂ → 2NO','high temperature|N.?2.*O.?2'],['NO₂ + SO₂ → NO + SO₃','NO.?2.*SO.?2|SO.?3'],['NO + ½O₂ → NO₂, so NO₂ is regenerated','regenerat|NO.*O.?2.*NO.?2']],3,'')]}
];

/* ---------- The p-block elements ---------- */
S['pu-pblock']=[
{id:'pb-inert',title:'The inert pair effect in Group 14',
 stem:`<p>Group 14: carbon, silicon, germanium, tin, lead. The +4 oxidation state is the most stable for carbon and silicon, but +2 is the most stable for lead.</p>`,
 parts:[
  O('Explain what is meant by the inert pair effect.',[['The ns² (outer s) electrons become less likely to be used in bonding down the group','s.?2|s electrons|s pair'],['because they are held more tightly / energy released by forming two extra bonds does not make up for removing them','tightly|energy|not compensate|weaker bonds']],2,''),
  C('Which reaction shows lead(IV) acting as an oxidising agent?',['PbO₂ + 4HCl → PbCl₂ + Cl₂ + 2H₂O','PbO + 2HCl → PbCl₂ + H₂O','SnCl₂ + Cl₂ → SnCl₄','CO₂ + C → 2CO'],1,'<p>Pb(+4) is reduced to Pb(+2) and Cl⁻ is oxidised to Cl₂. Pb(IV) is unstable, so it is a strong oxidising agent.</p>'),
  O('Tin(II) chloride is a reducing agent. Explain why, using the inert pair effect.',[['For tin, +4 is (slightly) more stable than +2','\\+4.*stable|more stable'],['so Sn²⁺ is easily oxidised to Sn⁴⁺, giving electrons to other species','oxidis|lose|Sn4|Sn⁴']],2,''),
  O('CCl₄ does not react with water, but SiCl₄ fumes in moist air. Explain.',[['Silicon has empty, low-energy 3d orbitals; carbon has no d orbitals (and is small and crowded by the Cl atoms)','d orbital|3d|no d'],['Water molecules can attack (donate a lone pair to) Si, so SiCl₄ hydrolyses: SiCl₄ + 2H₂O → SiO₂ + 4HCl','lone pair|attack|hydrolys|HCl']],2,'')]}
];

/* ---------- Transition elements ---------- */
S['pu-trans']=[
{id:'tr-colour',title:'Why are transition metal ions coloured?',
 stem:`<p>Aqueous copper(II) sulfate is blue. When concentrated ammonia is added, a pale blue precipitate forms first, then dissolves to give a deep blue solution.</p>`,
 parts:[
  T('Give the electronic configuration of Cu²⁺, starting from [Ar].',['[Ar]3d9','ar3d9','[ar]3d⁹','[Ar] 3d⁹'],1,'<p>Cu is [Ar] 3d¹⁰ 4s¹. Ions lose 4s electrons first, then one 3d: Cu²⁺ is [Ar] 3d⁹.</p>'),
  O('Explain why [Cu(H₂O)₆]²⁺ is coloured.',[['The ligands split the d orbitals into two sets of different energy','split'],['An electron absorbs visible light and is promoted to the higher set (d–d transition)','absorb|promot|excite'],['The colour seen is the complementary colour of the light absorbed (it absorbs red/orange, so looks blue)','complementary|transmit|reflect|remaining']],3,''),
  T('Give the formula of the pale blue precipitate.',['Cu(OH)2','Cu(OH)₂','[Cu(H2O)4(OH)2]','[Cu(OH)2(H2O)4]','/Cu\\s*\\(OH\\)\\s*[2₂]/i','/\\[Cu\\(H2O\\)4\\(OH\\)2\\]/i'],1,'<p>[Cu(H₂O)₄(OH)₂], often written Cu(OH)₂. Ammonia acts as a base first and removes H⁺ from water ligands.</p>'),
  T('Give the formula of the deep blue complex ion.',['[Cu(NH3)4(H2O)2]2+','/\\[\\s*Cu\\s*\\(\\s*NH\\s*[3₃]\\s*\\)\\s*[4₄]\\s*\\(\\s*H\\s*[2₂]\\s*O\\s*\\)\\s*[2₂]\\s*\\]\\s*(2\\+|²⁺)/i','/\\[\\s*Cu\\s*\\(\\s*H\\s*[2₂]\\s*O\\s*\\)\\s*[2₂]\\s*\\(\\s*NH\\s*[3₃]\\s*\\)\\s*[4₄]\\s*\\]\\s*(2\\+|²⁺)/i'],1,'<p>[Cu(NH₃)₄(H₂O)₂]²⁺. Four ammonia ligands replace four water ligands (ligand exchange).</p>'),
  O('Explain why the colour changes when water ligands are replaced by ammonia.',[['Ammonia is a stronger-field ligand, so the d-orbital splitting (ΔE) is larger','larger|bigger|greater|stronger'],['So a different frequency/wavelength of light is absorbed, and a different colour is seen','different (frequency|wavelength|colour)|higher frequency']],2,''),
  O('Zinc is a d-block element but is not a transition element. Explain.',[['Zn²⁺ is [Ar] 3d¹⁰ (its only ion)','3d.?10|3d¹⁰|full'],['A transition element forms at least one ion with a partly filled d sub-shell; zinc does not','partly|partially|incomplete']],2,'')]}
];

/* ---------- Coordination compounds ---------- */
S['pu-coord']=[
{id:'co-edta',title:'Chelation and the chelate effect',
 stem:`<p>EDTA⁴⁻ is a hexadentate ligand. It reacts with hydrated copper(II) ions:</p><p>[Cu(H₂O)₆]²⁺ + EDTA⁴⁻ → [Cu(EDTA)]²⁻ + 6H₂O</p>`,
 parts:[
  O('Explain what is meant by a hexadentate ligand.',[['It forms six coordinate (dative) bonds to the metal ion','six|6'],['using six lone pairs on different atoms of the same ligand','lone pair']],2,''),
  O('Explain, in terms of entropy, why this reaction is very favourable even though ΔH is close to zero.',[['Two particles on the left become seven on the right','2.*7|two.*seven|more particles|increase.*number'],['so the entropy increases a lot (ΔS positive), making ΔG negative','entropy.*increase|ΔS.*positive|positive'],['The same bonds (six Cu–O/N dative bonds) are broken and made, so ΔH ≈ 0','same|similar|ΔH']],3,''),
  T('What is the coordination number of copper in [Cu(EDTA)]²⁻?',['6','six'],1,'<p>Six: EDTA occupies all six positions around the copper ion.</p>'),
  N('In a water hardness test, 50.0 cm³ of tap water needs 12.50 cm³ of 0.0100 mol dm⁻³ EDTA. EDTA reacts 1 : 1 with Ca²⁺. Calculate [Ca²⁺] in mol dm⁻³.',2.50e-3,'mol dm⁻³',2,'<p>n(EDTA) = 0.0100 × 0.01250 = 1.25 × 10⁻⁴ mol = n(Ca²⁺). [Ca²⁺] = 1.25 × 10⁻⁴ ÷ 0.0500 = <b>2.50 × 10⁻³ mol dm⁻³</b>.</p>'),
  N('Convert this to mg of calcium per dm³. (A<sub>r</sub> Ca = 40.1)',100,'mg dm⁻³',1,'<p>2.50 × 10⁻³ × 40.1 = 0.100 g dm⁻³ = <b>100 mg dm⁻³</b>: moderately hard water.</p>',{tol:0.01}),
  C('Cisplatin, [Pt(NH₃)₂Cl₂], is used as an anti-cancer drug. What is its shape?',['Square planar','Tetrahedral','Octahedral','Linear'],1,'<p>Pt(II) complexes are square planar. Only the <i>cis</i> isomer (the two Cl on the same side) is active: it binds to two neighbouring guanine bases on DNA.</p>')]}
];
})();
