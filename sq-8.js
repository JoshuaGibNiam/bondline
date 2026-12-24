/* Bondline version 48: more structured exam questions, part 1 (physical chemistry). Format: see sq.js. Numeric answers are written as calculations. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why:`<p>${why}</p>`},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why:`<p>${why}</p>`},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why:`<p>${why}</p>`},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why:why?`<p>${why}</p>`:''},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const add=(u,...q)=>{S[u]=(S[u]||[]).concat(q)};

/* ---------- The mole ---------- */
add('pu-mole',
{id:'mole-empirical',title:'From combustion data to a molecular formula',
 stem:`<p>Compound <b>Q</b> contains carbon, hydrogen and oxygen only. Complete combustion of <b>1.80 g</b> of Q gives <b>2.64 g</b> of CO₂ and <b>1.08 g</b> of H₂O. The molar mass of Q is 180 g mol⁻¹.</p><p>A<sub>r</sub>: H 1.0, C 12.0, O 16.0</p>`,
 parts:[
  N('Calculate the mass of carbon in the sample.',2.64*12/44,'g',1,'2.64 × 12.0/44.0 = <b>0.720 g</b>. All the carbon in Q ends up in the CO₂.'),
  N('Calculate the mass of hydrogen in the sample.',1.08*2/18,'g',1,'1.08 × 2.0/18.0 = <b>0.120 g</b>. Each H₂O holds two H atoms.'),
  N('Hence find the mass of oxygen in the sample.',1.80-0.72-0.12,'g',1,'1.80 − 0.720 − 0.120 = <b>0.960 g</b>. Oxygen is found by subtraction, because the CO₂ and H₂O also contain oxygen from the air.'),
  T('Give the empirical formula of Q.',['CH2O'],2,'C 0.720/12.0 = 0.0600; H 0.120/1.0 = 0.120; O 0.960/16.0 = 0.0600. Ratio 1 : 2 : 1, so <b>CH₂O</b>.'),
  T('Give the molecular formula of Q.',['C6H12O6'],1,'CH₂O has mass 30.0, and 180/30.0 = 6, so <b>C₆H₁₂O₆</b>.')]},
{id:'mole-limiting',title:'Limiting reagent, yield and atom economy',
 stem:`<p>Titanium is made by heating titanium(IV) chloride with magnesium in argon:</p><p>TiCl₄ + 2Mg → Ti + 2MgCl₂</p><p>In one batch, <b>38.0 kg</b> of TiCl₄ is heated with <b>12.0 kg</b> of Mg, and <b>7.90 kg</b> of titanium is collected.</p><p>A<sub>r</sub>: Mg 24.3, Cl 35.5, Ti 47.9</p>`,
 parts:[
  N('Calculate the amount, in mol, of TiCl₄ used.',38000/189.9,'mol',1,'M<sub>r</sub> = 47.9 + 4 × 35.5 = 189.9. 38 000/189.9 = <b>200 mol</b>.'),
  C('Which reactant is limiting?',['TiCl₄','Mg','Argon','Neither: they are in the exact ratio'],1,'n(Mg) = 12 000/24.3 = 494 mol. 200 mol of TiCl₄ needs only 400 mol of Mg, so Mg is in excess and <b>TiCl₄</b> runs out first.'),
  N('Calculate the percentage yield of titanium.',7900/(38000/189.9*47.9)*100,'%',2,'Maximum Ti = 200.1 × 47.9 = 9585 g. Yield = 7900/9585 × 100 = <b>82.4%</b>.'),
  N('Calculate the atom economy for making titanium.',47.9/(189.9+48.6)*100,'%',2,'Mass of wanted product ÷ mass of all reactants = 47.9/(189.9 + 2 × 24.3) × 100 = <b>20.1%</b>.'),
  O('Suggest why the reaction is done in argon and not in air.',[['Hot titanium (or magnesium) would react with oxygen or nitrogen in the air','(titanium|ti|magnesium|mg|metals?|it|they|sodium|air|oxygen|o2|nitrogen)( \\w+){0,6} (react|oxidis|burn|combin)\\w* & air|oxygen|o2|nitrogen|n2 OR react\\w*|oxidis\\w*|burn\\w*|form\\w* + air|oxygen|o2|nitrogen|n2|oxides?|nitrides? OR (not|stop|prevent|avoid)\\w* (\\w+ ){0,6}(oxidis|react|burn)\\w* + air|oxygen|o2|nitrogen'],['Argon is a noble gas, so it is unreactive','inert|unreactive|noble gas|does not react|will not react|not reactive|full outer shell']],2)]});

/* ---------- States and gases ---------- */
add('pu-states',
{id:'gas-partial',title:'A mixture of gases in a diving cylinder',
 stem:`<p>A 12.0 dm³ diving cylinder holds a mixture of <b>1.60 kg of oxygen</b> and <b>0.200 kg of helium</b> at 20 °C. Treat both as ideal gases.</p><p>R = 8.31 J K⁻¹ mol⁻¹; M<sub>r</sub>: O₂ 32.0, He 4.0</p>`,
 parts:[
  N('Calculate the total amount of gas, in mol.',1600/32+200/4,'mol',2,'O₂: 1600/32.0 = 50.0 mol. He: 200/4.0 = 50.0 mol. Total = <b>100 mol</b>.'),
  N('Calculate the total pressure in the cylinder, in Pa.',100*8.31*293/0.012,'Pa',2,'p = nRT/V = 100 × 8.31 × 293/0.0120 = <b>2.03 × 10⁷ Pa</b> (about 200 atm).'),
  N('What is the partial pressure of oxygen, in Pa?',50*8.31*293/0.012,'Pa',1,'Oxygen is half the molecules, so it gives half the pressure: <b>1.01 × 10⁷ Pa</b>.'),
  C('Both gases are at the same temperature. Which statement about their particles is correct?',['They have the same mean kinetic energy, but helium atoms move faster on average','They have the same mean speed','Oxygen has the higher mean kinetic energy because it is heavier','Helium has the higher mean kinetic energy because it is faster'],1,'Mean kinetic energy depends only on temperature. With equal ½mv², the lighter particle must be <b>faster</b>.'),
  O('Suggest why the measured pressure at this high density differs from the value you calculated.',[['The particles are close together, so their own volume is no longer negligible','volume|size|space + (of|taken up by|occupied by) (the )?(\\w+ )?(particles|molecules|atoms|gas)|negligible|significant|own|they|ignored|matters|finite|not zero OR (particles|molecules|atoms) (\\w+ ){0,3}volume'],['Intermolecular forces between the particles are no longer negligible','forces?|attract\\w*|repel\\w*|repuls\\w*|interact\\w*']],2)]},
{id:'states-structure',title:'Matching structure to physical properties',
 stem:`<p>Four solids were tested.</p>${TB(['Solid','Melting point / °C','Conducts when solid','Conducts when molten','Solubility in water'],[['A','801','no','yes','soluble'],['B','1710','no','no','insoluble'],['C','114','no','no','almost insoluble'],['D','1085','yes','yes','insoluble']])}`,
 parts:[
  C('What is the structure of A?',['Giant ionic','Giant covalent','Simple molecular','Giant metallic'],1,'High melting point, conducts only when its ions can move, and dissolves in water: <b>giant ionic</b> (A is NaCl).'),
  C('What is the structure of B?',['Giant covalent','Giant ionic','Simple molecular','Giant metallic'],1,'Very high melting point and never conducts: <b>giant covalent</b> (B is SiO₂).'),
  O('C is iodine. Explain why it has a low melting point even though the I–I bond is a covalent bond.',[['Iodine is made of simple I₂ molecules','simple (\\w+ )?(covalent|molecul)\\w*|molecules|molecular|i2'],['Only weak London (instantaneous dipole–induced dipole) forces between molecules are overcome on melting','london|intermolecular forces?|weak (forces?|attractions?) (\\w+ )?between|forces between (the )?(iodine )?molecules'],['The covalent bonds are not broken','covalent|i i|bonds? + not (\\w+ ){0,3}(brok|break|overcome|affected)\\w*|remain|stay|intact|without breaking OR only (\\w+ ){0,4}(intermolecular|london|between molecules) + brok\\w*|break\\w* OR not (the )?covalent']],3),
  O('Explain why D conducts electricity as a solid but A does not.',[['D is a metal with delocalised electrons that can move through the structure','delocalis\\w*|free (moving )?electrons|electrons (\\w+ ){0,3}(free|move|mobile|flow)|mobile electrons|sea of (\\w+ )?electrons & !(a) has delocalised'],['In solid A the ions are held in fixed positions, so there are no mobile charge carriers','ions + fixed|not (\\w+ ){0,3}(move|free|mobile|flow)|held|locked|lattice|can not move|stuck|immobile OR ions + only|unless + molten|melt\\w*|dissolv\\w*|liquid|aqueous OR no (\\w+ ){0,3}(mobile|free|delocalised|moving) (\\w+ )?(ions|electrons|charge\\w*|particles)']],2)]});

/* ---------- Energetics ---------- */
add('pu-energy',
{id:'energy-bond',title:'Bond energies and the combustion of methanol',
 stem:`<p>Methanol burns in the gas phase:</p><p>CH₃OH(g) + 1½O₂(g) → CO₂(g) + 2H₂O(g)</p>${TB(['Bond','C–H','C–O','O–H','O=O','C=O (in CO₂)'],[['Mean bond energy / kJ mol⁻¹','412','360','463','496','805']])}`,
 parts:[
  N('Calculate the total energy needed to break the bonds in the reactants.',3*412+360+463+1.5*496,'kJ mol⁻¹',2,'3(412) + 360 + 463 + 1.5(496) = <b>2803 kJ mol⁻¹</b>.',{tol:.002}),
  N('Calculate the total energy released when the product bonds form (as a positive number).',2*805+4*463,'kJ mol⁻¹',1,'2(805) + 4(463) = <b>3462 kJ mol⁻¹</b>.',{tol:.002}),
  N('Hence calculate ΔH for the reaction.',2803-3462,'kJ mol⁻¹',1,'Broken − made = 2803 − 3462 = <b>−659 kJ mol⁻¹</b>. The minus sign matters: burning is exothermic.',{tol:.005}),
  O('The data-book standard enthalpy of combustion of methanol is −726 kJ mol⁻¹. Give two reasons for the difference.',[['Mean bond energies are averages over many molecules, not the exact values in these molecules','average\\w*|mean + bond|energ\\w*|enthalp\\w*|value\\w*|not|different OR averages?|not (exact|specific)'],['Standard combustion makes liquid water and starts with liquid methanol, but this calculation uses gases','gas\\w*|liquid|states?\\b|vapour|condens\\w*|vaporis\\w* & standard|liquid|states?\\b|condens\\w*|vaporis\\w*|latent']],2),
  N('Use −726 kJ mol⁻¹ to calculate the heat released, in kJ, when 8.00 g of methanol burns. (M<sub>r</sub> = 32.0) Give a positive number.',8/32*726,'kJ',1,'n = 8.00/32.0 = 0.250 mol; 0.250 × 726 = <b>182 kJ</b>.')]},
{id:'energy-formation',title:'Using enthalpies of formation: a rocket fuel',
 stem:`<p>Hydrazine and dinitrogen tetroxide ignite as soon as they mix, so they are used in spacecraft thrusters:</p><p>2N₂H₄(l) + N₂O₄(l) → 3N₂(g) + 4H₂O(g)</p>${TB(['Substance','N₂H₄(l)','N₂O₄(l)','H₂O(g)'],[['ΔH<sub>f</sub>° / kJ mol⁻¹','+50.6','−19.6','−241.8']])}`,
 parts:[
  O('Define the term <i>standard enthalpy change of formation</i>.',[['The enthalpy change when one mole of a compound is formed','(1|one|a|per) mol(e|es)? (of )?|1 mole & !burn\\w*|combust\\w*|break\\w*|reacts with oxygen'],['from its elements in their standard states, under standard conditions','elements? + standard states?|standard conditions?|298|100 kpa|1 atm|most stable (state|form)']],2),
  C('Why is N₂(g) missing from the table?',['It is an element in its standard state, so its ΔH<sub>f</sub>° is zero','Its value is unknown','It is a product, so it is not needed','It is a spectator'],1,'Forming an element from itself is no change, so ΔH<sub>f</sub>° = <b>0</b>.'),
  N('Calculate ΔH° for the reaction as written.',4*-241.8-(2*50.6-19.6),'kJ mol⁻¹',3,'Products − reactants = 4(−241.8) − [2(+50.6) + (−19.6)] = −967.2 − 81.6 = <b>−1048.8 kJ mol⁻¹</b>.',{tol:.005}),
  O('Give two features of this reaction, other than being very exothermic, that make it useful for a thruster.',[['It makes a large amount of gas (7 mol of gas from 3 mol of liquid), which gives thrust','gas\\w*|n2 + (produc|form|mak|giv|releas|large|lot|volume|mole|thrust|expand|many|more|creat)\\w* OR (large|lots|big|high) (\\w+ ){0,3}gas\\w*'],['The reactants are liquids, so they are compact and can be pumped or stored','(reactants?|fuel|both|they|hydrazine|n2h4|n2o4|it) (\\w+ ){0,3}liquids?|liquids? + (store|pump|compact|easy|easily|dense|space|tank|transport)\\w*|easy to store|easily stored|compact'],['It starts by itself on mixing, so no ignition system is needed','ignit\\w*|spontaneous\\w*|by itself|no spark|starts? (on|when|as soon)|hypergolic|on contact|without (a )?(spark|heat\\w*|ignition)|low activation energy']],2)]});

/* ---------- Redox ---------- */
add('pu-redox',
{id:'redox-thio',title:'How much copper is in a brass key?',
 stem:`<p>A <b>1.25 g</b> piece of brass is dissolved in nitric acid, neutralised and made up to <b>250.0 cm³</b>. Excess potassium iodide is added to <b>25.0 cm³</b> portions, and the iodine released is titrated with <b>0.100 mol dm⁻³</b> sodium thiosulfate. The mean titre is <b>12.60 cm³</b>.</p><p>2Cu²⁺ + 4I⁻ → 2CuI + I₂<br>I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻</p><p>A<sub>r</sub>: Cu 63.5</p>`,
 parts:[
  T('Give the oxidation number of copper in CuI.',['+1','1','I','1+'],1,'Iodide is −1, so copper is <b>+1</b>. Cu²⁺ has been reduced.'),
  N('Calculate the amount of thiosulfate in the mean titre.',0.1*12.6e-3,'mol',1,'0.100 × 12.60/1000 = <b>1.26 × 10⁻³ mol</b>.'),
  N('Deduce the amount of Cu²⁺ in 25.0 cm³ of solution.',0.1*12.6e-3,'mol',2,'2Cu²⁺ gives 1 I₂, which needs 2 S₂O₃²⁻. So Cu²⁺ : S₂O₃²⁻ is 1 : 1, giving <b>1.26 × 10⁻³ mol</b>.'),
  N('Calculate the percentage by mass of copper in the brass.',1.26e-3*10*63.5/1.25*100,'%',2,'In 250 cm³: 0.0126 mol. Mass = 0.0126 × 63.5 = 0.800 g. 0.800/1.25 × 100 = <b>64.0%</b>.'),
  O('Name the indicator, state when it is added, and give the colour change at the end point.',[['Starch','starch'],['Added near the end point, when the iodine colour has faded to pale yellow (straw)','(near|close to|towards|before|just before|almost at|approaching) (\\w+ ){0,3}(end|end ?point|equivalence)|pale|straw|light yellow|faint yellow|faded & !at the (start|beginning)'],['Blue-black to colourless (an off-white solid of CuI remains)','(blue|black|purple|dark)( \\w+| /){0,8} (to |-> |becomes |turns |goes |disappears|fades)(\\w+ ){0,3}(colourless|white|clear|off white|disappear\\w*)?|(blue|black)( \\w+){0,5} (colourless|disappear\\w*|white) & !colourless (to|->) (blue|black|dark)']],3)]},
{id:'redox-disprop',title:'Bleach: one element, two directions',
 stem:`<p>Household bleach is made by passing chlorine into cold, dilute sodium hydroxide:</p><p>Cl₂ + 2NaOH → NaCl + NaClO + H₂O</p><p>With <b>hot, concentrated</b> sodium hydroxide, NaClO₃ forms in place of NaClO.</p>`,
 parts:[
  T('Give the oxidation number of chlorine in NaClO.',['+1','1','I','1+'],1,'Na +1 and O −2, so Cl is <b>+1</b>.'),
  T('Give the oxidation number of chlorine in NaClO₃.',['+5','5','V','5+'],1,'+1 + Cl + 3(−2) = 0, so Cl is <b>+5</b>.'),
  O('Explain why the reaction with cold sodium hydroxide is a disproportionation.',[['The same element, chlorine, is both oxidised and reduced','both (\\w+ ){0,3}(oxidis|reduc)\\w*|oxidis\\w* (and|and also|as well as|&) (\\w+ ){0,2}reduc\\w*|reduc\\w* and (\\w+ ){0,2}oxidis\\w*|simultaneous\\w* OR oxidis\\w* & reduc\\w* & same|chlorine|cl|itself|it & !(sodium|na)( [a-z]+){0,2} (oxidised|reduced)'],['Cl goes from 0 to +1 (in NaClO) and from 0 to −1 (in NaCl)','0 & raw:\\+ ?1|naclo|clo- & raw:- ?1|nacl\\b|cl- OR raw:(0|zero) ?(to|->)[^.]*\\+ ?1[^.]*(- ?1)|(0|zero) ?(to|->)[^.]*- ?1[^.]*(\\+ ?1) OR from (0|zero) to \\+1 & -1 OR zero & raw:\\+ ?1 & raw:- ?1']],2),
  C('Which is the balanced equation for the hot reaction?',['3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O','2Cl₂ + 4NaOH → 3NaCl + NaClO₃ + 2H₂O','Cl₂ + 2NaOH → NaCl + NaClO₃ + H₂O','3Cl₂ + 3NaOH → 5NaCl + NaClO₃ + 3H₂O'],2,'One Cl goes up by 5, so five Cl must each go down by 1: 5 NaCl to 1 NaClO₃, which needs 3Cl₂.'),
  O('Explain why bleach must never be mixed with an acidic toilet cleaner.',[['The acid reacts with the ClO⁻ and Cl⁻ in bleach, reversing the reaction','revers\\w*|acid|h\\+|hcl|cleaner + react\\w* + bleach|clo-|naclo|hypochlorite|chlorate|chloride|cl-|it OR (react\\w*|shift\\w*|equilibrium) + acid|h\\+|left|back\\w* OR (clo-|hocl|hclo|naclo) + (h\\+|acid|hcl) OR bleach reacts'],['Toxic chlorine gas is released','(chlorine|cl2)( \\w+)? (gas|is|would|will|which|produced|form|released|given|\\(g\\))\\w*|(toxic|poison\\w*|harmful|dangerous) (\\w+ ){0,3}(gas|chlorine|cl2|fumes)|(produc|releas|form|giv|mak|evolv|generat)\\w* (\\w+ ){0,4}(chlorine|cl2)\\b']],2)]});

/* ---------- Equilibrium ---------- */
add('pu-equil',
{id:'equil-kp',title:'K<sub>p</sub> for the dissociation of N₂O₄',
 stem:`<p>Colourless N₂O₄ dissociates to brown NO₂:</p><p>N₂O₄(g) ⇌ 2NO₂(g)  ΔH = +57 kJ mol⁻¹</p><p><b>1.00 mol</b> of N₂O₄ is sealed in a flask. At equilibrium at 333 K the total pressure is <b>150 kPa</b> and <b>0.500 mol</b> of N₂O₄ has dissociated.</p>`,
 parts:[
  N('Calculate the total amount of gas at equilibrium.',0.5+1.0,'mol',1,'N₂O₄ left 0.500; NO₂ formed 2 × 0.500 = 1.00. Total = <b>1.50 mol</b>.'),
  N('Calculate the partial pressure of NO₂.',1/1.5*150,'kPa',1,'Mole fraction 1.00/1.50 × 150 = <b>100 kPa</b>.'),
  N('Calculate K<sub>p</sub>.',100*100/50,'kPa',2,'p(N₂O₄) = 50 kPa. K<sub>p</sub> = p(NO₂)²/p(N₂O₄) = 100²/50 = <b>200 kPa</b>.'),
  C('The flask is warmed. What happens?',['The mixture gets darker and K<sub>p</sub> increases','The mixture gets paler and K<sub>p</sub> decreases','The mixture gets darker and K<sub>p</sub> stays the same','Nothing changes'],1,'The forward reaction is endothermic, so heating favours NO₂ (brown) and <b>K<sub>p</sub> rises</b>.'),
  O('The gas is squeezed into a smaller volume at constant temperature. It gets darker at once, then fades a little. Explain both observations.',[['Darker at once because the same NO₂ is squeezed into a smaller volume, so its concentration rises','(concentration|conc)\\w*|smaller (volume|space)|closer|(volume|space) (\\w+ ){0,3}(decreas|smaller|reduc|less|halv)\\w*|squeezed OR (more|same) (\\w+ ){0,3}no2 + volume & !larger volume|concentration falls'],['Then the equilibrium shifts left, to the side with fewer gas molecules, using up some NO₂','left|(fewer|less) (\\w+ ){0,3}(moles|molecules|gas|particles)|n2o4|(no2) (\\w+ ){0,4}(used|react|decreas|convert|reduc|fall)\\w* & !shift\\w* (\\w+ ){0,5}right'],['K<sub>p</sub> does not change, as the temperature is constant','kp (\\w+ ){0,3}(same|constant|unchanged|not)|k ?p not change']],2)]},
{id:'equil-partition',title:'Which way will it go? Using Q and K',
 stem:`<p>H₂(g) + I₂(g) ⇌ 2HI(g)  K<sub>c</sub> = 54.0 at 700 K</p><p>A 2.00 dm³ flask at 700 K contains <b>0.200 mol H₂</b>, <b>0.200 mol I₂</b> and <b>0.800 mol HI</b>.</p>`,
 parts:[
  N('Calculate the reaction quotient, Q<sub>c</sub>, for this mixture.',(0.4*0.4)/(0.1*0.1),'',2,'Concentrations: H₂ 0.100, I₂ 0.100, HI 0.400 mol dm⁻³. Q = 0.400²/(0.100 × 0.100) = <b>16.0</b>.'),
  C('Which way does the reaction go to reach equilibrium?',['To the right: more HI forms','To the left: HI breaks down','It is already at equilibrium','It cannot be decided without the volume'],1,'Q (16.0) is less than K (54.0), so there is not enough product yet: it moves <b>right</b>.'),
  C('Why does K<sub>c</sub> have no units here?',['There are equal numbers of concentration terms on the top and bottom','All the substances are gases','The temperature is constant','The reaction is reversible'],1,'(mol dm⁻³)² ÷ (mol dm⁻³)² cancels.'),
  N('Let x mol dm⁻³ of H₂ react. Calculate [HI] at equilibrium. (Take the square root of both sides.)',(()=>{const r=Math.sqrt(54),x=(r*0.1-0.4)/(2+r);return 0.4+2*x})(),'mol dm⁻³',3,'(0.400 + 2x)/(0.100 − x) = √54.0 = 7.35. So 0.400 + 2x = 0.735 − 7.35x, x = 0.0358. [HI] = 0.400 + 0.0716 = <b>0.472 mol dm⁻³</b>.'),
  O('State and explain the effect of adding a catalyst on the equilibrium composition.',[['No effect on the composition (or on K)','no (effect|change|difference)|not (\\w+ ){0,3}(chang|affect|effect|alter|shift|influenc)\\w*|unchanged|same (composition|position|equilibrium|amounts?|k\\w*)|(composition|position|equilibrium|k\\w*) (\\w+ ){0,3}(same|unaffected)'],['It speeds up the forward and backward reactions equally','(forward|both|reverse|backward)\\w* (\\w+ ){0,8}(equal\\w*|same|both|backward\\w*|reverse)|equal\\w* (\\w+ ){0,6}(both|forward|rates?|directions?)|both (\\w+ ){0,3}(rates?|reactions?|directions?) OR same (\\w+ ){0,3}(factor|amount|extent) + (rate|speed|fast)\\w*']],2)]});

/* ---------- Kinetics ---------- */
add('pu-kin',
{id:'kin-mech',title:'A rate equation points to a mechanism',
 stem:`<p>Iodine reacts with propanone in acid:</p><p>CH₃COCH₃ + I₂ → CH₃COCH₂I + HI</p><p>The reaction is <b>first order</b> with respect to CH₃COCH₃ and H⁺ and <b>zero order</b> with respect to I₂. With [CH₃COCH₃] = 0.800 and [H⁺] = 0.200 mol dm⁻³, the rate is <b>4.32 × 10⁻⁶ mol dm⁻³ s⁻¹</b>.</p>`,
 parts:[
  C('Which is the rate equation?',['rate = k[CH₃COCH₃][H⁺]','rate = k[CH₃COCH₃][I₂]','rate = k[CH₃COCH₃][H⁺][I₂]','rate = k[H⁺]²'],1,'Zero order means iodine does not appear.'),
  N('Calculate the rate constant.',4.32e-6/(0.8*0.2),'mol⁻¹ dm³ s⁻¹',2,'k = 4.32 × 10⁻⁶/(0.800 × 0.200) = <b>2.70 × 10⁻⁵ mol⁻¹ dm³ s⁻¹</b>.'),
  O('What does zero order in iodine tell you about the mechanism?',[['Iodine is not involved in the rate-determining (slow) step','not (\\w+ ){0,8}slow step|slow step (\\w+ ){0,6}(without|not|does not)|after (\\w+ ){0,2}slow step|not (\\w+ ){0,4}(rate|slow) OR no (iodine|i2) + slow step & !(iodine|i2) (\\w+ )?(is|takes part|appears|involved) (\\w+ )?in the slow step & !not( [a-z]+){0,5} fast step'],['It reacts in a later, fast step','fast|after (\\w+ ){0,3}(slow|step)|later|second step|subsequent|following step & !(iodine|i2) (\\w+ ){0,4}(first|before)|fast (first|reaction with)']],2),
  C('The iodine concentration is plotted against time, with the other reactants in large excess. What does the graph look like?',['A straight line sloping down','A curve with a constant half-life','A curve with an increasing half-life','A horizontal line'],1,'With zero order in I₂ the rate stays the same until the iodine is gone: a <b>straight line</b>.'),
  O('Suggest a way to follow this reaction, and say why it works.',[['Colorimetry (or titrating quenched samples with thiosulfate)','colorimet\\w*|colourimet\\w*|titrat\\w*|absorbance|spectro\\w*|thiosulfate|conductivity'],['Iodine is the only coloured substance, so the colour fades as it is used up (or thiosulfate reacts only with the iodine left)','colour(s|ed|less|ful)?\\b|brown|(iodine|i2) (\\w+ ){0,5}(left|remain|used|absorb|react)\\w*|only (\\w+ ){0,3}(iodine|i2)|fad\\w*|starch|h\\+ (\\w+ ){0,3}(produc|form)\\w*']],2)]},
{id:'kin-halflife',title:'First-order decay and half-life',
 stem:`<p>Dinitrogen pentoxide decomposes in a first-order reaction: 2N₂O₅ → 4NO₂ + O₂</p>${TB(['Time / s','0','1200','2400','3600'],[['[N₂O₅] / mol dm⁻³','0.400','0.200','0.100','0.050']])}`,
 parts:[
  O('Show that the data fit a first-order reaction.',[['The half-life is constant','half ?(life|lives) (\\w+ ){0,4}(constant|same|equal|not change|always|each time|every time)|(constant|same|equal) (\\w+ ){0,2}half ?(life|lives)|(same|constant|equal) (time|amount of time) & !half ?life (\\w+ )?(is )?not constant|half ?life (\\w+ )?(doubl|increas|decreas|chang|halv)\\w*'],['It is 1200 s each time the concentration halves (0.400 to 0.200, 0.200 to 0.100, 0.100 to 0.050)','raw:1200|20 min & !same amount every']],2),
  N('Calculate the rate constant.',Math.LN2/1200,'s⁻¹',1,'k = ln 2/t½ = 0.693/1200 = <b>5.78 × 10⁻⁴ s⁻¹</b>.'),
  N('Calculate the initial rate.',Math.LN2/1200*0.4,'mol dm⁻³ s⁻¹',1,'rate = k[N₂O₅] = 5.78 × 10⁻⁴ × 0.400 = <b>2.31 × 10⁻⁴ mol dm⁻³ s⁻¹</b>.'),
  N('Calculate [N₂O₅] after 6000 s.',0.4/32,'mol dm⁻³',2,'6000 s is five half-lives: 0.400 × (½)⁵ = <b>0.0125 mol dm⁻³</b>.'),
  C('The temperature is raised. What happens to the half-life?',['It gets shorter','It gets longer','It stays the same because the reaction is first order','It doubles'],1,'A higher temperature raises k, and t½ = ln 2/k, so it gets <b>shorter</b>. "Constant half-life" means constant at one temperature.')]});

/* ---------- Lattice, entropy, Gibbs ---------- */
add('pu-lattice',
{id:'lattice-hydration',title:'Why does ammonium nitrate dissolve if it takes in heat?',
 stem:`<p>Instant cold packs contain ammonium nitrate and water.</p><p>NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)  ΔH° = +25.7 kJ mol⁻¹, ΔS° = +108.7 J K⁻¹ mol⁻¹</p><p>M<sub>r</sub>(NH₄NO₃) = 80.0; c(water) = 4.18 J g⁻¹ K⁻¹</p>`,
 parts:[
  N('Calculate ΔG° at 298 K.',25.7-298*0.1087,'kJ mol⁻¹',2,'ΔG = 25.7 − 298 × 0.1087 = 25.7 − 32.4 = <b>−6.69 kJ mol⁻¹</b>. Change ΔS into kJ first.',{tol:.03}),
  O('Explain why the dissolving is feasible even though it is endothermic.',[['The entropy increases as the ordered solid becomes free-moving ions','up(entropy|disorder|ds|randomness) OR ds + positive OR more (disorder\\w*|random)'],['TΔS is bigger than ΔH, so ΔG is negative','(tds|t ds|t x ds) + larger|bigger|greater|outweigh\\w*|more|exceed\\w*|overcome\\w*|>|higher OR dg|gibbs|free energy + negative|less than (0|zero)|< ?0 & !dg (is )?positive']],2),
  N('Calculate the heat taken in, in kJ, when 40.0 g dissolves.',40/80*25.7,'kJ',1,'0.500 mol × 25.7 = <b>12.9 kJ</b>.'),
  N('Estimate the fall in temperature when the 40.0 g dissolves in 200 g of water. Use 200 g as the mass being cooled.',12850/(200*4.18),'K',2,'ΔT = q/mc = 12 850/(200 × 4.18) = <b>15.4 K</b>.'),
  C('Which change would make ΔG° for this process more negative?',['Raising the temperature','Lowering the temperature','Adding a catalyst','Using larger crystals'],1,'ΔS is positive, so a bigger T makes −TΔS <b>more negative</b>.')]},
{id:'lattice-compare',title:'Comparing lattice energies',
 stem:`${TB(['Compound','NaF','NaCl','MgO','AgCl'],[['Lattice energy from a Born–Haber cycle / kJ mol⁻¹','−918','−780','−3791','−905'],['Theoretical value from the ionic model / kJ mol⁻¹','−912','−770','−3795','−833']])}<p>Lattice energy here means the energy change when gaseous ions form one mole of solid.</p>`,
 parts:[
  O('Explain why the lattice energy of NaF is more exothermic than that of NaCl.',[['The fluoride ion is smaller than the chloride ion','cmp(fluoride|f-|fluorine|f|naf;chloride|cl-|chlorine|cl|nacl;size-) OR cmp(fluoride|f-|naf|fluorine;chloride|cl-|nacl|chlorine;size-;radius|radii|ionic radius) OR charge density + higher|greater|f-|fluoride & !cmp(fluoride|f-|fluorine|f|naf;chloride|cl-|chlorine|cl|nacl;size+)'],['so the ions are closer and attract more strongly','stronger|closer|shorter|more energy|greater attraction & !cmp(fluoride|f-|naf|fluorine;chloride|cl-|nacl|chlorine;str-;attract\\w*|force\\w*|bond\\w*)']],2),
  O('Explain why the lattice energy of MgO is so much more exothermic than that of NaF.',[['Mg²⁺ and O²⁻ have double the charge of Na⁺ and F⁻','charge\\w* + double\\w*|twice|higher|greater|larger|more|bigger|2\\+|2-|2 OR mg2\\+ & o2- OR double (the )?charge\\w*|doubly charged OR raw:2\\+[^.]*\\b1\\+|\\+2[^.]*\\+1 & !(mgo|mg2\\+)( [a-z]+){0,6} (lower|smaller|less) (\\w+ )?charge'],['so the electrostatic attraction is much stronger','attract\\w*|force\\w*|bond\\w*|pull + stronger|strong|greater|larger|more|increas\\w* & !weaker (attract\\w*|force)|(mgo|mg2\\+)( [a-z]+){0,12} weak\\w*']],2),
  C('For which compound does the ionic model work least well?',['AgCl','NaF','NaCl','MgO'],1,'AgCl differs by 72 kJ mol⁻¹; the others by 10 or less.'),
  O('What does that difference tell you about the bonding in this compound?',[['The bonding has some covalent character','covalent (character|nature|bond\\w*)?|not (\\w+ ){0,3}(purely|completely|fully|100%?|totally|entirely|perfectly) ionic|partial\\w* covalent & !^no covalent'],['because the anion is polarised (its electron cloud is distorted) by the cation','polaris\\w*|distort\\w*|electron (cloud|density) (\\w+ ){0,3}(pulled|shared|drawn|attracted) OR shar\\w* + electrons?']],2)]});

/* ---------- Electrochemistry ---------- */
add('pu-electro',
{id:'electro-predict',title:'Predicting reactions from electrode potentials',
 stem:`${TB(['Half-equation','E° / V'],[['Fe²⁺ + 2e⁻ ⇌ Fe','−0.44'],['I₂ + 2e⁻ ⇌ 2I⁻','+0.54'],['Fe³⁺ + e⁻ ⇌ Fe²⁺','+0.77'],['Br₂ + 2e⁻ ⇌ 2Br⁻','+1.07'],['Cl₂ + 2e⁻ ⇌ 2Cl⁻','+1.36']])}`,
 parts:[
  C('Which species in the table is the strongest oxidising agent?',['Cl₂','Fe²⁺','Cl⁻','Fe'],1,'The most positive E° has the greatest pull on electrons, so <b>Cl₂</b> is reduced most easily.'),
  N('Calculate E°<sub>cell</sub> for Fe³⁺ reacting with I⁻.',0.77-0.54,'V',1,'0.77 − 0.54 = <b>+0.23 V</b>.',{abs:.001}),
  C('Which halide ions can Fe³⁺ oxidise under standard conditions?',['I⁻ only','I⁻ and Br⁻','I⁻, Br⁻ and Cl⁻','None of them'],1,'Only I⁻ gives a positive E°<sub>cell</sub>. For Br⁻ it would be 0.77 − 1.07 = −0.30 V.'),
  O('Iron reacts with chlorine to give FeCl₃, but with iodine it gives FeI₂. Use the data to explain why.',[['Cl₂/Cl⁻ (+1.36 V) is more positive than Fe³⁺/Fe²⁺ (+0.77 V), so chlorine oxidises Fe²⁺ to Fe³⁺','cl2|chlorine|1\\.36|e cell|cl2/cl- + oxidis\\w*|more positive|stronger|1\\.36|positive|higher|greater & !chlorine is (a )?(weaker|reducing)|chlorine (can not|does not) & !(cl2|chlorine|cl2/cl-)( [^ ]+){0,5} (less positive|more negative|lower) & !(i2|iodine)( [a-z]+){0,3} stronger'],['I₂/I⁻ (+0.54 V) is less positive than +0.77 V, so iodine cannot oxidise Fe²⁺ (and Fe³⁺ would oxidise I⁻)','i2|iodine|0\\.54|iodide|i- + not (\\w+ ){0,3}oxidis\\w*|less positive|weaker|weak|lower|not (\\w+ ){0,3}(strong|enough|positive)|reduc\\w*|negative|smaller|below OR fe3\\+ + oxidis\\w* + i-|iodide & !(i2|iodine|i2/i-)( [^ ]+){0,5} (more positive|less negative|higher)']],2),
  O('A reaction has a positive E°<sub>cell</sub> but nothing is seen when the reactants are mixed. Suggest two reasons.',[['The activation energy is high, so the reaction is very slow','slow\\w*|activation energy|kinetic\\w*|rate|passivat\\w*|oxide layer'],['The conditions (concentration, temperature) are not standard','(not|non) (\\w+ ){0,3}standard OR (concentrations?|conc|temperature|pressure|conditions) + (not|different|differ|non|other|chang)\\w* OR (dilute|concentrations?|conc) + (low|too|not|different|dilute)']],2)]},
{id:'electro-aq',title:'Electrolysis of brine',
 stem:`<p>Concentrated aqueous sodium chloride is electrolysed with inert electrodes. A current of <b>5.00 A</b> is passed for <b>40.0 minutes</b>.</p><p>F = 96 500 C mol⁻¹; molar gas volume = 24.0 dm³ mol⁻¹</p>`,
 parts:[
  T('Name the gas formed at the cathode.',['hydrogen','H2'],1,'Water is reduced in preference to Na⁺, whose E° is −2.71 V: 2H₂O + 2e⁻ → H₂ + 2OH⁻. The gas is <b>hydrogen</b>.'),
  C('Which half-equation happens at the anode?',['2Cl⁻ → Cl₂ + 2e⁻','Na⁺ + e⁻ → Na','4OH⁻ → O₂ + 2H₂O + 4e⁻','Cl₂ + 2e⁻ → 2Cl⁻'],1,'The anode is where oxidation happens. In concentrated solution Cl⁻ is discharged.'),
  N('Calculate the charge passed.',5*2400,'C',1,'Q = It = 5.00 × 40.0 × 60 = <b>12 000 C</b>.'),
  N('Calculate the volume of chlorine formed, in dm³.',12000/96500/2*24,'dm³',3,'n(e⁻) = 12 000/96 500 = 0.1244 mol. 2e⁻ per Cl₂, so 0.0622 mol. × 24.0 = <b>1.49 dm³</b>.'),
  O('Explain why the solution around the cathode turns universal indicator blue or purple.',[['OH⁻ ions are produced (or H⁺ ions are removed) at the cathode','oh-|hydroxide\\w*|h\\+|hydrogen ions + (form|produc|mad|releas|left|remain|excess|remov|discharg|reduc|used|gain|higher|more|concentration|conc|build|increas|given|left behind|creat|accept)\\w* OR water|h2o + reduc\\w* & !h\\+ (\\w+ ){0,2}(build|increas|form|produc|accumul|made|releas)\\w*|acidic'],['so the solution becomes alkaline (sodium hydroxide)','alkali\\w*|naoh|sodium hydroxide|basic|ph (\\w+ ){0,3}(above 7|high|rise|increas|greater)\\w*|base & !acidic']],2),
  C('What is formed at the anode if very dilute NaCl is used?',['Mostly oxygen','Mostly hydrogen','Sodium','Only chlorine'],1,'With few Cl⁻ ions, water (or OH⁻) is oxidised instead: <b>oxygen</b>.')]});

/* ---------- Acids and bases ---------- */
add('pu-acidbase',
{id:'ab-strong',title:'Mixing a strong acid and a strong base',
 stem:`<p>K<sub>w</sub> = 1.00 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K.</p><p>Solution X is 0.0500 mol dm⁻³ HCl. Solution Y is 0.0400 mol dm⁻³ Ba(OH)₂.</p>`,
 parts:[
  N('Calculate the pH of X.',-Math.log10(.05),'',1,'pH = −log 0.0500 = <b>1.30</b>.',{tol:.008}),
  N('Calculate the pH of Y.',14+Math.log10(.08),'',2,'[OH⁻] = 2 × 0.0400 = 0.0800. [H⁺] = 10⁻¹⁴/0.0800 = 1.25 × 10⁻¹³. pH = <b>12.90</b>.',{tol:.004}),
  N('30.0 cm³ of X is mixed with 20.0 cm³ of Y. Calculate the pH of the mixture.',14+Math.log10((0.02*0.08-0.03*0.05)/0.05),'',4,'H⁺: 1.50 × 10⁻³ mol. OH⁻: 1.60 × 10⁻³ mol. Excess OH⁻ = 1.0 × 10⁻⁴ mol in 50.0 cm³ = 2.0 × 10⁻³ mol dm⁻³. pOH = 2.70, so pH = <b>11.30</b>.',{tol:.005}),
  C('At 323 K, K<sub>w</sub> is 5.48 × 10⁻¹⁴. What does this say about pure water at 323 K?',['Its pH is below 7, but it is still neutral','It is acidic','Its pH is above 7','Its pH is exactly 7'],1,'[H⁺] = √K<sub>w</sub> = 2.34 × 10⁻⁷, pH 6.63. But [H⁺] = [OH⁻], which is what <b>neutral</b> means.')]},
{id:'ab-curve',title:'Reading a titration curve',
 stem:`<p>25.0 cm³ of a weak monoprotic acid HA is titrated with <b>0.100 mol dm⁻³</b> NaOH. The equivalence point is at <b>20.0 cm³</b>, where the pH is 8.7. After <b>10.0 cm³</b> of NaOH the pH is <b>4.76</b>.</p>${TB(['Indicator','pH range'],[['Methyl orange','3.1–4.4'],['Bromothymol blue','6.0–7.6'],['Phenolphthalein','8.3–10.0']])}`,
 parts:[
  N('Calculate the concentration of HA.',0.1*20/25,'mol dm⁻³',1,'n = 0.100 × 0.0200 = 2.00 × 10⁻³ mol in 25.0 cm³: <b>0.0800 mol dm⁻³</b>.'),
  O('Explain why pH = pK<sub>a</sub> after 10.0 cm³ of NaOH.',[['Half of the acid has been neutralised','half'],['so [HA] = [A⁻], they cancel in the K<sub>a</sub> expression and K<sub>a</sub> = [H⁺]','raw:\\[?ha\\]? ?(=|equals?|is equal to) ?\\[?a-?\\]?|\\bequal\\b|\\bsame\\b|cancel|(acid|ha\\]?|ch3cooh\\]?) ?(=|equals?) ?\\[?(salt|a-|ch3coo-)|ka ?= ?\\[?h\\+|h\\+\\]? ?= ?ka|1:1|1 : 1|log ?\\(?1\\)?']],2),
  N('Calculate K<sub>a</sub> for HA.',10**-4.76,'mol dm⁻³',1,'K<sub>a</sub> = 10⁻⁴·⁷⁶ = <b>1.74 × 10⁻⁵ mol dm⁻³</b>.',{tol:.03}),
  N('Calculate the pH of HA before any NaOH is added.',-Math.log10(Math.sqrt(10**-4.76*.08)),'',2,'[H⁺] = √(1.74 × 10⁻⁵ × 0.0800) = 1.18 × 10⁻³. pH = <b>2.93</b>.',{tol:.01}),
  O('Choose the best indicator and explain your choice.',[['Phenolphthalein','phenolphthalein'],['Its colour changes within the steep part of the curve (around the equivalence pH of 8.7)','steep|vertical|equivalence|range|ph (8|9|10)|8\\.7|sharp|rapid\\w*|straight + (part|section|region|ph|range|jump|point|change|within|lies|falls|in|colour)\\w* & !methyl orange']],2),
  C('Why is the pH at equivalence above 7?',['A⁻ is a weak base and reacts with water to give OH⁻','There is excess NaOH','HA is a strong acid','NaOH is a weak base'],1,'A⁻ + H₂O ⇌ HA + OH⁻.')]});
})();
