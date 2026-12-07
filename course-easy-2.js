/* Bondline version 47: plain-words introductions and check-yourself questions, part 2
   (energetics, lattice and Gibbs energy, redox, electrochemistry, equilibrium, acids and bases, kinetics, solutions). */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{};
const big=(body,an,keys)=>`<div class="co-big">${body}${an?`<div class="co-analogy"><span>${an}</span></div>`:''}<ul class="co-keys"><span class="co-keys-h">Key ideas</span>${keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
const chk=list=>list.map(([q,a])=>`<details class="co-chk"><summary>${q}</summary><div>${a}</div></details>`).join('');
const add=(id,intro,checks)=>{(D[id]=D[id]||[]).push({h:'The big idea, in plain words',first:true,html:intro},{h:'Check your understanding',html:`<p>Answer each one in your head (or on paper) before you open it.</p>${chk(checks)}`})};

add('pu-energy',big(`<p>Every reaction involves <b>breaking bonds</b> (which takes energy in) and <b>making bonds</b> (which gives energy out). If making the new bonds releases more energy than breaking the old ones took, the reaction is <b>exothermic</b>: heat goes out to the surroundings, the temperature rises and ΔH is negative. If it is the other way round, it is <b>endothermic</b> and ΔH is positive.</p>
 <p>We measure heat changes with <b>q = mcΔT</b>, where m is the mass of water (or solution) that heats up, not the mass of the reactants. Divide by the moles that reacted to get ΔH in kJ mol⁻¹, and remember the sign.</p>
 <p>Many enthalpy changes cannot be measured directly. <b>Hess’s law</b> rescues us: the total enthalpy change is the same whatever route you take from reactants to products. So you can go "the long way round" through reactions you can measure, such as combustions, and add up the steps.</p>`,
 `Hess’s law is like climbing a hill: however winding the path, the difference in height between the bottom and the top is the same.`,
 ['Exothermic: ΔH negative, temperature rises.','q = mcΔT, then ΔH = −q ÷ n (in kJ mol⁻¹).','Hess’s law: ΔH does not depend on the route.','Bond enthalpies are averages, so they give approximate answers.']),
 [['A reaction warms 50 g of water by 10 °C. How much heat was released? (c = 4.18 J g⁻¹ K⁻¹)','50 × 4.18 × 10 = <b>2090 J</b>.'],
  ['Why is bond breaking always endothermic?','Energy must be supplied to overcome the attraction between the bonded atoms.'],
  ['Using formation data, how do you get ΔH of a reaction?','ΔH = ΣΔ<sub>f</sub>H(products) − ΣΔ<sub>f</sub>H(reactants).'],
  ['What is the standard enthalpy of formation of O₂(g)?','<b>Zero</b>: it is an element in its standard state.']]);

add('pu-lattice',big(`<p>Why do some reactions happen and others not? Energy (ΔH) is only half the story. The other half is <b>entropy (S)</b>, which measures how spread out energy and particles are. Things naturally become more spread out: gases spread, ice melts on a warm day, salt dissolves.</p>
 <p><b>Gibbs energy</b> combines both: <b>ΔG = ΔH − TΔS</b>. A reaction is <b>feasible</b> (can happen on its own) when ΔG is zero or negative. Temperature is the switch: if ΔS is positive, heating makes −TΔS more negative, so an endothermic reaction can become feasible at high temperature. Feasible does not mean fast; a reaction can be feasible but take millions of years.</p>
 <p>For ionic solids, the <b>lattice energy</b> measures how strongly the ions hold each other. It cannot be measured directly, so we use a <b>Born–Haber cycle</b>, which is just Hess’s law applied to making an ionic solid from its elements step by step.</p>`,
 `ΔH is about whether the reaction "rolls downhill" in energy; ΔS is about whether it makes things messier. ΔG weighs both, and temperature decides how much the mess matters.`,
 ['ΔG = ΔH − TΔS; feasible when ΔG ≤ 0.','Convert ΔS from J to kJ (÷ 1000) before using it with ΔH.','Gases have much higher entropy than liquids and solids.','Lattice energy is larger for smaller, more highly charged ions.']),
 [['ΔH = +50 kJ mol⁻¹ and ΔS = +200 J K⁻¹ mol⁻¹. Above what temperature is the reaction feasible?','T = ΔH ÷ ΔS = 50 000 ÷ 200 = <b>250 K</b>.'],
  ['Does entropy increase or decrease when a gas condenses?','It decreases: the particles become more ordered.'],
  ['Why is the lattice energy of MgO much larger than that of NaCl?','Mg²⁺ and O²⁻ have double the charges and are smaller, so the attraction is much stronger.'],
  ['A reaction has ΔG < 0 but nothing happens. Why?','It may have a high activation energy, so it is feasible but very slow (kinetically stable).']]);

add('pu-redox',big(`<p><b>Redox</b> means reduction and oxidation happening together. The easiest definition uses electrons: <b>oxidation is loss</b> of electrons and <b>reduction is gain</b> (OIL RIG). If one species loses electrons, another must gain them.</p>
 <p>To keep track, chemists use <b>oxidation numbers</b>: the charge an atom would have if every bond were ionic. Elements are 0; O is usually −2; H is usually +1; the numbers in a compound add up to its overall charge. If an atom’s oxidation number goes <b>up</b>, it has been oxidised; if it goes <b>down</b>, it has been reduced.</p>
 <p>To balance a redox equation, write two <b>half-equations</b>, balance O with H₂O and H with H⁺, balance charge with electrons, then multiply so the electrons cancel. The species that gets reduced is the <b>oxidising agent</b> (it takes electrons from something else).</p>`,
 `An oxidising agent is like a pickpocket for electrons: it gets "richer" (reduced) by taking them from someone else (who gets oxidised).`,
 ['OIL RIG: oxidation is loss, reduction is gain (of electrons).','Oxidation number up = oxidised; down = reduced.','Half-equations: balance atoms, then O (H₂O), H (H⁺), then charge (e⁻).','Oxidising agents are themselves reduced.']),
 [['What is the oxidation number of Cr in Cr₂O₇²⁻?','2Cr + 7(−2) = −2, so 2Cr = +12 and Cr = <b>+6</b>.'],
  ['In Zn + Cu²⁺ → Zn²⁺ + Cu, which is the oxidising agent?','Cu²⁺: it gains electrons (is reduced) and oxidises zinc.'],
  ['Balance: Fe²⁺ → Fe³⁺','Fe²⁺ → Fe³⁺ + e⁻.'],
  ['What is a disproportionation reaction?','One element is both oxidised and reduced in the same reaction, e.g. Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O.']]);

add('pu-electro',big(`<p>Electrochemistry is redox with the two halves kept apart so the electrons have to travel through a wire, which gives you electricity. Each half (a metal in a solution of its ions, for example) is a <b>half-cell</b>, and each has a <b>standard electrode potential, E°</b>, measured against the hydrogen electrode.</p>
 <p>A more <b>positive</b> E° means that half-cell is better at <b>gaining electrons</b> (being reduced). In a cell, the more positive half-cell is reduced and the more negative one is oxidised. The voltage is <b>E°cell = E°(positive) − E°(negative)</b>, and if E°cell is positive, the reaction is feasible.</p>
 <p>In <b>electrolysis</b>, you do the reverse: you push electricity in to force a non-spontaneous reaction. Positive ions go to the cathode (reduced); negative ions go to the anode (oxidised). The amount of product depends on the charge passed: Q = It, and one mole of electrons carries 96 500 C (the Faraday constant).</p>`,
 `Two half-cells are like two water tanks at different heights. Join them with a pipe (the wire) and water (electrons) flows from the higher one; the height difference is the voltage.`,
 ['More positive E° = stronger oxidising agent (better at gaining electrons).','E°cell = E°(positive electrode) − E°(negative electrode).','Positive E°cell means feasible.','Electrolysis: Q = It; n(e⁻) = Q ÷ 96 500.']),
 [['E°(Ag⁺/Ag) = +0.80 V and E°(Cu²⁺/Cu) = +0.34 V. Which metal is the negative electrode?','Copper: it has the less positive E°, so it is oxidised.'],
  ['What does the salt bridge do?','It lets ions move between the half-cells to complete the circuit without mixing the solutions.'],
  ['How many moles of electrons pass when 2.0 A flows for 965 s?','Q = 1930 C; 1930 ÷ 96 500 = <b>0.020 mol</b>.'],
  ['Why might a reaction with a positive E°cell not happen?','The activation energy may be high, so the rate is very slow; E° only tells you about feasibility.']]);

add('pu-equil',big(`<p>Many reactions do not go to completion: products turn back into reactants at the same time. When the forward and backward rates become equal, the amounts stop changing. That is <b>dynamic equilibrium</b>: both reactions keep going, but nothing seems to change.</p>
 <p>Where the balance lies is described by the <b>equilibrium constant</b>, K<sub>c</sub>: multiply the product concentrations together (each raised to the power of its coefficient in the equation) and divide by the same for the reactants. A large K means mostly products; a small K means mostly reactants. Only <b>temperature</b> changes the value of K.</p>
 <p><b>Le Chatelier’s principle</b> predicts what happens if you disturb an equilibrium: it shifts to oppose the change. Add more reactant and it shifts right to use it up; raise the pressure and it shifts to the side with fewer gas molecules; heat it and it shifts in the endothermic direction. A catalyst changes none of this; it just gets you to equilibrium faster.</p>`,
 `An equilibrium is like a busy escalator with people going up and down at the same rate: the number on each floor stays the same, even though people are moving all the time.`,
 ['Dynamic equilibrium: forward rate = backward rate, in a closed system.','K<sub>c</sub> = products over reactants, each to the power of its coefficient.','Only temperature changes K.','Le Chatelier: the position shifts to oppose any change.']),
 [['Write K<sub>c</sub> for N₂ + 3H₂ ⇌ 2NH₃.','K<sub>c</sub> = [NH₃]² ÷ ([N₂][H₂]³).'],
  ['The forward reaction is exothermic. What happens to K when temperature rises?','K decreases: the equilibrium shifts left, in the endothermic direction.'],
  ['Does adding a catalyst increase the yield at equilibrium?','No. It speeds up both directions equally, so it only shortens the time taken.'],
  ['H₂ + I₂ ⇌ 2HI. What does increasing the pressure do to the yield of HI?','Nothing: there are two moles of gas on each side.']]);

add('pu-acidbase',big(`<p>An <b>acid</b> is a proton (H⁺) donor and a <b>base</b> is a proton acceptor (the Brønsted–Lowry definition). When an acid gives away H⁺, what is left is its <b>conjugate base</b>.</p>
 <p><b>Strong</b> acids (like HCl) give up all their protons in water; <b>weak</b> acids (like ethanoic acid) give up only a few and set up an equilibrium. The strength of a weak acid is measured by K<sub>a</sub> (or pK<sub>a</sub>): the bigger K<sub>a</sub>, the stronger the acid. <b>pH = −log[H⁺]</b>, so each pH unit is a factor of 10 in [H⁺].</p>
 <p>A <b>buffer</b> is a mixture of a weak acid and its conjugate base (or a weak base and its conjugate acid). It resists pH change because it has a big store of both: added H⁺ is mopped up by the base, and added OH⁻ by the acid. Blood is buffered at pH 7.4 this way.</p>`,
 `Strong versus weak is not the same as concentrated versus dilute. Strong/weak is how much the acid "lets go" of its protons; concentrated/dilute is how much acid is in the water.`,
 ['Acid = proton donor; base = proton acceptor.','pH = −log[H⁺]; for a strong acid [H⁺] = concentration.','Weak acid: [H⁺] ≈ √(K<sub>a</sub> × c).','Buffer: [H⁺] = K<sub>a</sub> × [HA]/[A⁻].']),
 [['What is the pH of 0.010 mol dm⁻³ HCl?','[H⁺] = 0.010, so pH = <b>2</b>.'],
  ['What is the conjugate base of NH₄⁺?','NH₃.'],
  ['Why does a solution of HCl have a lower pH than ethanoic acid of the same concentration?','HCl dissociates completely; ethanoic acid only partly, so it gives a lower [H⁺].'],
  ['What is the pH of a buffer when [HA] = [A⁻]?','pH = pK<sub>a</sub>.']]);

add('pu-kin',big(`<p>Kinetics is about <b>how fast</b> reactions go. For particles to react they must <b>collide</b>, with enough energy (at least the <b>activation energy</b>, E<sub>a</sub>) and the right orientation. Anything that makes successful collisions more frequent speeds the reaction up: higher concentration or pressure, larger surface area, higher temperature, or a catalyst.</p>
 <p>Temperature has the biggest effect. Raising the temperature a little greatly increases the <b>fraction</b> of particles with energy above E<sub>a</sub> (look at the Boltzmann distribution). A <b>catalyst</b> gives an alternative route with a lower activation energy, so more collisions succeed at the same temperature.</p>
 <p>The <b>rate equation</b>, rate = k[A]<sup>m</sup>[B]<sup>n</sup>, can only be found by experiment. The orders m and n tell you how the rate responds to each concentration, and they reflect the slowest step in the mechanism, the <b>rate-determining step</b>.</p>`,
 `Activation energy is like a hill between two valleys. A catalyst digs a tunnel through the hill, so far more people (particles) can get across.`,
 ['Successful collisions need energy ≥ E<sub>a</sub> and the right orientation.','Temperature raises the fraction of particles with enough energy.','Catalysts lower E<sub>a</sub> by providing an alternative route.','Orders come from experiment; zero, first and second order behave differently.']),
 [['Doubling [A] doubles the rate. What is the order with respect to A?','<b>First order</b>.'],
  ['Doubling [B] has no effect on the rate. What does that tell you?','The reaction is zero order in B, so B is not involved in the rate-determining step.'],
  ['Why does powdered marble react faster with acid than a lump?','More surface area, so more particles are exposed and collisions are more frequent.'],
  ['A first-order reaction has a half-life of 20 s. How long until 1/8 of the reactant is left?','Three half-lives: <b>60 s</b>.']]);

add('pu-solutions',big(`<p>When something dissolves, solute particles spread through the solvent. Some properties of the solution depend only on <b>how many</b> solute particles there are, not on what they are. These are <b>colligative properties</b>: lowering of vapour pressure, raising of boiling point, lowering of freezing point, and osmotic pressure.</p>
 <p>The reason is that solute particles "dilute" the solvent: fewer solvent molecules are at the surface ready to escape, and the solvent finds it harder to arrange itself into a solid. The size of the effect depends on the concentration of particles, usually given as <b>molality</b> (moles per kg of solvent): ΔT<sub>f</sub> = K<sub>f</sub> × m.</p>
 <p>Ionic compounds split into ions, so they give more particles: NaCl gives about 2, CaCl₂ about 3. That factor is the <b>van ’t Hoff factor, i</b>. Measuring a freezing point depression is a neat way to find the molar mass of an unknown solute.</p>`,
 `Salt on an icy road works like crowding a dance floor with extra people who don’t know the steps: the water molecules find it harder to line up into ice, so it freezes at a lower temperature.`,
 ['Colligative properties depend on the number of solute particles.','ΔT = K × m × i (m in mol per kg of solvent).','Ionic solutes give more particles (i ≈ number of ions).','Freezing point depression can give molar mass.']),
 [['Which lowers the freezing point of water more: 0.1 mol of glucose or 0.1 mol of NaCl in 1 kg water?','NaCl: it gives about 0.2 mol of particles.'],
  ['Why is antifreeze added to car radiators?','It lowers the freezing point (and raises the boiling point) of the coolant.'],
  ['What is molality?','Moles of solute per kilogram of solvent.'],
  ['Why does a solute raise the boiling point?','It lowers the vapour pressure, so a higher temperature is needed for the vapour pressure to reach atmospheric pressure.']]);
})();
