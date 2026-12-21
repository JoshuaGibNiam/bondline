/* Bondline version 48: more structured exam questions, part 2 (inorganic chemistry, solutions and coordination). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why:`<p>${why}</p>`},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why:`<p>${why}</p>`},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why:`<p>${why}</p>`},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why:why?`<p>${why}</p>`:''},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const add=(u,...q)=>{S[u]=(S[u]||[]).concat(q)};

/* ---------- Period 3 ---------- */
add('pu-period',
{id:'per-oxides',title:'The oxides of Period 3',
 stem:`${TB(['Oxide','Na₂O','MgO','Al₂O₃','SiO₂','P₄O₁₀','SO₃'],[['Melting point / °C','1132','2852','2072','1710','580 (under pressure)','17'],['pH after shaking with water','13','9','7','7','1–2','0–1']])}`,
 parts:[
  O('Explain why MgO has a higher melting point than Na₂O.',[['Mg²⁺ has a higher charge and a smaller radius than Na⁺','charge|smaller|2\\+'],['so the ionic attraction in the lattice is stronger and needs more energy to overcome','stronger|attract|more energy']],2),
  O('Explain the large drop in melting point from SiO₂ to P₄O₁₀.',[['SiO₂ is giant covalent, so many strong covalent bonds must be broken','giant'],['P₄O₁₀ is simple molecular, so only weak intermolecular forces are overcome','molecul|intermolecular|van der waals|london']],2),
  C('Which equation shows the reaction of P₄O₁₀ with water?',['P₄O₁₀ + 6H₂O → 4H₃PO₄','P₄O₁₀ + 2H₂O → 4HPO₃ + O₂','P₄O₁₀ + 6H₂O → 4H₃PO₃ + 2O₂','P₄O₁₀ + H₂O → 2H₂P₂O₅'],1,'Phosphoric(V) acid forms: P stays at +5.'),
  O('Al₂O₃ is amphoteric. Explain what this means, using reactions with HCl and with NaOH.',[['It reacts with both acids and bases','both|acid.*(base|alkali)'],['With HCl it gives AlCl₃ and water','AlCl|aluminium chloride'],['With NaOH it gives sodium aluminate, NaAl(OH)₄','aluminate|Al\\(OH\\)']],3),
  T('SiO₂ does not react with water. Is it acidic, basic or amphoteric?',['acidic','acid','weakly acidic'],1,'It reacts with hot concentrated NaOH to give silicate, so it is <b>acidic</b>. It is just insoluble in water.')]},
{id:'per-chlorides',title:'Chlorides, water and identifying an element',
 stem:`<p>Elements <b>X</b>, <b>Y</b> and <b>Z</b> are in Period 3.</p><ul><li>The chloride of X dissolves in water to give a solution of pH 7.</li><li>The chloride of Y is a liquid that reacts violently with water, giving steamy fumes and a white solid.</li><li>Z forms two chlorides, ZCl₃ and ZCl₅.</li></ul>`,
 parts:[
  T('Identify X.',['sodium','Na'],1,'Only NaCl gives a neutral solution. MgCl₂ is slightly acidic (about pH 6.5). X is <b>sodium</b>.'),
  T('Identify Y.',['silicon','Si'],1,'SiCl₄ is a liquid that hydrolyses to white SiO₂ and HCl fumes. Y is <b>silicon</b>.'),
  C('Which equation fits the reaction of the chloride of Y with water?',['SiCl₄ + 2H₂O → SiO₂ + 4HCl','SiCl₄ + H₂O → SiOCl₂ + 2HCl','SiCl₄ + 2H₂O → Si + 4HCl + O₂','SiCl₄ → Si⁴⁺ + 4Cl⁻'],1,'The steamy fumes are HCl.'),
  T('Identify Z.',['phosphorus','P'],1,'<b>Phosphorus</b> forms PCl₃ and PCl₅.'),
  N('Z’s higher chloride reacts with excess water: ZCl₅ + 4H₂O → H₃ZO₄ + 5HCl. Calculate the amount of NaOH needed to neutralise all the HCl from 0.0200 mol of ZCl₅.',0.1,'mol',1,'5 × 0.0200 = <b>0.100 mol</b>.'),
  O('Explain why AlCl₃ gives an acidic solution (about pH 3) in water, but NaCl gives a neutral one.',[['Al³⁺ is small and highly charged, so it polarises (weakens) the O–H bonds in the water molecules around it','polari|small|charge density|highly charged'],['H⁺ is released, for example [Al(H₂O)₆]³⁺ ⇌ [Al(H₂O)₅(OH)]²⁺ + H⁺','H[+⁺]|proton|hydrogen ion']],2)]},
{id:'per-radius',title:'Atomic and ionic radii',
 stem:`${TB(['Element','Na','Mg','Al','P','S','Cl'],[['Atomic radius / pm','186','160','143','110','104','99'],['Ion','Na⁺','Mg²⁺','Al³⁺','P³⁻','S²⁻','Cl⁻'],['Ionic radius / pm','102','72','54','212','184','181']])}`,
 parts:[
  O('Explain the trend in atomic radius from Na to Cl.',[['Nuclear charge (number of protons) increases','nuclear charge|protons'],['Shielding stays about the same, as electrons are added to the same shell','shield|same shell'],['so the outer electrons are pulled closer','closer|stronger|attract']],3),
  O('Explain why each positive ion is smaller than its atom.',[['The outer shell of electrons has been lost','lost|fewer shells|loses|one less shell'],['The remaining electrons are attracted more strongly (more protons than electrons)','attract|protons|stronger']],2),
  O('Explain why P³⁻ is much larger than Al³⁺.',[['P³⁻ has one more electron shell than Al³⁺ (2,8,8 compared with 2,8)','shell'],['and fewer protons for its electrons, so they are held less tightly (more repulsion)','proton|repul|less']],2),
  C('S²⁻ and Cl⁻ have the same electron configuration. Which other ion shares it?',['K⁺','Na⁺','Mg²⁺','F⁻'],1,'All have the argon configuration, 1s²2s²2p⁶3s²3p⁶: <b>K⁺</b>.')]});

/* ---------- Group 2 ---------- */
add('pu-g2',
{id:'g2-solub',title:'Solubility trends and testing for ions',
 stem:`${TB(['Compound','Mg','Ca','Sr','Ba'],[['Solubility of hydroxide / mol per 100 g water','2.0 × 10⁻⁵','1.5 × 10⁻³','3.4 × 10⁻³','1.5 × 10⁻²'],['Solubility of sulfate / mol per 100 g water','0.18','4.7 × 10⁻³','7.1 × 10⁻⁵','9.4 × 10⁻⁷']])}`,
 parts:[
  O('Describe the two trends in solubility down the group.',[['The hydroxides get more soluble','hydroxide.*(more|increas)'],['The sulfates get less soluble','sul(f|ph)ate.*(less|decreas)']],2),
  O('Solutions of MgCl₂ and BaCl₂ are in unlabelled bottles. Describe a test that tells them apart, with both results.',[['Add dilute sulfuric acid (or sodium sulfate solution)','sul(f|ph)'],['BaCl₂ gives a white precipitate (of BaSO₄)','ba.*(white|precipitate)|white precipitate'],['MgCl₂ gives no visible change','mg.*(no|clear|nothing)|no (visible )?(change|precipitate|reaction)']],3),
  T('Write the formula of the white solid formed.',['BaSO4'],1,'Ba²⁺ + SO₄²⁻ → <b>BaSO₄</b>.'),
  O('Barium ions are poisonous, yet patients drink a "barium meal" of BaSO₄ before an X-ray. Explain why it is safe.',[['Barium sulfate is insoluble','insoluble'],['so almost no Ba²⁺ ions enter the blood','ions|blood|absorb']],2),
  C('Why are magnesium hydroxide tablets used for indigestion instead of barium hydroxide?',['Mg(OH)₂ is almost insoluble, so it is only weakly alkaline, and Mg²⁺ is not toxic','Mg(OH)₂ is a stronger base','Ba(OH)₂ does not react with acid','Mg(OH)₂ is more soluble'],1,'It neutralises acid slowly and safely.')]},
{id:'g2-metal',title:'Identifying a Group 2 metal',
 stem:`<p><b>0.250 g</b> of a Group 2 metal M reacts with excess water and gives <b>150 cm³</b> of hydrogen at room conditions (molar volume 24.0 dm³ mol⁻¹).</p><p>M(s) + 2H₂O(l) → M(OH)₂(aq) + H₂(g)</p>`,
 parts:[
  N('Calculate the amount of hydrogen formed.',0.15/24,'mol',1,'0.150/24.0 = <b>6.25 × 10⁻³ mol</b>.'),
  N('Calculate the relative atomic mass of M.',0.25/(0.15/24),'',1,'0.250/(6.25 × 10⁻³) = <b>40.0</b>.'),
  T('Identify M.',['calcium','Ca'],1,'A<sub>r</sub> 40: <b>calcium</b>.'),
  N('The mixture is made up to 250 cm³, and all the M(OH)₂ stays dissolved. Calculate the pH at 298 K.',14+Math.log10(2*0.15/24/.25),'',3,'[M(OH)₂] = 6.25 × 10⁻³/0.250 = 0.0250. [OH⁻] = 0.0500. pH = 14 − 1.30 = <b>12.70</b>.',{tol:.005}),
  O('Explain why barium reacts faster with water than M does.',[['Ba has a larger atom with more shells and more shielding','shell|shield|larger|further'],['so its outer electrons are lost more easily (lower ionisation energies)','easily|ionisation|less energy']],2)]},
{id:'g2-lime',title:'The limestone cycle',
 stem:`<p>Limestone is mostly CaCO₃.</p><p>Step 1: CaCO₃ → CaO + CO₂<br>Step 2: CaO + H₂O → Ca(OH)₂<br>Step 3: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O</p><p>M<sub>r</sub>: CaCO₃ 100.1, CaO 56.1, CO₂ 44.0</p>`,
 parts:[
  C('What type of reaction is step 1?',['Thermal decomposition','Neutralisation','Redox','Hydrolysis'],1,'One substance breaks down on heating.'),
  N('Calculate the mass of CaO, in kg, made from 500 kg of limestone that is 95.0% CaCO₃.',500*.95/100.1*56.1,'kg',2,'475 kg CaCO₃ × 56.1/100.1 = <b>266 kg</b>.'),
  N('Calculate the mass of CO₂ released, in kg.',475/100.1*44,'kg',1,'475 × 44.0/100.1 = <b>209 kg</b>.'),
  O('Explain, using ion sizes, why MgCO₃ decomposes at a lower temperature than CaCO₃.',[['Mg²⁺ is smaller than Ca²⁺, so it has a higher charge density','small|charge density'],['It polarises (distorts) the carbonate ion more','polari|distort'],['so the C–O bond is weakened more and breaks more easily','weak|break']],3),
  O('Farmers spread CaCO₃ on acidic soil rather than Ca(OH)₂. Suggest one reason.',[['CaCO₃ is insoluble, so it acts slowly, lasts longer and cannot make the soil too alkaline','insoluble|slow|too alkaline|last']],1)]});

/* ---------- Group 17 ---------- */
add('pu-g17',
{id:'g17-displace',title:'Displacement and oxidising power',
 stem:`<p>Aqueous halogens are added to aqueous potassium halides, then shaken with cyclohexane.</p>${TB(['','KCl(aq)','KBr(aq)','KI(aq)'],[['Cl₂(aq)','–','orange upper layer','purple upper layer'],['Br₂(aq)','no reaction','–','purple upper layer'],['I₂(aq)','no reaction','<b>?</b>','–']])}`,
 parts:[
  C('What belongs in the box marked "?"',['No reaction','Orange upper layer','Purple precipitate','Colourless upper layer'],1,'Iodine is the weakest oxidising agent here, so it cannot displace bromine. (The upper layer still turns purple, from the iodine that was added.)'),
  C('Write the ionic equation for Cl₂ with KBr.',['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂','Cl₂ + Br⁻ → Cl⁻ + Br₂','Cl⁻ + Br₂ → Cl₂ + Br⁻','Cl₂ + 2KBr → K₂Cl₂ + Br₂'],1,'Two electrons go from 2Br⁻ to Cl₂.'),
  O('Explain why the halogens become weaker oxidising agents down the group.',[['The atoms get larger, with more shells and more shielding','larg|shell|shield'],['so the nucleus attracts an extra electron less strongly','attract|gain']],2),
  C('What is oxidised when Br₂ reacts with I⁻?',['I⁻','Br₂','K⁺','Cyclohexane'],1,'I⁻ loses electrons (−1 to 0).'),
  O('Explain why cyclohexane is added.',[['Halogens are more soluble in the non-polar solvent','soluble|dissolve|non.?polar'],['so their colours are stronger and easier to tell apart','colou?r']],2)]},
{id:'g17-hx',title:'Hydrogen halides: stability and acidity',
 stem:`${TB(['','HF','HCl','HBr','HI'],[['Bond energy / kJ mol⁻¹','562','431','366','299'],['Boiling point / °C','20','−85','−67','−35']])}`,
 parts:[
  O('A red-hot wire is put into HCl and into HI. Violet fumes appear in only one. Explain which, and why.',[['HI, because its bond is the weakest','weak|299|HI'],['so it decomposes on heating to give I₂ vapour (violet) and H₂','I2|I₂|iodine|decompos']],2),
  O('Explain why the boiling point rises from HCl to HI.',[['The molecules have more electrons','electrons'],['so the London (dispersion) forces between them are stronger','london|dispersion|van der waals|intermolecular|induced']],2),
  O('Explain why HF does not fit this trend.',[['HF molecules form hydrogen bonds','hydrogen bond'],['which are stronger than the other intermolecular forces','stronger|more energy']],2),
  C('Which is the strongest acid in water?',['HI','HBr','HCl','HF'],1,'The weaker the H–X bond, the more easily H⁺ is released. HF is actually a weak acid.')]});

/* ---------- Nitrogen and sulfur ---------- */
add('pu-ns',
{id:'ns-ammonia',title:'Ammonia and its ammonium salts',
 stem:`<p>A fertiliser is labelled "ammonium sulfate, (NH₄)₂SO₄". A <b>0.500 g</b> sample is warmed with excess NaOH and the ammonia is absorbed in <b>50.0 cm³</b> of <b>0.200 mol dm⁻³</b> HCl. The HCl left over needs <b>25.6 cm³</b> of <b>0.100 mol dm⁻³</b> NaOH.</p><p>M<sub>r</sub>: (NH₄)₂SO₄ 132.1</p>`,
 parts:[
  C('Which ionic equation shows ammonia being released?',['NH₄⁺ + OH⁻ → NH₃ + H₂O','NH₃ + H⁺ → NH₄⁺','NH₄⁺ → NH₃ + H⁺','NH₄⁺ + H₂O → NH₃ + H₃O⁺'],1,'This is an acid–base reaction, and also the test for NH₄⁺ (the gas turns damp red litmus blue).'),
  N('Calculate the amount of ammonia released.',0.05*.2-.0256*.1,'mol',2,'HCl added 0.0100; left 0.00256. Ammonia = <b>7.44 × 10⁻³ mol</b>.'),
  N('Calculate the percentage purity of the fertiliser.',(0.01-.00256)/2*132.1/.5*100,'%',2,'(NH₄)₂SO₄ = 3.72 × 10⁻³ mol × 132.1 = 0.491 g. 0.491/0.500 = <b>98.3%</b>.'),
  C('What are the shape and bond angle of the ammonium ion?',['Tetrahedral, 109.5°','Trigonal pyramidal, 107°','Square planar, 90°','Trigonal planar, 120°'],1,'Four bonding pairs and no lone pair.'),
  O('Describe an environmental problem caused by using too much fertiliser.',[['Fertiliser washes into rivers and makes algae grow fast (eutrophication)','eutroph|alga'],['Plants below die, bacteria decompose them and use up the oxygen, so fish die','oxygen|bacteria']],2)]},
{id:'ns-nox',title:'Nitrogen oxides and car engines',
 stem:`<p>Nitrogen makes up most of the air, yet it reacts with oxygen only at the very high temperature inside an engine: N₂ + O₂ → 2NO.</p><p>The exhaust then passes through a catalytic converter.</p>`,
 parts:[
  O('Explain why nitrogen is so unreactive.',[['The N≡N triple bond is very strong','triple|strong bond|strong'],['The molecule is non-polar (so it does not attract other reagents)','non.?polar']],2),
  C('Which equation shows how the converter removes two pollutants at once?',['2NO + 2CO → N₂ + 2CO₂','2NO + O₂ → 2NO₂','CO₂ + N₂ → 2NO + C','NO + CO → NO₂ + C'],1,'NO is reduced and CO is oxidised.'),
  T('Give the oxidation number of nitrogen in NO₂.',['+4','4','IV','4+'],1,'2 × (−2) = −4, so N is <b>+4</b>.'),
  O('NO is a catalyst for making SO₃ from SO₂ in the atmosphere. Use two equations to show this.',[['NO + ½O₂ → NO₂ (or 2NO + O₂ → 2NO₂)','NO.*O.*NO'],['NO₂ + SO₂ → NO + SO₃, so NO is regenerated','SO|regenerat']],2),
  O('Explain how SO₃ causes acid rain and give one effect.',[['SO₃ reacts with water to form sulfuric acid','sul(f|ph)uric|H2SO4|H₂SO₄'],['It damages limestone buildings, kills fish or trees, or corrodes metal','build|limestone|fish|tree|corro|lake|soil']],2)]},
{id:'ns-smog',title:'Photochemical smog',
 stem:`<p>On sunny days in busy cities, nitrogen oxides react with unburnt hydrocarbons and oxygen to make smog, which contains peroxyacetyl nitrate (PAN).</p>`,
 parts:[
  O('State why smog is worst on sunny days.',[['Sunlight (UV) provides the energy to start the reactions','sun|light|UV']],1),
  O('State one source of the unburnt hydrocarbons.',[['Incomplete combustion or evaporation of petrol (car exhausts)','incomplete|petrol|exhaust|fuel|car']],1),
  C('What type of compound is PAN best described as?',['A toxic secondary pollutant','A harmless product of combustion','A primary pollutant from engines','A greenhouse gas that causes no health problems'],1,'It is formed in the air by reactions, not given out directly.'),
  C('Which bond breaks when NO₂ absorbs UV light, starting the chemistry?',['An N–O bond, giving NO and an O atom','The N≡N bond','A C–H bond','An O–H bond'],1,'The O atom then joins O₂ to make ozone.'),
  O('Ammonia is a weak base. Explain, in terms of its electrons, how it acts as a base.',[['The nitrogen has a lone pair','lone pair'],['which it donates to H⁺ (forming a coordinate bond in NH₄⁺)','H[+⁺]|proton|donat|coordinate|dative']],2)]});

/* ---------- Transition elements ---------- */
add('pu-trans',
{id:'tr-ligand',title:'Copper complexes: following the colours',
 stem:`<p>Aqueous ammonia is added drop by drop to blue aqueous copper(II) sulfate, until it is in excess. A pale blue precipitate <b>P</b> forms, then dissolves to a deep blue solution containing complex <b>Q</b>.</p><p>Separately, concentrated HCl turns copper(II) sulfate solution yellow-green, because complex <b>R</b> forms.</p>`,
 parts:[
  T('Give the formula of precipitate P (without water ligands).',['Cu(OH)2'],1,'Ammonia makes OH⁻ in water, which precipitates <b>Cu(OH)₂</b>.'),
  C('What is Q?',['[Cu(NH₃)₄(H₂O)₂]²⁺','[Cu(NH₃)₂(H₂O)₄]⁺','[Cu(OH)₄]²⁻','[Cu(NH₃)₆]³⁺'],1,'Four of the six water ligands are replaced.'),
  C('What are the formula and shape of R?',['[CuCl₄]²⁻, tetrahedral','[CuCl₆]⁴⁻, octahedral','[CuCl₄]²⁻, octahedral','[CuCl₂]²⁺, linear'],1,'Cl⁻ is larger than H₂O and is charged, so only four fit.'),
  O('What type of reaction forms Q and R? Explain why adding water to R turns the solution blue again.',[['Ligand exchange (substitution)','ligand'],['The reaction is reversible; adding water moves the equilibrium back towards [Cu(H₂O)₆]²⁺','equilib|revers|back|shift']],2),
  T('What is the coordination number of copper in Q?',['6','six'],1,'4 NH₃ + 2 H₂O = <b>6</b>.')]},
{id:'tr-catalyst',title:'How iron ions catalyse a reaction',
 stem:`<p>S₂O₈²⁻(aq) + 2I⁻(aq) → 2SO₄²⁻(aq) + I₂(aq)</p><p>This reaction is slow, but a little Fe²⁺(aq) or Fe³⁺(aq) speeds it up.</p>`,
 parts:[
  O('Explain why the uncatalysed reaction is slow.',[['Both reacting ions are negative','negative|same charge'],['so they repel each other and the activation energy is high','repel|activation']],2),
  C('Fe²⁺ is added. What is the first step?',['S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺','2Fe²⁺ + I₂ → 2Fe³⁺ + 2I⁻','S₂O₈²⁻ + Fe³⁺ → SO₄²⁻ + Fe²⁺','2I⁻ + Fe²⁺ → I₂ + Fe'],1,'Oppositely charged ions attract, so this step is fast.'),
  C('What is the second step?',['2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂','Fe²⁺ + 2I⁻ → Fe + I₂','2Fe²⁺ + I₂ → 2Fe³⁺ + 2I⁻','Fe³⁺ + 3I⁻ → FeI₃'],1,'Fe²⁺ is made again, so it is a true catalyst.'),
  O('Explain why Fe³⁺ works just as well as Fe²⁺.',[['The two steps can happen in either order (Fe³⁺ oxidises I⁻ first, then S₂O₈²⁻ reoxidises the Fe²⁺)','either order|order|first|step']],1),
  O('What property of transition elements makes this kind of catalysis possible?',[['They have variable (more than one stable) oxidation states','variable|oxidation state|different oxid'],['so they can accept and donate electrons easily','electron|change between']],2),
  C('What kind of catalysis is this?',['Homogeneous','Heterogeneous','Enzyme','Autocatalysis'],1,'The catalyst and reactants are all in solution, the same phase.')]},
{id:'tr-vanadium',title:'Vanadium’s four colours',
 stem:`<p>Zinc and acid reduce yellow VO₂⁺ in steps:</p>${TB(['Ion','VO₂⁺','VO²⁺','V³⁺','V²⁺'],[['Colour','yellow','blue','green','violet']])}<p>A<sub>r</sub>(V) = 50.9</p>`,
 parts:[
  T('Give the oxidation number of vanadium in VO₂⁺.',['+5','5','V','5+'],1,'V + 2(−2) = +1, so V is <b>+5</b>.'),
  T('Give the oxidation number of vanadium in VO²⁺.',['+4','4','IV','4+'],1,'V − 2 = +2, so V is <b>+4</b>.'),
  C('Give the electron configuration of V²⁺ (Z = 23).',['[Ar] 3d³','[Ar] 3d¹ 4s²','[Ar] 3d⁵','[Ar] 3d² 4s¹'],1,'V is [Ar] 3d³4s². The 4s electrons are lost first.'),
  C('Which half-equation is balanced?',['VO₂⁺ + 2H⁺ + e⁻ → VO²⁺ + H₂O','VO₂⁺ + H⁺ + 2e⁻ → VO²⁺ + OH⁻','VO₂⁺ + 2H⁺ → VO²⁺ + H₂O + e⁻','VO₂⁺ + 4H⁺ + e⁻ → V³⁺ + 2H₂O'],2,'Charge: +1 + 2 − 1 = +2 on both sides.'),
  O('Explain why the colour changes as the oxidation state changes.',[['The size of the splitting between the d orbitals (ΔE) changes','split|gap|ΔE|energy difference|d.orbital'],['so a different wavelength of visible light is absorbed, and a different colour is seen','wavelength|frequency|light|absorb']],2)]});

/* ---------- Solutions ---------- */
add('pu-solutions',
{id:'sol-raoult',title:'Raoult’s law for a mixture of two liquids',
 stem:`<p>At 60 °C the vapour pressure of pure hexane is <b>76.0 kPa</b> and that of pure heptane is <b>28.0 kPa</b>. A mixture contains <b>3.00 mol</b> of hexane and <b>1.00 mol</b> of heptane, and behaves ideally.</p>`,
 parts:[
  N('Calculate the partial vapour pressure of hexane.',.75*76,'kPa',1,'x = 0.750; 0.750 × 76.0 = <b>57.0 kPa</b>.'),
  N('Calculate the total vapour pressure.',.75*76+.25*28,'kPa',2,'Heptane: 0.250 × 28.0 = 7.0. Total = <b>64.0 kPa</b>.'),
  N('Calculate the mole fraction of hexane in the vapour.',57/64,'',1,'57.0/64.0 = <b>0.891</b>.'),
  O('Use your answer to explain how fractional distillation separates the two.',[['The vapour is richer in hexane, the more volatile liquid, than the liquid is','rich|more hexane|volatile'],['Repeated evaporation and condensation up the column makes the vapour almost pure hexane at the top','repeat|condens|column|top']],2),
  O('Explain why hexane and heptane form a nearly ideal solution.',[['They are similar non-polar molecules with similar London forces','similar'],['so the forces between unlike molecules are about the same as between like molecules','same|forces|unlike']],2),
  C('Ethanol and hexane show positive deviation from Raoult’s law. What does this mean?',['The vapour pressure is higher than Raoult’s law predicts','The vapour pressure is lower than predicted','The liquids react','The mixture has no vapour pressure'],1,'Hexane breaks up the hydrogen bonds between ethanol molecules, so molecules escape more easily.')]},
{id:'sol-osmotic',title:'Osmotic pressure and the van’t Hoff factor',
 stem:`<p>A drip for hospital patients must have the same osmotic pressure as blood, <b>7.70 × 10⁵ Pa</b> at 310 K.</p><p>Π = icRT; R = 8.31 J K⁻¹ mol⁻¹. M<sub>r</sub>: glucose 180, NaCl 58.5</p>`,
 parts:[
  N('Calculate the concentration of dissolved particles needed, in mol m⁻³.',7.7e5/(8.31*310),'mol m⁻³',2,'c = Π/RT = 7.70 × 10⁵/(8.31 × 310) = <b>299 mol m⁻³</b>.'),
  N('Calculate the mass of glucose needed for 1.00 dm³ of drip.',7.7e5/(8.31*310)/1000*180,'g',2,'0.299 mol dm⁻³ × 180 = <b>53.8 g</b>.'),
  N('Calculate the mass of NaCl needed instead. Assume it is fully dissociated.',7.7e5/(8.31*310)/2000*58.5,'g',2,'i = 2, so 0.1495 mol dm⁻³ × 58.5 = <b>8.74 g</b>. (Real saline is 9 g dm⁻³.)'),
  O('What happens to red blood cells put into pure water? Explain.',[['Water moves into the cells by osmosis','into|enter|osmosis'],['The cells swell and burst','swell|burst|haemolysis']],2),
  C('Which 0.10 mol dm⁻³ solution has the lowest freezing point?',['CaCl₂','NaCl','Glucose','Urea'],1,'CaCl₂ gives three ions per formula unit, the most particles.')]},
{id:'sol-conc',title:'Concentration units and Henry’s law',
 stem:`<p>Concentrated sulfuric acid is <b>98.0%</b> H₂SO₄ by mass and has a density of <b>1.84 g cm⁻³</b>. M<sub>r</sub>: H₂SO₄ 98.1, H₂O 18.0</p>`,
 parts:[
  N('Calculate the concentration of the acid.',1840*.98/98.1,'mol dm⁻³',2,'1 dm³ has mass 1840 g, of which 1803 g is acid. 1803/98.1 = <b>18.4 mol dm⁻³</b>.'),
  N('Calculate the volume of this acid, in cm³, needed to make 500 cm³ of 1.00 mol dm⁻³ acid.',.5/(1840*.98/98.1)*1000,'cm³',1,'0.500 mol/18.4 = <b>27.2 cm³</b>.'),
  N('Calculate the mole fraction of H₂SO₄ in the concentrated acid.',(98/98.1)/(98/98.1+2/18),'',2,'In 100 g: 0.999 mol acid and 0.111 mol water. 0.999/1.110 = <b>0.900</b>.'),
  O('Explain why the acid is added to water, and never the water to the acid.',[['Diluting it gives out a lot of heat','heat|exotherm'],['Water added to acid can boil and spit acid out','boil|spit|splash']],2),
  C('A can of fizzy drink goes flat when opened. Which idea explains it?',['Henry’s law: gas solubility falls when its partial pressure falls','Raoult’s law','Le Chatelier’s principle does not apply to gases','The CO₂ reacts with air'],1,'Opening the can lowers the pressure of CO₂ above the drink.')]});

/* ---------- p-block ---------- */
add('pu-pblock',
{id:'pb-boron',title:'Boron and aluminium: electron-deficient compounds',
 stem:`<p>BF₃ is a gas made of single molecules. AlCl₃ vapour just above 180 °C contains Al₂Cl₆ dimers.</p>`,
 parts:[
  C('What is the shape of BF₃?',['Trigonal planar','Trigonal pyramidal','Tetrahedral','T-shaped'],1,'Three bonding pairs and no lone pair: 120°.'),
  O('Explain why BF₃ is a Lewis acid.',[['Boron has only six electrons in its outer shell (an empty p orbital)','six|6|empty|incomplete|deficient'],['so it can accept a lone pair','accept']],2),
  C('What is the shape around boron in the product F₃B–NH₃?',['Tetrahedral','Trigonal planar','Octahedral','Linear'],1,'Boron now has four bonding pairs.'),
  O('Describe the bonding that holds two AlCl₃ units together in Al₂Cl₆.',[['A lone pair on a chlorine atom of one unit','lone pair'],['forms a coordinate (dative) bond to the electron-deficient aluminium of the other (two such bridges)','coordinate|dative']],2),
  O('Boric acid, H₃BO₃, is a weak acid with only one acidic proton. Explain how it acts as an acid.',[['It accepts OH⁻ from water (it is a Lewis acid)','OH|lewis|accept'],['forming [B(OH)₄]⁻ and releasing H⁺','B\\(OH\\)|H[+⁺]|H₃O|H3O']],2)]},
{id:'pb-ammonia',title:'Trends in the hydrides of Group 15',
 stem:`${TB(['Hydride','NH₃','PH₃','AsH₃','SbH₃'],[['Bond angle / °','107','94','92','91'],['Boiling point / °C','−33','−88','−62','−17'],['Bond energy M–H / kJ mol⁻¹','391','322','297','255']])}`,
 parts:[
  O('Explain why ammonia has a higher boiling point than phosphine.',[['Ammonia molecules form hydrogen bonds','hydrogen bond'],['Phosphine has only weaker London and dipole forces','weak|london|van der waals|dipole']],2),
  O('Explain why the boiling point rises from PH₃ to SbH₃.',[['More electrons in each molecule','electrons'],['so stronger London forces','london|van der waals|dispersion|intermolecular']],2),
  C('Which hydride is the least stable to heat?',['SbH₃','AsH₃','PH₃','NH₃'],1,'It has the weakest M–H bond.'),
  C('Which is the strongest base?',['NH₃','PH₃','AsH₃','SbH₃'],1,'Nitrogen is small, so its lone pair is concentrated and available to H⁺.'),
  O('Suggest why the bond angle falls sharply from NH₃ to PH₃.',[['The central atom is larger and less electronegative, so the bonding pairs lie further from it','larger|electronegativ|further'],['so they repel each other less (the bonds use almost pure p orbitals)','repel|repul|p orbital']],2)]},
{id:'pb-noble',title:'Noble gas compounds',
 stem:`<p>In 1962 Neil Bartlett made the first noble gas compound after noticing that O₂ and Xe have almost the same first ionisation energy (1175 and 1170 kJ mol⁻¹). Xenon also forms XeF₂, XeF₄ and XeF₆.</p>`,
 parts:[
  O('Bartlett knew that PtF₆ oxidises O₂ to O₂⁺. Explain how the ionisation energies led him to try xenon.',[['Xe needs almost the same energy to lose an electron as O₂','same|similar'],['so PtF₆ should be able to oxidise Xe too','oxidi|remove|electron']],2),
  C('How many electron pairs surround xenon in XeF₄?',['6 (4 bonding, 2 lone)','4 (4 bonding)','5 (4 bonding, 1 lone)','8'],1,'Xe has 8 outer electrons; 4 are used for bonds, leaving 2 lone pairs.'),
  T('State the shape of XeF₄.',['square planar','square-planar'],1,'The two lone pairs sit opposite each other: <b>square planar</b>.'),
  T('State the shape of XeF₂.',['linear'],1,'Two bonds and three lone pairs: the lone pairs lie around the middle, so the molecule is <b>linear</b>.'),
  O('Explain why xenon forms compounds with fluorine but neon does not.',[['Xe is larger, so its outer electrons are held less tightly (lower ionisation energy)','ionisation|less tightly|larger|shield'],['Fluorine is the most electronegative element (a very strong oxidising agent), or Ne has no d orbitals to use','electronegativ|oxidi|d orbital']],2)]});

/* ---------- Coordination compounds ---------- */
add('pu-coord',
{id:'coord-werner',title:'Werner’s experiment with cobalt chlorides',
 stem:`<p>Three compounds contain Co³⁺, NH₃ and Cl⁻. Excess AgNO₃(aq) is added to one mole of each.</p>${TB(['Compound','Formula','Moles of AgCl formed'],[['1','CoCl₃·6NH₃ (yellow)','3'],['2','CoCl₃·5NH₃ (purple)','2'],['3','CoCl₃·4NH₃ (green)','1']])}`,
 parts:[
  C('Write compound 2 as a coordination compound.',['[Co(NH₃)₅Cl]Cl₂','[Co(NH₃)₅]Cl₃','[Co(NH₃)₄Cl₂]Cl·NH₃','[Co(NH₃)₅Cl₂]Cl'],1,'Two chlorides are free ions, so one is bonded to cobalt.'),
  O('Explain why only some of the chlorine precipitates as AgCl.',[['Chloride outside the bracket is a free ion and reacts with Ag⁺','free|outside|ion'],['Chloride bonded to cobalt as a ligand is not released','bond|ligand|inside|coordinat']],2),
  T('What is the coordination number of cobalt in all three?',['6','six'],1,'<b>6</b> in each.'),
  T('How many ions does one formula unit of compound 1 give in water?',['4','four'],1,'[Co(NH₃)₆]³⁺ + 3Cl⁻ = <b>4</b> ions, so it conducts best.'),
  C('Compound 3 also exists in a violet form. What kind of isomers are these?',['Cis–trans (geometrical) isomers','Optical isomers only','Ionisation isomers','Linkage isomers'],1,'The two Cl ligands are opposite (trans, green) or next to each other (cis, violet).')]},
{id:'coord-cft',title:'Spin, magnetism and crystal field splitting',
 stem:`<p>[Fe(H₂O)₆]²⁺ is pale green and strongly attracted to a magnet. [Fe(CN)₆]⁴⁻ is yellow and not attracted. Both contain Fe²⁺ (3d⁶).</p><p>μ = √(n(n + 2)) BM, where n is the number of unpaired electrons.</p>`,
 parts:[
  C('How do the d electrons of [Fe(H₂O)₆]²⁺ fill the split orbitals?',['t₂g⁴ e<sub>g</sub>²','t₂g⁶ e<sub>g</sub>⁰','t₂g³ e<sub>g</sub>³','t₂g⁵ e<sub>g</sub>¹'],1,'H₂O is a weak-field ligand: the gap is small, so electrons spread out (high spin).'),
  N('Calculate the magnetic moment of [Fe(H₂O)₆]²⁺.',Math.sqrt(24),'BM',2,'Four unpaired electrons: √(4 × 6) = <b>4.90 BM</b>.'),
  C('How many unpaired electrons are in [Fe(CN)₆]⁴⁻?',['0','2','4','6'],1,'CN⁻ is strong field, so all six pair up in t₂g: low spin, diamagnetic.'),
  O('Explain why CN⁻ gives a low-spin complex but H₂O does not.',[['CN⁻ causes a larger splitting (Δ<sub>o</sub>)','larger|bigger|strong'],['Δ<sub>o</sub> is greater than the pairing energy, so electrons pair in the lower orbitals','pair']],2),
  N('In units of Δ<sub>o</sub>, what is the crystal field stabilisation energy of low-spin d⁶? (Ignore pairing energy.)',-2.4,'Δ<sub>o</sub>',1,'6 × (−0.4) = <b>−2.4 Δ<sub>o</sub></b>.')]},
{id:'coord-name',title:'Naming and isomerism',
 stem:`<p>Consider these complexes:</p><p>A: K₃[Fe(C₂O₄)₃]<br>B: [Pt(NH₃)₂Cl₂]<br>C: [Co(en)₃]Cl₃ (en = H₂NCH₂CH₂NH₂)</p>`,
 parts:[
  C('What is the IUPAC name of A?',['Potassium trioxalatoferrate(III)','Potassium trioxalatoiron(III)','Tripotassium oxalatoferrate(II)','Potassium trioxalatoferrate(II)'],1,'The complex is an anion, so the metal ends in -ate. Iron: 3 × (−2) + x = −3, x = +3.'),
  T('How many donor atoms does one oxalate ion use?',['2','two'],1,'It is bidentate: <b>2</b>.'),
  O('B has a cis and a trans form. State which one is an anti-cancer drug and how it works.',[['The cis form (cisplatin)','cis'],['It binds to DNA (to two nearby guanine bases) and stops cancer cells from copying it','DNA']],2),
  O('Explain why C shows optical isomerism.',[['It has no plane of symmetry','symmetry|chiral|propeller'],['so its mirror images cannot be superimposed','superimpos|mirror']],2),
  C('Why can B not show optical isomerism?',['It is square planar, so the plane of the molecule is a mirror plane','Platinum is too heavy','It has only four ligands and all are the same','NH₃ is a neutral ligand'],1,'The molecular plane is always a plane of symmetry here.')]});
})();
