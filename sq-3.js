/* Bondline version 47: structured exam questions, part 3 (atoms, orbitals, ionisation energy, bonding, shapes,
   intermolecular forces, introduction to organic chemistry, isomerism). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- Atoms, isotopes and mass spectra ---------- */
S['pu-atom']=[
{id:'at-ms',title:'Mass spectrometry of an unknown element',
 stem:`<p>A sample of an element X is analysed in a time-of-flight mass spectrometer. The spectrum shows three peaks.</p>${TB(['m/z','24','25','26'],[['Relative abundance / %','78.99','10.00','11.01']])}`,
 parts:[
  N('Calculate the relative atomic mass of X to two decimal places.',24.32,'',2,'<p>A<sub>r</sub> = (24 × 78.99 + 25 × 10.00 + 26 × 11.01) ÷ 100 = (1895.76 + 250.0 + 286.26) ÷ 100 = <b>24.32</b>.</p>',{tol:0.001}),
  T('Identify element X.',['magnesium','mg'],1,'<p>A<sub>r</sub> 24.3 is <b>magnesium</b>, which has three stable isotopes: ²⁴Mg, ²⁵Mg and ²⁶Mg.</p>'),
  O('Explain how the atoms are ionised by electron impact, and why the ions must be ionised before they are accelerated.',[['A high-energy electron (from an electron gun) knocks an electron off each atom: X(g) + e⁻ → X⁺(g) + 2e⁻','knock|electron gun|high.energy|2e'],['Only charged particles can be accelerated (by the electric field) and detected','charged|electric field|detect']],2,''),
  O('All the ions are given the same kinetic energy. Explain why the ²⁴X⁺ ions reach the detector first.',[['KE = ½mv², so for the same kinetic energy lighter ions move faster','½|lighter|faster|v.?2|velocity'],['They take less time to travel the fixed length of the flight tube','less time|shorter time|flight tube']],2,''),
  N('Using KE = ½mv², a ²⁴Mg⁺ ion has a kinetic energy of 1.60 × 10⁻¹⁶ J. Its mass is 3.98 × 10⁻²⁶ kg. Calculate the time it takes to travel 1.50 m, in microseconds.',16.7,'μs',3,'<p>v = √(2KE/m) = √(2 × 1.60 × 10⁻¹⁶ ÷ 3.98 × 10⁻²⁶) = √(8.04 × 10⁹) = 8.97 × 10⁴ m s⁻¹.<br>t = 1.50 ÷ 8.97 × 10⁴ = 1.67 × 10⁻⁵ s = <b>16.7 μs</b>.</p>',{tol:0.02,only:'a'})]}
];

/* ---------- Electrons, orbitals and configurations ---------- */
S['pu-orb']=[
{id:'orb-ions',title:'Electron configurations and the 4s/3d puzzle',
 stem:`<p>Electrons fill the 4s orbital before 3d, but transition metals lose their 4s electrons first when they form ions.</p>`,
 parts:[
  T('Give the full electronic configuration of an iron atom (Z = 26).',['1s22s22p63s23p63d64s2','1s22s22p63s23p64s23d6','/1s\\s*[2²]\\s*2s\\s*[2²]\\s*2p\\s*[6⁶]\\s*3s\\s*[2²]\\s*3p\\s*[6⁶]\\s*(3d\\s*[6⁶]\\s*4s\\s*[2²]|4s\\s*[2²]\\s*3d\\s*[6⁶])/i'],1,'<p>1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s².</p>'),
  T('Give the configuration of Fe³⁺, starting from [Ar].',['[Ar]3d5','ar3d5','[ar]3d⁵','[Ar] 3d⁵'],1,'<p>Lose both 4s electrons, then one 3d: [Ar] 3d⁵.</p>'),
  O('Fe²⁺ is easily oxidised to Fe³⁺ in air. Use the configurations to suggest why.',[['Fe³⁺ has a half-filled 3d⁵ sub-shell (one electron in each orbital)','half.?fill|3d.?5|3d⁵'],['which is especially stable (less electron repulsion / no paired 3d electrons)','stable|repulsion|paired']],2,''),
  C('How many unpaired electrons does an Fe³⁺ ion have?',['5','3','1','0'],1,'<p>Five 3d orbitals, five electrons, one in each (Hund’s rule): <b>5</b> unpaired electrons.</p>'),
  O('Draw (in words) the shapes of an s orbital and a p orbital, and state how many of each type there are in the n = 2 shell.',[['s orbital is spherical; p orbital is dumbbell-shaped','spher.*dumb|dumb.*spher'],['n = 2 has one 2s and three 2p orbitals (2p<sub>x</sub>, 2p<sub>y</sub>, 2p<sub>z</sub>)','one.*three|1.*3|three']],2,'')]}
];

/* ---------- Ionisation energy ---------- */
S['pu-ie']=[
{id:'ie-succ',title:'Successive ionisation energies',
 stem:`<p>The first eight ionisation energies of an element Y in Period 3 are shown.</p>${TB(['IE','1st','2nd','3rd','4th','5th','6th','7th','8th'],[['kJ mol⁻¹','1000','2250','3360','4560','7010','8500','27 100','31 700']])}`,
 parts:[
  C('Which group is Y in?',['Group 16','Group 14','Group 15','Group 17'],1,'<p>The big jump is between the 6th (8500) and 7th (27 100). So six electrons are in the outer shell: <b>Group 16</b>.</p>'),
  T('Identify element Y.',['sulfur','sulphur','s'],1,'<p>Period 3, Group 16: <b>sulfur</b>.</p>'),
  O('Explain why there is a large jump between the 6th and 7th ionisation energies.',[['The 7th electron is removed from an inner shell (n = 2), closer to the nucleus','inner|n.?=.?2|closer|second shell'],['It is less shielded / feels a much greater attraction from the nucleus','shield|attraction|effective nuclear']],2,''),
  O('The first ionisation energy of sulfur (1000) is lower than that of phosphorus (1012). Explain why.',[['In S the electron is removed from a 3p orbital that contains a pair of electrons','pair'],['Repulsion between the paired electrons makes it easier to remove one','repulsion|repel']],2,''),
  O('Explain the general increase in first ionisation energy across Period 3.',[['Nuclear charge increases (more protons)','nuclear charge|protons'],['Electrons are added to the same shell, so shielding is similar','same shell|shielding'],['Attraction for the outer electrons increases and the atomic radius decreases','attraction|radius|smaller']],3,'')]}
];

/* ---------- Bonding ---------- */
S['pu-bond']=[
{id:'bd-alcl3',title:'Aluminium chloride: ionic or covalent?',
 stem:`<p>Aluminium chloride sublimes at 178 °C. In the vapour it exists as Al₂Cl₆ molecules. Sodium chloride melts at 801 °C.</p>`,
 parts:[
  O('Explain, in terms of ion size and charge, why aluminium chloride has a lot of covalent character.',[['Al³⁺ is small and highly charged (high charge density)','small|charge density|highly charged'],['It strongly polarises (distorts) the electron cloud of the large Cl⁻ ion, so electrons are shared','polaris|distort']],2,''),
  O('Describe the bonding in Al₂Cl₆, including the type of bond that holds the two AlCl₃ units together.',[['Each AlCl₃ unit has covalent Al–Cl bonds','covalent'],['A lone pair on a Cl atom of one unit forms a dative (coordinate) bond to the Al of the other','dative|coordinate'],['because Al in AlCl₃ has only six outer electrons (an empty orbital)','six|empty|electron deficient']],3,''),
  T('What is the shape around each aluminium atom in Al₂Cl₆?',['tetrahedral','tetrahedron'],1,'<p>Four bonding pairs around each Al: <b>tetrahedral</b>.</p>'),
  O('Explain the large difference in melting point between NaCl and AlCl₃.',[['NaCl is a giant ionic lattice with strong electrostatic attraction in all directions','giant|lattice|ionic|electrostatic'],['AlCl₃ / Al₂Cl₆ is made of simple molecules with weak intermolecular forces between them','molecul|intermolecular|weak']],2,''),
  O('Aluminium chloride fumes in moist air and its solution is acidic. Explain with an equation.',[['It hydrolyses: AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl (or [Al(H₂O)₆]³⁺ loses H⁺)','hydrolys|HCl|H.?\\+|Al\\(OH\\)'],['HCl gas forms (the fumes) / the solution contains H⁺, so it is acidic','HCl|H\\+|acid']],2,'')]}
];

/* ---------- Shapes of molecules ---------- */
S['pu-shape']=[
{id:'sh-vsepr',title:'Predicting shapes with VSEPR',
 stem:`<p>The shapes of molecules and ions can be predicted from the number of electron pairs around the central atom.</p>`,
 parts:[
  O('State the basic idea of VSEPR theory.',[['Electron pairs around the central atom repel each other','repel'],['They arrange themselves as far apart as possible; lone pairs repel more than bonding pairs','far apart|minimi|lone pair.*more|lp.lp']],2,''),
  C('What is the shape of the PCl₅ molecule?',['Trigonal bipyramidal','Square pyramidal','Octahedral','Square planar'],1,'<p>Five bonding pairs, no lone pairs: trigonal bipyramidal, with bond angles 90° and 120°.</p>'),
  C('What is the shape of XeF₄?',['Square planar','Tetrahedral','Octahedral','See-saw'],1,'<p>Xe has 8 outer electrons; four make bonds, leaving two lone pairs. Six pairs give an octahedral arrangement; the two lone pairs sit opposite each other, so the atoms form a <b>square plane</b>.</p>'),
  N('Predict the H–N–H bond angle in NH₄⁺, in degrees.',109.5,'°',1,'<p>Four bonding pairs and no lone pairs: tetrahedral, <b>109.5°</b>.</p>',{tol:0.01}),
  O('Explain why the bond angle in H₂O (104.5°) is smaller than in NH₃ (107°).',[['Oxygen in water has two lone pairs; nitrogen in ammonia has one','two lone|2 lone'],['Lone pairs repel more strongly than bonding pairs, so the bonds are pushed closer together','repel.*more|more.*repul|stronger repul']],2,''),
  O('State the hybridisation of carbon in ethene and describe how the π bond forms.',[['sp²','sp2|sp²'],['The unhybridised p orbitals on the two carbons overlap sideways, above and below the plane of the molecule','sideways|side.on|above and below|p orbital']],2,'',{only:'asijn'})]}
];

/* ---------- Intermolecular forces ---------- */
S['pu-imf']=[
{id:'imf-bp',title:'Boiling points of hydrides',
 stem:`${TB(['Hydride','H₂O','H₂S','H₂Se','H₂Te'],[['Boiling point / °C','100','−60','−41','−2']])}`,
 parts:[
  O('Explain the trend in boiling point from H₂S to H₂Te.',[['The molecules have more electrons / are larger','more electrons|larger|bigger'],['so the instantaneous dipole–induced dipole (London / van der Waals) forces get stronger, needing more energy to overcome','london|van der waals|instantaneous|dispersion']],2,''),
  O('Explain why water has a much higher boiling point than expected from this trend.',[['Water molecules form hydrogen bonds with each other','hydrogen bond'],['Oxygen is very electronegative and has lone pairs; the H attached to O is δ+','electronegativ|lone pair|δ\\+'],['Hydrogen bonds are much stronger than the other intermolecular forces, so more energy is needed to separate the molecules','stronger|more energy']],3,''),
  C('Each water molecule can form, on average, up to how many hydrogen bonds?',['4','2','1','3'],1,'<p>Two δ+ hydrogens and two lone pairs: up to <b>four</b> hydrogen bonds, which is why ice has an open tetrahedral structure.</p>'),
  O('Explain why ice is less dense than liquid water.',[['In ice, each molecule is hydrogen-bonded to four others in an open, regular lattice','open|lattice|regular|tetrahedral'],['The molecules are held further apart than in the liquid, where the structure partly collapses','further apart|more space|collapse|closer in liquid']],2,''),
  O('Propanone (M<sub>r</sub> 58) boils at 56 °C while butane (M<sub>r</sub> 58) boils at −1 °C. Explain.',[['Propanone has a polar C=O bond, so it has permanent dipole–dipole forces','permanent|dipole|polar'],['Butane has only London forces; with the same number of electrons, propanone’s extra forces raise its boiling point','only.*(london|van der waals)|same.*electrons']],2,'')]}
];

/* ---------- Introduction to organic chemistry ---------- */
S['pu-org']=[
{id:'org-cracking',title:'Cracking, fuels and free radicals',
 stem:`<p>Decane, C₁₀H₂₂, is cracked over a zeolite catalyst. One possible reaction is:</p><p>C₁₀H₂₂ → C₆H₁₄ + 2X</p>`,
 parts:[
  T('Give the molecular formula of X.',['C2H4','c₂h₄'],1,'<p>Carbon: 10 − 6 = 4 shared between 2X, so 2 each. Hydrogen: 22 − 14 = 8, so 4 each. X is C₂H₄, ethene.</p>'),
  O('Give two reasons why oil companies crack long-chain alkanes.',[['Shorter alkanes (e.g. for petrol) are in greater demand than long ones','demand|petrol|fuel'],['Cracking makes alkenes, which are used to make polymers and other chemicals','alkene|polymer|plastic']],2,''),
  O('Methane reacts with chlorine in ultraviolet light. Write the initiation step and two propagation steps.',[['Initiation: Cl₂ → 2Cl• (UV light)','Cl.?2.*2\\s*Cl|homolytic|initiation'],['CH₄ + Cl• → •CH₃ + HCl','CH.?4.*HCl|CH.?3•|•CH.?3'],['•CH₃ + Cl₂ → CH₃Cl + Cl•','CH.?3.?Cl']],3,''),
  C('Which is a termination step?',['•CH₃ + •CH₃ → C₂H₆','CH₄ + Cl• → •CH₃ + HCl','Cl₂ → 2Cl•','CH₃Cl + Cl• → •CH₂Cl + HCl'],1,'<p>Two radicals join and remove themselves from the chain. This also explains why traces of ethane form.</p>'),
  O('Explain why free-radical substitution is not a good way to make pure chloromethane.',[['Further substitution happens, giving CH₂Cl₂, CHCl₃ and CCl₄','further|CH.?2.?Cl.?2|CCl.?4|multiple'],['Termination steps also give side products such as ethane, so a mixture forms that has to be separated','mixture|ethane|side product']],2,'')]}
];

/* ---------- Isomerism ---------- */
S['pu-iso']=[
{id:'iso-c4h8',title:'The isomers of C₄H₈ and lactic acid',
 stem:`<p>There are several structural and stereoisomers with the formula C₄H₈ that are alkenes. Lactic acid, CH₃CH(OH)COOH, is found in sour milk and in muscles.</p>`,
 parts:[
  N('How many alkene isomers (including stereoisomers) have the formula C₄H₈?',4,'',2,'<p>But-1-ene, <i>cis</i>-but-2-ene, <i>trans</i>-but-2-ene and 2-methylpropene: <b>4</b>. (Cyclobutane and methylcyclopropane are also C₄H₈ but are not alkenes.)</p>',{tol:0}),
  O('Explain why but-2-ene has geometric (E/Z or cis/trans) isomers but but-1-ene does not.',[['Rotation about the C=C double bond is restricted','restricted|no rotation|cannot rotate'],['In but-2-ene each carbon of the C=C has two different groups; in but-1-ene one carbon has two H atoms','different groups|two H|two hydrogen|same groups']],2,''),
  O('Explain why lactic acid shows optical isomerism, and describe how the two isomers can be told apart.',[['It has a chiral carbon: four different groups (H, OH, CH₃, COOH) on one carbon','chiral|four different|asymmetric'],['The two enantiomers are non-superimposable mirror images','mirror'],['They rotate plane-polarised light in opposite directions (by equal amounts)','plane.polari|rotate']],3,''),
  C('Lactic acid made in the lab from ethanal (via a cyanohydrin) has no effect on plane-polarised light. Why?',['It is a racemic mixture of equal amounts of both enantiomers','It is not chiral','It has geometric isomers instead','The product is not lactic acid'],1,'<p>CN⁻ attacks the planar C=O equally from both faces, so a 50 : 50 (racemic) mixture forms and the rotations cancel out.</p>'),
  O('Suggest why a drug company would want to make only one enantiomer of a chiral drug.',[['Only one enantiomer fits the receptor / enzyme active site (they are also chiral)','fit|receptor|active site|bind'],['The other enantiomer may do nothing (wasted dose) or have harmful side effects (e.g. thalidomide)','side effect|harmful|thalidomide|less effective|inactive']],2,'')]}
];
})();
