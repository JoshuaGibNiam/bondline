/* Bondline version 47: structured exam questions, part 1 (moles, gases, energetics, lattice and Gibbs energy,
   redox, electrochemistry, equilibrium, acids and bases). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- The mole and chemical calculations ---------- */
S['pu-mole']=[
{id:'mole-antacid',title:'How much calcium carbonate is in an antacid tablet?',
 stem:`<p>A student wants to find the mass of calcium carbonate in one antacid tablet. She crushes one tablet and adds it to <b>50.0 cm³ of 1.00 mol dm⁻³ hydrochloric acid</b>, which is an excess. When the fizzing stops, she makes the mixture up to 250.0 cm³ with distilled water.</p>
 <p>She titrates 25.0 cm³ portions of this solution with 0.100 mol dm⁻³ sodium hydroxide. The mean titre is <b>21.40 cm³</b>.</p>
 <p>CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)<br>HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)</p>`,
 parts:[
  N('Calculate the amount, in mol, of NaOH in the mean titre.',0.00214,'mol',1,'<p>n = c × V = 0.100 × 21.40/1000 = <b>2.14 × 10⁻³ mol</b>. Always turn cm³ into dm³ by dividing by 1000.</p>'),
  N('Deduce the amount of HCl left over in the whole 250.0 cm³ of solution.',0.0214,'mol',1,'<p>HCl and NaOH react 1 : 1, so 25.0 cm³ held 2.14 × 10⁻³ mol HCl. The flask held ten times as much (250.0 ÷ 25.0 = 10): <b>0.0214 mol</b>.</p>'),
  N('Calculate the amount of HCl added at the start.',0.0500,'mol',1,'<p>1.00 × 50.0/1000 = <b>0.0500 mol</b>.</p>'),
  N('Hence calculate the mass of CaCO₃ in the tablet. (M<sub>r</sub> CaCO₃ = 100.1)',1.43,'g',3,'<p>HCl that reacted = 0.0500 − 0.0214 = 0.0286 mol.<br>CaCO₃ = 0.0286 ÷ 2 = 0.0143 mol (2 HCl for every CaCO₃).<br>Mass = 0.0143 × 100.1 = <b>1.43 g</b>.</p><p>This is a <i>back titration</i>: you measure what is left over, then work backwards to what reacted.</p>'),
  O('Explain why the student used a back titration rather than titrating the tablet directly with acid.',[['Calcium carbonate is insoluble (a solid), so it reacts slowly and the end point would be hard to see','insoluble|solid|slow'],['Excess acid makes sure all the carbonate reacts; the leftover acid is easy to titrate accurately','excess|all.*react|complete']],2,''),
  C('The tablet also contains a little magnesium hydroxide, which the student did not know about. What effect does this have on her calculated mass of CaCO₃?',['It is too high','It is too low','No effect','It depends on the indicator'],1,'<p>Mg(OH)₂ also uses up HCl, so less acid is left over. She assumes all the acid that reacted was used by CaCO₃, so her CaCO₃ figure is <b>too high</b>.</p>')]},
{id:'mole-hydrate',title:'Finding the water of crystallisation',
 stem:`<p>Hydrated magnesium sulfate has the formula MgSO₄·<i>x</i>H₂O. A student heats a sample in a crucible until its mass stays the same.</p>
 ${TB(['Measurement','Mass / g'],[['Empty crucible','18.62'],['Crucible + hydrated salt','23.55'],['Crucible + residue after heating to constant mass','21.03']])}`,
 parts:[
  N('Calculate the mass of water lost.',2.52,'g',1,'<p>23.55 − 21.03 = <b>2.52 g</b>.</p>'),
  N('Calculate the mass of anhydrous MgSO₄ left.',2.41,'g',1,'<p>21.03 − 18.62 = <b>2.41 g</b>.</p>'),
  N('Calculate the value of x. Give your answer as a whole number. (M<sub>r</sub>: MgSO₄ = 120.4, H₂O = 18.0)',7,'',3,'<p>n(MgSO₄) = 2.41 ÷ 120.4 = 0.0200 mol. n(H₂O) = 2.52 ÷ 18.0 = 0.140 mol.<br>Ratio 0.140 ÷ 0.0200 = 7.0, so <b>x = 7</b> (MgSO₄·7H₂O, Epsom salt).</p>',{tol:0.04}),
  O('Explain why the student heats to constant mass.',[['To make sure all the water of crystallisation has been driven off','all.*water|completely|fully'],['If some water stays, the mass lost is too small and x comes out too low','too (small|low)|low']],2,''),
  C('If the student heated too strongly and some MgSO₄ decomposed to MgO and SO₃, how would the calculated value of x change?',['x would be too high','x would be too low','x would not change','It cannot be predicted'],1,'<p>Extra mass is lost (as SO₃), which is counted as water. The "water" figure is too big and the "MgSO₄" figure too small, so <b>x is too high</b>.</p>')]}
];

/* ---------- States of matter and gases ---------- */
S['pu-states']=[
{id:'gas-mr',title:'Finding the molar mass of a volatile liquid',
 stem:`<p>A student injects 0.200 g of a volatile liquid into a gas syringe kept at 98 °C. The liquid evaporates completely and the vapour occupies <b>68.0 cm³</b> at a pressure of <b>101 kPa</b>.</p><p>pV = nRT, R = 8.31 J K⁻¹ mol⁻¹</p>`,
 parts:[
  N('Convert the temperature to kelvin and the volume to m³. Give the volume in m³.',6.80e-5,'m³',1,'<p>T = 98 + 273 = 371 K. V = 68.0 cm³ = 68.0 × 10⁻⁶ m³ = <b>6.80 × 10⁻⁵ m³</b>. (1 m³ = 10⁶ cm³.)</p>'),
  N('Calculate the amount of vapour in mol.',2.23e-3,'mol',2,'<p>n = pV/RT = (101 000 × 6.80 × 10⁻⁵) ÷ (8.31 × 371) = 6.868 ÷ 3083 = <b>2.23 × 10⁻³ mol</b>. Pressure must be in Pa, not kPa.</p>'),
  N('Calculate the relative molecular mass of the liquid.',89.8,'',1,'<p>M<sub>r</sub> = 0.200 ÷ 2.23 × 10⁻³ = <b>89.8</b> (about 90).</p>',{tol:0.03}),
  C('The liquid contains only C, H and O and its empirical formula is C₂H₅O. What is its molecular formula?',['C₄H₁₀O₂','C₂H₅O','C₃H₇O₂','C₆H₁₅O₃'],1,'<p>C₂H₅O has M = 45. 90 ÷ 45 = 2, so the molecular formula is <b>C₄H₁₀O₂</b>.</p>'),
  O('Give two reasons why the M<sub>r</sub> found this way might be slightly different from the true value.',[['The vapour is not an ideal gas: intermolecular forces / molecules have volume (especially near the boiling point)','ideal|intermolecular|volume of'],['Some liquid did not evaporate, or some vapour condensed / leaked, or the syringe sticks','not.*evaporat|condens|leak|stick|friction']],2,'')]},
{id:'gas-ideal',title:'When do real gases behave ideally?',
 stem:`<p>The kinetic theory of gases makes some assumptions about an ideal gas. The graph of pV/nRT against pressure is a flat line at 1 for an ideal gas. For real gases it is not.</p>`,
 parts:[
  O('State two assumptions of the kinetic theory for an ideal gas.',[['Molecules have negligible volume compared with the container','volume'],['There are no intermolecular forces between the molecules','no.*(force|attraction)|intermolecular'],['Collisions are perfectly elastic / molecules move randomly in straight lines','elastic|random']],2,''),
  C('Under which conditions does a real gas behave most like an ideal gas?',['High temperature and low pressure','Low temperature and high pressure','Low temperature and low pressure','High temperature and high pressure'],1,'<p>At <b>high temperature</b> the molecules move fast enough that attractions hardly matter; at <b>low pressure</b> they are far apart, so their own volume is tiny compared with the space.</p>'),
  O('Explain why ammonia deviates more from ideal behaviour than nitrogen does at the same temperature and pressure.',[['Ammonia molecules form hydrogen bonds with each other','hydrogen bond'],['so the attractions between NH₃ molecules are much stronger than the weak instantaneous dipole forces between N₂ molecules','stronger|london|van der waals|dispersion|instantaneous']],2,''),
  N('A 2.00 dm³ flask holds 0.0800 mol of nitrogen at 25 °C. Calculate the pressure in kPa, assuming ideal behaviour. (R = 8.31 J K⁻¹ mol⁻¹)',99.1,'kPa',2,'<p>p = nRT/V = 0.0800 × 8.31 × 298 ÷ (2.00 × 10⁻³) = 99 100 Pa = <b>99.1 kPa</b>.</p>')]}
];

/* ---------- Enthalpy changes and Hess’s law ---------- */
S['pu-energy']=[
{id:'en-neut',title:'Enthalpy change of neutralisation by experiment',
 stem:`<p>A student mixes <b>50.0 cm³ of 1.00 mol dm⁻³ HCl</b> with <b>50.0 cm³ of 1.10 mol dm⁻³ NaOH</b> in a polystyrene cup. The temperature rises from 21.3 °C to 27.9 °C.</p><p>Take the density of the solution as 1.00 g cm⁻³ and its specific heat capacity as 4.18 J g⁻¹ K⁻¹.</p>`,
 parts:[
  N('Calculate the heat energy released, in J.',2759,'J',2,'<p>q = mcΔT = 100.0 g × 4.18 × 6.6 = <b>2759 J</b> (about 2.76 kJ). The mass is the <i>total</i> volume of solution, 100 cm³, not just one of them.</p>'),
  C('Which reagent is limiting?',['HCl','NaOH','Neither: they are in exact proportion','Water'],1,'<p>HCl: 0.0500 mol. NaOH: 0.0550 mol. They react 1 : 1, so <b>HCl</b> runs out first.</p>'),
  N('Calculate the enthalpy change of neutralisation, in kJ mol⁻¹. Include the sign.',-55.2,'kJ mol⁻¹',2,'<p>ΔH = −2.759 kJ ÷ 0.0500 mol = <b>−55.2 kJ mol⁻¹</b>. It is negative because heat is released (exothermic).</p>'),
  O('The data book value is −57.1 kJ mol⁻¹. Suggest one reason why the experimental value is less exothermic, and one improvement.',[['Heat is lost to the surroundings / the cup / the air','heat.*lost|loss|surround'],['Use a lid, insulate the cup, or plot a cooling curve and extrapolate back to the time of mixing','lid|insulat|extrapolat|cooling curve']],2,''),
  O('Explain why the enthalpy change of neutralisation of ethanoic acid by NaOH is less exothermic than −57.1 kJ mol⁻¹.',[['Ethanoic acid is a weak acid, only partly dissociated','weak|partial'],['Some energy is used to dissociate (ionise) the acid molecules, so less is released overall','dissociat|ionis|break']],2,'')]},
{id:'en-hess',title:'Using Hess’s law with enthalpy changes of combustion',
 stem:`<p>The enthalpy change of formation of propane cannot be measured directly. It can be found from enthalpy changes of combustion.</p>${TB(['Substance','Δ<sub>c</sub>H / kJ mol⁻¹'],[['C(s, graphite)','−394'],['H₂(g)','−286'],['C₃H₈(g)','−2220']])}`,
 parts:[
  T('Write the equation for the standard enthalpy change of formation of propane, with state symbols.',['3C(s)+4H2(g)→C3H8(g)','3C(s)+4H2(g)->C3H8(g)','3C(s)+4H2(g)=C3H8(g)','/3\\s*C\\s*\\(s\\)\\s*\\+\\s*4\\s*H[2₂]\\s*\\(g\\).*C[3₃]\\s*H[8₈]\\s*\\(g\\)/'],1,'<p>3C(s) + 4H₂(g) → C₃H₈(g). Formation means one mole of the compound from its elements in their standard states.</p>'),
  O('Explain why this enthalpy change cannot be measured directly.',[['Carbon and hydrogen do not react together directly / readily under standard conditions','do not react|won.t react|not react'],['Other hydrocarbons would form as well, not just propane','other (products|hydrocarbons)|mixture']],2,''),
  N('Use Hess’s law to calculate Δ<sub>f</sub>H of propane.',-106,'kJ mol⁻¹',3,'<p>Δ<sub>f</sub>H = ΣΔ<sub>c</sub>H(reactants) − ΣΔ<sub>c</sub>H(products)<br>= [3(−394) + 4(−286)] − (−2220)<br>= (−1182 − 1144) + 2220 = <b>−106 kJ mol⁻¹</b>.</p>',{tol:0.01}),
  C('The bond enthalpy method gives a different value for this reaction. What is the main reason?',['Bond enthalpies are averages over many compounds','Bond enthalpies are measured at 0 K','Hess’s law does not apply to bond enthalpies','Bond enthalpies ignore the C–C bonds'],1,'<p>Mean bond enthalpies are <b>averages</b> taken over many different molecules, so they are not exact for any one molecule. (Also, carbon is a solid, not a gas.)</p>')]}
];

/* ---------- Lattice energy, entropy and Gibbs energy ---------- */
S['pu-lattice']=[
{id:'lat-bh',title:'Born–Haber cycle for calcium oxide',
 stem:`${TB(['Process','ΔH / kJ mol⁻¹'],[['Enthalpy change of formation of CaO(s)','−635'],['Atomisation of calcium','+178'],['First ionisation energy of calcium','+590'],['Second ionisation energy of calcium','+1145'],['Atomisation of oxygen (½O₂ → O)','+249'],['First electron affinity of oxygen','−141'],['Second electron affinity of oxygen','+798']])}`,
 parts:[
  O('Explain why the second electron affinity of oxygen is endothermic.',[['The incoming electron is added to a negative ion, O⁻','negative ion|O⁻|O-'],['so it is repelled, and energy must be put in to overcome the repulsion','repel|repulsion']],2,''),
  N('Calculate the lattice energy of calcium oxide (formation of CaO(s) from gaseous ions).',-3454,'kJ mol⁻¹',3,'<p>Δ<sub>f</sub>H = atomisations + IEs + EAs + LE<br>−635 = 178 + 590 + 1145 + 249 − 141 + 798 + LE<br>−635 = 2819 + LE, so <b>LE = −3454 kJ mol⁻¹</b>.</p>',{tol:0.005}),
  C('The lattice energy of CaO is much more exothermic than that of NaCl (−787 kJ mol⁻¹). What is the main reason?',['The ions in CaO have double the charge','The ions in CaO are much larger','CaO has a different crystal structure','Calcium is a transition metal'],1,'<p>Ca²⁺ and O²⁻ carry twice the charge of Na⁺ and Cl⁻. The attraction depends on the product of the charges (4 times bigger), and the ions are similar in size.</p>'),
  O('Predict, with a reason, whether the lattice energy of MgO is more or less exothermic than that of CaO.',[['More exothermic','more'],['Mg²⁺ is smaller than Ca²⁺ (same charge), so it is closer to O²⁻ and the attraction is stronger','smaller|closer|charge density']],2,'')]},
{id:'lat-gibbs',title:'When does limestone decompose?',
 stem:`<p>CaCO₃(s) → CaO(s) + CO₂(g)   ΔH° = +178 kJ mol⁻¹</p>${TB(['Substance','S° / J K⁻¹ mol⁻¹'],[['CaCO₃(s)','93'],['CaO(s)','40'],['CO₂(g)','214']])}`,
 parts:[
  O('Without calculating, explain why ΔS for this reaction is positive.',[['A gas is produced from a solid','gas'],['Gases have far more disorder / more ways of arranging energy, so entropy increases','disorder|random|ways|freedom']],2,''),
  N('Calculate ΔS° for the reaction, in J K⁻¹ mol⁻¹.',161,'J K⁻¹ mol⁻¹',2,'<p>ΔS° = (40 + 214) − 93 = <b>+161 J K⁻¹ mol⁻¹</b>.</p>',{tol:0.005}),
  N('Calculate ΔG° at 298 K, in kJ mol⁻¹.',130,'kJ mol⁻¹',2,'<p>ΔG = ΔH − TΔS = 178 − 298 × 0.161 = 178 − 48.0 = <b>+130 kJ mol⁻¹</b>. Change ΔS into kJ by dividing by 1000 first.</p>',{tol:0.01}),
  C('What does your answer to (c) tell you?',['The reaction is not feasible at 298 K','The reaction is fast at 298 K','The reaction is feasible at 298 K','The reaction is at equilibrium at 298 K'],1,'<p>ΔG is positive, so the reaction is <b>not feasible</b> at room temperature. Limestone does not fall apart on its own.</p>'),
  N('Calculate the lowest temperature, in K, at which the decomposition becomes feasible.',1106,'K',2,'<p>Feasible when ΔG ≤ 0, so T ≥ ΔH/ΔS = 178 000 ÷ 161 = <b>1106 K</b> (about 830 °C). Lime kilns run hotter than this.</p>',{tol:0.01})]}
];

/* ---------- Redox reactions and oxidation numbers ---------- */
S['pu-redox']=[
{id:'redox-iron',title:'Iron tablets and potassium manganate(VII)',
 stem:`<p>An iron supplement contains iron(II) sulfate. One tablet is dissolved in dilute sulfuric acid and titrated with <b>0.0200 mol dm⁻³ KMnO₄</b>. The titre is <b>18.60 cm³</b>.</p><p>MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺</p>`,
 parts:[
  T('State the oxidation number of manganese in MnO₄⁻.',['+7','7','vii','+vii'],1,'<p>Each O is −2: 4 × (−2) = −8. The ion is −1, so Mn = <b>+7</b>.</p>'),
  O('Explain, in terms of electrons and oxidation numbers, which species is oxidised in the reaction.',[['Fe²⁺ is oxidised (to Fe³⁺)','Fe'],['It loses an electron / its oxidation number rises from +2 to +3','lose|increase|rise|\\+2.*\\+3']],2,''),
  O('No indicator is needed. Explain why.',[['MnO₄⁻ is purple and Mn²⁺ is (almost) colourless','purple'],['The first drop of excess MnO₄⁻ turns the solution pale pink, which shows the end point','pink|excess']],2,''),
  N('Calculate the amount of Fe²⁺ in the tablet.',1.86e-3,'mol',2,'<p>n(MnO₄⁻) = 0.0200 × 18.60/1000 = 3.72 × 10⁻⁴ mol. Fe²⁺ = 5 × that = <b>1.86 × 10⁻³ mol</b>.</p>'),
  N('Calculate the mass of iron in the tablet, in mg. (A<sub>r</sub> Fe = 55.8)',104,'mg',1,'<p>1.86 × 10⁻³ × 55.8 = 0.1038 g = <b>104 mg</b>.</p>',{tol:0.01}),
  O('Explain why the titration is done in sulfuric acid rather than hydrochloric acid.',[['MnO₄⁻ would oxidise Cl⁻ ions (to chlorine)','oxidis.*Cl|chlorine|chloride'],['so more MnO₄⁻ is used and the titre / iron content is too high','too high|more.*used|larger']],2,'')]},
{id:'redox-balance',title:'Balancing a redox equation from half-equations',
 stem:`<p>Acidified potassium dichromate(VI) oxidises ethanol to ethanoic acid. The orange solution turns green.</p>`,
 parts:[
  C('Which half-equation shows the reduction of dichromate(VI)?',['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O','Cr₂O₇²⁻ + 7H⁺ + 3e⁻ → 2Cr³⁺ + 7H₂O','Cr₂O₇²⁻ + 14H⁺ → 2Cr³⁺ + 7H₂O + 6e⁻','CrO₄²⁻ + 8H⁺ + 3e⁻ → Cr³⁺ + 4H₂O'],1,'<p>Cr goes from +6 to +3: 3 electrons per Cr, 6 for two. Balance O with 7 H₂O and H with 14 H⁺. Charges: left 14 − 2 − 6 = +6, right 2 × 3 = +6. ✓</p>'),
  T('Complete the oxidation half-equation: CH₃CH₂OH + H₂O → CH₃COOH + __H⁺ + __e⁻. Give the number of electrons.',['4','4e','4e-','4e⁻'],1,'<p>CH₃CH₂OH + H₂O → CH₃COOH + 4H⁺ + 4e⁻. Carbon goes from −1 to +3 overall for that carbon: four electrons.</p>'),
  O('Combine the half-equations into a full equation. Show how you made the electrons cancel.',[['Multiply the dichromate equation by 2 and the ethanol equation by 3 (12 electrons each)','12|×\\s*2|x\\s*2|times'],['2Cr₂O₇²⁻ + 16H⁺ + 3CH₃CH₂OH → 4Cr³⁺ + 11H₂O + 3CH₃COOH','16\\s*H|11\\s*H'],['H⁺ and H₂O cancelled from both sides','cancel']],3,'<p>2Cr₂O₇²⁻ + 28H⁺ + 12e⁻ → 4Cr³⁺ + 14H₂O<br>3CH₃CH₂OH + 3H₂O → 3CH₃COOH + 12H⁺ + 12e⁻<br>Add and cancel: 2Cr₂O₇²⁻ + 16H⁺ + 3CH₃CH₂OH → 4Cr³⁺ + 11H₂O + 3CH₃COOH.</p>'),
  N('In a breath test, 2.40 × 10⁻⁵ mol of Cr₂O₇²⁻ is reduced. What mass of ethanol, in mg, was in the breath sample? (M<sub>r</sub> = 46.0)',1.66,'mg',2,'<p>Ratio 2 Cr₂O₇²⁻ : 3 ethanol. Ethanol = 2.40 × 10⁻⁵ × 3/2 = 3.60 × 10⁻⁵ mol. Mass = 3.60 × 10⁻⁵ × 46.0 = 1.66 × 10⁻³ g = <b>1.66 mg</b>.</p>')]}
];

/* ---------- Electrochemistry ---------- */
S['pu-electro']=[
{id:'el-cell',title:'Building a zinc–copper cell',
 stem:`${TB(['Half-cell','E° / V'],[['Zn²⁺(aq) + 2e⁻ ⇌ Zn(s)','−0.76'],['Cu²⁺(aq) + 2e⁻ ⇌ Cu(s)','+0.34'],['Ag⁺(aq) + e⁻ ⇌ Ag(s)','+0.80']])}<p>A student connects a Zn²⁺/Zn half-cell to a Cu²⁺/Cu half-cell with a salt bridge and a high-resistance voltmeter.</p>`,
 parts:[
  N('Calculate the standard cell potential.',1.10,'V',1,'<p>E°cell = E°(positive) − E°(negative) = 0.34 − (−0.76) = <b>+1.10 V</b>.</p>',{tol:0.005}),
  C('Which electrode is the negative electrode, and in which direction do electrons flow in the wire?',['Zinc; from zinc to copper','Copper; from copper to zinc','Zinc; from copper to zinc','Copper; from zinc to copper'],1,'<p>Zinc has the more negative E°, so it is oxidised (Zn → Zn²⁺ + 2e⁻) and gives electrons to the wire. They flow <b>from zinc to copper</b>.</p>'),
  O('State what the salt bridge is made of and explain its purpose.',[['Filter paper soaked in saturated KNO₃ (or another unreactive salt)','KNO|potassium nitrate|salt'],['It completes the circuit by letting ions move between the half-cells / keeps the solutions neutral, without mixing them','ions|complete|circuit|charge']],2,''),
  O('The concentration of Cu²⁺ is lowered to 0.010 mol dm⁻³. Explain what happens to the electrode potential of the copper half-cell and to the cell voltage.',[['Equilibrium Cu²⁺ + 2e⁻ ⇌ Cu shifts left (fewer Cu²⁺ to accept electrons)','left|shift'],['The copper electrode potential becomes less positive','less positive|more negative|decrease'],['so the cell voltage falls below 1.10 V','falls|decrease|smaller|lower']],3,''),
  N('Use the Nernst equation, E = E° + (0.059/2) log[Cu²⁺], to calculate the new copper electrode potential.',0.281,'V',2,'<p>E = 0.34 + 0.0295 × log(0.010) = 0.34 + 0.0295 × (−2) = <b>+0.281 V</b>.</p>',{tol:0.01,only:'asijn'})]},
{id:'el-faraday',title:'Electroplating with silver',
 stem:`<p>A spoon is silver-plated by electrolysis of aqueous silver nitrate, using a current of <b>0.500 A for 40.0 minutes</b>.</p><p>F = 96 500 C mol⁻¹, A<sub>r</sub> Ag = 107.9</p>`,
 parts:[
  C('Which electrode should the spoon be?',['The cathode','The anode','Either','Neither: it sits in the solution'],1,'<p>Silver is deposited by reduction, Ag⁺ + e⁻ → Ag, which happens at the <b>cathode</b> (negative electrode).</p>'),
  N('Calculate the charge passed, in coulombs.',1200,'C',1,'<p>Q = It = 0.500 × 40.0 × 60 = <b>1200 C</b>.</p>'),
  N('Calculate the mass of silver deposited, in g.',1.34,'g',2,'<p>n(e⁻) = 1200 ÷ 96 500 = 0.01244 mol = n(Ag). Mass = 0.01244 × 107.9 = <b>1.34 g</b>.</p>'),
  N('The same charge passes through aqueous copper(II) sulfate. What mass of copper is deposited? (A<sub>r</sub> Cu = 63.5)',0.395,'g',2,'<p>Cu²⁺ + 2e⁻ → Cu needs two electrons per atom. n(Cu) = 0.01244 ÷ 2 = 0.00622 mol; mass = <b>0.395 g</b>.</p>'),
  O('Suggest what the anode should be made of when silver plating, and why.',[['Silver (pure silver)','silver'],['It dissolves (Ag → Ag⁺ + e⁻), replacing the Ag⁺ ions taken out at the cathode, so the concentration stays the same','dissolve|replace|replenish|same concentration']],2,'')]}
];

/* ---------- Chemical equilibrium ---------- */
S['pu-equil']=[
{id:'eq-ester',title:'Equilibrium in an esterification',
 stem:`<p>1.00 mol ethanoic acid and 1.00 mol ethanol are mixed with a few drops of concentrated sulfuric acid and left at a constant temperature until equilibrium is reached. Titration shows that 0.333 mol of ethanoic acid remains.</p><p>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</p>`,
 parts:[
  N('Deduce the amount of ethyl ethanoate at equilibrium.',0.667,'mol',1,'<p>1.00 − 0.333 = <b>0.667 mol</b> of acid reacted, giving 0.667 mol ester (and 0.667 mol water).</p>'),
  N('Calculate K<sub>c</sub> for the reaction.',4.01,'',3,'<p>K<sub>c</sub> = (0.667 × 0.667) ÷ (0.333 × 0.333) = <b>4.0</b>. The volume cancels because there are equal numbers of moles on each side, so you can use moles directly.</p>',{tol:0.03}),
  O('State the role of the concentrated sulfuric acid and whether it changes the value of K<sub>c</sub>.',[['It is a catalyst','catalyst'],['It does not change K<sub>c</sub>; it speeds up forward and backward reactions equally, so equilibrium is reached faster','not change|no effect|same|unchanged']],2,''),
  N('In a new experiment, 2.00 mol ethanoic acid is mixed with 1.00 mol ethanol. Using K<sub>c</sub> = 4.0, how much ester is present at equilibrium? (Solve x² ÷ [(2 − x)(1 − x)] = 4.)',0.845,'mol',3,'<p>x² = 4(2 − 3x + x²) → 3x² − 12x + 8 = 0 → x = [12 − √(144 − 96)] ÷ 6 = (12 − 6.93) ÷ 6 = <b>0.845 mol</b>. (The other root, 3.15, is more than the ethanol available.)</p>',{tol:0.02}),
  O('Explain how the answer to (d) shows Le Chatelier’s principle.',[['Adding more ethanoic acid (a reactant) shifts the equilibrium to the right','right|forward'],['More ester forms (0.845 instead of 0.667 mol) / a larger fraction of the ethanol is converted','more|larger|greater']],2,'')]},
{id:'eq-haber',title:'Conditions in the Haber process',
 stem:`<p>N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = −92 kJ mol⁻¹</p><p>Industrial conditions are about 200 atm, 450 °C and an iron catalyst. About 15% of the gases are converted on each pass.</p>`,
 parts:[
  O('Explain why a high pressure increases the yield of ammonia.',[['There are fewer moles of gas on the right (2) than the left (4)','fewer|4.*2|moles of gas'],['Increasing pressure shifts the equilibrium to the side with fewer gas molecules, to the right','right|reduce.*pressure|oppose']],2,''),
  O('A lower temperature would give a higher equilibrium yield. Explain why 450 °C is used instead.',[['The forward reaction is exothermic, so low temperature favours ammonia','exothermic'],['but at low temperature the rate is too slow','slow|rate'],['450 °C is a compromise between a reasonable yield and a fast rate','compromise']],3,''),
  C('Write the expression for K<sub>p</sub>.',['p(NH₃)² ÷ [p(N₂) × p(H₂)³]','p(N₂) × p(H₂)³ ÷ p(NH₃)²','2p(NH₃) ÷ [p(N₂) + 3p(H₂)]','p(NH₃) ÷ [p(N₂) × p(H₂)]'],1,'<p>Products over reactants, each raised to the power of its coefficient.</p>'),
  N('At equilibrium the partial pressures are N₂ 40 atm, H₂ 120 atm, NH₃ 40 atm. Calculate K<sub>p</sub> and give its value in atm⁻².',2.31e-5,'atm⁻²',2,'<p>K<sub>p</sub> = 40² ÷ (40 × 120³) = 1600 ÷ (40 × 1 728 000) = <b>2.31 × 10⁻⁵ atm⁻²</b>.</p>'),
  O('Only about 15% conversion happens per pass. Explain how the plant still gets a high overall conversion.',[['Ammonia is removed by cooling / condensing it to a liquid','condens|cool|liquef|remove'],['The unreacted nitrogen and hydrogen are recycled back through the reactor','recycl']],2,'')]}
];

/* ---------- Acids, bases, buffers and solubility ---------- */
S['pu-acidbase']=[
{id:'ab-weak',title:'pH of a weak acid and its buffer',
 stem:`<p>Ethanoic acid is a weak acid. K<sub>a</sub> = 1.74 × 10⁻⁵ mol dm⁻³ at 298 K.</p>`,
 parts:[
  O('Explain what is meant by a weak acid.',[['It only partly dissociates (ionises) in water','partial|partly|slightly'],['CH₃COOH ⇌ CH₃COO⁻ + H⁺, with the equilibrium well to the left','equilibrium|⇌|left']],2,''),
  N('Calculate the pH of 0.100 mol dm⁻³ ethanoic acid.',2.88,'',2,'<p>[H⁺] = √(K<sub>a</sub> × c) = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³ mol dm⁻³. pH = −log(1.32 × 10⁻³) = <b>2.88</b>. This assumes [HA] stays ≈ 0.100, because so little dissociates.</p>',{abs:0.02,tol:0}),
  N('A buffer is made by mixing 0.100 mol ethanoic acid with 0.0500 mol sodium ethanoate in 1.00 dm³. Calculate its pH.',4.46,'',2,'<p>[H⁺] = K<sub>a</sub> × [HA]/[A⁻] = 1.74 × 10⁻⁵ × 0.100/0.0500 = 3.48 × 10⁻⁵. pH = <b>4.46</b>.</p>',{abs:0.02,tol:0}),
  O('Explain how this buffer resists a change in pH when a small amount of hydrochloric acid is added. Include an equation.',[['The added H⁺ reacts with ethanoate ions: CH₃COO⁻ + H⁺ → CH₃COOH','CH3COO|ethanoate.*H|A⁻|A-'],['There is a large reservoir of ethanoate, so [H⁺] (and the pH) hardly change','large|reservoir|hardly|little']],2,''),
  N('0.0100 mol of HCl is added to the buffer in (c). Calculate the new pH.',4.32,'',2,'<p>Ethanoate falls to 0.0400 mol and the acid rises to 0.110 mol. [H⁺] = 1.74 × 10⁻⁵ × 0.110/0.0400 = 4.79 × 10⁻⁵, pH = <b>4.32</b>. A drop of only 0.14, whereas 0.0100 mol HCl in pure water would give pH 2.</p>',{abs:0.03,tol:0})]},
{id:'ab-ksp',title:'Solubility product of calcium hydroxide',
 stem:`<p>A saturated solution of calcium hydroxide is filtered. 25.0 cm³ of the filtrate needs <b>11.80 cm³ of 0.0500 mol dm⁻³ HCl</b> to neutralise it.</p><p>Ca(OH)₂(s) ⇌ Ca²⁺(aq) + 2OH⁻(aq)</p>`,
 parts:[
  T('Write the expression for K<sub>sp</sub> of calcium hydroxide.',['[Ca2+][OH-]2','/\\[Ca.*\\]\\s*\\[OH.*\\]\\s*(\\^?\\s*2|²)/'],1,'<p>K<sub>sp</sub> = [Ca²⁺][OH⁻]². The solid does not appear.</p>'),
  N('Calculate [OH⁻] in the saturated solution.',0.0236,'mol dm⁻³',2,'<p>n(HCl) = 0.0500 × 11.80/1000 = 5.90 × 10⁻⁴ mol = n(OH⁻) in 25.0 cm³. [OH⁻] = 5.90 × 10⁻⁴ ÷ 0.0250 = <b>0.0236 mol dm⁻³</b>.</p>'),
  N('Calculate K<sub>sp</sub>, in mol³ dm⁻⁹.',6.57e-6,'mol³ dm⁻⁹',2,'<p>[Ca²⁺] = ½[OH⁻] = 0.0118. K<sub>sp</sub> = 0.0118 × 0.0236² = <b>6.57 × 10⁻⁶ mol³ dm⁻⁹</b>.</p>',{tol:0.03}),
  O('Calcium chloride solution is added to some saturated calcium hydroxide solution. Explain what you would see.',[['A white precipitate (of Ca(OH)₂) forms','precipitat|white|cloud'],['Adding Ca²⁺ raises [Ca²⁺][OH⁻]² above K<sub>sp</sub> (common ion effect), so solid comes out','common ion|exceed|above|greater than']],2,'')]}
];
})();
