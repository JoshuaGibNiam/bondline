/* Bondline version 47: structured exam questions, part 4 (alkanes, alkenes, arenes, halogenoalkanes, alcohols,
   phenol, carbonyls, carboxylic acids). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- Alkanes ---------- */
S['pu-alkane']=[
{id:'alk-combust',title:'Burning alkanes: complete and incomplete combustion',
 stem:`<p>Octane, C₈H₁₈, is a major component of petrol. Δ<sub>c</sub>H(octane) = −5470 kJ mol⁻¹. Density of octane = 0.703 g cm⁻³.</p>`,
 parts:[
  O('Write a balanced equation for the complete combustion of octane.',[['C₈H₁₈ + 12½O₂ → 8CO₂ + 9H₂O (or 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O)','12.?½|12\\.5|25\\s*O|8\\s*CO|16\\s*CO']],1,''),
  N('Calculate the energy released when 1.00 dm³ of octane burns completely, in kJ. (M<sub>r</sub> = 114)',33700,'kJ',3,'<p>Mass = 1000 cm³ × 0.703 = 703 g. Moles = 703 ÷ 114 = 6.17 mol. Energy = 6.17 × 5470 = <b>33 700 kJ</b> (about 34 MJ).</p>',{tol:0.02}),
  O('Explain how carbon monoxide forms in a car engine and why it is dangerous.',[['Incomplete combustion when there is not enough oxygen','incomplete|not enough oxygen|limited oxygen'],['CO binds to haemoglobin more strongly than oxygen, so the blood carries less oxygen','haemoglobin|hemoglobin|blood']],2,''),
  O('A catalytic converter removes CO and NO. Write an equation for the reaction and name a metal used.',[['2CO + 2NO → 2CO₂ + N₂','2\\s*CO.*2\\s*NO|N.?2'],['Platinum, rhodium or palladium','platinum|rhodium|palladium|Pt|Rh|Pd']],2,''),
  C('Why do branched alkanes have lower boiling points than straight-chain isomers?',['Fewer points of contact between molecules, so weaker London forces','They have fewer electrons','They cannot form permanent dipoles','They have stronger covalent bonds'],1,'<p>Branched molecules are more compact (more spherical), so less surface area is in contact and the instantaneous dipole forces are weaker.</p>')]}
];

/* ---------- Alkenes ---------- */
S['pu-alkene']=[
{id:'ale-hbr',title:'Electrophilic addition to propene',
 stem:`<p>Propene reacts with hydrogen bromide at room temperature. Two products are possible, but one is formed in much greater amount.</p>`,
 parts:[
  O('Describe the mechanism of the reaction, naming the type of mechanism.',[['Electrophilic addition','electrophilic addition'],['The π electrons of C=C attack the δ+ H of H–Br; the H–Br bond breaks heterolytically giving Br⁻','π|pi|δ\\+|heterolytic|curly arrow'],['A carbocation forms, then Br⁻ (lone pair) attacks the carbocation','carbocation|carbonium|Br⁻ attack|bromide attack']],3,''),
  T('Name the major product.',['2-bromopropane','2 bromopropane','2bromopropane'],1,'<p><b>2-bromopropane</b>, CH₃CHBrCH₃.</p>'),
  O('Explain why 2-bromopropane is the major product.',[['It comes from a secondary carbocation (CH₃C⁺HCH₃), the minor product from a primary one','secondary|primary'],['The secondary carbocation is more stable because it has two alkyl groups pushing electron density towards the positive carbon (positive inductive effect)','alkyl|inductive|electron.?releas|electron.?donat|stable']],2,''),
  O('Describe a test for an alkene, with the result.',[['Shake with bromine water','bromine water'],['It changes from orange (brown) to colourless','orange|brown.*colourless|decolouri']],2,''),
  N('Poly(propene) is made from propene. A polymer chain has an average M<sub>r</sub> of 210 000. How many monomer units, on average, are in a chain? (M<sub>r</sub> propene = 42.0)',5000,'',1,'<p>210 000 ÷ 42.0 = <b>5000</b>.</p>',{tol:0.01})]}
];

/* ---------- Benzene and arenes ---------- */
S['pu-arene']=[
{id:'ar-nitration',title:'Nitration of benzene and the stability of the ring',
 stem:`${TB(['Reaction','ΔH / kJ mol⁻¹'],[['Cyclohexene + H₂ → cyclohexane','−120'],['Benzene + 3H₂ → cyclohexane','−208']])}`,
 parts:[
  N('Calculate the enthalpy change expected for hydrogenation of the imaginary "cyclohexa-1,3,5-triene" with three separate C=C bonds.',-360,'kJ mol⁻¹',1,'<p>3 × (−120) = <b>−360 kJ mol⁻¹</b>.</p>',{tol:0}),
  O('Use the data to explain the stability of benzene.',[['Benzene releases 152 kJ mol⁻¹ less energy than expected','152|less (energy|exothermic)'],['so it is more stable than a structure with three separate C=C bonds','more stable'],['because its π electrons are delocalised in a ring above and below the plane','delocalis']],3,''),
  O('Write equations to show how the electrophile is made in the nitration of benzene.',[['HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻ (or HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O)','NO.?2.?\\+|nitronium|NO₂⁺']],1,''),
  O('Describe the mechanism of nitration, explaining why benzene undergoes substitution rather than addition.',[['Electrophilic substitution: delocalised electrons attack NO₂⁺, forming an intermediate with the ring partly broken','electrophilic substitution|attack.*NO|intermediate'],['H⁺ is lost so the delocalised ring is restored','lose.*H|H\\+.*(lost|removed)|restore'],['Addition would destroy the stable delocalised system permanently','addition.*destroy|lose.*stability|delocalisation (is )?lost']],3,''),
  C('Why must the temperature be kept below about 55 °C?',['Above this, more than one nitro group is substituted','The catalyst decomposes','Benzene boils at 55 °C','The reaction becomes endothermic'],1,'<p>At higher temperatures, further nitration gives 1,3-dinitrobenzene.</p>')]}
];

/* ---------- Halogenoalkanes ---------- */
S['pu-halo']=[
{id:'hal-rates',title:'Comparing hydrolysis of halogenoalkanes',
 stem:`<p>A student adds a few drops of each halogenoalkane to ethanol and aqueous silver nitrate at 50 °C and times how long a precipitate takes to appear.</p>${TB(['Halogenoalkane','1-chlorobutane','1-bromobutane','1-iodobutane'],[['Time / s','Over 600','210','48']])}`,
 parts:[
  O('Explain why ethanol is used and how the precipitate forms.',[['Ethanol is a common solvent: halogenoalkanes do not dissolve in water','solvent|dissolve|mix'],['Water hydrolyses the C–X bond, releasing X⁻ ions, which react with Ag⁺ to form AgX','hydrolys|Ag\\+|AgX|halide ion']],2,''),
  O('Explain the order of reactivity.',[['The C–I bond is the weakest (lowest bond enthalpy) and C–Cl the strongest','bond (enthalpy|energy|strength)|weakest'],['Bond strength matters more than polarity; C–Cl is the most polar but reacts slowest','polar']],2,''),
  O('2-bromo-2-methylpropane reacts much faster than 1-bromobutane. Name and describe the mechanism that tertiary halogenoalkanes use.',[['S<sub>N</sub>1','SN1|S.?N.?1'],['The C–Br bond breaks first to form a tertiary carbocation (slow, rate-determining step)','carbocation|slow|first'],['The nucleophile then attacks the carbocation quickly','then|fast|attack']],3,''),
  C('What is the rate equation for an S<sub>N</sub>2 reaction of 1-bromobutane with OH⁻?',['rate = k[C₄H₉Br][OH⁻]','rate = k[C₄H₉Br]','rate = k[OH⁻]','rate = k[C₄H₉Br]²'],1,'<p>One step involving both species: second order overall.</p>'),
  O('Halogenoalkanes react with ethanolic KOH to form alkenes. State the conditions that favour elimination over substitution.',[['Ethanol as solvent (not water), with hot / heated under reflux conditions','ethanol|hot|heat|reflux'],['OH⁻ acts as a base (removing H⁺) rather than a nucleophile; tertiary halogenoalkanes eliminate most readily','base|tertiary']],2,'')]}
];

/* ---------- Alcohols ---------- */
S['pu-oh']=[
{id:'oh-oxid',title:'Oxidising butanol isomers',
 stem:`<p>Butan-1-ol, butan-2-ol and 2-methylpropan-2-ol are heated with acidified potassium dichromate(VI).</p>`,
 parts:[
  O('Classify each alcohol as primary, secondary or tertiary.',[['Butan-1-ol primary','1-ol.*primary|primary.*butan-1'],['Butan-2-ol secondary','2-ol.*secondary|secondary.*butan-2'],['2-methylpropan-2-ol tertiary','tertiary']],3,''),
  C('Which alcohol does not change the colour of the dichromate?',['2-methylpropan-2-ol','Butan-1-ol','Butan-2-ol','All of them change it'],1,'<p>Tertiary alcohols have no H on the carbon bearing the OH, so they are not oxidised; the solution stays orange.</p>'),
  O('Explain how you would make butanal, rather than butanoic acid, from butan-1-ol.',[['Use distillation: distil off the aldehyde as it forms','distil'],['Butanal has a lower boiling point (no hydrogen bonding), so it leaves before it can be oxidised further','lower boiling|leaves|escape|no hydrogen bond'],['Use excess alcohol / limited oxidising agent','excess alcohol|limited|not enough oxidising']],2,''),
  T('Name the product when butan-2-ol is oxidised.',['butanone','butan-2-one','2-butanone','butan2one'],1,'<p>Butanone, CH₃COCH₂CH₃. Secondary alcohols give ketones.</p>'),
  O('Describe a test that distinguishes butanal from butanone, giving the result for each.',[['Tollens’ reagent (or Fehling’s / Benedict’s), warmed','tollen|fehling|benedict'],['Butanal: silver mirror (or brick-red precipitate)','silver|mirror|brick|red'],['Butanone: no change','no change|no reaction|stays']],3,'')]}
];

/* ---------- Phenol ---------- */
S['pu-phenol']=[
{id:'ph-bromine',title:'Phenol, bromine water and acidity',
 stem:`<p>Phenol, C₆H₅OH, reacts with bromine water at room temperature without a catalyst. Benzene does not.</p>`,
 parts:[
  O('Describe what you see when bromine water is added to phenol.',[['The bromine water is decolourised (orange to colourless)','decolour|colourless'],['A white precipitate forms (2,4,6-tribromophenol)','white precipitate']],2,''),
  O('Explain why phenol reacts with bromine so much more easily than benzene.',[['A lone pair on the oxygen is delocalised into the ring','lone pair'],['This increases the electron density of the ring','electron density|electron.rich'],['so the ring polarises Br₂ / attracts electrophiles more strongly','polaris|attract|electrophile']],3,''),
  N('Calculate the mass of 2,4,6-tribromophenol formed from 0.470 g of phenol. (M<sub>r</sub>: phenol 94.0, C₆H₂Br₃OH 330.7)',1.65,'g',2,'<p>n(phenol) = 0.470 ÷ 94.0 = 5.00 × 10⁻³ mol. 1 : 1, so mass = 5.00 × 10⁻³ × 330.7 = <b>1.65 g</b>.</p>'),
  C('Put phenol, ethanol and water in order of increasing acidity.',['Ethanol < water < phenol','Phenol < water < ethanol','Water < ethanol < phenol','Ethanol < phenol < water'],1,'<p>The phenoxide ion is stabilised because its negative charge spreads into the ring. The ethoxide ion is destabilised by the electron-pushing ethyl group.</p>'),
  O('Phenol dissolves in NaOH(aq) but not in NaHCO₃(aq). Explain what this tells you.',[['Phenol is acidic enough to react with a strong base (forming sodium phenoxide)','phenoxide|react.*NaOH|strong base'],['but it is too weak an acid to react with carbonate / hydrogencarbonate (no CO₂); carboxylic acids are stronger','too weak|weaker than carboxylic|no CO']],2,'')]}
];

/* ---------- Aldehydes and ketones ---------- */
S['pu-carbonyl']=[
{id:'cb-hcn',title:'Nucleophilic addition of HCN',
 stem:`<p>Ethanal, CH₃CHO, reacts with HCN in the presence of a small amount of KCN to form 2-hydroxypropanenitrile.</p>`,
 parts:[
  O('Describe the mechanism, naming it.',[['Nucleophilic addition','nucleophilic addition'],['CN⁻ attacks the δ+ carbon of C=O; the π bond breaks, putting a negative charge on O','CN.*attack|δ\\+|π|negative.*O'],['The O⁻ intermediate takes H⁺ from HCN (or water), reforming CN⁻','H\\+|HCN|protonat']],3,''),
  O('Explain why KCN is added rather than using HCN alone.',[['HCN is a weak acid, so it supplies very few CN⁻ ions','weak acid|few CN|little CN'],['CN⁻ is the nucleophile that starts the reaction','nucleophile']],2,''),
  O('The product is a racemic mixture. Explain why.',[['The carbonyl group is planar (trigonal planar)','planar'],['CN⁻ attacks from either face with equal probability, giving equal amounts of the two enantiomers','either (side|face)|equal']],2,''),
  O('Describe the test with 2,4-dinitrophenylhydrazine (2,4-DNPH) and explain how it identifies a specific carbonyl compound.',[['An orange/yellow precipitate forms with aldehydes and ketones','orange|yellow|precipitate'],['The precipitate is purified by recrystallisation and its melting point measured','recrystallis|melting point'],['and compared with known values (data book) to identify the compound','compare|data|known']],3,''),
  C('Which reagent reduces ethanal to ethanol?',['NaBH₄','K₂Cr₂O₇/H⁺','Tollens’ reagent','KCN'],1,'<p>NaBH₄ supplies the hydride ion (H⁻), a nucleophile, which adds to the C=O.</p>')]}
];

/* ---------- Carboxylic acids ---------- */
S['pu-acid']=[
{id:'ac-ester',title:'From vinegar to an ester',
 stem:`<p>A student makes ethyl ethanoate by heating 12.0 g of ethanoic acid with 11.5 g of ethanol and a little concentrated sulfuric acid under reflux. She gets 11.4 g of pure ester after purification.</p>`,
 parts:[
  N('Calculate the amounts of ethanoic acid (M<sub>r</sub> 60.0) and ethanol (M<sub>r</sub> 46.0) used. Give the amount of ethanoic acid in mol.',0.200,'mol',1,'<p>Ethanoic acid: 12.0 ÷ 60.0 = <b>0.200 mol</b>. Ethanol: 11.5 ÷ 46.0 = 0.250 mol.</p>'),
  C('Which reagent is limiting?',['Ethanoic acid','Ethanol','Sulfuric acid','Neither'],1,'<p>They react 1 : 1, and there is less ethanoic acid (0.200 mol).</p>'),
  N('Calculate the percentage yield. (M<sub>r</sub> ethyl ethanoate = 88.0)',64.8,'%',2,'<p>Theoretical yield = 0.200 × 88.0 = 17.6 g. Yield = 11.4 ÷ 17.6 × 100 = <b>64.8%</b>.</p>',{tol:0.01}),
  O('Give two reasons why the yield is less than 100%.',[['The reaction is reversible / reaches equilibrium','reversible|equilibrium'],['Product is lost during purification (separating, washing, distilling)','lost|purification|transfer|separat']],2,''),
  O('After reflux, the mixture is shaken with sodium carbonate solution in a separating funnel. Explain why, and what you would see.',[['Sodium carbonate neutralises / removes leftover acids (ethanoic and sulfuric)','neutralis|remove.*acid'],['Effervescence / bubbles of CO₂ are seen; release the pressure (invert and open the tap)','bubble|fizz|effervesc|CO.?2']],2,''),
  O('Describe a chemical test that distinguishes ethanoic acid from ethanol.',[['Add sodium carbonate (or hydrogencarbonate)','carbonate'],['Ethanoic acid fizzes (CO₂, turns limewater milky); ethanol does not','fizz|effervesc|bubble|CO.?2']],2,'')]}
];
})();
