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
  O('Write an equation for ethanoyl chloride reacting with water, and describe what you would see.',[['CH₃COCl + H₂O → CH₃COOH + HCl','eqn(ch3cocl + h2o -> ch3cooh/ch3co2h + hcl)'],['Steamy (misty) white fumes of HCl; the reaction is vigorous','(steam|fume|mist|smok)\\w*|white (gas|cloud|fog)\\w*|vigorous\\w*|violent\\w*']],2,''),
  O('Name and outline the mechanism of the reaction of ethanoyl chloride with an alcohol.',[['Nucleophilic addition–elimination','addition elimination|addition and elimination|addition then elimination'],['A lone pair on the alcohol O attacks the δ+ carbonyl carbon, C=O π bond breaks','lone pair|(attack|donat)\\w*|delta\\+|(c=o|pi|double)( \\w+){0,4} (break|open|broken)\\w* + carbon|c|c=o|oxygen|o|alcohol|acyl|delta\\+|lone pair|nucleophil\\w*|carbonyl & !electrophilic'],['C=O reforms and Cl⁻ is eliminated, then H⁺ is lost (giving HCl)','(cl-?|chloride|chlorine)( \\w+){0,5} (los|leav|eliminat|remov|expel|kick)\\w*|(los|eliminat|remov|leav|expel)\\w* (\\w+ ){0,3}(cl-?|chloride|hcl)|(c=o|double bond|carbonyl)( \\w+){0,3} re ?form\\w*|re ?form\\w* (\\w+ ){0,3}(c=o|double|carbonyl)|hcl (\\w+ )?(eliminat|los|releas|form)\\w*']],3,''),
  O('Give two reasons why industry uses ethanoic anhydride rather than ethanoyl chloride.',[['It is cheaper','cheap\\w*|costs? less|less (expensive|costly)|low\\w* cost|lower price & !more expensive'],['It reacts less violently / is safer and easier to control','not as (violent|vigorous|reactive|dangerous) OR (less|not (so|as|too)?|slower|lower) (\\w+ ){0,3}(violent|vigorous|reactive|dangerous|hazard|exothermic|corrosive|harmful|toxic|volatile)\\w*|safer|(easier|easy) to (control|handle|store)|controll\\w*|reacts? slower|milder|not (\\w+ ){0,3}(vigorous|violent)\\w* & !more (reactive|vigorous|violent|dangerous)'],['It does not produce corrosive HCl gas (the by-product is ethanoic acid)','(no|not|without|avoid\\w*|less)( \\w+){0,6} (hcl|hydrogen chloride|corrosive|toxic|fumes)|corrosive|by ?product( \\w+){0,6} (ethanoic|useful|safe|less)|ethanoic acid (\\w+ ){0,3}(by ?product|instead)']],2,''),
  N('2.76 g of salicylic acid (M<sub>r</sub> 138) gives 2.88 g of aspirin (M<sub>r</sub> 180). Calculate the percentage yield.',80.0,'%',2,'<p>n = 2.76 ÷ 138 = 0.0200 mol → theoretical aspirin 0.0200 × 180 = 3.60 g. Yield = 2.88 ÷ 3.60 = <b>80.0%</b>.</p>',{tol:0.01}),
  C('How could the student show that her aspirin is pure?',['It melts sharply at the data book value','It dissolves in water','It is white','It gives a colour with iron(III) chloride'],1,'<p>A pure substance melts sharply at its known melting point (about 136 °C). Impurities lower and widen the melting range. (A purple colour with FeCl₃ would show unreacted phenol group from salicylic acid.)</p>')]}
];

/* ---------- Amines, nitriles and azo dyes ---------- */
S['pu-amine']=[
{id:'am-azo',title:'From benzene to an azo dye',
 stem:`<p>Phenylamine is made from benzene in two steps, then turned into a yellow azo dye.</p><p>benzene → nitrobenzene → phenylamine → benzenediazonium chloride → azo dye</p>`,
 parts:[
  O('Give the reagents and conditions to convert nitrobenzene into phenylamine.',[['Tin (Sn) and concentrated hydrochloric acid','tin|sn\\b|iron|fe\\b & hcl|hydrochloric OR (tin|sn)\\b'],['Heated under reflux, then NaOH added to free the amine from its salt','reflux\\w*|heat\\w*|naoh|sodium hydroxide|alkali|hot']],2,''),
  O('Explain why phenylamine is a much weaker base than ethylamine.',[['The lone pair on N is delocalised into the benzene ring','(lone pair|electrons|nitrogen|n)( \\w+){0,8} (delocalis|into|overlap|spread|join|part of)\\w*|delocalis\\w* & !ethylamine( \\w+){0,5} delocalis\\w*'],['so it is less available to accept a proton (H⁺)','(less|not|un) ?(\\w+ ){0,3}(available|bond|bind|pick|able|likely|easily|readily|free|accept|attract|donat)\\w*|unavailable|(lower|less|reduc\\w*|decreas\\w*) (\\w+ ){0,3}electron density'],['whereas the ethyl group pushes electron density onto N, making its lone pair more available','ethyl\\w*|alkyl|c2h5 + releas\\w*|donat\\w*|push\\w*|inductive|increas\\w*|more|giv\\w* & !ethyl( [a-z]+){0,12} less available|making its lone pair less']],3,''),
  O('State the reagents and conditions to make benzenediazonium chloride, and explain the temperature.',[['NaNO₂ and HCl (nitrous acid made in situ)','nano2|sodium nitrite|sodium nitrate\\(iii\\)|hno2|nitrous acid & hcl|hydrochloric|acid|hno2'],['Below 10 °C (0–5 °C) because the diazonium salt decomposes (giving N₂ and phenol) at higher temperatures','raw:(below|under|less than|<|at|keep|about|between)[^.]{0,20}\\b(5|10)\\b|\\b0 ?c?(-| to | and )(5|10)|\\b5 ?c\\b|0-10|\\bice\\b|low temperature & (not|stop|prevent|avoid)\\w* (\\w+ ){0,4}(decompos|break|react|hydrolys)\\w*|decompos\\w*|break\\w*|unstable|phenol|n2|nitrogen|react\\w*|hydrolys\\w* & !lower temperatures?|above 10']],2,''),
  T('What compound is coupled with the diazonium ion, in alkaline solution, to give an orange-yellow dye?',['phenol','phenol in naoh','sodium phenoxide'],1,'<p><b>Phenol</b> in NaOH(aq). The diazonium ion is a weak electrophile that attacks the activated ring at the 4-position.</p>'),
  O('Explain why azo compounds are coloured.',[['The –N=N– group links two benzene rings, giving an extended delocalised system','extended|delocalis\\w*|conjugat\\w* & !no delocalis\\w*'],['This absorbs light in the visible region; we see the complementary colour','absorb\\w* + light|visible|colour\\w*|wavelength\\w*|frequenc\\w*|blue|energy OR complementary & !(releases|emits|gives out)( [a-z]+){0,2} light']],2,'')]}
];

/* ---------- Amino acids and proteins ---------- */
S['pu-amino']=[
{id:'aa-zwit',title:'Alanine: zwitterions and electrophoresis',
 stem:`<p>Alanine is H₂NCH(CH₃)COOH. Its isoelectric point is 6.0.</p>`,
 parts:[
  O('Draw (in words) the zwitterion of alanine and explain why alanine has a high melting point.',[['H₃N⁺–CH(CH₃)–COO⁻','raw:(h3n ?\\+|nh3 ?\\+|\\+ ?h3n|\\+ ?nh3)[\\s\\S]*(coo ?-|co2 ?-) OR raw:(coo ?-|co2 ?-)[\\s\\S]*(h3n ?\\+|nh3 ?\\+) OR (nh2|amine|amino)( \\w+){0,8} (protonat|positive|gain)\\w* & (cooh|carboxyl\\w*|acid)( \\w+){0,8} (deprotonat|negative|los)\\w*'],['There are strong ionic attractions between zwitterions in the crystal, needing a lot of energy to break','ionic|electrostatic|(strong|oppositely charged)( \\w+){0,6} (attract|force|bond)\\w* OR ions + attract\\w*|bond\\w*|force\\w*|charged|strong\\w*|lattice & !(weak|only london)']],2,''),
  C('What form of alanine is present at pH 2?',['H₃N⁺CH(CH₃)COOH','H₂NCH(CH₃)COO⁻','H₃N⁺CH(CH₃)COO⁻','H₂NCH(CH₃)COOH'],1,'<p>In acid, COO⁻ picks up H⁺, so the species is positive overall.</p>'),
  O('A mixture of alanine, lysine (isoelectric point 9.7) and aspartic acid (2.8) is placed in the middle of an electrophoresis gel buffered at pH 6.0. Predict where each amino acid moves.',[['Alanine does not move (it is at its isoelectric point, no net charge)','alanine( \\w+| ,| :| -){0,8} (not|stay|remain|stationary|no|still|middle|hardly)\\w*|(not|stays?|remains?)( \\w+){0,5} alanine'],['Lysine is positive at pH 6, so it moves to the cathode (negative electrode)','lysine( \\w+| \\w+ ,| ,| :| -| \\(\\w+\\)| 6\\.0){0,12} (cathode|- (electrode|terminal|end)|negative (electrode|terminal|end|plate|side)|towards the negative) & !lysine( [a-z]+){0,5} (anode|positive electrode)'],['Aspartic acid is negative at pH 6, so it moves to the anode (positive electrode)','aspart\\w*( \\w+| \\w+ ,| ,| :| -| \\(\\w+\\)| 6\\.0){0,12} (anode|\\+ (electrode|terminal|end)|positive (electrode|terminal|end|plate|side)|towards the positive) & !aspart\\w*( [a-z]+){0,5} (cathode|negative electrode)']],3,''),
  O('Two alanine molecules join. Name the bond formed and the type of reaction.',[['Peptide (amide) bond, –CONH–','peptide|amide|conh & !ester (bond|link)'],['Condensation reaction (water is lost)','condensation|dehydration']],2,''),
  N('How many different dipeptides can be made from one molecule each of alanine and glycine?',2,'',1,'<p>Ala–Gly and Gly–Ala: <b>2</b>. The order matters, because one end has a free NH₂ and the other a free COOH.</p>',{tol:0})]}
];

/* ---------- Polymers ---------- */
S['pu-poly']=[
{id:'po-nylon',title:'Nylon, PET and what happens to plastic waste',
 stem:`<p>Nylon-6,6 is made from hexane-1,6-diamine, H₂N(CH₂)₆NH₂, and hexanedioic acid, HOOC(CH₂)₄COOH.</p>`,
 parts:[
  O('Explain why nylon-6,6 is called a condensation polymer and name the linkage.',[['Each time two monomers join, a small molecule (water) is lost','water|h2o|small molecules?|hcl + los\\w*|remov\\w*|eliminat\\w*|releas\\w*|given|form\\w*|produc\\w*|by ?product|also|each|made|giv\\w*'],['Amide (peptide) linkage, –CONH–','amide|peptide|conh & !ester']],2,''),
  T('Why is it called nylon-6,6? Give the number of carbon atoms in each monomer, e.g. "6 and 6".',['6 and 6','6,6','six and six','6 6'],1,'<p>Both monomers have six carbon atoms.</p>'),
  O('Explain why nylon is strong enough to be used for ropes.',[['Hydrogen bonds form between N–H and C=O groups on neighbouring chains','hydrogen bond'],['The chains are long and straight and can line up closely, so the forces between them are strong','(chains?|they|molecules|it|polymer)( \\w+){0,5} (line|align|close|pack|straight|long|parallel|crystalline|regular|order)\\w*|(long|straight|aligned|parallel|closely packed) (\\w+ )?(chains?|molecules)|crystalline|closely|strong (\\w+ )?(intermolecular )?forces between (the )?chains']],2,''),
  O('Poly(ethene) is not biodegradable, but nylon can be hydrolysed. Explain the difference.',[['Poly(ethene) has only strong, non-polar C–C and C–H bonds','(poly\\(?ethene\\)?|it|polythene|poly|c c|c h|alkane|only|chain)[ \\w,()]* (non ?polar|c c|c h|strong|hydrocarbon|unreactive|saturated|inert)|non ?polar|only (\\w+ ){0,3}c c|strong c c'],['Nylon’s amide bonds are polar and can be hydrolysed by acid, alkali or enzymes','amide|nylon|peptide|ester|it + hydrolys\\w*|polar|broken|break\\w*|attack\\w* & !poly\\(?ethene\\)?( [a-z]+){0,4} hydrolysed']],2,''),
  O('Give one advantage and one disadvantage of disposing of plastics by incineration.',[['Advantage: releases energy that can generate electricity / reduces landfill','energy|electricity|landfill|heat|less (waste|space|volume)|reduc\\w* (\\w+ ){0,3}(waste|volume) & !uses energy'],['Disadvantage: toxic gases (HCl from PVC, dioxins, CO) and CO₂ (greenhouse gas)','toxic|hcl|dioxin\\w*|co2|carbon dioxide|carbon monoxide|greenhouse|poison\\w*|harmful|pollut\\w*|global warming|acid rain|air quality']],2,'')]}
];

/* ---------- Organic synthesis ---------- */
S['pu-synth']=[
{id:'sy-route',title:'Planning a synthesis from ethene',
 stem:`<p>A chemist wants to make propanoic acid, CH₃CH₂COOH, starting from ethene. The carbon chain must be made one carbon longer.</p>`,
 parts:[
  C('Which reaction adds one carbon to a chain?',['A halogenoalkane with KCN in ethanol','An alkene with steam','An alcohol with acidified dichromate','A carboxylic acid with an alcohol'],1,'<p>The cyanide ion substitutes for the halogen, adding a C≡N carbon.</p>'),
  O('Give the reagent and conditions for step 1, ethene → bromoethane.',[['HBr (hydrogen bromide)','hbr|hydrogen bromide & !br2|bromine water|sodium bromide|nabr'],['Room temperature (electrophilic addition)','room temp\\w*|electrophilic|rtp|20 c|25 c|no (heat|catalyst)']],2,''),
  O('Give the reagent and conditions for step 2, bromoethane → propanenitrile.',[['KCN (potassium cyanide)','kcn|nacn|potassium cyanide|sodium cyanide|cyanide & !hcn alone'],['in ethanol, heated under reflux','ethanol\\w*|alcohol\\w*|reflux\\w*|heat\\w*']],2,''),
  O('Give the reagent and conditions for step 3, propanenitrile → propanoic acid.',[['Dilute HCl (or H₂SO₄) / acid hydrolysis','(hcl|h2so4|hydrochloric|sulfuric)( \\w+){0,2}|dilute (\\w+ )?acid|aqueous acid|acid\\w*|h\\+ & !concentrated & !naoh$'],['heated under reflux','reflux\\w*|heat\\w*|boil\\w*|hot']],2,''),
  N('Each step has a 70% yield. What is the overall percentage yield?',34.3,'%',1,'<p>0.70 × 0.70 × 0.70 = 0.343 = <b>34.3%</b>. Multi-step syntheses lose material at every stage.</p>',{tol:0.01}),
  O('Suggest one safety precaution needed for step 2 and explain why.',[['Use a fume cupboard / gloves / avoid acid','fume (cupboard|hood)|gloves?|(avoid|away|not|keep|no)( \\w+){0,6} acids?|ventilat\\w*'],['KCN is very toxic; with acid it releases poisonous HCN gas','toxic|poison\\w*|hcn|lethal|deadly|fatal|kill\\w* & !absorbs']],2,'')]}
];

/* ---------- Analysis and spectroscopy ---------- */
S['pu-spec']=[
{id:'sp-unknown',title:'Identifying an unknown compound from its spectra',
 stem:`<p>Compound Q contains carbon, hydrogen and oxygen only. By mass it is 54.5% C and 9.1% H.</p>
 <p><b>Mass spectrum:</b> molecular ion peak at m/z = 88.<br><b>IR spectrum:</b> strong, sharp absorption at 1740 cm⁻¹; no broad absorption between 2500 and 3300 cm⁻¹.<br><b>¹H NMR:</b></p>${TB(['δ / ppm','Relative area','Splitting'],[['1.3','3','triplet'],['2.0','3','singlet'],['4.1','2','quartet']])}`,
 parts:[
  T('Calculate the empirical formula of Q.',['C2H4O','c₂h₄o'],2,'<p>C 54.5/12.0 = 4.54; H 9.1/1.0 = 9.1; O 36.4/16.0 = 2.28. Divide by 2.28: 2 : 4 : 1, so C₂H₄O.</p>'),
  T('Give the molecular formula of Q.',['C4H8O2','c₄h₈o₂'],1,'<p>C₂H₄O = 44; 88 ÷ 44 = 2: C₄H₈O₂.</p>'),
  O('What does the IR spectrum tell you?',[['1740 cm⁻¹ shows a C=O bond (an ester carbonyl)','c=o|carbonyl|ester|1740 + c=o|carbonyl|ester'],['No broad O–H absorption, so Q is not a carboxylic acid (or alcohol)','(no|not|absence|absent|lacks?|without)( \\w+){0,8} (o h|oh|acid|alcohol|broad|hydroxyl)']],2,''),
  O('Interpret the NMR splitting of the peaks at 1.3 and 4.1 ppm.',[['Triplet (3H) at 1.3: CH₃ next to a CH₂ (n + 1 rule: 2 H neighbours)','triplet + ch2|2 (\\w+ )?(h|hydrogens?|protons?|neighbour\\w*|adjacent) OR (1\\.3|ch3|triplet)( [^ ]+){0,8} (next|beside|adjacent|attached|joined|neighbour\\w*|near|has|with)( \\w+){0,4} (ch2|2 (\\w+ )?(h|hydrogens?|protons?)) OR split( \\w+){0,3} (3|triplet)( [^ ]+){0,4} 2 h OR triplet & !1\\.3( \\w+){0,4} next to (a )?ch3|triplet has 3'],['Quartet (2H) at 4.1: CH₂ next to a CH₃, and the high δ shows it is attached to O','quartet + ch3|3 (\\w+ )?(h|hydrogens?|protons?|neighbour\\w*|adjacent)|o\\b|oxygen OR (4\\.1|ch2)( [^ ]+){0,8} (next|beside|adjacent|attached|joined|neighbour\\w*|near)( \\w+){0,4} (ch3|3 (\\w+ )?(h|hydrogens?|protons?)|o\\b|oxygen)'],['Together they make an ethyl group, –OCH₂CH₃','ethyl|och2ch3|ch2ch3|ch3ch2|c2h5']],3,''),
  T('Name compound Q.',['ethyl ethanoate','ethyl acetate'],1,'<p>CH₃COOCH₂CH₃, <b>ethyl ethanoate</b>. The singlet at 2.0 (3H) is the CH₃ next to C=O, with no H neighbours.</p>'),
  C('Methyl propanoate is also C₄H₈O₂. How would its NMR spectrum differ?',['The singlet (OCH₃) would be near 3.7 ppm and the quartet near 2.3 ppm','There would be no singlet','There would be four peaks','The triplet would become a doublet'],1,'<p>In CH₃CH₂COOCH₃ the OCH₃ singlet is deshielded by O (≈3.7 ppm) and the CH₂ quartet is next to C=O (≈2.3 ppm).</p>')]}
];

/* ---------- Purifying and analysing organic compounds ---------- */
S['pu-purify']=[
{id:'pf-recryst',title:'Recrystallisation and chromatography',
 stem:`<p>A student has an impure sample of benzoic acid. Benzoic acid is much more soluble in hot water than in cold water.</p>`,
 parts:[
  O('Describe how to purify the benzoic acid by recrystallisation.',[['Dissolve in the minimum volume of hot water','minimum|smallest|least|small|as little + hot|boiling|warm|solvent|water'],['Filter while hot to remove insoluble impurities','filter\\w* (\\w+ ){0,3}(hot|quickly|warm)|hot (\\w+ )?filt\\w*|(filter|filtration)\\w* (\\w+ ){0,8}(insoluble|impurit)\\w*|(insoluble|impurit)\\w* (\\w+ ){0,8}filt\\w* & !remove( [a-z]+){0,3} soluble'],['Cool slowly so crystals form; soluble impurities stay in solution','cool\\w*|crystallis\\w*|crystals? (\\w+ )?(form|appear|grow)\\w*|ice bath'],['Filter (under reduced pressure), wash with a little cold water and dry','wash\\w*|rins\\w*|dry\\b|dried|vacuum|reduced pressure|buchner|büchner|suction|(pat|leave) (\\w+ )?(to )?dry']],4,''),
  O('Explain why the minimum volume of hot solvent is used.',[['So the solution is saturated and as much product as possible crystallises on cooling','saturat\\w*|(maximum|most|as much|more|max)( \\w+){0,5} (crystal|product|benzoic|yield|solid|precip)\\w*|(crystallis|come out|crystals)\\w* (\\w+ ){0,5}(cool|more)\\w*'],['Too much solvent would keep product dissolved, lowering the yield','(too much|using more|excess|more|extra|larger|large|lots of)( \\w+){0,5} (solvent|water|volume)|(remain|stay|left|kept|keep)\\w* (\\w+ )?(dissolved|in solution)|(less|lowers?|reduc\\w*|poor|los\\w*|decreas\\w*)( \\w+){0,4} (yield|product|crystals?)|not (\\w+ ){0,3}crystallise']],2,''),
  N('In thin-layer chromatography, a spot moves 3.6 cm while the solvent front moves 8.0 cm. Calculate the R<sub>f</sub> value.',0.45,'',1,'<p>R<sub>f</sub> = 3.6 ÷ 8.0 = <b>0.45</b>.</p>',{tol:0.01}),
  O('The pure benzoic acid gives one spot on TLC, but some impurities are colourless and invisible on the plate. Suggest two ways to see them.',[['Shine ultraviolet light on the plate (fluorescent plate)','ultra ?violet|uv|fluoresc\\w*'],['Use a locating agent: iodine vapour or ninhydrin spray','iodine|ninhydrin|locating|develop\\w* agent|stain\\w*|spray|kmno4|permanganate']],2,'')]}
];

/* ---------- Biomolecules ---------- */
S['pu-bio']=[
{id:'bi-sugar',title:'Carbohydrates, fats and vitamins',
 stem:`<p>Glucose, C₆H₁₂O₆, exists mainly as a six-membered ring. Two glucose molecules join to form maltose.</p>`,
 parts:[
  C('What type of linkage joins the two glucose units in maltose?',['A glycosidic (C–O–C) linkage','A peptide linkage','An ester linkage','A phosphodiester linkage'],1,'<p>A glycosidic bond forms between C-1 of one glucose and C-4 of the other, with loss of water.</p>'),
  N('Calculate the M<sub>r</sub> of maltose. (M<sub>r</sub> glucose = 180, water = 18)',342,'',1,'<p>2 × 180 − 18 = <b>342</b> (C₁₂H₂₂O₁₁).</p>',{tol:0}),
  O('Explain the difference between starch and cellulose in terms of structure and why humans can digest only one of them.',[['Starch is made of α-glucose; cellulose of β-glucose','starch( \\w+| -| ,| \\(\\w+\\)){0,8} alpha & cellulose( \\w+| -| ,| \\(\\w+\\)){0,8} beta & !starch( [a-z]+){0,3} beta & !cellulose( [a-z]+){0,3} alpha OR alpha( \\w+| -){0,5} starch & beta( \\w+| -){0,5} cellulose'],['Cellulose chains are straight and hydrogen-bonded into fibres; starch chains coil','cellulose|starch|chains? + straight|linear|fibre\\w*|fibril\\w*|coil\\w*|heli\\w*|branch\\w*|spiral & !cellulose( \\w+){0,4} (coil|heli|branched)\\w*|starch( \\w+){0,4} (straight|fibr\\w*)'],['Humans have enzymes (amylase) for α-glycosidic bonds but not for β bonds','enzymes?|amylase|cellulase|(not|no|lack) (\\w+ ){0,4}(enzymes?|amylase|cellulase)']],3,''),
  O('Vitamin C dissolves in water but vitamin A dissolves in fats. Explain using their structures.',[['Vitamin C has many OH groups, which form hydrogen bonds with water','(vitamin c|c|it)( \\w+){0,8} (oh|hydroxyl|hydrogen bond|polar|o h)\\w*|(oh|hydroxyl) groups?|hydrogen bond & !vitamin a( \\w+){0,5} (many |lots of )(oh|hydroxyl)'],['Vitamin A is mostly a long hydrocarbon chain (non-polar), so it mixes with fats','(vitamin a|a|it)( \\w+){0,8} (hydrocarbon|non ?polar|chain|hydrophobic|london)|hydrocarbon|non ?polar & !vitamin c( \\w+){0,5} (non ?polar|hydrocarbon)']],2,''),
  T('Which element, apart from C, H, O and N, is found in all DNA nucleotides?',['phosphorus','p'],1,'<p>Phosphorus, in the phosphate groups of the sugar–phosphate backbone.</p>')]}
];

/* ---------- Named reactions ---------- */
S['pu-named']=[
{id:'nr-grignard',title:'Grignard reagents and the Cannizzaro reaction',
 stem:`<p>Methylmagnesium bromide, CH₃MgBr, is made from bromomethane and magnesium in dry ether.</p>`,
 parts:[
  O('Explain why the reaction must be done in dry conditions.',[['Grignard reagents react with water (they are strong bases)','react\\w*|destroy\\w*|decompos\\w*|hydrolys\\w*|strong bases?|protonat\\w*|ruin\\w* + water|h2o|moisture|bases?|wet|it'],['giving methane, CH₃MgBr + H₂O → CH₄ + Mg(OH)Br, so the reagent is lost','ch4|methane|alkane|hydrocarbon|(reagent|grignard)( \\w+){0,5} (lost|destroy|used up|wast|consum)\\w*|ethane']],2,''),
  T('CH₃MgBr reacts with ethanal, then dilute acid. Name the product.',['propan-2-ol','2-propanol','propan2ol','isopropanol','isopropyl alcohol'],1,'<p>CH₃⁻ adds to the C=O of ethanal, giving CH₃CH(OH)CH₃ after acid work-up: propan-2-ol, a secondary alcohol.</p>'),
  T('Which compound would you react CH₃MgBr with to make a tertiary alcohol, 2-methylpropan-2-ol?',['propanone','acetone','propan-2-one'],1,'<p>Propanone: (CH₃)₂C=O + CH₃⁻ → (CH₃)₃C–O⁻ → (CH₃)₃COH.</p>'),
  O('Benzaldehyde reacts with concentrated NaOH in the Cannizzaro reaction. Name the products and explain why it is a disproportionation.',[['Benzyl alcohol (phenylmethanol) and sodium benzoate','benzyl alcohol|phenylmethanol|c6h5ch2oh|phch2oh & benzoate|benzoic|c6h5coo\\w*|phcoo\\w*'],['One aldehyde molecule is reduced to the alcohol while another is oxidised to the carboxylate','reduc\\w* & oxidis\\w* & !oxidised( [a-z]+){0,3} alcohol|reduced( [a-z]+){0,4} (carboxyl|acid|salt)']],2,''),
  O('Explain why ethanal does not undergo the Cannizzaro reaction with concentrated NaOH.',[['Ethanal has α-hydrogen atoms (on the carbon next to C=O)','(has|have|contain\\w*|there (is|are)|possess\\w*|with|its|having)?( \\w+){0,2} ?alpha (h|hydrogen)\\w*|(h|hydrogen)\\w*( \\w+){0,6} (next to|beside|adjacent|alpha) & !(no|without|lacks?|not have)( \\w+){0,2} alpha'],['so it undergoes aldol condensation instead','aldol|enolate']],2,'',{only:'jn'})]}
];
})();
