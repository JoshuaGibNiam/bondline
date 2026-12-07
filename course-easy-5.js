/* Bondline version 47: plain-words introductions and check-yourself questions, part 5
   (amines, amino acids, polymers, synthesis, spectroscopy, purification, biomolecules, named reactions, AP units 3–9). */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{};
const big=(body,an,keys)=>`<div class="co-big">${body}${an?`<div class="co-analogy"><span>${an}</span></div>`:''}<ul class="co-keys"><span class="co-keys-h">Key ideas</span>${keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
const chk=list=>list.map(([q,a])=>`<details class="co-chk"><summary>${q}</summary><div>${a}</div></details>`).join('');
const add=(id,intro,checks)=>{(D[id]=D[id]||[]).push({h:'The big idea, in plain words',first:true,html:intro},{h:'Check your understanding',html:`<p>Answer each one in your head (or on paper) before you open it.</p>${chk(checks)}`})};

add('pu-amine',big(`<p>Amines are like ammonia with one or more hydrogens swapped for carbon groups. The nitrogen keeps its <b>lone pair</b>, and that lone pair is the key to everything they do: it lets amines act as <b>bases</b> (accepting H⁺) and as <b>nucleophiles</b> (attacking δ+ carbons).</p>
 <p>How basic an amine is depends on how available that lone pair is. Alkyl groups push electrons towards nitrogen, so ethylamine is a <b>stronger</b> base than ammonia. In phenylamine, the lone pair spreads into the benzene ring, so it is a much <b>weaker</b> base.</p>
 <p>Phenylamine is made by reducing nitrobenzene with tin and concentrated HCl. Below 10 °C it reacts with nitrous acid to give a <b>diazonium salt</b>, which couples with phenol to make brightly coloured <b>azo dyes</b>. Nitriles (–C≡N) can be reduced to amines or hydrolysed to carboxylic acids.</p>`,
 `An amine’s lone pair is like a free hand: the freer the hand (alkyl amines), the more readily it grabs a proton; if the hand is busy holding the benzene ring (phenylamine), it grabs much less.`,
 ['The N lone pair makes amines bases and nucleophiles.','Basicity: alkylamines > ammonia > phenylamine.','Nitrobenzene + Sn/conc. HCl → phenylamine.','Diazonium salt (below 10 °C) + phenol → azo dye.']),
 [['Write the equation for ethylamine with HCl.','C₂H₅NH₂ + HCl → C₂H₅NH₃⁺Cl⁻ (ethylammonium chloride).'],
  ['Why is ammonia a weaker base than methylamine?','The methyl group pushes electron density onto N, making its lone pair more available.'],
  ['Why must diazotisation be kept below 10 °C?','The diazonium salt decomposes (releasing N₂) at higher temperatures.'],
  ['What forms when propanenitrile is reduced with LiAlH₄?','Propylamine (propan-1-amine).']]);

add('pu-amino',big(`<p>Amino acids have an <b>amine group</b> and a <b>carboxylic acid group</b> on the same carbon, plus a side chain (R group) that is different for each of the 20 amino acids in proteins. Because they have both an acid and a base, they react with themselves: in the solid, and in water near neutral pH, they exist as <b>zwitterions</b>, ⁺H₃N–CHR–COO⁻. That is why they are high-melting solids.</p>
 <p>The pH at which an amino acid has no overall charge is its <b>isoelectric point</b>. Below it, the amino acid is positive; above it, negative. This is used to separate amino acids by <b>electrophoresis</b>.</p>
 <p>Amino acids join by <b>condensation</b>: the –COOH of one reacts with the –NH₂ of the next, forming a <b>peptide (amide) bond</b> and losing water. Long chains are proteins, whose shape (primary, secondary, tertiary and quaternary structure) decides what they do.</p>`,
 `A zwitterion is like a magnet with a north and a south pole on the same piece: overall neutral, but strongly attracted to its neighbours.`,
 ['Amino acids: NH₂, COOH and an R group on the same carbon.','Zwitterions explain their high melting points.','Below the isoelectric point: positive; above: negative.','Peptide bond (–CONH–) forms by condensation.']),
 [['Which form of glycine is present at pH 1?','⁺H₃NCH₂COOH (positively charged).'],
  ['How many dipeptides can be made from glycine and alanine, using each once?','Two: Gly-Ala and Ala-Gly.'],
  ['What holds the α-helix of a protein together?','Hydrogen bonds between C=O and N–H groups of the backbone.'],
  ['What is needed to hydrolyse a protein in the lab?','Heat with concentrated hydrochloric acid (about 6 mol dm⁻³) for several hours.']]);

add('pu-poly',big(`<p>Polymers are very long molecules made by joining many small <b>monomers</b>. There are two ways to do it.</p>
 <p><b>Addition polymers</b> form from alkenes: the C=C bonds open and the monomers link into a chain, with nothing else produced. Poly(ethene), poly(propene), PVC and PTFE are examples. To draw the repeat unit, take the alkene, turn C=C into C–C, and add bonds sticking out at each end.</p>
 <p><b>Condensation polymers</b> form from monomers with two reactive groups at each end. Each time two join, a small molecule (usually water or HCl) is lost. A diacid plus a diol gives a <b>polyester</b> (like PET); a diacid plus a diamine gives a <b>polyamide</b> (like nylon). Their ester and amide links can be <b>hydrolysed</b>, so they can biodegrade, while addition polymers, held together only by C–C bonds, persist for centuries.</p>`,
 `Addition polymerisation is like snapping LEGO bricks together: nothing falls off. Condensation polymerisation is like linking hands, where each new handshake drops a glove (water) on the floor.`,
 ['Addition polymers from alkenes; no by-product.','Condensation polymers lose a small molecule (H₂O or HCl) at each link.','Polyesters: diacid + diol. Polyamides: diacid + diamine.','Condensation polymers can be hydrolysed; addition polymers are inert.']),
 [['Name the monomer of PVC.','Chloroethene (vinyl chloride), CH₂=CHCl.'],
  ['What small molecule is lost when nylon-6,6 forms from a diacid and a diamine?','Water.'],
  ['Why is PET described as a polyester?','Its monomers are joined by ester links, –COO–.'],
  ['Why are addition polymers hard to biodegrade?','Their chains contain only strong, non-polar C–C and C–H bonds, which enzymes and water cannot easily break.']]);

add('pu-synth',big(`<p>Organic synthesis is about planning a route from a starting material to a target molecule, step by step. It is like finding a route on a map: you need to know which reactions connect which functional groups.</p>
 <p>The best way to learn it is to build a <b>reaction map</b>: alkenes → alcohols → aldehydes → carboxylic acids → esters; alkanes → halogenoalkanes → alcohols, amines or nitriles; and so on. For each arrow, know the <b>reagent and conditions</b>.</p>
 <p>When planning, work <b>backwards</b> from the target: ask which functional group it has and what it could be made from. Look out for changes to the <b>carbon chain</b>: KCN (making a nitrile) and Grignard reagents add carbons. Every step loses some product, so shorter routes give higher overall yields.</p>`,
 `Planning a synthesis is like planning a train journey across a map: you know the stations (functional groups) and the lines (reactions), and you find the route with the fewest changes.`,
 ['Learn a reaction map: functional group → reagent → product.','Work backwards from the target molecule.','KCN (nitriles) and Grignard reagents lengthen the carbon chain.','Overall yield = product of the yields of each step.']),
 [['How would you turn ethanol into ethyl ethanoate using only ethanol as the organic starting material?','Oxidise some ethanol to ethanoic acid (reflux with acidified K₂Cr₂O₇), then heat it with more ethanol and conc. H₂SO₄.'],
  ['Which reagent converts a halogenoalkane into a nitrile?','KCN in ethanol, heated under reflux.'],
  ['A three-step synthesis has yields of 80%, 50% and 90%. What is the overall yield?','0.8 × 0.5 × 0.9 = <b>36%</b>.'],
  ['How can you turn propene into propan-2-ol?','Add steam with a phosphoric acid catalyst (or H₂SO₄ then water).']]);

add('pu-spec',big(`<p>Chemists identify unknown compounds with spectroscopy, which uses different kinds of energy to ask different questions about a molecule.</p>
 <p><b>Mass spectrometry</b> asks "how heavy is it?": the molecular ion peak gives the M<sub>r</sub>, and fragments give clues to the structure. <b>Infrared (IR)</b> asks "which bonds are there?": each type of bond absorbs at a typical wavenumber, such as a broad O–H at 2500–3300 or 3200–3550 cm⁻¹ and a sharp C=O near 1700 cm⁻¹. <b>NMR</b> asks "what environments are the hydrogen (or carbon) atoms in?": the number of peaks shows how many environments there are, the chemical shift shows what is nearby, the integration shows how many H each peak represents, and the splitting (n + 1 rule) shows how many H atoms are on the neighbouring carbon.</p>
 <p>No single technique gives the whole answer. Combine them like clues in a detective story.</p>`,
 `Each technique is a different witness: mass spec tells you the suspect’s weight, IR describes what they were wearing (bonds), and NMR tells you who they were standing next to.`,
 ['Mass spec: molecular ion gives M<sub>r</sub>; fragments give structure clues.','IR: identifies bonds (O–H broad, C=O sharp near 1700 cm⁻¹).','¹H NMR: number of peaks, shift, integration, splitting (n + 1).','Combine all the evidence to deduce the structure.']),
 [['A peak at 1715 cm⁻¹ and nothing at 2500–3300 cm⁻¹. What functional group is likely?','A ketone or aldehyde (C=O), not a carboxylic acid.'],
  ['A ¹H NMR signal is a triplet. How many H atoms are on the neighbouring carbon?','Two (n + 1 = 3).'],
  ['How many peaks does ethanol show in its ¹H NMR spectrum?','Three: CH₃, CH₂ and OH.'],
  ['What causes the M + 1 peak in a mass spectrum?','Molecules containing one ¹³C atom.']]);

add('pu-purify',big(`<p>After a reaction, the product is never pure: there are leftover reactants, by-products, solvent and catalyst. Purification techniques use differences in physical properties to separate them.</p>
 <p><b>Distillation</b> separates liquids by boiling point. <b>Separating funnels</b> separate liquids that do not mix, such as an organic layer and an aqueous layer; washing with sodium carbonate solution removes acids. <b>Drying agents</b> such as anhydrous MgSO₄ remove water. <b>Recrystallisation</b> purifies solids: dissolve in the minimum hot solvent, filter hot, cool to crystallise, filter and dry. <b>Chromatography</b> separates mixtures by how strongly each substance sticks to the stationary phase compared with how well it dissolves in the mobile phase.</p>
 <p>To check purity: a pure solid has a <b>sharp melting point</b> matching the data book value; a pure substance gives <b>one spot</b> on a TLC plate.</p>`,
 `Recrystallisation is like a crowded dance floor clearing at the end of the night: as it cools, the product molecules pair up neatly into crystals, while the few impurities are left wandering in the solution.`,
 ['Distillation: different boiling points.','Separating funnel: immiscible layers; Na₂CO₃ wash removes acid.','Recrystallisation: minimum hot solvent, hot filtration, cool, filter, dry.','Pure solids have sharp melting points; TLC shows one spot.']),
 [['Why is a little anhydrous MgSO₄ added to an organic liquid?','To remove (absorb) traces of water.'],
  ['How does an impurity affect a melting point?','It lowers it and makes it melt over a wider range.'],
  ['How is R<sub>f</sub> calculated?','Distance moved by the spot ÷ distance moved by the solvent front.'],
  ['Why is the solution filtered while hot during recrystallisation?','To remove insoluble impurities before the product starts to crystallise.']]);

add('pu-bio',big(`<p>Living things are built from four big classes of biomolecules, and all of them are organic chemistry you already know.</p>
 <p><b>Carbohydrates</b> (sugars, starch, cellulose) are made of rings with many –OH groups; sugars join by <b>glycosidic links</b>. <b>Lipids</b> (fats and oils) are esters of glycerol with three long fatty acids; unsaturated ones (with C=C) are usually liquid oils. <b>Proteins</b> are chains of amino acids joined by peptide bonds; enzymes are proteins with active sites shaped to fit their substrates. <b>Nucleic acids</b> (DNA and RNA) are chains of nucleotides: a sugar, a phosphate and a base. In DNA the two strands are held together by <b>hydrogen bonds</b> between base pairs (A–T and G–C).</p>
 <p>Almost all of these large molecules are made by <b>condensation</b> reactions and broken down by <b>hydrolysis</b>, which is exactly what digestion does.</p>`,
 `Biomolecules are like long trains: monomers are the carriages, and the couplings between them (glycosidic, ester, peptide, phosphodiester links) are made by condensation and broken by hydrolysis.`,
 ['Carbohydrates: glycosidic links; starch and cellulose are glucose polymers.','Fats: triesters of glycerol and fatty acids.','Proteins: amino acids joined by peptide bonds.','DNA: base pairs A–T and G–C held by hydrogen bonds.']),
 [['What type of reaction joins two glucose molecules?','Condensation (forming a glycosidic link and water).'],
  ['Why are unsaturated fats usually liquid at room temperature?','The C=C double bonds put kinks in the chains, so they cannot pack closely and the forces between them are weaker.'],
  ['How many hydrogen bonds join G and C in DNA?','Three (A–T has two).'],
  ['What happens to an enzyme at high temperature?','It denatures: its 3D shape (and active site) changes, so it stops working.']]);

add('pu-named',big(`<p>Some reactions are so useful that they carry the name of the chemist who discovered them. Learning them is easier if you link each one to what it <b>does</b>.</p>
 <p>Several are about making <b>new carbon–carbon bonds</b>, which is how chemists build bigger molecules: the <b>Grignard</b> reaction (R–MgBr adds to C=O), the <b>aldol</b> reaction (an enolate adds to another carbonyl), <b>Friedel–Crafts</b> (adds alkyl or acyl groups to benzene) and <b>Wurtz</b> coupling (joins two alkyl halides with sodium).</p>
 <p>Others are about changing functional groups: <b>Cannizzaro</b> (an aldehyde with no α-H disproportionates in strong base), <b>Hofmann</b> bromamide (an amide loses a carbon to give an amine), <b>Clemmensen</b> and <b>Wolff–Kishner</b> (C=O reduced to CH₂), <b>Sandmeyer</b> (diazonium salts to aryl halides), <b>Reimer–Tiemann</b> (adds –CHO to phenol) and <b>Kolbe</b> (adds –COOH to phenol, the route to aspirin).</p>`,
 `Sort the named reactions into two drawers: "builds a bigger carbon skeleton" and "swaps one functional group for another". Then each name has a home.`,
 ['C–C bond formers: Grignard, aldol, Friedel–Crafts, Wurtz.','Grignard reagents must be kept completely dry.','Cannizzaro needs an aldehyde with no α-hydrogen.','Hofmann bromamide removes one carbon from the chain.']),
 [['What does a Grignard reagent give with methanal, after acid work-up?','A primary alcohol with one extra carbon.'],
  ['Which reaction turns benzenediazonium chloride into chlorobenzene using CuCl?','The Sandmeyer reaction.'],
  ['What product does ethanamide give in the Hofmann bromamide reaction?','Methylamine (one carbon fewer).'],
  ['Which reduction would you use for a ketone that is sensitive to acid?','Wolff–Kishner (hydrazine and KOH), which works in basic conditions.']]);

/* ---------- AP units 3–9 ---------- */
add('ap-gas',big(`<p>Gases are described by the <b>ideal gas law, PV = nRT</b>, and by kinetic molecular theory: gas particles are in constant random motion, and their average kinetic energy depends only on temperature. At the same temperature, lighter particles move faster.</p>
 <p>In a mixture, each gas contributes a <b>partial pressure</b>, and the partial pressures add up to the total (Dalton’s law). Real gases deviate from ideal behaviour at high pressure and low temperature, when particle volume and attractions matter.</p>
 <p><b>Solutions</b> are described by molarity (mol/L). Particles dissolve when solute–solvent attractions can replace solute–solute and solvent–solvent ones ("like dissolves like"). <b>Spectroscopy</b> links light to structure: UV/visible light moves electrons, infrared makes bonds vibrate, microwaves make molecules rotate. The <b>Beer–Lambert law, A = εbc</b>, lets you find a concentration from how much light a solution absorbs.</p>`,
 `At the same temperature, gas particles all have the same average kinetic energy, like runners who all burn the same energy per stride: the lighter ones end up going faster.`,
 ['PV = nRT; temperatures in kelvin.','Partial pressures add: P(total) = ΣP(i); P(i) = x(i) × P(total).','Real gases deviate at high P and low T.','Beer–Lambert: A = εbc.']),
 [['What happens to the average speed of gas particles when temperature increases?','It increases, because average kinetic energy is proportional to absolute temperature.'],
  ['A mixture is 25% He by moles at 4.0 atm. What is the partial pressure of He?','0.25 × 4.0 = <b>1.0 atm</b>.'],
  ['Why does a concentrated solution give a higher absorbance?','More absorbing particles are in the path of the light.'],
  ['What does infrared radiation do to molecules?','It makes their bonds vibrate.']]);

add('ap-rxn',big(`<p>Chemical reactions rearrange atoms, and a balanced equation tells you the <b>mole ratio</b> in which substances react. <b>Stoichiometry</b> uses that ratio: convert grams to moles, use the ratio, convert back. The reactant that runs out first is the <b>limiting reactant</b>, and it decides how much product forms.</p>
 <p>In water, many reactions are best written as <b>net ionic equations</b>, which leave out <b>spectator ions</b> that do not change. The main types are: <b>precipitation</b> (two solutions give an insoluble solid), <b>acid–base</b> (proton transfer) and <b>redox</b> (electron transfer, tracked with oxidation numbers).</p>
 <p><b>Titrations</b> find an unknown concentration by reacting a solution with a standard solution of known concentration until the equivalence point, often shown by an indicator.</p>`,
 `The limiting reactant is like having 10 burger buns but only 6 patties: you can only make 6 burgers, however many buns you have.`,
 ['Use mole ratios from the balanced equation.','The limiting reactant decides the theoretical yield.','Net ionic equations omit spectator ions.','Three main types: precipitation, acid–base, redox.']),
 [['Write the net ionic equation for AgNO₃(aq) + NaCl(aq).','Ag⁺(aq) + Cl⁻(aq) → AgCl(s).'],
  ['2H₂ + O₂ → 2H₂O. If 4 mol H₂ and 1 mol O₂ react, which is limiting?','O₂: 1 mol O₂ needs only 2 mol H₂, so O₂ runs out first.'],
  ['What is a spectator ion?','An ion that is present but does not take part in the reaction.'],
  ['What is the oxidation number of S in H₂SO₄?','<b>+6</b>.']]);

add('ap-kin',big(`<p>Kinetics measures how fast a reaction goes. The <b>rate law</b>, rate = k[A]<sup>m</sup>[B]<sup>n</sup>, is found from experiments, usually by comparing initial rates when one concentration changes. The orders do not come from the balanced equation; they come from the <b>mechanism</b>.</p>
 <p>For a <b>first-order</b> reaction, a graph of ln[A] against time is a straight line, and the <b>half-life is constant</b> (t½ = 0.693/k). For zero order, [A] against time is linear; for second order, 1/[A] against time is linear.</p>
 <p>A mechanism is a series of elementary steps. The slowest is the <b>rate-determining step</b>, and the rate law matches it. <b>Intermediates</b> form in one step and are used up in a later one; <b>catalysts</b> are used in an early step and regenerated later, lowering the activation energy.</p>`,
 `The rate-determining step is the slowest checkout in a supermarket: however fast the other tills are, everyone still waits for that one.`,
 ['Rate law from experiment, not from the balanced equation.','Zero order: [A] vs t linear. First: ln[A] vs t. Second: 1/[A] vs t.','First-order half-life is constant: t½ = 0.693/k.','The rate law reflects the rate-determining step.']),
 [['Doubling [A] quadruples the rate. What is the order in A?','Second order.'],
  ['A first-order reaction has k = 0.0231 s⁻¹. What is its half-life?','0.693 ÷ 0.0231 = <b>30 s</b>.'],
  ['What is the difference between an intermediate and a catalyst?','An intermediate is formed then used up; a catalyst is used then regenerated.'],
  ['Why does a catalyst increase the rate?','It provides a different pathway with a lower activation energy.']]);

add('ap-thermo',big(`<p>Thermochemistry tracks heat flow. When a reaction releases heat to its surroundings it is <b>exothermic</b> (ΔH < 0); when it absorbs heat it is <b>endothermic</b> (ΔH > 0). In a calorimeter, heat lost by the reaction is gained by the water: <b>q = mcΔT</b>.</p>
 <p>ΔH can also be calculated. From <b>bond enthalpies</b>: ΔH = bonds broken − bonds formed. From <b>enthalpies of formation</b>: ΔH = ΣΔH<sub>f</sub>(products) − ΣΔH<sub>f</sub>(reactants). Or with <b>Hess’s law</b>, by adding reactions whose ΔH values are known (reversing a reaction flips the sign; multiplying it multiplies ΔH).</p>
 <p>Phase changes involve heat without a temperature change: energy goes into overcoming intermolecular forces (heat of fusion, heat of vaporisation).</p>`,
 `Think of a calorimeter as a sealed piggy bank of heat: whatever heat the reaction "spends", the water "earns", so you count the water’s heat to find the reaction’s.`,
 ['Exothermic: ΔH < 0; endothermic: ΔH > 0.','q = mcΔT; ΔH = −q/n for the reaction.','ΔH = bonds broken − bonds formed.','Hess’s law: reverse → change sign; multiply → multiply ΔH.']),
 [['A reaction makes the water in a calorimeter colder. Is the reaction exo- or endothermic?','Endothermic: it absorbs heat from the water.'],
  ['If A → B has ΔH = −50 kJ, what is ΔH for 2B → 2A?','<b>+100 kJ</b>.'],
  ['Why does temperature stay constant while ice melts?','The energy goes into overcoming intermolecular forces, not into raising kinetic energy.'],
  ['What is the standard enthalpy of formation of an element in its standard state?','Zero.']]);

add('ap-eq',big(`<p>At equilibrium, forward and reverse reactions happen at equal rates, so concentrations stay constant. The <b>equilibrium constant K</b> compares products to reactants. If K ≫ 1, products dominate; if K ≪ 1, reactants dominate.</p>
 <p>The <b>reaction quotient Q</b> has the same form as K but uses the current concentrations. Comparing them tells you which way the reaction will go: if Q < K, it goes forward; if Q > K, it goes in reverse; if Q = K, it is at equilibrium. <b>ICE tables</b> (Initial, Change, Equilibrium) organise equilibrium calculations.</p>
 <p><b>Le Chatelier’s principle</b>: a stressed equilibrium shifts to relieve the stress. Only temperature changes K. <b>Solubility equilibria</b> work the same way: K<sub>sp</sub> describes how much of a slightly soluble salt dissolves, and adding a common ion reduces its solubility.</p>`,
 `Q is a snapshot of where the reaction is now; K is its destination. The reaction always moves to make Q equal to K.`,
 ['K: products over reactants at equilibrium; Q: the same with current values.','Q < K → forward; Q > K → reverse.','ICE tables for equilibrium calculations.','Only temperature changes K; common ions reduce solubility.']),
 [['K = 10 and Q = 2. Which way does the reaction shift?','Forward (towards products), because Q < K.'],
  ['Write the K<sub>sp</sub> expression for CaF₂.','K<sub>sp</sub> = [Ca²⁺][F⁻]².'],
  ['How does adding NaF affect the solubility of CaF₂?','It decreases it (common ion effect).'],
  ['If K for A ⇌ B is 4, what is K for B ⇌ A?','1/4 = <b>0.25</b>.']]);

add('ap-acid',big(`<p>pH measures acidity: <b>pH = −log[H₃O⁺]</b>, and pH + pOH = 14 at 25 °C. Strong acids and bases ionise completely, so the pH comes straight from the concentration. Weak acids only partly ionise, so you need K<sub>a</sub> and an ICE table (often [H⁺] ≈ √(K<sub>a</sub>C)).</p>
 <p>A <b>buffer</b> contains a weak acid and its conjugate base in similar amounts, and resists pH change. Its pH comes from the <b>Henderson–Hasselbalch equation</b>: pH = pK<sub>a</sub> + log([A⁻]/[HA]). It works best within about 1 pH unit of the pK<sub>a</sub>.</p>
 <p>In a <b>titration</b> of a weak acid with a strong base, the curve has a buffer region; at the <b>half-equivalence point</b> pH = pK<sub>a</sub>, and at the equivalence point the pH is above 7 because the conjugate base is basic. Choose an indicator whose colour change falls on the steep part of the curve.</p>`,
 `A buffer is like a shock absorber in a car: small bumps (added acid or base) are soaked up so the ride (pH) stays smooth.`,
 ['pH = −log[H₃O⁺]; pH + pOH = 14 at 25 °C.','Weak acid: [H⁺] ≈ √(K<sub>a</sub>C).','Henderson–Hasselbalch: pH = pK<sub>a</sub> + log([A⁻]/[HA]).','Half-equivalence point: pH = pK<sub>a</sub>.']),
 [['What is the pH of 0.001 M NaOH?','pOH = 3, so pH = <b>11</b>.'],
  ['A buffer has [A⁻] = [HA]. What is its pH?','pH = pK<sub>a</sub>.'],
  ['Why is the equivalence point above pH 7 when a weak acid is titrated with NaOH?','The conjugate base (A⁻) reacts with water to make OH⁻.'],
  ['Which is the stronger acid: pK<sub>a</sub> 3 or pK<sub>a</sub> 5?','pK<sub>a</sub> 3 (larger K<sub>a</sub>).']]);

add('ap-app',big(`<p>This unit asks a deep question: will a process happen on its own? <b>Entropy (S)</b> measures how dispersed matter and energy are, and it increases for melting, boiling, dissolving and reactions that make more gas molecules.</p>
 <p><b>Gibbs free energy, ΔG° = ΔH° − TΔS°</b>, combines enthalpy and entropy. If ΔG° < 0, the process is <b>thermodynamically favourable</b>. ΔG° also links to equilibrium (ΔG° = −RT ln K, so a negative ΔG° means K > 1) and to electrochemistry (ΔG° = −nFE°).</p>
 <p>In a <b>galvanic cell</b>, a favourable redox reaction pushes electrons through a wire: oxidation at the <b>anode</b>, reduction at the <b>cathode</b>, and E°cell > 0. In an <b>electrolytic cell</b>, outside electricity drives an unfavourable reaction. Faraday’s law connects the charge passed (q = It) to the moles of product.</p>`,
 `ΔG is a "will it go?" meter. Negative ΔG, positive E° and K > 1 are three ways of saying the same thing: yes, it is favourable.`,
 ['ΔG° = ΔH° − TΔS°; favourable when ΔG° < 0.','ΔG° = −RT ln K and ΔG° = −nFE°.','Galvanic: oxidation at the anode, reduction at the cathode, E° > 0.','Electrolysis: q = It; moles of e⁻ = q/F.']),
 [['A reaction has ΔH < 0 and ΔS > 0. When is it favourable?','At all temperatures.'],
  ['If E°cell is positive, what is the sign of ΔG°?','Negative.'],
  ['Where does reduction happen in a galvanic cell?','At the cathode.'],
  ['What does K > 1 tell you about ΔG°?','ΔG° is negative.']]);
})();
