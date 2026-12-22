/* Bondline version 1.50: deeper lessons for the physical and inorganic units: the parts students find hardest, with full reasoning.
   Same format as course-deep-1.js. Loaded before app.js. Quizzes are not touched. */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{},{T,E,N,W,M}=window.BL_DEEP_H;
const add=(id,...s)=>{(D[id]=D[id]||[]).push(...s)};

add('pu-mole',{h:'Going deeper: problems with more than one step',html:`<p>Harder mole questions are ordinary ones joined together. The trick is to find the <b>bridge</b>: the one substance whose moles you can work out and that links to what you want.</p>
 ${W('5.00 g of a mixture of Na₂CO₃ and NaHCO₃ is heated until its mass is constant at 4.38 g. Only the hydrogencarbonate decomposes: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Find the percentage of NaHCO₃ by mass.',['Mass lost = 0.62 g. This is H₂O and CO₂ together: 18.0 + 44.0 = 62.0 g for every 2 mol of NaHCO₃.','Amount of “H₂O + CO₂” pairs = 0.62 ÷ 62.0 = 0.0100 mol','NaHCO₃ = 0.0200 mol, which is 0.0200 × 84.0 = 1.68 g','1.68 ÷ 5.00 × 100 = 33.6%'])}
 ${W('10 cm³ of a gaseous hydrocarbon is burned in 80 cm³ of oxygen (an excess). After cooling to room temperature, 65 cm³ of gas remains. Shaking with NaOH leaves 35 cm³. Find the formula.',['NaOH absorbs CO₂, so CO₂ = 65 − 35 = 30 cm³. That’s 3 times the hydrocarbon, so there are 3 C atoms.','O₂ left = 35 cm³, so O₂ used = 45 cm³, or 4.5 per molecule.','C₃H<sub>y</sub> + 4.5O₂ → 3CO₂ + (y/2)H₂O. Oxygen atoms: 9 = 6 + y/2, so y = 6.','C₃H₆'])}
 <p>For gases at the same temperature and pressure, volumes are in the same ratio as moles. You never need to convert them. Water is a liquid at room temperature, so leave its volume out.</p>
 ${M(['Using the mass of the whole mixture to find moles of one part of it.','Counting water vapour as a gas after cooling.','Rounding a ratio such as 1.33 to 1. Multiply by 3 to get 4 : 3.'])}`});

add('pu-states',{h:'Going deeper: when gases stop being ideal',html:`<p>The ideal gas model makes two claims that aren’t quite true: particles take up no space, and they don’t attract each other. A graph of <b>pV/RT</b> for one mole shows how wrong they are. For an ideal gas it’s always 1.</p>
 ${T([['Below 1','moderate pressure, low temperature','attractions win: particles are pulled together, so V is smaller than expected'],['Above 1','very high pressure','the particles’ own volume matters, so V is larger than expected'],['Close to 1','low pressure or high temperature','particles are far apart or moving too fast to notice each other']],['pV/RT is…','When','Why'])}
 <p>The <b>van der Waals equation</b> corrects both problems: (p + a/V²)(V − b) = RT for one mole. <b>a</b> is large when attractions are strong (NH₃, H₂O). <b>b</b> grows with the size of the particles.</p>
 ${T([['He','0.0346','almost no attraction'],['N₂','1.37','weak London forces'],['CO₂','3.66','more electrons'],['NH₃','4.23','hydrogen bonds'],['H₂O','5.54','strong hydrogen bonds']],['Gas','a / dm⁶ bar mol⁻²','Reason'])}
 ${W('A flask holds 0.40 mol of N₂ and 0.10 mol of O₂ at a total pressure of 250 kPa. Find the partial pressure of oxygen.',['Mole fraction of O₂ = 0.10 ÷ 0.50 = 0.20','Partial pressure = 0.20 × 250 = 50 kPa'])}
 <p><b>Speeds.</b> At one temperature all gases have the same mean kinetic energy, so lighter particles move faster: speed ∝ √(T/M). Hydrogen molecules move about four times as fast as oxygen molecules, because √(32/2) = 4.</p>`});

add('pu-energy',{h:'Going deeper: choosing the right cycle',html:`<p>Every Hess’s law question gives you one of three kinds of data. Spot which, and the method follows.</p>
 ${T([['Enthalpies of formation','ΔH = Σ products − Σ reactants','elements at the bottom, arrows pointing up'],['Enthalpies of combustion','ΔH = Σ reactants − Σ products','CO₂ and H₂O at the bottom, arrows pointing down'],['Bond energies','ΔH = Σ broken − Σ made','separate gaseous atoms']],['You’re given','Use','The cycle goes through'])}
 <p>Why does the order swap? Formation arrows point <b>from</b> elements <b>to</b> compounds. Going from reactants to products, you travel backwards down one arrow and forwards up the other. Combustion arrows point the other way, so the signs swap.</p>
 ${W('Find ΔH for C₂H₄(g) + H₂(g) → C₂H₆(g) from ΔH<sub>c</sub>: C₂H₄ −1411, H₂ −286, C₂H₆ −1560 kJ mol⁻¹.',['Combustion data, so reactants − products','(−1411 − 286) − (−1560)','= −137 kJ mol⁻¹'])}
 ${W('Do the same from bond energies: C=C 612, C–C 347, H–H 436, C–H 413 kJ mol⁻¹.',['Broken: C=C and H–H = 1048','Made: C–C and 2 × C–H = 1173','ΔH = 1048 − 1173 = −125 kJ mol⁻¹'])}
 <p>The two answers differ because <b>bond energies are averages</b> over many molecules, while combustion data are measured for these exact ones. Bond energies also apply only to <b>gases</b>.</p>
 ${N('Why lab values are too small.','A spirit burner loses heat to the air and the container, and the fuel burns incompletely. Drawing a temperature–time graph and extending the cooling line back to the moment of mixing corrects for heat lost in a calorimeter.')}`});

add('pu-redox',{h:'Going deeper: balancing any redox equation',html:`<p>This method works every time, in acid or in alkali:</p>
 <ol><li>Write the two half-equations with just the species that change. Balance the atom being oxidised or reduced.</li><li>Balance O by adding H₂O.</li><li>Balance H by adding H⁺.</li><li>Balance charge by adding e⁻.</li><li>Multiply so the electrons match, add, and cancel.</li><li><b>In alkali only:</b> add one OH⁻ to both sides for every H⁺. Each pair becomes H₂O. Cancel again.</li></ol>
 ${W('Balance Cr₂O₇²⁻ + C₂H₅OH → Cr³⁺ + CH₃COOH in acid.',['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O','C₂H₅OH + H₂O → CH₃COOH + 4H⁺ + 4e⁻','Electrons: × 2 and × 3 give 12 each','2Cr₂O₇²⁻ + 28H⁺ + 3C₂H₅OH + 3H₂O → 4Cr³⁺ + 14H₂O + 3CH₃COOH + 12H⁺','2Cr₂O₇²⁻ + 16H⁺ + 3C₂H₅OH → 4Cr³⁺ + 11H₂O + 3CH₃COOH','Check the charge: −4 + 16 = +12 on the left, and 4 × 3 = +12 on the right.'])}
 ${W('Balance MnO₄⁻ + SO₃²⁻ → MnO₂ + SO₄²⁻ in alkali.',['MnO₄⁻ + 4H⁺ + 3e⁻ → MnO₂ + 2H₂O (× 2)','SO₃²⁻ + H₂O → SO₄²⁻ + 2H⁺ + 2e⁻ (× 3)','2MnO₄⁻ + 2H⁺ + 3SO₃²⁻ → 2MnO₂ + H₂O + 3SO₄²⁻','Add 2OH⁻ to both sides: 2MnO₄⁻ + H₂O + 3SO₃²⁻ → 2MnO₂ + 3SO₄²⁻ + 2OH⁻'])}
 <p><b>Disproportionation</b>: the same element is oxidised and reduced. In Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O, chlorine goes from 0 to both −1 and +1. To check for it, find an element whose oxidation number goes up <b>and</b> down.</p>
 ${M(['Checking atoms but not charge.','Leaving H⁺ in an equation for an alkaline solution.','Forgetting that O is −1 in peroxides and H is −1 in metal hydrides.'])}`});

add('pu-equil',{h:'Going deeper: equilibrium calculations with an unknown',html:`<p>When you know K and the starting amounts, let the change be <b>x</b> and build a table: initial, change, equilibrium.</p>
 ${W('1.00 mol of ethanoic acid and 1.00 mol of ethanol react: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. K<sub>c</sub> = 4.0. How much ester is there at equilibrium?',['Equilibrium amounts: acid 1.00 − x, alcohol 1.00 − x, ester x, water x','K<sub>c</sub> = x² ÷ (1.00 − x)². There are equal moles on each side, so the volume cancels.','Square root of both sides: x ÷ (1.00 − x) = 2.0','x = 0.67 mol'])}
 ${W('What if 3.00 mol of ethanol is used instead?',['4.0 = x² ÷ ((1.00 − x)(3.00 − x))','3x² − 16x + 12 = 0','x = 0.90 (the other root, 4.4, is more than the acid available)','Extra ethanol raises the yield from 67% to 90%, though K<sub>c</sub> hasn’t changed.'])}
 <p><b>Q tells you the direction.</b> Put the current concentrations into the K<sub>c</sub> expression and call the result Q. If Q &lt; K, the reaction goes forwards. If Q &gt; K, it goes backwards. If Q = K, it’s at equilibrium.</p>
 ${T([['Add a reactant','Q falls below K','shifts right','no change'],['Squeeze the gases (fewer moles on the right)','Q falls below K','shifts right','no change'],['Heat an exothermic reaction','K falls below Q','shifts left','K gets smaller'],['Add a catalyst','nothing','no shift','no change'],['Add an unreactive gas at constant volume','nothing: partial pressures are the same','no shift','no change']],['Change','What happens to Q or K','Shift','Effect on K'])}
 <p>This explains Le Chatelier’s principle. Only temperature changes K itself. Everything else changes Q, and the system moves until Q = K again.</p>`});

add('pu-kin',{h:'Going deeper: from a rate equation to a mechanism',html:`<p>The rate equation contains the particles that react <b>up to and including the slowest step</b>. The slowest step is the <b>rate-determining step</b>.</p>
 ${W('NO₂ + CO → NO + CO₂ has rate = k[NO₂]². Suggest a mechanism.',['CO isn’t in the rate equation, so it reacts after the slow step.','Two NO₂ are in it, so the slow step involves two NO₂.','Slow: 2NO₂ → NO₃ + NO','Fast: NO₃ + CO → NO₂ + CO₂','They add up to the overall equation, and NO₃ is an intermediate.'])}
 ${W('2NO + O₂ → 2NO₂ has rate = k[NO]²[O₂], but three particles hardly ever collide at once. Explain.',['Fast, reversible: 2NO ⇌ N₂O₂, so [N₂O₂] = K[NO]²','Slow: N₂O₂ + O₂ → 2NO₂, so rate = k′[N₂O₂][O₂]','Substitute: rate = k′K[NO]²[O₂], which matches.','The first step is exothermic, so K falls as it’s heated. That’s why this reaction, unusually, gets slower when it’s warmed.'])}
 ${T([['Concentration–time','straight line down','curve, constant half-life','curve, half-life gets longer'],['Rate–concentration','horizontal line','straight line through the origin','curve getting steeper'],['Units of k','mol dm⁻³ s⁻¹','s⁻¹','dm³ mol⁻¹ s⁻¹'],['Straight-line plot','[A] against t','ln[A] against t','1/[A] against t']],['','Order 0','Order 1','Order 2'])}
 ${M(['Using the balancing numbers as the orders. Orders come only from experiments.','Leaving a catalyst out of the rate equation. If it’s in the slow step, it belongs there.','Saying that a mechanism is proved. Data can rule one out, but can only support one.'])}`});

add('pu-lattice',{h:'Going deeper: why some salts dissolve and get cold',html:`<p>Dissolving an ionic solid takes two steps: pull the lattice apart (endothermic), then surround the ions with water (exothermic).</p>
 ${E('ΔH<sub>sol</sub> = −ΔH<sub>latt</sub> + ΣΔH<sub>hyd</sub> &nbsp;(lattice energy defined as the exothermic formation of the lattice)')}
 ${W('Find ΔH<sub>sol</sub> for NaCl. ΔH<sub>latt</sub> = −787; ΔH<sub>hyd</sub>: Na⁺ −406, Cl⁻ −377 kJ mol⁻¹.',['Breaking the lattice: +787','Hydrating the ions: −406 − 377 = −783','ΔH<sub>sol</sub> = +4 kJ mol⁻¹'])}
 <p>It’s slightly endothermic, yet salt dissolves easily. The ions become free to move, so entropy rises, and TΔS outweighs the small ΔH. So “endothermic” doesn’t mean “won’t happen”.</p>
 <p><b>Why do Group 2 sulfates get less soluble down the group?</b> Sulfate is large, so making the metal ion bigger hardly changes the lattice energy. The hydration enthalpy of the metal ion, however, falls a lot. ΔH<sub>sol</sub> becomes less exothermic. Hydroxide is small, so its lattice energies fall quickly instead, and Group 2 hydroxides become <b>more</b> soluble down the group.</p>
 <p><b>Theory against experiment.</b> A lattice energy calculated from perfect spheres agrees with the Born–Haber value for NaCl to within about 2%. For silver halides the gap is much bigger, because Ag⁺ polarises the halide and the bonding is partly covalent.</p>
 ${W('Above what temperature is CaCO₃ → CaO + CO₂ feasible? ΔH = +178 kJ mol⁻¹, ΔS = +161 J K⁻¹ mol⁻¹.',['Feasible when ΔG = 0: T = ΔH ÷ ΔS','178 000 ÷ 161 = 1106 K, about 830 °C','Convert kJ to J first. This is the most common slip.'])}`});

add('pu-electro',{h:'Going deeper: what a cell voltage tells you',html:`${E('ΔG° = −nFE°<sub>cell</sub> &nbsp;&nbsp; and &nbsp;&nbsp; ln K = nFE° ÷ RT')}
 <p>A positive E°<sub>cell</sub> means ΔG° is negative, so the reaction is feasible. The voltage doesn’t depend on how much there is, but ΔG° does, because of n.</p>
 ${W('Zn + Cu²⁺ → Zn²⁺ + Cu has E° = +1.10 V. Find ΔG° and K at 298 K.',['ΔG° = −2 × 96 500 × 1.10 = −212 000 J mol⁻¹ = −212 kJ mol⁻¹','ln K = 212 300 ÷ (8.31 × 298) = 85.7','K = 10³⁷: the reaction goes to completion'])}
 <p><b>The Nernst equation</b> handles concentrations that aren’t 1 mol dm⁻³. At 298 K:</p>
 ${E('E = E° + (0.059 ÷ z) log₁₀([oxidised] ÷ [reduced])')}
 ${W('Find E for Cu²⁺/Cu when [Cu²⁺] = 0.010 mol dm⁻³. E° = +0.34 V.',['E = 0.34 + (0.059 ÷ 2) × log₁₀(0.010)','= 0.34 + 0.0295 × (−2)','= +0.28 V'])}
 <p><b>Feasible isn’t the same as fast.</b> E° says nothing about activation energy. Predictions from E° can also fail when concentrations aren’t standard. MnO₂ and <b>dilute</b> HCl don’t make chlorine (E°<sub>cell</sub> = −0.13 V), but with hot <b>concentrated</b> HCl the changed concentrations make the voltage positive.</p>
 <p><b>In electrolysis</b>, two ions often compete. At the cathode, the one with the more positive E is usually reduced. At the anode, a high concentration of Cl⁻ gives chlorine, although oxygen looks slightly easier from E° alone. Oxygen forms slowly on most electrodes and needs extra voltage.</p>`});

add('pu-acidbase',{h:'Going deeper: buffers, step by step',html:`<p>A buffer holds a weak acid HA and its base A⁻ in similar, fairly large amounts. Added H⁺ is mopped up by A⁻. Added OH⁻ is mopped up by HA. The ratio [A⁻]/[HA] hardly changes, so neither does the pH.</p>
 ${E('pH = pK<sub>a</sub> + log₁₀([A⁻] ÷ [HA])')}
 ${W('A buffer has 0.100 mol of CH₃COOH and 0.100 mol of CH₃COO⁻ in 1.00 dm³ (pK<sub>a</sub> 4.76). What happens to the pH when 0.0100 mol of HCl is added?',['Before: the ratio is 1, so pH = 4.76','H⁺ turns A⁻ into HA: A⁻ = 0.090 mol, HA = 0.110 mol','pH = 4.76 + log₁₀(0.090 ÷ 0.110) = 4.67','In 1.00 dm³ of pure water the same acid would take the pH from 7.00 to 2.00.'])}
 <p><b>The halfway trick.</b> Halfway to the end point of a weak acid–strong base titration, [HA] = [A⁻], so <b>pH = pK<sub>a</sub></b>. You can read K<sub>a</sub> straight off the curve.</p>
 ${W('Find the pH at the end point when 25.0 cm³ of 0.100 mol dm⁻³ CH₃COOH is neutralised by 0.100 mol dm⁻³ NaOH.',['All the acid is now CH₃COO⁻: 2.50 × 10⁻³ mol in 50.0 cm³, so 0.0500 mol dm⁻³','K<sub>b</sub> = 1.0 × 10⁻¹⁴ ÷ 1.74 × 10⁻⁵ = 5.75 × 10⁻¹⁰','[OH⁻] = √(5.75 × 10⁻¹⁰ × 0.0500) = 5.36 × 10⁻⁶','pH = 14 − 5.27 = 8.73','So phenolphthalein works here and methyl orange doesn’t.'])}
 <p><b>Your blood</b> is buffered by CO₂ and HCO₃⁻ at pH 7.4. The ratio HCO₃⁻ : CO₂ is about 20 : 1, which looks unbalanced. It works because breathing can remove CO₂ within minutes.</p>
 ${M(['Using concentrations from before mixing. Allow for the new volume, or work in moles: the volume cancels in the ratio.','Thinking a buffer keeps the pH exactly constant. It only resists change.','Choosing a buffer whose pK<sub>a</sub> is far from the pH you want. Stay within about 1 unit.'])}`});

add('pu-period',{h:'Going deeper: explaining a trend for full marks',html:`<p>“It increases because there are more protons” earns one mark out of three. A full answer names all the things that matter and says which wins.</p>
 ${T([['1','What changes','“nuclear charge increases by one from Na to Mg”'],['2','What stays the same','“outer electrons are in the same shell, so shielding is similar”'],['3','So the attraction…','“outer electrons are attracted more strongly”'],['4','So the property…','“the atomic radius decreases”']],['Step','Say','Example'])}
 <p><b>Melting points across Period 3</b> need you to change your explanation halfway, because the <b>structure</b> changes:</p>
 ${T([['Na, Mg, Al','giant metallic','rises: more delocalised electrons and higher ion charge'],['Si','giant covalent','highest: many strong covalent bonds to break'],['P₄, S₈, Cl₂','simple molecular','low, and in the order S₈ &gt; P₄ &gt; Cl₂, following the number of electrons in the molecule'],['Ar','single atoms','lowest']],['Elements','Structure','Melting point'])}
 <p><b>Oxides across Period 3</b> go from basic (Na₂O, MgO) through amphoteric (Al₂O₃) to acidic (SiO₂, P₄O₁₀, SO₃). The bonding changes from ionic to covalent. An ionic oxide contains O²⁻, which takes H⁺ from water. A covalent one has a positive centre that water’s oxygen attacks.</p>
 ${E('P₄O₁₀ + 6H₂O → 4H₃PO₄ &nbsp;&nbsp; Al₂O₃ + 2OH⁻ + 3H₂O → 2[Al(OH)₄]⁻')}`});

add('pu-g2',{h:'Going deeper: thermal stability and polarising power',html:`<p>Group 2 carbonates and nitrates get <b>harder</b> to decompose down the group. Start with the metal ion, not the carbonate.</p>
 <ol><li>All the ions are 2+. Mg²⁺ is the smallest of the common ones, so its charge is packed into the least space: its <b>charge density</b> is highest.</li><li>A high charge density pulls the electron cloud of CO₃²⁻ towards it. This is <b>polarisation</b>.</li><li>The C–O bond nearest the metal weakens, so CO₂ leaves more easily.</li><li>Down the group the ion gets bigger, polarises less, and more heat is needed.</li></ol>
 ${T([['MgCO₃','about 350 °C'],['CaCO₃','about 840 °C'],['SrCO₃','about 1100 °C'],['BaCO₃','about 1300 °C']],['Carbonate','Decomposes at about'])}
 ${E('2Mg(NO₃)₂ → 2MgO + 4NO₂ + O₂ &nbsp;&nbsp; (brown fumes, and a gas that relights a glowing splint)')}
 <p>Group 1 carbonates are more stable still, because their ions are only 1+. Lithium is the exception. Li⁺ is so small that Li₂CO₃ and LiNO₃ behave like the magnesium compounds. This is the <b>diagonal relationship</b>.</p>
 ${W('Exam answer: explain why MgCO₃ decomposes at a lower temperature than BaCO₃.',['Mg²⁺ has a smaller ionic radius than Ba²⁺ and the same charge.','So Mg²⁺ has a higher charge density.','It polarises the CO₃²⁻ ion more and weakens a C–O bond more.','So less energy is needed to decompose MgCO₃.'])}`});

add('pu-g17',{h:'Going deeper: why halide ions react differently with sulfuric acid',html:`<p>Warm solid sodium halides with concentrated H₂SO₄ and you get three different stories. All start the same way: H₂SO₄ is an acid and pushes out HX. Then, if the halide is a strong enough <b>reducing agent</b>, it goes on to reduce the acid.</p>
 ${T([['NaCl','HCl only','steamy white fumes','no redox: Cl⁻ is too weak a reducing agent'],['NaBr','HBr, then Br₂ and SO₂','steamy fumes, brown vapour','S goes from +6 to +4'],['NaI','HI, then I₂, SO₂, S and H₂S','purple vapour, yellow solid, smell of rotten eggs','S goes from +6 down to −2']],['Solid','Products','You see','Why'])}
 ${E('8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O')}
 <p>Down the group the ions get larger. The outer electrons are further from the nucleus and better shielded, so they’re lost more easily. So reducing power increases: <b>Cl⁻ &lt; Br⁻ &lt; I⁻</b>. The halogens’ oxidising power goes the other way: Cl₂ &gt; Br₂ &gt; I₂.</p>
 <p><b>So how do you make HBr and HI?</b> Use concentrated phosphoric acid. It’s an acid but not an oxidising agent.</p>
 ${W('Silver halides look alike at first. How do you tell them apart?',['Add HNO₃ (to remove carbonate, which would also precipitate), then AgNO₃.','AgCl white, AgBr cream, AgI yellow.','AgCl dissolves in dilute NH₃. AgBr dissolves only in concentrated NH₃. AgI dissolves in neither.','The order follows K<sub>sp</sub>: the least soluble one can’t be pulled apart by ammonia.'])}`});

add('pu-ns',{h:'Going deeper: nitrogen oxides in the air, step by step',html:`<p>Nitrogen is very unreactive because N≡N takes 944 kJ mol⁻¹ to break. A car engine or a lightning strike is hot enough:</p>
 ${E('N₂ + O₂ → 2NO &nbsp;&nbsp;&nbsp; 2NO + O₂ → 2NO₂')}
 <p>Then two separate problems follow.</p>
 <p><b>Acid rain.</b> NO₂ is a <b>catalyst</b> for turning SO₂ into SO₃. It takes part and is formed again:</p>
 ${E('NO₂ + SO₂ → NO + SO₃ &nbsp;&nbsp; then &nbsp;&nbsp; NO + ½O₂ → NO₂')}
 ${E('SO₃ + H₂O → H₂SO₄')}
 <p><b>Photochemical smog.</b> In sunlight, NO₂ and unburned hydrocarbons react to form peroxyacetyl nitrate (PAN), which hurts the eyes and lungs.</p>
 <p><b>Catalytic converters</b> remove NO and CO together. This is a redox reaction: CO is oxidised and NO is reduced.</p>
 ${E('2CO + 2NO → 2CO₂ + N₂')}
 ${W('Use oxidation numbers to show this is redox.',['C in CO is +2 and in CO₂ is +4: oxidised.','N in NO is +2 and in N₂ is 0: reduced.'])}
 <p><b>The basic nature of ammonia</b> comes from the lone pair on nitrogen, which forms a dative bond to H⁺. NH₄⁺ has no lone pair, so its bond angle opens from 107° to 109.5°, and it can act only as an acid.</p>`});

add('pu-trans',{h:'Going deeper: where the colour comes from',html:`<p>In a free ion, the five d orbitals have the same energy. Ligands change that. In an octahedral complex, the two orbitals pointing <b>straight at</b> the ligands are pushed higher than the three that point between them. The gap is <b>ΔE</b>.</p>
 ${E('ΔE = hf = hc ÷ λ')}
 <p>An electron can jump the gap by absorbing light of exactly that energy. The rest of the light gets through, and you see the <b>complementary</b> colour.</p>
 ${W('[Ti(H₂O)₆]³⁺ absorbs most strongly at about 500 nm. Find the gap in kJ mol⁻¹ and predict the colour.',['ΔE = 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 500 × 10⁻⁹ = 3.98 × 10⁻¹⁹ J','× 6.02 × 10²³ = 239 kJ mol⁻¹','500 nm is green, so the solution looks purple.'])}
 <p>The size of ΔE, and so the colour, depends on:</p>
 ${T([['The ligand','[Cu(H₂O)₆]²⁺ pale blue; [Cu(NH₃)₄(H₂O)₂]²⁺ deep blue'],['The oxidation state','Fe²⁺ pale green; Fe³⁺ yellow-brown'],['The shape','[Co(H₂O)₆]²⁺ pink, octahedral; [CoCl₄]²⁻ blue, tetrahedral'],['The metal','different nuclear charge and number of d electrons']],['What changes','Example'])}
 <p><b>Why are Sc³⁺ and Zn²⁺ compounds colourless?</b> Sc³⁺ is d⁰: there’s no electron to jump. Zn²⁺ is d¹⁰: there’s no space to jump into.</p>
 <p><b>MnO₄⁻ breaks the pattern.</b> Mn(VII) is d⁰, yet it’s intensely purple. Here an electron moves from oxygen to manganese. This <b>charge transfer</b> absorbs far more strongly than a d–d jump.</p>
 ${N('Chelate effect.','Replacing six H₂O with one EDTA⁴⁻ turns 2 particles into 7. The bonds are similar in strength, so ΔH is small. The gain in entropy makes ΔG very negative.')}`});

add('pu-solutions',{h:'Going deeper: mixtures that don’t follow Raoult’s law',html:`<p>Raoult’s law says each liquid’s vapour pressure is its mole fraction times the pressure of the pure liquid. It assumes that A–B attractions are like A–A and B–B. When they aren’t:</p>
 ${T([['Positive','A–B weaker than A–A and B–B','higher than predicted','endothermic','ethanol + water, ethanol + hexane'],['Negative','A–B stronger','lower than predicted','exothermic','propanone + trichloromethane, HNO₃ + water']],['Deviation','Attractions','Vapour pressure','Mixing is','Example'])}
 <p>A large deviation gives an <b>azeotrope</b>: a mixture that boils at a fixed temperature with the <b>same composition</b> in the liquid and vapour. Distillation can’t separate it any further. Ethanol and water stop at about 95.6% ethanol by mass (78.2 °C). To go further, dry it chemically or with a molecular sieve.</p>
 ${W('At 25 °C, pure benzene has a vapour pressure of 12.7 kPa and methylbenzene 3.8 kPa. Find the vapour above a mixture with a benzene mole fraction of 0.40.',['Benzene: 0.40 × 12.7 = 5.08 kPa','Methylbenzene: 0.60 × 3.8 = 2.28 kPa','Total = 7.36 kPa','Mole fraction of benzene in the vapour = 5.08 ÷ 7.36 = 0.69','The vapour is richer in the more volatile liquid. That’s why fractional distillation works.'])}`});

add('pu-pblock',{h:'Going deeper: the inert pair effect',html:`<p>Down Groups 13 to 15, the lower oxidation state (two less than the group maximum) becomes more stable. Carbon is happiest at +4. Lead prefers +2.</p>
 <p>The pair in question is the outer <b>s²</b> pair. In heavy atoms it’s held tightly, because the filled d and f sub-shells shield it poorly. Using those electrons to form two more bonds costs energy, and the bonds that large atoms form are weak, so it doesn’t pay.</p>
 ${T([['CO reduces Fe₂O₃','C(II) is easily oxidised to C(IV)'],['Sn²⁺ reduces Fe³⁺ to Fe²⁺','Sn(II) is still a reducing agent'],['PbO₂ oxidises HCl to Cl₂','Pb(IV) is a strong oxidising agent, and wants to be Pb(II)'],['PbCl₄ decomposes to PbCl₂ + Cl₂; PbI₄ doesn’t exist','I⁻ reduces Pb(IV) at once']],['Fact','What it shows'])}
 ${E('PbO₂ + 4HCl → PbCl₂ + Cl₂ + 2H₂O')}
 ${W('Predict which is the stronger oxidising agent, Tl³⁺ or Al³⁺.',['Both are in Group 13, with a maximum state of +3.','Thallium is at the bottom, so its +1 state is more stable.','Tl³⁺ readily gains two electrons: it’s the stronger oxidising agent. E° (Tl³⁺/Tl⁺) = +1.25 V.'])}
 <p><b>Why CCl₄ doesn’t react with water but SiCl₄ does.</b> Silicon has room in its outer shell and is larger, so water can bond to it before Cl⁻ leaves. Carbon can’t hold more than eight outer electrons, and its chlorines shield it. The CCl₄ reaction is feasible but far too slow to see.</p>`});
})();
