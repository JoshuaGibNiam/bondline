/* Bondline version 47: structured exam questions, part 5 (acid derivatives, amines, amino acids, polymers, synthesis,
   spectroscopy, purification, biomolecules, named reactions). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---------- Acyl chlorides, esters and amides ---------- */
S['pu-deriv']=[
{id:'dv-aspirin',title:'Making aspirin: acyl chloride or anhydride?',
 stem:`<p>Aspirin is made by acylating the OH group of 2-hydroxybenzoic acid (salicylic acid). Industry uses ethanoic anhydride; in the lab ethanoyl chloride could also be used.</p>`,
 parts:[
  O('Write an equation for ethanoyl chloride reacting with water, and describe what you would see.',[['CH₃COCl + H₂O → CH₃COOH + HCl','CH.?3.?COCl.*CH.?3.?COOH|HCl'],['Steamy (misty) white fumes of HCl; the reaction is vigorous','steamy|fumes|misty|vigorous']],2,''),
  O('Name and outline the mechanism of the reaction of ethanoyl chloride with an alcohol.',[['Nucleophilic addition–elimination','addition.elimination'],['A lone pair on the alcohol O attacks the δ+ carbonyl carbon, C=O π bond breaks','lone pair|attack|δ\\+'],['C=O reforms and Cl⁻ is eliminated, then H⁺ is lost (giving HCl)','eliminat|Cl⁻|reform']],3,''),
  O('Give two reasons why industry uses ethanoic anhydride rather than ethanoyl chloride.',[['It is cheaper','cheap|cost'],['It reacts less violently / is safer and easier to control','less (violent|vigorous|reactive)|safer|control'],['It does not produce corrosive HCl gas (the by-product is ethanoic acid)','HCl|corrosive|by.?product']],2,''),
  N('2.76 g of salicylic acid (M<sub>r</sub> 138) gives 2.88 g of aspirin (M<sub>r</sub> 180). Calculate the percentage yield.',80.0,'%',2,'<p>n = 2.76 ÷ 138 = 0.0200 mol → theoretical aspirin 0.0200 × 180 = 3.60 g. Yield = 2.88 ÷ 3.60 = <b>80.0%</b>.</p>',{tol:0.01}),
  C('How could the student show that her aspirin is pure?',['It melts sharply at the data book value','It dissolves in water','It is white','It gives a colour with iron(III) chloride'],1,'<p>A pure substance melts sharply at its known melting point (about 136 °C). Impurities lower and widen the melting range. (A purple colour with FeCl₃ would show unreacted phenol group from salicylic acid.)</p>')]}
];

/* ---------- Amines, nitriles and azo dyes ---------- */
S['pu-amine']=[
{id:'am-azo',title:'From benzene to an azo dye',
 stem:`<p>Phenylamine is made from benzene in two steps, then turned into a yellow azo dye.</p><p>benzene → nitrobenzene → phenylamine → benzenediazonium chloride → azo dye</p>`,
 parts:[
  O('Give the reagents and conditions to convert nitrobenzene into phenylamine.',[['Tin (Sn) and concentrated hydrochloric acid','tin|Sn'],['Heated under reflux, then NaOH added to free the amine from its salt','reflux|heat|NaOH']],2,''),
  O('Explain why phenylamine is a much weaker base than ethylamine.',[['The lone pair on N is delocalised into the benzene ring','delocalis|into the ring'],['so it is less available to accept a proton (H⁺)','less available|accept'],['whereas the ethyl group pushes electron density onto N, making its lone pair more available','ethyl|inductive|electron.?(donat|releas|push)']],3,''),
  O('State the reagents and conditions to make benzenediazonium chloride, and explain the temperature.',[['NaNO₂ and HCl (nitrous acid made in situ)','NaNO|nitrous|HNO.?2'],['Below 10 °C (0–5 °C) because the diazonium salt decomposes (giving N₂ and phenol) at higher temperatures','below 10|0.?5|5 °C|decompos']],2,''),
  T('What compound is coupled with the diazonium ion, in alkaline solution, to give an orange-yellow dye?',['phenol','phenol in naoh','sodium phenoxide'],1,'<p><b>Phenol</b> in NaOH(aq). The diazonium ion is a weak electrophile that attacks the activated ring at the 4-position.</p>'),
  O('Explain why azo compounds are coloured.',[['The –N=N– group links two benzene rings, giving an extended delocalised system','extended|delocalis|conjugat'],['This absorbs light in the visible region; we see the complementary colour','visible|absorb|complementary']],2,'')]}
];

/* ---------- Amino acids and proteins ---------- */
S['pu-amino']=[
{id:'aa-zwit',title:'Alanine: zwitterions and electrophoresis',
 stem:`<p>Alanine is H₂NCH(CH₃)COOH. Its isoelectric point is 6.0.</p>`,
 parts:[
  O('Draw (in words) the zwitterion of alanine and explain why alanine has a high melting point.',[['H₃N⁺–CH(CH₃)–COO⁻','H.?3.?N.?\\+|NH.?3.?\\+|COO.?-|COO⁻'],['There are strong ionic attractions between zwitterions in the crystal, needing a lot of energy to break','ionic|electrostatic|attraction']],2,''),
  C('What form of alanine is present at pH 2?',['H₃N⁺CH(CH₃)COOH','H₂NCH(CH₃)COO⁻','H₃N⁺CH(CH₃)COO⁻','H₂NCH(CH₃)COOH'],1,'<p>In acid, COO⁻ picks up H⁺, so the species is positive overall.</p>'),
  O('A mixture of alanine, lysine (isoelectric point 9.7) and aspartic acid (2.8) is placed in the middle of an electrophoresis gel buffered at pH 6.0. Predict where each amino acid moves.',[['Alanine does not move (it is at its isoelectric point, no net charge)','alanine.*(not move|stay)|stay'],['Lysine is positive at pH 6, so it moves to the cathode (negative electrode)','lysine.*(cathode|negative)'],['Aspartic acid is negative at pH 6, so it moves to the anode (positive electrode)','aspartic.*(anode|positive)']],3,''),
  O('Two alanine molecules join. Name the bond formed and the type of reaction.',[['Peptide (amide) bond, –CONH–','peptide|amide|CONH'],['Condensation reaction (water is lost)','condensation']],2,''),
  N('How many different dipeptides can be made from one molecule each of alanine and glycine?',2,'',1,'<p>Ala–Gly and Gly–Ala: <b>2</b>. The order matters, because one end has a free NH₂ and the other a free COOH.</p>',{tol:0})]}
];

/* ---------- Polymers ---------- */
S['pu-poly']=[
{id:'po-nylon',title:'Nylon, PET and what happens to plastic waste',
 stem:`<p>Nylon-6,6 is made from hexane-1,6-diamine, H₂N(CH₂)₆NH₂, and hexanedioic acid, HOOC(CH₂)₄COOH.</p>`,
 parts:[
  O('Explain why nylon-6,6 is called a condensation polymer and name the linkage.',[['Each time two monomers join, a small molecule (water) is lost','water|small molecule|lost'],['Amide (peptide) linkage, –CONH–','amide|CONH']],2,''),
  T('Why is it called nylon-6,6? Give the number of carbon atoms in each monomer, e.g. "6 and 6".',['6 and 6','6,6','six and six','6 6'],1,'<p>Both monomers have six carbon atoms.</p>'),
  O('Explain why nylon is strong enough to be used for ropes.',[['Hydrogen bonds form between N–H and C=O groups on neighbouring chains','hydrogen bond'],['The chains are long and straight and can line up closely, so the forces between them are strong','line up|closely|crystalline|long']],2,''),
  O('Poly(ethene) is not biodegradable, but nylon can be hydrolysed. Explain the difference.',[['Poly(ethene) has only strong, non-polar C–C and C–H bonds','non.?polar|C.C|C.H|saturated'],['Nylon’s amide bonds are polar and can be hydrolysed by acid, alkali or enzymes','polar|hydrolys|amide']],2,''),
  O('Give one advantage and one disadvantage of disposing of plastics by incineration.',[['Advantage: releases energy that can generate electricity / reduces landfill','energy|electricity|landfill'],['Disadvantage: toxic gases (HCl from PVC, dioxins, CO) and CO₂ (greenhouse gas)','toxic|HCl|dioxin|CO.?2|greenhouse']],2,'')]}
];

/* ---------- Organic synthesis ---------- */
S['pu-synth']=[
{id:'sy-route',title:'Planning a synthesis from ethene',
 stem:`<p>A chemist wants to make propanoic acid, CH₃CH₂COOH, starting from ethene. The carbon chain must be made one carbon longer.</p>`,
 parts:[
  C('Which reaction adds one carbon to a chain?',['A halogenoalkane with KCN in ethanol','An alkene with steam','An alcohol with acidified dichromate','A carboxylic acid with an alcohol'],1,'<p>The cyanide ion substitutes for the halogen, adding a C≡N carbon.</p>'),
  O('Give the reagent and conditions for step 1, ethene → bromoethane.',[['HBr (hydrogen bromide)','HBr'],['Room temperature (electrophilic addition)','room temperature|electrophilic']],2,''),
  O('Give the reagent and conditions for step 2, bromoethane → propanenitrile.',[['KCN (potassium cyanide)','KCN|cyanide'],['in ethanol, heated under reflux','ethanol|reflux']],2,''),
  O('Give the reagent and conditions for step 3, propanenitrile → propanoic acid.',[['Dilute HCl (or H₂SO₄) / acid hydrolysis','HCl|acid|hydrolys'],['heated under reflux','reflux|heat']],2,''),
  N('Each step has a 70% yield. What is the overall percentage yield?',34.3,'%',1,'<p>0.70 × 0.70 × 0.70 = 0.343 = <b>34.3%</b>. Multi-step syntheses lose material at every stage.</p>',{tol:0.01}),
  O('Suggest one safety precaution needed for step 2 and explain why.',[['Use a fume cupboard / gloves / avoid acid','fume|glove|avoid acid'],['KCN is very toxic; with acid it releases poisonous HCN gas','toxic|poison|HCN']],2,'')]}
];

/* ---------- Analysis and spectroscopy ---------- */
S['pu-spec']=[
{id:'sp-unknown',title:'Identifying an unknown compound from its spectra',
 stem:`<p>Compound Q contains carbon, hydrogen and oxygen only. By mass it is 54.5% C and 9.1% H.</p>
 <p><b>Mass spectrum:</b> molecular ion peak at m/z = 88.<br><b>IR spectrum:</b> strong, sharp absorption at 1740 cm⁻¹; no broad absorption between 2500 and 3300 cm⁻¹.<br><b>¹H NMR:</b></p>${TB(['δ / ppm','Relative area','Splitting'],[['1.3','3','triplet'],['2.0','3','singlet'],['4.1','2','quartet']])}`,
 parts:[
  T('Calculate the empirical formula of Q.',['C2H4O','c₂h₄o'],2,'<p>C 54.5/12.0 = 4.54; H 9.1/1.0 = 9.1; O 36.4/16.0 = 2.28. Divide by 2.28: 2 : 4 : 1, so C₂H₄O.</p>'),
  T('Give the molecular formula of Q.',['C4H8O2','c₄h₈o₂'],1,'<p>C₂H₄O = 44; 88 ÷ 44 = 2: C₄H₈O₂.</p>'),
  O('What does the IR spectrum tell you?',[['1740 cm⁻¹ shows a C=O bond (an ester carbonyl)','C=O|carbonyl'],['No broad O–H absorption, so Q is not a carboxylic acid (or alcohol)','no.*O.?H|not.*(acid|alcohol)']],2,''),
  O('Interpret the NMR splitting of the peaks at 1.3 and 4.1 ppm.',[['Triplet (3H) at 1.3: CH₃ next to a CH₂ (n + 1 rule: 2 H neighbours)','triplet.*CH.?2|CH.?3.*next to.*CH.?2'],['Quartet (2H) at 4.1: CH₂ next to a CH₃, and the high δ shows it is attached to O','quartet.*CH.?3|next to.*O|O.CH.?2'],['Together they make an ethyl group, –OCH₂CH₃','ethyl']],3,''),
  T('Name compound Q.',['ethyl ethanoate','ethyl acetate'],1,'<p>CH₃COOCH₂CH₃, <b>ethyl ethanoate</b>. The singlet at 2.0 (3H) is the CH₃ next to C=O, with no H neighbours.</p>'),
  C('Methyl propanoate is also C₄H₈O₂. How would its NMR spectrum differ?',['The singlet (OCH₃) would be near 3.7 ppm and the quartet near 2.3 ppm','There would be no singlet','There would be four peaks','The triplet would become a doublet'],1,'<p>In CH₃CH₂COOCH₃ the OCH₃ singlet is deshielded by O (≈3.7 ppm) and the CH₂ quartet is next to C=O (≈2.3 ppm).</p>')]}
];

/* ---------- Purifying and analysing organic compounds ---------- */
S['pu-purify']=[
{id:'pf-recryst',title:'Recrystallisation and chromatography',
 stem:`<p>A student has an impure sample of benzoic acid. Benzoic acid is much more soluble in hot water than in cold water.</p>`,
 parts:[
  O('Describe how to purify the benzoic acid by recrystallisation.',[['Dissolve in the minimum volume of hot water','minimum|hot'],['Filter while hot to remove insoluble impurities','filter.*hot|hot filtration|insoluble'],['Cool slowly so crystals form; soluble impurities stay in solution','cool|crystal'],['Filter (under reduced pressure), wash with a little cold water and dry','wash|cold|dry|büchner|buchner|vacuum']],4,''),
  O('Explain why the minimum volume of hot solvent is used.',[['So the solution is saturated and as much product as possible crystallises on cooling','saturat|maximum|more crystals|yield'],['Too much solvent would keep product dissolved, lowering the yield','too much|dissolved|lower yield']],2,''),
  N('In thin-layer chromatography, a spot moves 3.6 cm while the solvent front moves 8.0 cm. Calculate the R<sub>f</sub> value.',0.45,'',1,'<p>R<sub>f</sub> = 3.6 ÷ 8.0 = <b>0.45</b>.</p>',{tol:0.01}),
  O('The pure benzoic acid gives one spot on TLC, but some impurities are colourless and invisible on the plate. Suggest two ways to see them.',[['Shine ultraviolet light on the plate (fluorescent plate)','ultraviolet|UV'],['Use a locating agent: iodine vapour or ninhydrin spray','iodine|ninhydrin|locating']],2,'')]}
];

/* ---------- Biomolecules ---------- */
S['pu-bio']=[
{id:'bi-sugar',title:'Carbohydrates, fats and vitamins',
 stem:`<p>Glucose, C₆H₁₂O₆, exists mainly as a six-membered ring. Two glucose molecules join to form maltose.</p>`,
 parts:[
  C('What type of linkage joins the two glucose units in maltose?',['A glycosidic (C–O–C) linkage','A peptide linkage','An ester linkage','A phosphodiester linkage'],1,'<p>A glycosidic bond forms between C-1 of one glucose and C-4 of the other, with loss of water.</p>'),
  N('Calculate the M<sub>r</sub> of maltose. (M<sub>r</sub> glucose = 180, water = 18)',342,'',1,'<p>2 × 180 − 18 = <b>342</b> (C₁₂H₂₂O₁₁).</p>',{tol:0}),
  O('Explain the difference between starch and cellulose in terms of structure and why humans can digest only one of them.',[['Starch is made of α-glucose; cellulose of β-glucose','α.*β|alpha.*beta'],['Cellulose chains are straight and hydrogen-bonded into fibres; starch chains coil','straight|fibre|coil|helix'],['Humans have enzymes (amylase) for α-glycosidic bonds but not for β bonds','enzyme|amylase|cellulase']],3,''),
  O('Vitamin C dissolves in water but vitamin A dissolves in fats. Explain using their structures.',[['Vitamin C has many OH groups, which form hydrogen bonds with water','OH|hydroxyl|hydrogen bond'],['Vitamin A is mostly a long hydrocarbon chain (non-polar), so it mixes with fats','hydrocarbon|non.?polar']],2,''),
  T('Which element, apart from C, H, O and N, is found in all DNA nucleotides?',['phosphorus','p'],1,'<p>Phosphorus, in the phosphate groups of the sugar–phosphate backbone.</p>')]}
];

/* ---------- Named reactions ---------- */
S['pu-named']=[
{id:'nr-grignard',title:'Grignard reagents and the Cannizzaro reaction',
 stem:`<p>Methylmagnesium bromide, CH₃MgBr, is made from bromomethane and magnesium in dry ether.</p>`,
 parts:[
  O('Explain why the reaction must be done in dry conditions.',[['Grignard reagents react with water (they are strong bases)','react.*water|strong base|destroy'],['giving methane, CH₃MgBr + H₂O → CH₄ + Mg(OH)Br, so the reagent is lost','CH.?4|methane']],2,''),
  T('CH₃MgBr reacts with ethanal, then dilute acid. Name the product.',['propan-2-ol','2-propanol','propan2ol','isopropanol','isopropyl alcohol'],1,'<p>CH₃⁻ adds to the C=O of ethanal, giving CH₃CH(OH)CH₃ after acid work-up: propan-2-ol, a secondary alcohol.</p>'),
  T('Which compound would you react CH₃MgBr with to make a tertiary alcohol, 2-methylpropan-2-ol?',['propanone','acetone','propan-2-one'],1,'<p>Propanone: (CH₃)₂C=O + CH₃⁻ → (CH₃)₃C–O⁻ → (CH₃)₃COH.</p>'),
  O('Benzaldehyde reacts with concentrated NaOH in the Cannizzaro reaction. Name the products and explain why it is a disproportionation.',[['Benzyl alcohol (phenylmethanol) and sodium benzoate','benzyl alcohol|phenylmethanol'],['One aldehyde molecule is reduced to the alcohol while another is oxidised to the carboxylate','reduced.*oxidised|oxidised.*reduced|both']],2,''),
  O('Explain why ethanal does not undergo the Cannizzaro reaction with concentrated NaOH.',[['Ethanal has α-hydrogen atoms (on the carbon next to C=O)','α.?H|alpha|hydrogen.*next'],['so it undergoes aldol condensation instead','aldol']],2,'',{only:'jn'})]}
];
})();
