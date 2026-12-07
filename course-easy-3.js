/* Bondline version 47: plain-words introductions and check-yourself questions, part 3
   (periodicity, Group 2, Group 17, nitrogen and sulfur, p-block, transition elements, coordination compounds,
   introduction to organic chemistry, isomerism). */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{};
const big=(body,an,keys)=>`<div class="co-big">${body}${an?`<div class="co-analogy"><span>${an}</span></div>`:''}<ul class="co-keys"><span class="co-keys-h">Key ideas</span>${keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
const chk=list=>list.map(([q,a])=>`<details class="co-chk"><summary>${q}</summary><div>${a}</div></details>`).join('');
const add=(id,intro,checks)=>{(D[id]=D[id]||[]).push({h:'The big idea, in plain words',first:true,html:intro},{h:'Check your understanding',html:`<p>Answer each one in your head (or on paper) before you open it.</p>${chk(checks)}`})};

add('pu-period',big(`<p>The Periodic Table is arranged so that patterns repeat. Going <b>across a period</b>, each element has one more proton and one more electron in the same outer shell. The extra nuclear charge pulls the electrons in, so atoms get <b>smaller</b> and harder to ionise, and elements change from metals on the left to non-metals on the right.</p>
 <p>The type of structure changes too: Na, Mg and Al are <b>metallic</b>; Si is <b>giant covalent</b>; P₄, S₈, Cl₂ and Ar are <b>simple molecules or atoms</b>. That explains the melting points: they rise to a peak at silicon (lots of covalent bonds to break), then drop sharply.</p>
 <p>Oxides follow the same journey: metal oxides (Na₂O, MgO) are <b>basic</b>, aluminium oxide is <b>amphoteric</b> (reacts with acids and bases), and non-metal oxides (SO₂, P₄O₁₀) are <b>acidic</b>.</p>`,
 `A period is like a tug of war where one team (the nucleus) gets a new member at every step, while the other team (the outer electrons) stays the same distance away. The nucleus wins more and more.`,
 ['Across a period: atomic radius decreases, ionisation energy increases.','Structure: metallic → giant covalent → simple molecular.','Melting point peaks at silicon.','Oxides: basic → amphoteric (Al₂O₃) → acidic.']),
 [['Why is a sodium atom larger than a chlorine atom?','Both have three shells, but Cl has 17 protons pulling the electrons in, against Na’s 11.'],
  ['Why does sulfur have a higher melting point than phosphorus?','S₈ molecules have more electrons than P₄, so stronger London forces.'],
  ['What is the pH of the solution when SO₂ dissolves in water?','Acidic, around pH 3 (it forms H₂SO₃).'],
  ['Why does argon have such a low melting point?','It exists as single atoms with only weak London forces between them.']]);

add('pu-g2',big(`<p>Group 2 elements (Be, Mg, Ca, Sr, Ba) all have two outer electrons, which they lose to form 2+ ions. Going down the group, the atoms get bigger, so the outer electrons are easier to remove and the metals get <b>more reactive</b>: magnesium reacts slowly with water, barium fizzes vigorously.</p>
 <p>Their compounds show clear trends. <b>Hydroxides</b> become <b>more soluble</b> down the group (so solutions become more alkaline), while <b>sulfates</b> become <b>less soluble</b> (BaSO₄ is almost insoluble, which is why it is used as a test for sulfate and in barium meals).</p>
 <p>The <b>carbonates and nitrates</b> become <b>more stable</b> to heat down the group. A small, highly charged ion like Mg²⁺ distorts (polarises) the big carbonate ion and weakens its bonds, so it breaks up easily; the large Ba²⁺ ion barely affects it.</p>`,
 `A tiny Mg²⁺ ion next to a carbonate ion is like a strong magnet next to a jelly: it pulls it out of shape until it falls apart. Ba²⁺ is a weak magnet and the jelly stays intact.`,
 ['Reactivity increases down the group.','Hydroxides: more soluble down the group. Sulfates: less soluble.','Thermal stability of carbonates and nitrates increases down the group.','Explained by ion size and charge density (polarising power).']),
 [['Write the equation for calcium reacting with water.','Ca + 2H₂O → Ca(OH)₂ + H₂.'],
  ['Which test shows a solution contains sulfate ions?','Add acidified barium chloride: a white precipitate of BaSO₄ forms.'],
  ['Which decomposes at a lower temperature: MgCO₃ or BaCO₃?','MgCO₃: Mg²⁺ polarises the carbonate ion more.'],
  ['Why is Ca(OH)₂ used to treat acidic soil?','It is a base that neutralises the acid, and it is cheap and only slightly soluble.']]);

add('pu-g17',big(`<p>The halogens (F, Cl, Br, I) all have seven outer electrons and want one more, so they are strong <b>oxidising agents</b>. Going down the group, the atoms get bigger and the incoming electron is attracted less strongly, so they become <b>less reactive</b> and weaker oxidising agents. Fluorine is the most reactive non-metal of all.</p>
 <p>This is why a more reactive halogen <b>displaces</b> a less reactive one from its salts: chlorine water turns potassium bromide solution orange (Br₂) and potassium iodide brown (I₂).</p>
 <p>The halide ions (Cl⁻, Br⁻, I⁻) go the other way: they become <b>better reducing agents</b> down the group, because the larger ions lose an electron more easily. That is why I⁻ reduces concentrated sulfuric acid all the way to H₂S, while Cl⁻ cannot reduce it at all. Silver nitrate tells the halides apart: white AgCl, cream AgBr, yellow AgI.</p>`,
 `Halogens are like electron collectors: fluorine is a greedy collector right next to the shelf; iodine stands far back and is easily outbid.`,
 ['Reactivity and oxidising power decrease down the group.','A more reactive halogen displaces a less reactive one from its salts.','Halide ions are stronger reducing agents down the group.','AgCl white, AgBr cream, AgI yellow; solubility in ammonia decreases.']),
 [['What do you see when chlorine water is added to KI solution?','The solution turns brown as iodine forms: Cl₂ + 2I⁻ → 2Cl⁻ + I₂.'],
  ['Why does bromine not react with KCl solution?','Bromine is a weaker oxidising agent than chlorine, so it cannot oxidise Cl⁻.'],
  ['Why does the boiling point of the halogens increase down the group?','The molecules have more electrons, so stronger London forces.'],
  ['How can you tell AgCl from AgBr?','AgCl dissolves in dilute ammonia; AgBr needs concentrated ammonia.']]);

add('pu-ns',big(`<p>Nitrogen gas is very unreactive because of its <b>triple bond</b> (N≡N), one of the strongest bonds there is. That is a problem for farmers: plants need nitrogen compounds, but cannot use N₂ from the air. The <b>Haber process</b> fixes nitrogen as ammonia, NH₃, which is turned into fertilisers like ammonium nitrate.</p>
 <p>Ammonia is a <b>base</b>: its lone pair accepts a proton to form NH₄⁺. Nitrogen oxides form in hot car engines (N₂ + O₂ → 2NO) and contribute to smog and acid rain. Too much fertiliser washing into rivers causes <b>eutrophication</b>: algae bloom, then die and rot, using up the oxygen.</p>
 <p>Sulfur’s most important compound is <b>sulfuric acid</b>, made by the Contact process: S → SO₂ → SO₃ (over a V₂O₅ catalyst) → H₂SO₄. Burning fossil fuels containing sulfur releases SO₂, another cause of acid rain.</p>`,
 `The N≡N triple bond is like a super-strong padlock: the nitrogen atoms are locked together, so most chemicals cannot get at them without a lot of energy.`,
 ['N₂ is unreactive because of its strong triple bond.','Ammonia is a base: NH₃ + H⁺ → NH₄⁺.','NOₓ and SO₂ cause acid rain; nitrate run-off causes eutrophication.','Contact process: 2SO₂ + O₂ ⇌ 2SO₃ over V₂O₅.']),
 [['How would you test for ammonium ions?','Warm with NaOH(aq): ammonia gas is given off, which turns damp red litmus blue.'],
  ['Why is ammonia a base?','The lone pair on N can accept a proton.'],
  ['Name the catalyst in the Contact process.','Vanadium(V) oxide, V₂O₅.'],
  ['Why is NO formed in car engines but not in the open air?','The high temperature in the engine provides enough energy to break the N≡N bond.']]);

add('pu-pblock',big(`<p>The p-block is the right-hand side of the Periodic Table, from Group 13 to Group 18. It contains metals, metalloids and non-metals, so its chemistry is very varied, but a few patterns help.</p>
 <p>Going down a group, elements become <b>more metallic</b>: in Group 14, carbon is a non-metal, silicon and germanium are metalloids, and tin and lead are metals. The heavier elements also prefer an oxidation state <b>two lower</b> than the group number (the <b>inert pair effect</b>): lead prefers +2, while carbon prefers +4. The outer s² pair becomes reluctant to take part in bonding.</p>
 <p>The first element of each group is unusual, because it is small and has no d orbitals. That is why CCl₄ does not react with water but SiCl₄ fumes (water can attack the larger silicon atom), and why boron forms electron-deficient compounds like BF₃.</p>`,
 `The inert pair is like the two oldest members of a family who stop going to work: in heavy atoms, the s² electrons stay at home and don’t join in bonding.`,
 ['Metallic character increases down each group.','Inert pair effect: lower oxidation states become more stable down the group.','First members (B, C, N, O, F) are small and have no d orbitals.','Many p-block chlorides hydrolyse in water, giving HCl.']),
 [['Which is more stable: PbO or PbO₂?','PbO (lead in +2), because of the inert pair effect.'],
  ['Why does SiCl₄ hydrolyse but CCl₄ does not?','Si is larger and can accept a lone pair from water (using d orbitals); C is small and fully surrounded.'],
  ['Is SnCl₂ an oxidising or reducing agent?','A reducing agent: Sn²⁺ is easily oxidised to the more stable Sn⁴⁺.'],
  ['Why is BF₃ a Lewis acid?','Boron has only six outer electrons, so it can accept a lone pair.']]);

add('pu-trans',big(`<p>Transition elements are the d-block metals that form at least one ion with a <b>partly filled d sub-shell</b>. That partly filled d sub-shell is behind everything special about them.</p>
 <p>They have <b>variable oxidation states</b> (iron is +2 or +3, manganese anything from +2 to +7) because the 4s and 3d electrons are close in energy. They form <b>coloured compounds</b>: ligands split the d orbitals into two energy levels, an electron jumps up by absorbing some visible light, and we see the colours that are left. They make good <b>catalysts</b>, because they can change oxidation state and provide surfaces for reactions. And they form <b>complex ions</b> with ligands.</p>
 <p>Scandium and zinc are d-block elements but not transition elements: Sc³⁺ has an empty d sub-shell and Zn²⁺ a full one, so they are usually colourless.</p>`,
 `A transition metal ion is like a stained-glass window: white light goes in, some colours are absorbed by electrons jumping between d orbitals, and the rest shines through as the colour we see.`,
 ['Transition element: forms an ion with a partly filled d sub-shell.','Variable oxidation states, coloured ions, catalysts, complex ions.','Colour comes from d–d electron transitions absorbing visible light.','Sc and Zn are d-block but not transition elements.']),
 [['What colour is [Cu(H₂O)₆]²⁺?','Pale blue.'],
  ['Why is Zn²⁺ colourless?','Its d sub-shell is full (3d¹⁰), so no d–d transitions are possible.'],
  ['Give an example of a transition metal catalyst.','Iron in the Haber process (or V₂O₅ in the Contact process, Ni in hydrogenation).'],
  ['What is the oxidation state of Mn in KMnO₄?','<b>+7</b>.']]);

add('pu-coord',big(`<p>A <b>complex ion</b> is a central metal ion surrounded by <b>ligands</b>: molecules or ions that each donate a lone pair to form a dative (coordinate) bond with the metal. Water, ammonia, chloride and cyanide are common ligands.</p>
 <p>The number of dative bonds is the <b>coordination number</b>. Six usually gives an octahedral shape ([Cu(H₂O)₆]²⁺); four gives tetrahedral ([CuCl₄]²⁻) or square planar (cisplatin). Some ligands have more than one lone pair that can bond: ethane-1,2-diamine is <b>bidentate</b> (two bonds), and EDTA⁴⁻ is <b>hexadentate</b> (six bonds).</p>
 <p>Ligands can swap places (<b>ligand exchange</b>), which often changes the colour. Multidentate ligands replace monodentate ones very readily because the number of free particles increases, which raises the entropy. This is the <b>chelate effect</b>, and it is why EDTA is used to remove metal ions from water and from the body.</p>`,
 `A ligand is like a hand holding the metal ion. A monodentate ligand holds with one hand; EDTA grabs with six hands at once, so it is very hard to pull away.`,
 ['Ligands donate lone pairs to form dative bonds.','Coordination number 6 → octahedral; 4 → tetrahedral or square planar.','Bidentate and multidentate ligands form more than one bond.','The chelate effect is driven by an increase in entropy.']),
 [['What is the coordination number of Fe in [Fe(H₂O)₆]³⁺?','<b>6</b>.'],
  ['Why does adding concentrated HCl to blue copper sulfate solution turn it yellow-green?','Chloride ligands replace water, forming tetrahedral [CuCl₄]²⁻.'],
  ['How many dative bonds does one ethane-1,2-diamine form?','<b>Two</b> (one from each nitrogen).'],
  ['Why is [Cu(EDTA)]²⁻ so stable?','Replacing six water molecules with one EDTA increases the number of particles, so entropy increases (chelate effect).']]);

add('pu-org',big(`<p>Organic chemistry is the chemistry of carbon compounds. Carbon can form <b>four strong bonds</b> and bond to itself in long chains and rings, so there are millions of organic compounds. To make sense of them, chemists group them into <b>homologous series</b> (alkanes, alcohols, carboxylic acids…), each with the same <b>functional group</b>, which decides how it reacts.</p>
 <p>Names follow rules: the <b>stem</b> counts carbons in the longest chain (meth 1, eth 2, prop 3, but 4, pent 5…), the <b>suffix</b> shows the functional group (-ane, -ene, -ol, -al, -one, -oic acid) and numbers show positions.</p>
 <p>Reactions are explained by <b>mechanisms</b>, drawn with curly arrows that show electron pairs moving. Bonds can break evenly (<b>homolytic</b>, forming radicals) or unevenly (<b>heterolytic</b>, forming ions). <b>Nucleophiles</b> are electron-pair donors that attack δ+ carbons; <b>electrophiles</b> are electron-pair acceptors that attack electron-rich areas like C=C.</p>`,
 `Learn the functional groups like the suits in a deck of cards: once you know a compound’s functional group, you can predict most of its reactions, however long its carbon chain is.`,
 ['Homologous series share a functional group and a general formula.','Name = stem (number of C) + suffix (functional group) + position numbers.','Curly arrows show movement of electron pairs.','Nucleophiles donate electron pairs; electrophiles accept them.']),
 [['Name CH₃CH₂CH₂OH.','Propan-1-ol.'],
  ['What is the general formula of the alkanes?','CₙH₂ₙ₊₂.'],
  ['Is OH⁻ a nucleophile or an electrophile?','A nucleophile: it donates a lone pair.'],
  ['What is homolytic fission?','A covalent bond breaks so that each atom keeps one electron, forming two radicals.']]);

add('pu-iso',big(`<p><b>Isomers</b> are compounds with the same molecular formula but a different arrangement of atoms. There are two big families.</p>
 <p><b>Structural isomers</b> have atoms joined in a different order: a different chain shape (butane and methylpropane), the functional group in a different position (propan-1-ol and propan-2-ol), or a different functional group altogether (propanal and propanone).</p>
 <p><b>Stereoisomers</b> have the same order of atoms but a different arrangement in space. <b>Geometric (E/Z or cis/trans)</b> isomers happen around a C=C bond, because the double bond cannot rotate and each carbon has two different groups. <b>Optical isomers (enantiomers)</b> happen when a carbon has four different groups attached (a <b>chiral centre</b>): the two forms are non-superimposable mirror images, like your left and right hands. They rotate plane-polarised light in opposite directions, and in the body they can behave very differently.</p>`,
 `Your hands are optical isomers: same fingers in the same order, but a left glove will never fit a right hand. Enzymes are like gloves, so they often fit only one enantiomer.`,
 ['Structural isomers: different order of atoms.','E/Z isomers: restricted rotation about C=C plus two different groups on each carbon.','Optical isomers: a chiral carbon with four different groups.','Enantiomers rotate plane-polarised light in opposite directions.']),
 [['How many structural isomers does C₄H₁₀ have?','<b>Two</b>: butane and 2-methylpropane.'],
  ['Does but-1-ene show E/Z isomerism?','No: one carbon of the C=C has two hydrogen atoms (two identical groups).'],
  ['Does butan-2-ol have a chiral centre?','Yes: C-2 has H, OH, CH₃ and C₂H₅ attached.'],
  ['What is a racemic mixture?','An equal mixture of two enantiomers; it has no overall effect on plane-polarised light.']]);
})();
