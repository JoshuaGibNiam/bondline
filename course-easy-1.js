/* Bondline version 47: plain-words introductions and check-yourself questions, part 1
   (atoms, orbitals, ionisation energy, bonding, shapes, intermolecular forces, moles, gases).
   Each unit gets "The big idea, in plain words" at the top and "Check your understanding" at the end.
   Uses window.BL_DEEP (see course-deep-1.js); first:true puts a section at the start of the unit. */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{};
// big(paragraphs html, analogy, key points) and chk([[question, answer], …])
const big=(body,an,keys)=>`<div class="co-big">${body}${an?`<div class="co-analogy"><span>${an}</span></div>`:''}<ul class="co-keys"><span class="co-keys-h">Key ideas</span>${keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
const chk=list=>list.map(([q,a])=>`<details class="co-chk"><summary>${q}</summary><div>${a}</div></details>`).join('');
const add=(id,intro,checks)=>{(D[id]=D[id]||[]).push({h:'The big idea, in plain words',first:true,html:intro},{h:'Check your understanding',html:`<p>Answer each one in your head (or on paper) before you open it.</p>${chk(checks)}`})};

add('pu-atom',big(`<p>Everything is made of atoms, and every atom has the same basic plan: a tiny, heavy <b>nucleus</b> in the middle, made of protons and neutrons, with <b>electrons</b> spread out around it. The nucleus is about 100 000 times smaller than the atom, so an atom is almost entirely empty space.</p>
 <p>The number of <b>protons</b> decides which element it is: 6 protons is always carbon, 26 is always iron. This is the <b>atomic number</b>. The number of <b>neutrons</b> can vary. Atoms of the same element with different numbers of neutrons are <b>isotopes</b>. They react the same way, because chemistry is about electrons and they have the same electrons, but they have different masses.</p>
 <p>Because most elements are a mixture of isotopes, the mass in the Periodic Table is an <b>average</b> weighted by how common each isotope is: the <b>relative atomic mass</b>. A mass spectrometer measures this by turning atoms into ions and sorting them by mass.</p>`,
 `Think of isotopes as the same model of car with different amounts of luggage in the boot. It drives (reacts) the same way; it just weighs a different amount.`,
 ['Protons + neutrons = mass number; protons alone = atomic number.','Isotopes: same protons, different neutrons, same chemistry, different mass.','A<sub>r</sub> is a weighted average of isotope masses.','Mass spectrometry: ionise, accelerate, separate by m/z, detect.']),
 [['How many neutrons are in ³⁷Cl?','37 − 17 = <b>20</b>.'],
  ['Why do ³⁵Cl and ³⁷Cl react in exactly the same way?','They have the same number of electrons in the same arrangement, and chemical reactions involve electrons, not neutrons.'],
  ['Copper is 69% ⁶³Cu and 31% ⁶⁵Cu. Estimate its A<sub>r</sub>.','(63 × 69 + 65 × 31) ÷ 100 = <b>63.6</b>.'],
  ['Why must atoms be ionised in a mass spectrometer?','Only charged particles can be accelerated and deflected by electric or magnetic fields, and only ions are detected.']]);

add('pu-orb',big(`<p>Electrons are not little planets on neat circular tracks. Quantum mechanics says we can only know where an electron is <b>likely</b> to be. The region where an electron is likely to be found is called an <b>orbital</b>, and each orbital holds at most <b>two electrons</b>, spinning in opposite directions.</p>
 <p>Orbitals are grouped into <b>shells</b> (n = 1, 2, 3…), and shells into <b>sub-shells</b> labelled s, p, d and f. An s sub-shell has 1 orbital (2 electrons), p has 3 (6 electrons), d has 5 (10) and f has 7 (14). s orbitals are spheres; p orbitals are dumbbells pointing along x, y and z.</p>
 <p>Electrons fill the lowest-energy orbitals first: 1s, 2s, 2p, 3s, 3p, then <b>4s before 3d</b>. Within a sub-shell they spread out one per orbital before pairing up (Hund’s rule), because electrons repel each other. Two famous exceptions are chromium (3d⁵ 4s¹) and copper (3d¹⁰ 4s¹).</p>`,
 `Electrons fill orbitals like passengers getting on an empty bus: everyone takes a seat on their own before anyone sits next to a stranger.`,
 ['An orbital holds up to 2 electrons with opposite spins.','s holds 2, p holds 6, d holds 10, f holds 14.','Fill order: 1s 2s 2p 3s 3p 4s 3d 4p…','Ions of transition metals lose 4s electrons before 3d.']),
 [['Write the configuration of sulfur (Z = 16).','1s² 2s² 2p⁶ 3s² 3p⁴.'],
  ['How many unpaired electrons does a nitrogen atom have?','<b>Three</b>: 2p³ means one electron in each of the three 2p orbitals.'],
  ['Write the configuration of Fe²⁺.','[Ar] 3d⁶. The two 4s electrons go first.'],
  ['Why does copper have the configuration 3d¹⁰ 4s¹ rather than 3d⁹ 4s²?','A completely filled 3d sub-shell is more stable, so one 4s electron moves into 3d.']]);

add('pu-ie',big(`<p><b>Ionisation energy</b> is the energy needed to pull an electron off an atom. The first ionisation energy is for one mole of gaseous atoms each losing one electron: X(g) → X⁺(g) + e⁻.</p>
 <p>How hard it is depends on a tug of war. The <b>nucleus</b> pulls the electron in. <b>Distance</b> and <b>shielding</b> (inner electrons getting in the way) weaken that pull. So ionisation energy is high when there are many protons, the electron is close to the nucleus, and few inner shells shield it.</p>
 <p>Across a period, protons are added but the electrons go into the same shell, so the pull increases: ionisation energy rises. Down a group, each new shell puts the outer electron further away with more shielding: ionisation energy falls. Successive ionisation energies jump hugely when you start removing electrons from an inner shell, and that jump tells you which group an element is in.</p>`,
 `Picture a magnet holding a paperclip. A stronger magnet (more protons) holds tighter; moving the paperclip further away, or putting cardboard (inner electrons) in between, makes it easier to pull off.`,
 ['Three factors: nuclear charge, distance, shielding.','Across a period: IE increases (with small dips at Group 13 and Group 16).','Down a group: IE decreases.','A big jump in successive IEs shows a new, inner shell.']),
 [['Why is the first IE of sodium lower than that of magnesium?','Mg has one more proton pulling on electrons in the same shell, with the same shielding, so its outer electron is held more tightly.'],
  ['Why does aluminium have a lower first IE than magnesium?','Al loses a 3p electron, which is higher in energy and slightly shielded by the 3s electrons; Mg loses a 3s electron.'],
  ['An element has IEs (kJ mol⁻¹) 578, 1817, 2745, 11 577. Which group is it in?','The big jump is after the third, so <b>Group 13</b> (it is aluminium).'],
  ['Why does first IE decrease down Group 1?','The outer electron is in a shell further from the nucleus and more shielded, so less energy is needed to remove it.']]);

add('pu-bond',big(`<p>Atoms bond because they become more stable, usually by reaching a full outer shell. There are three main ways to do it.</p>
 <p><b>Ionic bonding:</b> a metal gives electrons to a non-metal. The positive and negative ions attract each other in every direction, forming a giant lattice. <b>Covalent bonding:</b> two non-metal atoms share a pair of electrons; the shared pair is attracted to both nuclei, which holds them together. In a <b>dative (coordinate)</b> bond, both shared electrons come from the same atom. <b>Metallic bonding:</b> metal atoms release their outer electrons into a "sea" of delocalised electrons that holds the positive ions together.</p>
 <p>Real bonds are often in between. If one atom is much more <b>electronegative</b> (better at pulling shared electrons), the covalent bond becomes <b>polar</b>; if the difference is very large, it is basically ionic. Small, highly charged cations can also pull an anion’s electrons towards themselves (polarisation), giving an ionic compound some covalent character.</p>`,
 `Ionic bonding is like one person handing over a coat; covalent bonding is two people sharing an umbrella; metallic bonding is a crowd all sharing a big tent.`,
 ['Ionic: transfer of electrons, giant lattice of ions.','Covalent: shared pair of electrons between two nuclei.','Dative: both electrons in the shared pair come from one atom.','Metallic: cations in a sea of delocalised electrons.','Electronegativity difference decides how polar a bond is.']),
 [['Why do ionic compounds conduct electricity when molten but not when solid?','When solid the ions are fixed in the lattice; when molten (or dissolved) the ions can move and carry charge.'],
  ['Which atom provides both electrons in the dative bond in NH₄⁺?','The nitrogen (its lone pair) bonds to H⁺.'],
  ['Why are metals malleable?','Layers of positive ions can slide over each other while staying held by the delocalised electrons, so the metal bends rather than breaking.'],
  ['Put these bonds in order of increasing polarity: C–H, O–H, F–H.','C–H < O–H < F–H, as the electronegativity difference increases.']]);

add('pu-shape',big(`<p>Molecules have definite 3D shapes, and the shape controls things like polarity, boiling point and how drugs fit into enzymes. The rule that predicts shapes is simple: <b>electron pairs repel each other and get as far apart as possible</b> (VSEPR).</p>
 <p>Count the electron pairs around the central atom, both <b>bonding pairs</b> and <b>lone pairs</b>. Two pairs give a straight line (180°), three a flat triangle (120°), four a tetrahedron (109.5°), five a trigonal bipyramid, six an octahedron. Double bonds count as one "region".</p>
 <p>Lone pairs are held closer to the central atom, so they repel more strongly than bonding pairs and squeeze the bonds closer together. That is why CH₄ is 109.5°, NH₃ (one lone pair) is 107° and H₂O (two lone pairs) is 104.5°. The <b>shape name</b> describes only where the atoms are, not the lone pairs: water has four pairs but is called bent.</p>`,
 `Tie four balloons together by their necks and they naturally point to the corners of a tetrahedron. Electron pairs behave the same way.`,
 ['Count bonding pairs + lone pairs around the central atom.','2 → linear, 3 → trigonal planar, 4 → tetrahedral, 5 → trigonal bipyramidal, 6 → octahedral.','Each lone pair reduces bond angles by about 2.5°.','The shape name describes the positions of atoms only.']),
 [['What is the shape of CO₂ and why?','Linear: two double-bond regions around carbon, as far apart as possible (180°).'],
  ['Predict the shape and bond angle of PH₃.','Three bonding pairs and one lone pair: trigonal pyramidal, about 107°.'],
  ['What is the shape of SF₆?','Octahedral, 90°.'],
  ['Why is BF₃ trigonal planar but NF₃ pyramidal?','B has three bonding pairs and no lone pair; N has three bonding pairs plus one lone pair, which pushes the bonds down.']]);

add('pu-imf',big(`<p>Covalent bonds hold atoms together <i>inside</i> a molecule. <b>Intermolecular forces</b> are the much weaker attractions <i>between</i> molecules. When a simple molecular substance melts or boils, it is these weak forces that break, not the covalent bonds.</p>
 <p>There are three kinds, from weakest to strongest. <b>London (instantaneous dipole–induced dipole) forces</b> act between all molecules: electrons slosh around, creating brief dipoles that induce dipoles in neighbours. More electrons and more surface contact mean stronger London forces. <b>Permanent dipole–dipole forces</b> act between polar molecules. <b>Hydrogen bonds</b> form when H is bonded to N, O or F: the H is so δ+ that it is attracted to a lone pair on another N, O or F.</p>
 <p>These forces explain boiling points, solubility and why ice floats. Water boils at 100 °C instead of about −80 °C because of hydrogen bonding.</p>`,
 `Covalent bonds are like the stitching inside a jumper; intermolecular forces are like Velcro between two jumpers. Boiling only pulls the jumpers apart.`,
 ['London forces: all molecules; increase with number of electrons and surface area.','Dipole–dipole: polar molecules.','Hydrogen bonds: H on N, O or F to a lone pair on N, O or F.','Boiling a simple molecular substance breaks intermolecular forces, not covalent bonds.']),
 [['Why does pentane boil at a higher temperature than 2,2-dimethylpropane?','Pentane is a longer, straighter molecule with more surface contact, so its London forces are stronger.'],
  ['Which can form hydrogen bonds with water: CH₄, CH₃OH or CH₃Cl?','CH₃OH, because it has an O–H group.'],
  ['Why does HF boil higher than HCl?','HF forms hydrogen bonds; HCl only has dipole–dipole and London forces.'],
  ['Does boiling water break O–H bonds?','No. It breaks hydrogen bonds between molecules; the water molecules stay intact.']]);

add('pu-mole',big(`<p>Atoms are far too small to count one by one, so chemists count them in batches called <b>moles</b>. One mole is 6.02 × 10²³ particles (the Avogadro constant). The clever part is that one mole of any substance has a mass in grams equal to its relative formula mass: 1 mol of carbon is 12 g, 1 mol of water is 18 g.</p>
 <p>So almost every calculation goes through moles. <b>Mass → moles:</b> n = m ÷ M. <b>Solution → moles:</b> n = c × V (with V in dm³). <b>Gas → moles:</b> n = V ÷ 24 dm³ at room temperature, or pV = nRT. The balanced equation then tells you how many moles of one substance react with or make another.</p>
 <p>The recipe for nearly every problem: <b>(1)</b> turn what you know into moles; <b>(2)</b> use the equation’s ratio; <b>(3)</b> turn moles back into what you want (mass, volume, concentration).</p>`,
 `A mole is just a chemist’s dozen. A dozen eggs and a dozen melons are the same number of things but very different masses, and a mole of hydrogen and a mole of gold work the same way.`,
 ['1 mol = 6.02 × 10²³ particles.','n = m/M, n = cV, n = V/24 (gas at RTP).','Use the mole ratio from the balanced equation.','Convert cm³ to dm³ by dividing by 1000.']),
 [['How many moles are in 4.4 g of CO₂ (M = 44)?','4.4 ÷ 44 = <b>0.10 mol</b>.'],
  ['What mass of NaOH is in 250 cm³ of 0.200 mol dm⁻³ solution? (M = 40)','n = 0.200 × 0.250 = 0.0500 mol; mass = 0.0500 × 40 = <b>2.00 g</b>.'],
  ['2H₂ + O₂ → 2H₂O. How many moles of O₂ react with 3 mol of H₂?','<b>1.5 mol</b>: the ratio of H₂ to O₂ is 2 : 1.'],
  ['Why do we usually do a calculation through moles rather than masses?','Equations give ratios of particles (moles), not masses; equal masses of different substances contain different numbers of particles.']]);

add('pu-states',big(`<p>Solids, liquids and gases are the same particles behaving differently depending on how much energy they have compared with the attractions between them. In a solid, particles vibrate in fixed positions. In a liquid, they slide past each other but stay close. In a gas, they fly about almost freely, far apart.</p>
 <p>Gases are the easiest to describe with maths. An <b>ideal gas</b> is imagined as particles with no size and no attractions, bouncing elastically. Then pressure, volume, temperature and amount are linked by <b>pV = nRT</b>. Pressure comes from particles hitting the walls: squash the gas (less volume) and they hit more often; heat it and they hit harder and more often.</p>
 <p>Real gases behave almost ideally at <b>high temperature</b> (attractions do not matter) and <b>low pressure</b> (particles far apart, so their own size does not matter). Units are the usual trap: p in Pa, V in m³, T in K.</p>`,
 `Gas pressure is like hailstones on a tent: more hailstones, or harder ones, push harder on the canvas.`,
 ['pV = nRT, with p in Pa, V in m³, T in K, R = 8.31 J K⁻¹ mol⁻¹.','1 m³ = 1000 dm³ = 10⁶ cm³.','Ideal gas: no particle volume, no intermolecular forces.','Real gases are most ideal at high T and low p.']),
 [['Convert 250 cm³ to m³.','250 × 10⁻⁶ = <b>2.50 × 10⁻⁴ m³</b>.'],
  ['What happens to the pressure of a fixed amount of gas if you halve its volume at constant temperature?','It doubles (Boyle’s law: p is inversely proportional to V).'],
  ['Why do real gases deviate most at low temperature?','Particles move slowly, so intermolecular attractions pull them together and reduce the pressure.'],
  ['Why must temperature be in kelvin in pV = nRT?','The law needs an absolute scale where zero means no kinetic energy; Celsius has an arbitrary zero.']]);
})();
