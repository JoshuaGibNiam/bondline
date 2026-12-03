/* Bondline version 41: general top-up questions so every course sees at least 50 questions per new unit. */
(function(){
const X=window.BL_COURSE_X=window.BL_COURSE_X||{pu:{},ic:{},units:[]};
const Q=(prompt,opts,why,only)=>only?{prompt,opts,why,only}:{prompt,opts,why};
const add=(id,qs)=>{(X.pu[id]=X.pu[id]||{qs:[]}).qs.push(...qs)};

add('pu-mole',[
 Q('How many moles of oxygen atoms are in 0.50 mol of H₂SO₄?',['2.0','0.50','4.0','1.0'],'Four O atoms per formula unit.'),
 Q('What is the M<sub>r</sub> of Ca(OH)₂? (Ca 40, O 16, H 1)',['74','57','58','114'],'40 + 2(16 + 1).'),
 Q('What mass of NaOH is needed to make 250 cm³ of 0.200 mol dm⁻³ solution? (NaOH 40)',['2.00 g','8.00 g','0.200 g','20.0 g'],'0.0500 mol × 40.'),
 Q('In Fe₂O₃ + 3CO → 2Fe + 3CO₂, how many moles of iron form from 0.40 mol of Fe₂O₃?',['0.80','0.40','0.20','1.2'],'Ratio 1 : 2.')
]);

add('pu-states',[
 Q('Which gas sample occupies the largest volume at the same temperature and pressure?',['2.0 g of H₂','16 g of O₂','14 g of N₂','22 g of CO₂'],'H₂ is 1.0 mol; the others are 0.50 mol.'),
 Q('Diffusion is fastest for which gas at the same temperature?',['Hydrogen','Oxygen','Chlorine','Carbon dioxide'],'Lightest molecules move fastest on average.'),
 Q('Which type of solid has particles held by intermolecular forces?',['Molecular solid','Ionic solid','Metallic solid','Giant covalent solid'],'For example ice or iodine.'),
 Q('Why does ice melt at a higher temperature than solid H₂S?',['Water molecules form hydrogen bonds','H₂S is lighter','Ice is ionic','H₂S has hydrogen bonds'],'H₂S has only weaker dipole and London forces.'),
 Q('When a liquid evaporates, which molecules escape?',['Those at the surface with enough kinetic energy','The slowest molecules','All molecules equally','Only molecules at the bottom'],'Evaporation cools the liquid left behind.'),
 Q('Why does a gas exert a greater pressure when heated in a sealed container?',['Particles move faster, hitting the walls harder and more often','Particles get bigger','More particles form','Attractions increase'],'Kinetic theory.'),
 Q('Why do metals conduct heat well?',['Delocalised electrons transfer energy quickly','Ions move freely','They are molecular','They have hydrogen bonds'],'Electrons carry kinetic energy.'),
 Q('Which has the weakest forces between particles?',['Neon gas','Water','Sodium chloride','Iron'],'London forces between single atoms.'),
 Q('Why are metals malleable?',['Layers of ions can slide while the delocalised electrons keep holding them','They have no bonds','Their ions repel','They are molecular'],'Metallic bonding is non-directional.'),
 Q('At constant pressure, a gas at 27 °C with volume 300 cm³ is heated to 127 °C. Its volume becomes…',['400 cm³','1410 cm³','225 cm³','300 cm³'],'300 × 400/300.'),
 Q('Which expression gives density from the ideal gas equation?',['ρ = pM ÷ RT','ρ = RT ÷ pM','ρ = nRT','ρ = pV'],'Since n/V = p/RT and ρ = nM/V.'),
 Q('Water has an unusually high boiling point for its molar mass because of…',['hydrogen bonding','London forces only','ionic bonding','metallic bonding'],'Compare H₂S, which boils at −60 °C.'),
 Q('Which substance conducts electricity in the solid state?',['Graphite','Sodium chloride','Iodine','Sulfur'],'Delocalised electrons in the layers.')
]);

add('pu-energy',[
 Q('Which enthalpy change is always endothermic?',['Bond breaking','Bond making','Combustion','Neutralisation'],'Energy is needed to separate atoms.'),
 Q('What is the enthalpy change of reaction if 1.00 g of Mg (Mg 24.3) releases 24.6 kJ?',['−598 kJ mol⁻¹','−24.6 kJ mol⁻¹','+598 kJ mol⁻¹','−1.01 kJ mol⁻¹'],'24.6 × 24.3.'),
 Q('In a Hess cycle, if you go against an arrow you…',['reverse the sign of that ΔH','double the ΔH','ignore it','add 273'],'The reverse reaction has the opposite ΔH.'),
 Q('Given A → B ΔH = −50 and B → C ΔH = +20 kJ mol⁻¹, ΔH for A → C is…',['−30 kJ mol⁻¹','−70 kJ mol⁻¹','+30 kJ mol⁻¹','+70 kJ mol⁻¹'],'Add the steps.'),
 Q('ΔH<sub>c</sub> of C is −394 and of H₂ is −286 kJ mol⁻¹; ΔH<sub>c</sub> of C₂H₆ is −1560. Find ΔH<sub>f</sub> of C₂H₆.',['−86 kJ mol⁻¹','+86 kJ mol⁻¹','−2206 kJ mol⁻¹','−880 kJ mol⁻¹'],'2(−394) + 3(−286) − (−1560).'),
 Q('Average bond enthalpy is defined for…',['breaking one mole of bonds in gaseous molecules','forming one mole of bonds in solids','any state','liquids only'],'Averaged over many compounds.'),
 Q('Estimate ΔH for C₂H₄ + H₂ → C₂H₆ (C=C 612, H–H 436, C–C 348, C–H 413).',['−126 kJ mol⁻¹','+126 kJ mol⁻¹','−413 kJ mol⁻¹','−950 kJ mol⁻¹'],'Break 612 + 436; make 348 + 2(413).'),
 Q('Which is the correct sign convention?',['Exothermic ΔH is negative','Exothermic ΔH is positive','Endothermic ΔH is negative','ΔH is always positive'],'Energy leaves the system.'),
 Q('A reaction mixture cools from 21.0 °C to 16.5 °C. The reaction is…',['endothermic','exothermic','neither','impossible to tell'],'It absorbs energy from the solution.'),
 Q('50.0 cm³ of 1.00 mol dm⁻³ HCl and 50.0 cm³ of 1.00 mol dm⁻³ NaOH warm by 6.8 K. ΔH<sub>neut</sub> is about…',['−57 kJ mol⁻¹','−28 kJ mol⁻¹','−2.8 kJ mol⁻¹','+57 kJ mol⁻¹'],'100 × 4.18 × 6.8 = 2842 J; ÷ 0.0500.'),
 Q('Which unit is used for standard enthalpy changes?',['kJ mol⁻¹','J g⁻¹','kJ K⁻¹','mol kJ⁻¹'],'Per mole of reaction as written.'),
 Q('Why is the C=C bond enthalpy less than twice the C–C value?',['The π bond is weaker than the σ bond','Double bonds are longer','The C=C bond is ionic','Carbon atoms are larger in alkenes'],'Sideways overlap is less effective.'),
 Q('A reaction has E<sub>a</sub> = 80 kJ mol⁻¹ and ΔH = −30 kJ mol⁻¹. What is E<sub>a</sub> for the reverse reaction?',['110 kJ mol⁻¹','50 kJ mol⁻¹','80 kJ mol⁻¹','30 kJ mol⁻¹'],'E<sub>a</sub>(reverse) = E<sub>a</sub> − ΔH.'),
 Q('Why is ΔH<sub>f</sub> of O₂(g) zero but ΔH<sub>f</sub> of O₃(g) is not?',['O₂ is the standard state of oxygen; O₃ is not','O₃ is an element','O₂ has no bonds','O₃ is a solid'],'Only the standard-state form is zero.'),
 Q('In a calorimetry experiment, stirring the solution…',['makes sure the temperature is even throughout','speeds up heat loss on purpose','changes ΔH','is unnecessary'],'Gives a reliable reading.')
]);

add('pu-lattice',[
 Q('Which step in a Born–Haber cycle for MgO is most endothermic?',['Second ionisation energy of Mg','Atomisation of Mg','First electron affinity of O','Atomisation of O'],'Removing an electron from Mg⁺ needs about 1450 kJ mol⁻¹.'),
 Q('Why is MgO formed even though forming Mg²⁺ and O²⁻ is very endothermic?',['The very exothermic lattice energy outweighs it','MgO is covalent','The electron affinities are large and negative','It is not formed'],'Charge 2+ and 2− gives a huge lattice energy.'),
 Q('A positive ΔH<sub>f</sub> calculated for NaCl₂ shows that…',['NaCl₂ would not form','NaCl₂ is very stable','sodium forms 2+ ions easily','chlorine is unreactive'],'The second ionisation energy of Na is too large.'),
 Q('Which ion is most polarising?',['Al³⁺','Na⁺','K⁺','Ca²⁺'],'Small and highly charged.'),
 Q('Which anion is most polarisable?',['I⁻','F⁻','Cl⁻','O²⁻'],'Large and diffuse.'),
 Q('The entropy of a substance increases when…',['it changes from liquid to gas','it is cooled','it crystallises','a gas is compressed'],'Particles have more freedom.'),
 Q('For a reaction to be feasible at all temperatures it must have…',['ΔH negative and ΔS positive','ΔH positive and ΔS negative','ΔH positive and ΔS positive','ΔH negative and ΔS negative'],'Both terms favour a negative ΔG.')
]);

add('pu-redox',[
 Q('What is the oxidation number of Cu in Cu₂O?',['+1','+2','−2','0'],'2x − 2 = 0.'),
 Q('What is the oxidation number of Cl in Cl₂O₇?',['+7','+5','−1','+14'],'2x − 14 = 0.'),
 Q('In 2H₂O₂ → 2H₂O + O₂, oxygen is…',['both oxidised and reduced','only oxidised','only reduced','neither'],'−1 to −2 and to 0: disproportionation.'),
 Q('Which half-equation is balanced?',['Fe³⁺ + e⁻ → Fe²⁺','Fe³⁺ → Fe²⁺ + e⁻','Fe²⁺ + e⁻ → Fe³⁺','Fe³⁺ + 2e⁻ → Fe²⁺'],'Charge balances on both sides.')
]);

add('pu-electro',[
 Q('In electrolysis, which electrode is positive?',['The anode','The cathode','Both','Neither'],'Anions are oxidised there.'),
 Q('Molten sodium chloride is electrolysed. What forms at the anode?',['Chlorine','Sodium','Oxygen','Hydrogen'],'2Cl⁻ → Cl₂ + 2e⁻.'),
 Q('Why must ionic compounds be molten or dissolved to be electrolysed?',['The ions must be free to move','Electrons must be added','The compound must be a gas','To make it covalent'],'Solid lattices hold ions in place.'),
 Q('In a voltaic cell, the more reactive metal is…',['the negative electrode, where oxidation occurs','the positive electrode','unchanged','plated with the other metal'],'It loses electrons more readily.'),
 Q('Which half-cell has E° = 0.00 V by definition?',['H⁺/H₂ under standard conditions','Cu²⁺/Cu','Zn²⁺/Zn','Ag⁺/Ag'],'The standard hydrogen electrode.'),
 Q('E°(Ag⁺/Ag) = +0.80 V and E°(Cu²⁺/Cu) = +0.34 V. E°<sub>cell</sub> for Cu + 2Ag⁺ → Cu²⁺ + 2Ag is…',['+0.46 V','+1.14 V','−0.46 V','+1.26 V'],'0.80 − 0.34; E° is not doubled.'),
 Q('In that silver–copper cell, which electrode gains mass?',['Silver','Copper','Both','Neither'],'Ag⁺ is reduced onto it.'),
 Q('Which metal would reduce Zn²⁺? E°: Mg²⁺/Mg −2.37, Zn²⁺/Zn −0.76, Cu²⁺/Cu +0.34 V',['Magnesium','Copper','Neither','Both'],'Mg has the more negative E°.'),
 Q('Which ion is discharged at the cathode in electrolysis of aqueous copper(II) chloride?',['Cu²⁺','H⁺','Cl⁻','OH⁻'],'Copper is less reactive than hydrogen.'),
 Q('What is the purpose of a voltmeter of high resistance when measuring E<sub>cell</sub>?',['To draw almost no current so the measured EMF is accurate','To speed up the reaction','To act as a salt bridge','To heat the cell'],'Current would change the concentrations.'),
 Q('A half-cell with a more negative E° than the SHE…',['loses electrons to the SHE when connected','gains electrons from the SHE','does not react','has no potential'],'It is the negative electrode.'),
 Q('How many faradays are needed to deposit 1 mol of aluminium from Al³⁺?',['3','1','2','6'],'Al³⁺ + 3e⁻ → Al.')
]);

add('pu-equil',[
 Q('Equilibrium can only be reached in…',['a closed system','an open system','a vacuum','a solid'],'Nothing can escape or enter.'),
 Q('For A + B ⇌ C, K<sub>c</sub> = 2.0 dm³ mol⁻¹. At equilibrium [A] = [B] = 0.50 mol dm⁻³. What is [C]?',['0.50 mol dm⁻³','1.0 mol dm⁻³','0.25 mol dm⁻³','2.0 mol dm⁻³'],'2.0 × 0.50 × 0.50.'),
 Q('Removing a product from an equilibrium mixture…',['shifts the position to the right','shifts it to the left','has no effect','lowers K'],'More product forms to replace it.'),
 Q('Which statement about a reaction at equilibrium is true?',['The rates of the forward and reverse reactions are equal','The forward rate is zero','The concentrations of all species are equal','The reaction has finished'],'Dynamic balance.'),
 Q('For an exothermic forward reaction, lowering the temperature…',['increases the equilibrium yield but slows the rate','decreases the yield','has no effect on the yield','increases both yield and rate'],'The classic industrial compromise.'),
 Q('If K<sub>c</sub> = 1.0 × 10⁻³ for a reaction, the equilibrium mixture contains…',['mostly reactants','mostly products','equal amounts','no reactants'],'K < 1.'),
 Q('For 2HI ⇌ H₂ + I₂, K<sub>c</sub> = 0.020. What is K<sub>c</sub> for H₂ + I₂ ⇌ 2HI?',['50','0.020','−0.020','0.00040'],'1 ÷ 0.020.')
]);

add('pu-acidbase',[
 Q('What is [H⁺] in a solution of pH 3.0?',['1.0 × 10⁻³ mol dm⁻³','3.0 mol dm⁻³','1.0 × 10³ mol dm⁻³','0.30 mol dm⁻³'],'10<sup>−pH</sup>.'),
 Q('What is [OH⁻] in a solution of pH 11 at 298 K?',['1.0 × 10⁻³ mol dm⁻³','1.0 × 10⁻¹¹ mol dm⁻³','11 mol dm⁻³','1.0 × 10⁻⁷ mol dm⁻³'],'pOH = 3.'),
 Q('Which is a weak acid?',['Ethanoic acid','Hydrochloric acid','Nitric acid','Sulfuric acid (first proton)'],'Only partly dissociates.'),
 Q('Which pair is a conjugate acid–base pair?',['HCO₃⁻ and CO₃²⁻','H₂O and OH⁻ and H₃O⁺ together','HCl and NaOH','NH₃ and NH₂⁻ and NH₄⁺ together'],'They differ by one proton.'),
 Q('An acid–base indicator is usually…',['a weak acid whose two forms have different colours','a strong acid','a buffer','a salt'],'HIn ⇌ H⁺ + In⁻.'),
 Q('An indicator changes colour roughly when pH is…',['within about ±1 of its pK<sub>in</sub>','exactly 7','above 14','below 0'],'Where [HIn] ≈ [In⁻].'),
 Q('Which titration has an equivalence point near pH 7?',['Strong acid with strong base','Weak acid with strong base','Strong acid with weak base','Weak acid with weak base'],'The salt does not hydrolyse.')
]);

add('pu-kin',[
 Q('The rate of a reaction is usually fastest…',['at the start','in the middle','at the end','at equilibrium only'],'Reactant concentrations are highest.'),
 Q('The gradient of a concentration–time graph gives…',['the rate','the rate constant','the order','the half-life'],'Draw a tangent at a chosen time.'),
 Q('Which change increases the rate constant k?',['Raising the temperature','Raising the concentration','Raising the pressure','Using larger lumps'],'k depends on T and E<sub>a</sub>.'),
 Q('On a Boltzmann distribution, a catalyst…',['moves the E<sub>a</sub> line to the left','changes the shape of the curve','moves the peak right','raises the peak'],'More molecules exceed the lower E<sub>a</sub>.'),
 Q('Why does increasing gas pressure increase rate?',['Molecules are closer together, so collide more often','Molecules move faster','E<sub>a</sub> falls','The temperature drops'],'Same effect as higher concentration.'),
 Q('A reaction takes 40 s at 20 °C. Roughly how long might it take at 30 °C?',['20 s','40 s','80 s','10 s'],'Rate roughly doubles for a 10 K rise.')
]);

add('pu-solutions',[
 Q('A solution has 0.25 mol of NaCl in 0.500 kg of water. Its molality is…',['0.50 mol kg⁻¹','0.25 mol kg⁻¹','0.125 mol kg⁻¹','2.0 mol kg⁻¹'],'0.25 ÷ 0.500.')
]);

add('pu-period',[
 Q('Which Period 3 element is a metalloid?',['Silicon','Aluminium','Phosphorus','Magnesium'],'Semiconductor with a giant structure.'),
 Q('Which Period 3 element has the largest atomic radius?',['Sodium','Chlorine','Argon','Aluminium'],'Least nuclear charge.'),
 Q('Which group contains the most reactive non-metals?',['Group 17','Group 18','Group 14','Group 2'],'The halogens.'),
 Q('Noble gases are unreactive because…',['they have full outer shells','they are metals','they have no electrons','they are gases'],'High ionisation energies.'),
 Q('First ionisation energy generally…',['increases across a period and decreases down a group','decreases across a period','increases down a group','is the same for all elements'],'Follows nuclear charge and distance.'),
 Q('Why is the first ionisation energy of Na much lower than that of Ne?',['Na’s outer electron is in a new shell further from the nucleus','Na has fewer protons','Ne has more shells','Na is smaller'],'More shielding, greater distance.'),
 Q('Which element is in the s block?',['Calcium','Iron','Chlorine','Aluminium'],'Groups 1 and 2.'),
 Q('Which oxide forms the most acidic solution in water?',['SO₃','Na₂O','MgO','Al₂O₃'],'Forms H₂SO₄.'),
 Q('Across a period, metallic character…',['decreases','increases','stays constant','rises then falls'],'Elements hold electrons more tightly.'),
 Q('An element has the electron configuration 1s² 2s² 2p⁶ 3s² 3p⁴. Which group is it in?',['16','14','4','6'],'Six outer electrons: sulfur.'),
 Q('Which element has the highest electronegativity?',['Fluorine','Chlorine','Oxygen','Caesium'],'Top right of the table.')
]);

add('pu-g2',[
 Q('Which Group 2 metal reacts most vigorously with water?',['Barium','Magnesium','Calcium','Beryllium'],'Lowest ionisation energies.'),
 Q('Group 2 elements are called the…',['alkaline earth metals','alkali metals','halogens','transition metals'],'Their oxides are alkaline.'),
 Q('What is the formula of strontium chloride?',['SrCl₂','SrCl','Sr₂Cl','SrCl₃'],'Sr²⁺ and two Cl⁻.')
]);

add('pu-trans',[
 Q('Which ion is coloured in aqueous solution?',['Ni²⁺','Zn²⁺','Sc³⁺','Na⁺'],'d⁸ with a partly filled d subshell.'),
 Q('Ammonia added slowly to Cu²⁺(aq) first gives…',['a pale blue precipitate','a deep blue solution immediately','a white precipitate','no change'],'Then it dissolves in excess.')
]);

add('pu-pblock',[
 Q('Group 14 elements have how many outer electrons?',['4','2','6','14'],'ns² np².'),
 Q('Which Group 14 oxide is a gas at room temperature?',['CO₂','SiO₂','SnO₂','PbO'],'A simple molecule.'),
 Q('Why is SiO₂ hard and high-melting?',['It is a giant covalent lattice','It has hydrogen bonds','It is ionic','It is made of small molecules'],'Each Si bonded to four O.'),
 Q('Which is the most metallic element in Group 14?',['Lead','Carbon','Silicon','Germanium'],'Bottom of the group.'),
 Q('What is the oxidation number of Pb in PbO₂?',['+4','+2','−4','+1'],'x − 4 = 0.'),
 Q('Which lead compound is a strong oxidising agent?',['PbO₂','PbO','PbCl₂','PbSO₄'],'Pb(IV) is reduced to Pb(II).'),
 Q('Which oxidation state becomes more stable down Group 14?',['+2','+4','−4','0'],'The inert pair effect.'),
 Q('SnCl₂ reduces Fe³⁺ to Fe²⁺. Tin is…',['oxidised from +2 to +4','reduced from +4 to +2','unchanged','oxidised to +6'],'Sn²⁺ → Sn⁴⁺ + 2e⁻.'),
 Q('Which Group 14 element forms diamond?',['Carbon','Silicon','Tin','Lead'],'An allotrope of carbon.'),
 Q('Silicon dioxide is classified as…',['an acidic oxide','a basic oxide','a neutral oxide','amphoteric'],'It reacts with hot concentrated alkali.'),
 Q('CO₂ dissolves in water to form…',['a weakly acidic solution','a strongly acidic solution','an alkaline solution','a neutral solution'],'Carbonic acid.'),
 Q('PbO reacts with both HNO₃ and NaOH, so it is…',['amphoteric','acidic','basic only','neutral'],'Like SnO.'),
 Q('Which Group 14 element is the best electrical conductor?',['Lead','Carbon (diamond)','Silicon','Germanium'],'A true metal.'),
 Q('Which tetrachloride is a liquid that fumes in moist air?',['SiCl₄','CCl₄','PbCl₂','SnO₂'],'It hydrolyses, releasing HCl.'),
 Q('Why does Pb²⁺ rather than Pb⁴⁺ dominate lead chemistry?',['The 6s² electrons are held tightly and rarely used in bonding','Pb has no s electrons','Pb⁴⁺ is too large','Lead is a non-metal'],'Relativistic stabilisation of 6s.'),
 Q('The trend in melting points down Group 14 is…',['generally decreasing (C and Si high; Sn and Pb low)','increasing','constant','highest for lead'],'Giant covalent to metallic.'),
 Q('Silicon is extracted from sand by…',['reduction with carbon at high temperature','electrolysis of aqueous SiO₂','heating with water','dissolving in acid'],'SiO₂ + 2C → Si + 2CO.'),
 Q('Which oxide of Group 14 is the most basic?',['PbO','CO₂','SiO₂','GeO₂'],'Basic character increases down the group.')
]);
})();
