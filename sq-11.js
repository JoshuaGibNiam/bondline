/* Bondline version 48: more structured exam questions, part 4 (organic chemistry). Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why:`<p>${why}</p>`},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why:`<p>${why}</p>`},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why:`<p>${why}</p>`},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why:why?`<p>${why}</p>`:''},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const add=(u,...q)=>{S[u]=(S[u]||[]).concat(q)};

add('pu-org',
{id:'org-classify',title:'Functional groups and reaction types',
 stem:`<p>Look at these four reactions.</p><ol><li>CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻</li><li>CH₂=CH₂ + H₂ → CH₃CH₃</li><li>CH₃CH₂OH → CH₂=CH₂ + H₂O</li><li>CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH</li></ol>`,
 parts:[
  T('What type of reaction is reaction 1?',['substitution','nucleophilic substitution'],1,'OH⁻ replaces Br: <b>(nucleophilic) substitution</b>.'),
  T('What type of reaction is reaction 2?',['addition','hydrogenation','reduction'],1,'Two molecules join into one: <b>addition</b>.'),
  T('What type of reaction is reaction 3?',['elimination','dehydration'],1,'A small molecule is lost and a double bond forms: <b>elimination</b>.'),
  T('What type of reaction is reaction 4?',['hydrolysis'],1,'Water breaks a bond: <b>hydrolysis</b>.'),
  O('Define the terms <i>nucleophile</i> and <i>electrophile</i>.',[['A nucleophile donates a pair of electrons','nucleophiles?( \\w+| ,| :| =| -){0,6} (donat|giv|provid|suppl)\\w*|(lone |electron )?pair donor|donat\\w* + pair|electrons & !electrophiles? (\\w+ ){0,5}(donat|giv)\\w*|nucleophiles? (\\w+ ){0,5}accept\\w*'],['An electrophile accepts a pair of electrons','electrophiles?( \\w+| ,| :| =| -){0,6} (accept|receiv|tak|gain)\\w*|(lone |electron )?pair acceptor|accept\\w* + pair|electrons & !electrophiles? (\\w+ ){0,5}(donat|giv)\\w*|nucleophiles? (\\w+ ){0,5}accept\\w*']],2),
  C('Which of these is a free radical?',['•CH₃','CH₃⁺','CH₃⁻','NH₃'],1,'A radical has an unpaired electron.')]},
{id:'org-homolog',title:'Homologous series and formulas',
 stem:`<p>Compound <b>W</b> has the skeletal formula of a five-carbon chain with a C=C between carbons 1 and 2 and an OH group on carbon 4.</p>`,
 parts:[
  T('Give the molecular formula of W.',['C5H10O'],1,'CH₂=CH–CH₂–CH(OH)–CH₃: <b>C₅H₁₀O</b>.'),
  C('Name W.',['Pent-4-en-2-ol','Pent-1-en-4-ol','Pent-2-en-4-ol','Pent-4-en-1-ol'],1,'The OH group gets the lowest number, so number from the other end.'),
  O('Give two features shared by all members of a homologous series.',[['Same functional group (similar chemical reactions)','functional group|(similar|same) (\\w+ ){0,3}(chemical|reaction|chem)\\w*|react (\\w+ ){0,3}(same|similar)\\w*'],['Same general formula','general formula'],['Each differs from the next by CH₂','ch2|1 carbon and 2 hydrogens'],['Physical properties change gradually','(gradual|trend|graduat|increas|chang|steadily)\\w* + physical|boiling|propert\\w*|melting OR boiling points? (\\w+ ){0,3}(increas|ris|chang)\\w*']],2),
  T('What is the general formula of the alkenes?',['CnH2n'],1,'<b>C<sub>n</sub>H<sub>2n</sub></b>.'),
  C('Which test would show that W contains a C=C bond?',['Bromine water turns from orange to colourless','Sodium carbonate gives a gas','Tollens’ reagent gives a silver mirror','Universal indicator turns red'],1,'Bromine adds across the double bond.')]});
add('pu-iso',
{id:'iso-count',title:'Every isomer of C₄H₁₀O that is an alcohol',
 stem:`<p>There are four structural isomers with the formula C₄H₁₀O that are alcohols.</p>`,
 parts:[
  T('Name the tertiary alcohol.',['2-methylpropan-2-ol','2-methyl-2-propanol'],1,'<b>2-methylpropan-2-ol</b>, (CH₃)₃COH.'),
  T('Name the secondary alcohol.',['butan-2-ol','2-butanol'],1,'<b>Butan-2-ol</b>.'),
  C('Which of the four shows optical isomerism?',['Butan-2-ol','Butan-1-ol','2-methylpropan-1-ol','2-methylpropan-2-ol'],1,'C2 carries H, OH, CH₃ and C₂H₅: four different groups.'),
  O('Explain how the two optical isomers differ in their properties.',[['They rotate plane-polarised light in opposite directions','(rotat|turn|polaris|light)\\w* (\\w+ | ,){0,8}(opposite|different|clockwise|directions?|left|right)|opposite (\\w+ )?(rotation|directions?)|polaris\\w* light & !same direction'],['They are otherwise the same physically, but can react differently with other chiral molecules (such as enzymes)','(same|identical|similar) (\\w+ ){0,5}(propert|physical|boiling|melting|chemical|otherwise)\\w*|otherwise (\\w+ )?(same|identical)|chiral|enzymes?|biolog\\w*|receptors?|(propert|physical|boiling|melting)\\w* (\\w+ ){0,5}(same|identical)']],2),
  C('What is the relationship between butan-1-ol and ethoxyethane, CH₃CH₂OCH₂CH₃?',['Functional group isomers','Optical isomers','Geometrical isomers','The same compound'],1,'Same molecular formula, different functional group.')]},
{id:'iso-drug',title:'Chirality in medicines',
 stem:`<p>Ibuprofen is (CH₃)₂CHCH₂–C₆H₄–CH(CH₃)COOH. It is usually sold as a racemic mixture, but only one enantiomer relieves pain.</p>`,
 parts:[
  T('How many chiral carbon atoms are in ibuprofen?',['1','one'],1,'Only the carbon joined to CH₃, COOH, H and the ring: <b>1</b>.'),
  O('What is a racemic mixture, and why does it not rotate plane-polarised light?',[['Equal amounts of the two enantiomers','equal\\w*|50|same (\\w+ )?(amount|number|quantit|proportion|concentration|moles)\\w*|1 ?: ?1|half + enantiomers?|isomers?|mixture|50|both|each|optical'],['Their rotations are equal and opposite, so they cancel','cancel\\w*|opposite|net rotation|equal and opposite|balance out|no (net|overall) rotation']],2),
  O('Explain why only one enantiomer relieves pain.',[['The enzyme (or receptor) has a specific three-dimensional shape','(enzyme|receptor|active site|site|protein|binding site|target)s?( \\w+| ,){0,8} (shape|specific|3d|chiral|three dimensional|stereospecific|site|3 dimensional)|active site|receptor|3 ?d'],['and only one enantiomer fits it','fits?|complement\\w*|binds?|bind\\w*|interact\\w*|match\\w*|lock']],2),
  O('Give two advantages of making only the active enantiomer.',[['A smaller dose is needed','dose|dosage|less (\\w+ ){0,3}(drug|medicine|needed|taken|required)|half the (amount|mass)|smaller amount|more (effective|potent) & !(larger|bigger|higher|more) (\\w+ )?dose'],['Fewer side effects from the other enantiomer','(no|less|fewer|avoid\\w*|without) (\\w+ ){0,3}(side effect|harm|toxic)\\w*|side effects?|harm\\w*|toxic\\w*|safer|adverse|dangerous'],['Less waste (better atom economy)','wast\\w*|atom economy|costs?|cheap\\w*|raw materials?|nothing (\\w+ )?wasted|not (\\w+ )?wast\\w* & !more waste']],2),
  C('A nucleophile attacks a planar C=O group. Why is the product racemic?',['It can attack from above or below the plane with equal chance','The C=O bond rotates','The product is not chiral','The nucleophile is chiral'],1,'Equal attack on both faces gives both enantiomers equally.')]});
add('pu-alkane',
{id:'alkane-radical',title:'Free-radical substitution of ethane',
 stem:`<p>Ethane reacts with chlorine in ultraviolet light: C₂H₆ + Cl₂ → C₂H₅Cl + HCl</p>`,
 parts:[
  O('Write an equation for the initiation step and state the type of bond breaking.',[['Cl₂ → 2Cl•','eqn(cl2 -> 2cl) OR raw:cl2 -> cl[.•] ?\\+ ?cl'],['Homolytic fission (each atom takes one electron)','homoly\\w*|homolysis']],2),
  C('Which pair of equations is the propagation?',['C₂H₆ + Cl• → C₂H₅• + HCl, then C₂H₅• + Cl₂ → C₂H₅Cl + Cl•','C₂H₆ + Cl• → C₂H₅Cl + H•, then H• + Cl₂ → HCl + Cl•','C₂H₅• + Cl• → C₂H₅Cl, then 2Cl• → Cl₂','C₂H₆ → C₂H₅• + H•, then H• + Cl• → HCl'],2,'Each step uses one radical and makes one. H• is never formed.'),
  C('A little butane is found in the products. How does it form?',['C₂H₅• + C₂H₅• → C₄H₁₀','C₂H₆ + C₂H₆ → C₄H₁₀ + H₂','C₂H₅Cl + C₂H₅Cl → C₄H₁₀ + Cl₂','C₂H₄ + C₂H₆ → C₄H₁₀'],1,'Two radicals join in a termination step.'),
  O('Explain why the reaction gives a mixture of products, and how to get mostly C₂H₅Cl.',[['Further substitution of the remaining H atoms can happen','(hydrogens?|h|h atoms)( \\w+){0,5} (substitut|replac)\\w*|further|multiple|poly ?substitut\\w*|multi\\w*|(more than (1|one)|more|other|all|several|remaining|any|another|second) (\\w+ )?(substitut\\w*|hydrogens?|h atoms?|h|chlorines?)|dichloro\\w*|c2h4cl2|terminat\\w*'],['Use a large excess of ethane','excess|(large|lots?|more|high)( \\w+){0,3} ethane|(small|limited|less|little)( \\w+){0,3} (chlorine|cl2) & !excess (of )?(chlorine|cl2)']],2),
  C('How many different dichloroethanes (C₂H₄Cl₂) can form?',['2','1','3','4'],1,'1,1- and 1,2-dichloroethane.')]},
{id:'alkane-fuel',title:'Fuels, pollution and carbon dioxide',
 stem:`<p>Octane, C₈H₁₈, is used as a model for petrol. ΔH<sub>c</sub> = −5470 kJ mol⁻¹; density 0.703 g cm⁻³; M<sub>r</sub> 114. M<sub>r</sub>(CO₂) = 44.0.</p>`,
 parts:[
  C('Which is the balanced equation for complete combustion?',['C₈H₁₈ + 12½O₂ → 8CO₂ + 9H₂O','C₈H₁₈ + 8½O₂ → 8CO + 9H₂O','C₈H₁₈ + 17O₂ → 8CO₂ + 9H₂O','C₈H₁₈ + 12O₂ → 8CO₂ + 9H₂O'],1,'O atoms on the right: 16 + 9 = 25, so 12½ O₂.'),
  N('Calculate the energy released, in kJ, by burning 1.00 dm³ of octane. Give a positive number.',703/114*5470,'kJ',2,'703/114 = 6.17 mol × 5470 = <b>33 700 kJ</b>.'),
  N('Calculate the mass of CO₂ produced, in kg.',703/114*8*.044,'kg',2,'6.17 × 8 × 44.0/1000 = <b>2.17 kg</b>.'),
  O('Explain why carbon monoxide is dangerous.',[['It binds to haemoglobin more strongly than oxygen does','haemoglobin & !less strongly|weaker than oxygen'],['so less oxygen is carried by the blood','(less|no|reduc\\w*|prevent\\w*|stop\\w*|lower\\w*|not|lack of|starv\\w*|decreas\\w*|limit\\w*)( \\w+){0,7} (oxygen|o2)|(oxygen|o2)( \\w+){0,5} (reduc|less|not|starv|depriv|lower|decreas|prevent)\\w*|suffocat\\w*|instead of oxygen|asphyxia\\w*|oxygen carrying|place of oxygen']],2),
  O('Explain why alkanes are generally unreactive.',[['C–C and C–H bonds are strong','strong\\w* + bonds?|c c|c h OR high bond (energy|enthalpy)|(lot of|high|large|much) (\\w+ )?energy (\\w+ ){0,3}break & !weak bonds?'],['and non-polar, so they do not attract nucleophiles or electrophiles','non ?polar|not (\\w+ )?polar|no (\\w+ )?(dipole|polarity|polar bonds?|partial charges?)|similar electronegativ\\w*|low polarity|no delta & !(bonds?|they|alkanes?) (are |is )polar']],2)]});
add('pu-alkene',
{id:'alkene-stability',title:'Markovnikov and the major product',
 stem:`<p>But-1-ene reacts with hydrogen bromide to give two products.</p>`,
 parts:[
  T('Name the major product.',['2-bromobutane'],1,'H adds to the end carbon: <b>2-bromobutane</b>.'),
  O('Explain, using the intermediates, why this is the major product.',[['It forms through a secondary carbocation','secondary|2 c & !via (a )?primary|(comes|forms?|made|goes) (\\w+ ){0,3}primary'],['which is more stable than the primary one','(more|most|greater|extra|increas\\w*) (\\w+ )?stab\\w*|stabilis\\w* OR primary (\\w+ ){0,4}less stable & !primary (\\w+ ){0,3}more stable'],['because two alkyl groups push electron density (inductive effect) towards the positive carbon','alkyl|inductive|electron (releas|donat|push)\\w*|methyl (groups? )?(\\w+ ){0,3}(push|donat|releas|spread)\\w*|(push|donat|releas)\\w* (\\w+ ){0,3}electron\\w* & !withdraw\\w*']],3),
  C('What is the name of the mechanism?',['Electrophilic addition','Nucleophilic addition','Free-radical addition','Electrophilic substitution'],1,'The π bond attacks the δ+ H of HBr.'),
  C('Which alkene gives only one product with HBr?',['But-2-ene','But-1-ene','Propene','2-methylpropene'],1,'But-2-ene is symmetrical, so either way gives 2-bromobutane.'),
  C('The major product is formed as:',['a racemic mixture','one enantiomer only','an achiral compound','a mixture of cis and trans isomers'],1,'The carbocation is planar, so Br⁻ attacks either face equally.')]},
{id:'alkene-oxid',title:'Working out an alkene from its oxidation products',
 stem:`<p>Alkene <b>Z</b>, C₅H₁₀, is heated with hot, concentrated acidified KMnO₄. The two organic products are <b>propanone</b> and <b>ethanoic acid</b>.</p>`,
 parts:[
  T('Name alkene Z.',['2-methylbut-2-ene','2-methyl-2-butene'],2,'Join the two C=O carbons with a double bond: (CH₃)₂C=CHCH₃, <b>2-methylbut-2-ene</b>.'),
  O('Explain why one product is a ketone and the other is a carboxylic acid.',[['A =CR₂ carbon has no H, so it stops at the ketone','no (h|hydrogen)\\w*|2 (\\w+ )?(alkyl|carbon|methyl|r|c)( groups?)?|=cr2|not (\\w+ ){0,5}(oxidis|hydrogen)\\w*|disubstituted|not have (\\w+ )?(h|hydrogen)\\b|(2|both) (\\w+ )?(alkyl|methyl) & ketone OR no (h|hydrogen)\\b|disubstituted'],['A =CHR carbon gives an aldehyde, which is oxidised further to the acid','aldehyde|(1|one|a) (h|hydrogen)( \\w+){0,8}|=chr OR further oxidis\\w* + acid|oxidis\\w*|further & !aldehyde( [^ ]+){0,4} reduced']],2),
  C('What would you see with cold, dilute acidified KMnO₄?',['Purple to colourless; a diol forms','Orange to green; a ketone forms','No change','A brick-red precipitate'],1,'Mild oxidation adds two OH groups.'),
  C('Does Z show cis–trans isomerism?',['No, because one C of the C=C has two identical groups','Yes, because it has a C=C','No, because C=C bonds can rotate','Yes, because it is branched'],1,'C2 has two CH₃ groups.'),
  C('What is the repeat unit of the polymer made from Z?',['–C(CH₃)₂–CH(CH₃)–','–CH₂–CH(C₃H₇)–','–C(CH₃)₂=CH(CH₃)–','–CH₂–CH₂–CH(CH₃)–CH₂–'],1,'Open the double bond, and keep the groups where they are.')]});
add('pu-arene',
{id:'arene-friedel',title:'Friedel–Crafts reactions',
 stem:`<p>Benzene reacts with ethanoyl chloride, CH₃COCl, and a catalyst to give phenylethanone, C₆H₅COCH₃.</p>`,
 parts:[
  C('Which catalyst is used?',['Anhydrous AlCl₃','Dilute H₂SO₄','Ni at 150 °C','NaOH in ethanol'],1,'It must be anhydrous, because water destroys AlCl₃.'),
  C('Which equation shows how the electrophile forms?',['CH₃COCl + AlCl₃ → CH₃CO⁺ + AlCl₄⁻','CH₃COCl → CH₃CO⁻ + Cl⁺','CH₃COCl + H⁺ → CH₃COH + Cl⁺','C₆H₆ + AlCl₃ → C₆H₅⁺ + HAlCl₃⁻'],1,'The electrophile is the acylium ion.'),
  O('Describe the mechanism after the electrophile has formed.',[['A pair of π electrons from the ring forms a bond to CH₃CO⁺','(electrons?|ring|benzene|pi|system|pair)( \\w+){0,8} (attack|bond|donat|attract|forms?|react|to)\\w*( \\w+){0,5} (ch3co\\+?|acyl\\w*|electrophile|carbon|carbocation|c\\+?|positive)|electrophile( \\w+){0,4} (attack|attract)\\w*|ring attacks & !electrophile (\\w+ ){0,2}(giv|donat)\\w*'],['giving a positively charged intermediate with the delocalisation partly broken','intermediate|positive\\w* charge (\\w+ ){0,5}(ring|spread|deloc)\\w*|partial\\w*|(delocalis|ring|aromatic)\\w* (\\w+ ){0,5}(broken|disrupt|lost)\\w*|arenium|sigma complex|wheland|horseshoe'],['H⁺ is lost, and the C–H electrons return to the ring, restoring the delocalised system','(h\\+|hydrogen|proton|h)( \\w+| ion){0,5} (lost|leav|remov|eliminat|given|expell|comes? off|falls? off)\\w*|(los|remov|eliminat|leav)\\w* (\\w+ ){0,4}(h\\+|hydrogen|proton|h)\\b|(restor|re ?form|regain|reestablish|regenerat)\\w* (\\w+ ){0,5}(delocalis|ring|aromatic|system)\\w*']],3),
  O('How is the catalyst regenerated?',[['AlCl₄⁻ + H⁺ → AlCl₃ + HCl','eqn(alcl4- + h+ -> alcl3 + hcl) OR (alcl4-|tetrachloroaluminate)( \\w+){0,5} (react|combin|accept|tak|with)\\w*( \\w+){0,5} (h\\+|proton|hydrogen)|(h\\+|proton)( \\w+){0,8} (alcl4-|alcl3)']],1),
  O('Explain why benzene does not react by addition, as alkenes do.',[['Addition would destroy the stable delocalised π system','(addition|it|this|would|adding)( \\w+){0,8} (destroy|disrupt|break|los|remov|less stable|unstable)\\w*|(los|destroy|disrupt|break)\\w* (\\w+ ){0,5}(delocalis|stab|aromatic|pi|ring)\\w* OR delocalis\\w* + stab\\w* & !(ring|system|benzene)( [a-z]+){0,3} unstable'],['Substitution keeps it','substitut\\w* + kept|keep\\w*|retain\\w*|preserv\\w*|maintain\\w*|restor\\w*|allow\\w*|intact|not|remain\\w*|regain\\w*|stay\\w* OR (keep|retain|preserv|maintain)\\w* (\\w+ ){0,5}(delocalis|stab|aromatic|ring)\\w*']],2)]},
{id:'arene-tnt',title:'Methylbenzene: ring or side chain?',
 stem:`<p>Methylbenzene, C₆H₅CH₃, can react at its ring or its side chain, depending on conditions.</p>`,
 parts:[
  C('Cl₂ with AlCl₃ gives:',['2- and 4-chloromethylbenzene','(Chloromethyl)benzene, C₆H₅CH₂Cl','3-chloromethylbenzene only','Hexachlorocyclohexane'],1,'A halogen carrier gives substitution on the ring; CH₃ directs to positions 2 and 4.'),
  C('Cl₂ in UV light (boiling) gives:',['C₆H₅CH₂Cl','2-chloromethylbenzene','C₆H₅Cl and CH₄','No reaction'],1,'UV light makes radicals, which replace H on the side chain.'),
  T('Name the organic product after heating methylbenzene with alkaline KMnO₄ and then adding acid.',['benzoic acid','C6H5COOH'],1,'The side chain is oxidised to COOH: <b>benzoic acid</b>.'),
  O('Explain why methylbenzene is nitrated faster than benzene.',[['The methyl group releases electron density into the ring','(methyl|ch3|alkyl|it)( \\w+){0,5} (releas|donat|push|inductive|activat)\\w*|electron (releas|donat|push)\\w*|(increas|high|more|great|rich)\\w* (\\w+ ){0,3}electron (density|rich)|electron density (\\w+ ){0,5}(increas|higher|greater)\\w*|inductive & !electron withdraw\\w*|withdraws'],['so the ring attracts the electrophile NO₂⁺ more strongly','electrophiles?|no2\\+?|ring|nucleophil\\w* + attract\\w*|attack\\w*|react\\w*|more nucleophilic|susceptible & !nucleophiles & !(methylbenzene|toluene|makes)( [a-z]+){0,4} less (strongly|easily|reactive)|attracts?( [^ ]+){0,4} weaker']],2),
  O('State the reagents for nitration and write an equation for forming the electrophile.',[['Concentrated HNO₃ and concentrated H₂SO₄','conc\\w*( \\w+){0,2} (hno3|nitric) & conc\\w*( \\w+){0,2} (h2so4|sulfuric) OR conc\\w*( \\w+){0,3} (hno3|nitric)( \\w+){0,4} (h2so4|sulfuric)|conc\\w*( \\w+){0,3} (h2so4|sulfuric)( \\w+){0,4} (hno3|nitric)|both concentrated & !dilute'],['HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺','eqn(hno3 + 2h2so4 -> no2+ + h3o+ + 2hso4-) OR eqn(hno3 + h2so4 -> no2+ + hso4- + h2o)']],2)]});
add('pu-halo',
{id:'halo-sn',title:'SN1 or SN2? Evidence from kinetics',
 stem:`<p>Two bromoalkanes react with aqueous NaOH.</p>${TB(['Experiment','[RBr]','[OH⁻]','Rate for 1-bromobutane','Rate for 2-bromo-2-methylpropane'],[['1','0.10','0.10','1.0','50'],['2','0.20','0.10','2.0','100'],['3','0.10','0.20','2.0','50']])}<p>(Relative rates.)</p>`,
 parts:[
  C('Give the rate equation for 1-bromobutane.',['rate = k[RBr][OH⁻]','rate = k[RBr]','rate = k[OH⁻]','rate = k[RBr]²'],1,'Doubling either one doubles the rate.'),
  C('Give the rate equation for 2-bromo-2-methylpropane.',['rate = k[RBr]','rate = k[RBr][OH⁻]','rate = k[OH⁻]','rate = k[RBr]²[OH⁻]'],1,'OH⁻ has no effect.'),
  O('Describe the S<sub>N</sub>1 mechanism of the tertiary compound.',[['Slow step: the C–Br bond breaks to give a carbocation','(c br|carbon bromine|bond|br-?|bromide|bromine)( \\w+){0,5} (break|leav|broke|lost|split|heteroly)\\w*|carbocation|break\\w* (\\w+ ){0,4}(c br|bond) & !sn2|(same time|simultaneous\\w*)|(1|single) step|as the (bromide|br-?|bromine) leaves'],['Fast step: OH⁻ attacks the carbocation','(oh-|hydroxide|nucleophile|water)( \\w+){0,6} (attack|react|join|bond|add|donat|combin)\\w*|(attack|react)\\w* (\\w+ ){0,5}(by|with) (\\w+ )?(oh-|hydroxide|nucleophile)|(oh-|nucleophile) ->  & !sn2|(same time|simultaneous\\w*)|(1|single) step|as the (bromide|br-?|bromine) leaves']],2),
  O('Give two reasons why the tertiary compound does not react by S<sub>N</sub>2.',[['Three bulky alkyl groups block the nucleophile (steric hindrance)','steric\\w*|bulky|block\\w*|hinder\\w*|crowd\\w*|(alkyl|methyl|big|large)( \\w+){0,5} (in the way|get in|prevent|obstruct|stop)\\w*|no (space|room)'],['The tertiary carbocation is stabilised by the alkyl groups, so S<sub>N</sub>1 is favoured','carbocation|tertiary|sn1|it + stab\\w*|sn1']],2),
  C('One enantiomer of 2-bromooctane reacts by S<sub>N</sub>2. What happens to its configuration?',['It is inverted','It is retained','It becomes racemic','It is lost, as the product is achiral'],1,'The nucleophile attacks from the side opposite the leaving group.')]},
{id:'halo-elim',title:'Substitution against elimination',
 stem:`<p>2-Bromobutane is heated with potassium hydroxide in two different solvents.</p>`,
 parts:[
  T('Name the main organic product when the solvent is water.',['butan-2-ol','2-butanol'],1,'OH⁻ acts as a nucleophile: <b>butan-2-ol</b>.'),
  C('What is the role of OH⁻ when the solvent is ethanol?',['Base','Nucleophile','Electrophile','Catalyst'],1,'It removes H⁺, so elimination happens.'),
  N('How many different alkenes form in the elimination, counting cis–trans isomers separately?',3,'',2,'But-1-ene, cis-but-2-ene and trans-but-2-ene: <b>3</b>.',{tol:0}),
  O('State the reagent and conditions to turn 1-bromobutane into pentanenitrile, and say why the reaction is useful in synthesis.',[['KCN (or NaCN) in ethanol, heat under reflux','kcn|nacn|potassium cyanide|sodium cyanide|cn- & ethanol\\w*|alcohol\\w*|reflux\\w*|heat\\w*|warm\\w* & !hcn alone'],['It adds one carbon to the chain','(add|extend|increas|lengthen|extra|mak|grow|another|one more|new)\\w* (\\w+ ){0,6}(carbon|chain|c atom|c c)|(carbon|chain)( \\w+){0,5} (longer|extend|increas|length|add)\\w*|longer (\\w+ )?chain|c c bond & !(chain|it)( [a-z]+){0,2} shorter']],2),
  O('CFCs damage the ozone layer. Use an equation with Cl• to show how one chlorine atom can destroy many ozone molecules.',[['Cl• + O₃ → ClO• + O₂','eqn(cl + o3 -> clo + o2)'],['ClO• + O (or O₃) → Cl• + O₂, so Cl• is regenerated','eqn(clo + o -> cl + o2) OR eqn(clo + o3 -> cl + 2o2) OR regenerat\\w*|re ?form\\w*|catalys\\w*|chain reaction|again']],2)]});
add('pu-oh',
{id:'oh-ferment',title:'Two ways to make ethanol',
 stem:`<p>Route 1: C₆H₁₂O₆(aq) → 2C₂H₅OH(aq) + 2CO₂(g)<br>Route 2: C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g)  ΔH = −45 kJ mol⁻¹</p><p>M<sub>r</sub>: glucose 180, ethanol 46.0</p>`,
 parts:[
  O('State the conditions for route 1.',[['Yeast','yeast|zymase'],['About 30–40 °C','raw:\\b(2[5-9]|3\\d|40)\\b|warm'],['No oxygen (anaerobic), in water','no (oxygen|air|o2)|anaerob\\w*|absence of (oxygen|air|o2)|without (\\w+ )?(oxygen|air|o2)|not (\\w+ ){0,3}(oxygen|air)|air ?lock|sealed|exclu\\w* (\\w+ )?(air|oxygen) & !^aerobic|with oxygen']],3),
  N('Calculate the atom economy for ethanol in route 1.',92/180*100,'%',1,'2 × 46.0/180 × 100 = <b>51.1%</b>.'),
  N('In a fermentation, 45.0 g of glucose gives 18.4 g of ethanol. Calculate the percentage yield.',18.4/23*100,'%',2,'0.250 mol glucose could give 0.500 mol (23.0 g). 18.4/23.0 = <b>80.0%</b>.'),
  O('Route 2 is run at about 300 °C and 60–70 atm with a phosphoric acid catalyst. Explain why 300 °C is a compromise.',[['The forward reaction is exothermic, so a lower temperature gives a higher yield','exothermic|(low|lower|less|decreas\\w*|reduc\\w*)( \\w+)? temperature( \\w+){0,8} (yield|ethanol|right|forward|product)|(high|higher|increas\\w*|rais\\w*)( \\w+)? temperature( \\w+){0,8} (left|reverse|lower|less|reduc|decreas|shift|backward)\\w*|yield (\\w+ ){0,8}(low|lower|high|higher) temperature & !(it|forward|reaction) (\\w+ ){0,2}endothermic'],['but a lower temperature is too slow','slow\\w*|(rate|speed)( \\w+){0,8} (low|slow|fast|high|increas|decreas|reduc|good|reasonable|enough|fall|drop)\\w*|(low|slow|fast|high|good|reasonable|faster|acceptable|higher)\\w* (\\w+ ){0,2}(rate|speed)|too long|faster']],2),
  O('Give one advantage of each route.',[['Route 1 uses renewable raw material (or low temperature, simple equipment)','renewable\\w*|sugar\\w*|low\\w* (\\w+ )?(temperature|energy|cost)|simple\\w*|sustainab\\w*|carbon neutral|cheap\\w*|crops?|(less|little) energy|plants? & !route 2( \\w+){0,5} renewable|(1|fermentation)( [a-z]+){0,3} (fast|quick)\\w*'],['Route 2 is fast and continuous (or gives pure ethanol, 100% atom economy)','fast\\w*|continuous\\w*|pure\\w*|100|atom economy|quick\\w*|high\\w* yield|rapid\\w*|less labour|no waste & !fermentation is (fast|quick) & !(2|hydration)( [a-z]+){0,3} (is )?slow(er)?|1( [a-z]+){0,3} (fast|quick)\\w*|(1|fermentation)( [a-z]+){0,3} 100']],2)]},
{id:'oh-tests',title:'Telling alcohols apart',
 stem:`<p>Three bottles contain butan-1-ol, butan-2-ol and 2-methylpropan-2-ol.</p>`,
 parts:[
  O('Each is warmed with acidified potassium dichromate(VI). State what you see.',[['Butan-1-ol and butan-2-ol: orange to green','orange( \\w+){0,5} green|green & !tertiary( \\w+){0,4} (green)|2 methylpropan 2 ol( \\w+){0,5} green|all (\\w+ ){0,2}green'],['2-methylpropan-2-ol: stays orange (no reaction)','(2 )?methylpropan\\w*( \\w+| :| -| ,){0,6} (no|not|nothing|stay|remain)\\w*|no (\\w+ )?(change|reaction|effect)|(stay|remain)s? orange|tertiary( \\w+){0,5} (no|not|nothing|stay\\w*|remain\\w*)']],2),
  C('What type of compound forms from butan-2-ol?',['Ketone','Aldehyde','Carboxylic acid','Ester'],1,'Butanone.'),
  C('Which one gives a yellow precipitate with alkaline aqueous iodine?',['Butan-2-ol','Butan-1-ol','2-methylpropan-2-ol','All three'],1,'It has the CH₃CH(OH)– group (iodoform test).'),
  C('How would you make butanal, not butanoic acid, from butan-1-ol?',['Distil the product off as it forms','Heat under reflux with excess oxidising agent','Use concentrated sulfuric acid only','Add sodium'],1,'Removing the aldehyde stops it being oxidised further.'),
  O('Describe what you see when sodium is added to butan-1-ol, and name the organic product.',[['Bubbles (of hydrogen); the sodium disappears','bubbl\\w*|fizz\\w*|efferv\\w*|gas (\\w+ )?(given|evolv|releas|produc|form|is)\\w*|(hydrogen|h2) (\\w+ )?(gas|given|evolv|bubbl)\\w*'],['Sodium butoxide','butoxide|c4h9ona|ch3ch2ch2ch2ona|sodium butan\\w*olate']],2)]});
add('pu-phenol',
{id:'phenol-compare',title:'Phenol, ethanol and ethanoic acid',
 stem:`${TB(['Compound','Ethanol','Phenol','Ethanoic acid'],[['pK<sub>a</sub>','16','10','4.8']])}`,
 parts:[
  C('Which compounds react with aqueous NaOH?',['Phenol and ethanoic acid','All three','Ethanoic acid only','Ethanol and phenol'],1,'Ethanol is a weaker acid than water.'),
  C('Which react with aqueous Na₂CO₃ to give CO₂?',['Ethanoic acid only','Phenol and ethanoic acid','All three','None'],1,'Phenol is a weaker acid than carbonic acid, so no fizzing.'),
  O('Explain why phenol is a stronger acid than ethanol.',[['In the phenoxide ion, a lone pair on oxygen is delocalised into the ring','delocalis\\w*|(lone pair|charge|electrons)( \\w+){0,8} (into|over|around|across|spread)( \\w+){0,2} (ring|benzene)|resonance|overlap\\w*'],['so the negative charge is spread out and the ion is more stable','(spread|dispers|less concentrated|share)\\w*|stab\\w* + charge|ion|phenoxide|anion|conjugate base|it|negative & !(phenoxide|ion) (\\w+ )?less stable']],2),
  O('Explain why ethanol is a weaker acid than water.',[['The ethyl group releases electrons towards the oxygen','(ethyl|alkyl|c2h5|it|inductive|ch3ch2)( \\w+){0,5} (releas|donat|push|giv|inductive|effect)\\w*|electron (releas|donat|push)\\w*|positive inductive|\\+i & !withdraw\\w*'],['making the ethoxide ion less stable (more ready to accept H⁺)','less stable|unstable|destabilis\\w*|(charge|electron density|negative)( \\w+){0,6} (more|increas|higher|greater|concentrat|localis|intens|stronger)\\w*|(more|increas\\w*|higher|greater|concentrat\\w*) (\\w+ ){0,5}(charge|electron density|negative)|(accept|attract|hold|gain|pick|bond)\\w* (\\w+ ){0,4}(h\\+|protons?)|stronger o h|o h (bond )?(\\w+ )?(stronger|less polar|harder)|less (easily|readily|likely)|harder & !more stable & !ethoxide( [a-z]+){0,3} more stable|less (ready|likely|able) to (accept|attract|gain)']],2),
  O('Describe a chemical test, other than an indicator, that gives a positive result with phenol but not with ethanol.',[['Add neutral iron(III) chloride (or bromine water)','iron\\(iii\\)|iron|fecl3|fe3\\+|ferric|bromine|br2|diazonium|azo'],['Purple colour (or white precipitate and bromine decolourised)','purple|violet|white (\\w+ )?(precipitate|solid)|decolouris\\w*|colourless|precipitate & bromine|br2 OR purple|violet|orange (\\w+ )?(dye|precipitate)']],2)]},
{id:'phenol-synth',title:'Making and using phenol',
 stem:`<p>Phenol can be made from phenylamine in two steps:</p><p>C₆H₅NH₂ → C₆H₅N₂⁺Cl⁻ → C₆H₅OH</p><p>M<sub>r</sub>: phenylamine 93.0, phenol 94.0</p>`,
 parts:[
  O('Give the reagents and conditions for step 1.',[['NaNO₂ and HCl (making HNO₂)','nano2|sodium nitrite|sodium nitrate\\(iii\\)|hno2|nitrous acid|nitric\\(iii\\) & hcl|hydrochloric|acid|hno2'],['Below 10 °C (0–5 °C)','raw:(below|under|less than|<|at|keep|about|between)[^.]{0,20}\\b(5|10)\\b|\\b0 ?c?(-| to | and )5|\\b5 ?c\\b|0-10|\\bice\\b|\\bcold\\b|low temperature']],2),
  O('Give the conditions for step 2, and name the gas released.',[['Warm with water','warm\\w*|heat\\w*|boil\\w*|hot|room temperature|above 10 & !cold|ice|below'],['Nitrogen','nitrogen|n2\\b']],2),
  N('Calculate the mass of phenol made from 4.65 g of phenylamine with a 60.0% overall yield.',4.65/93*.6*94,'g',2,'0.0500 mol × 0.600 × 94.0 = <b>2.82 g</b>.'),
  C('Phenol reacts with dilute nitric acid at room temperature. What forms?',['2- and 4-nitrophenol','3-nitrophenol','Phenyl nitrate','Nitrobenzene'],1,'OH activates the ring and directs to 2 and 4.'),
  C('Which reagent turns phenol into phenyl ethanoate fastest?',['Ethanoyl chloride','Ethanoic acid','Ethanol','Ethanal'],1,'Phenols are poor nucleophiles, so a reactive acyl chloride is used.')]});
add('pu-carbonyl',
{id:'carb-tests',title:'Identifying a carbonyl compound',
 stem:`<p>Compound <b>V</b> has the molecular formula C₄H₈O. It gives an orange precipitate with 2,4-DNPH and a yellow precipitate with alkaline iodine. It does not react with Tollens’ reagent.</p>`,
 parts:[
  O('What does each of the three tests show?',[['2,4-DNPH: V has a C=O group (aldehyde or ketone)','c=o|carbonyl|aldehyde or (a )?ketone|ketone or (an )?aldehyde|(aldehyde|ketone)( \\w+)?/ ?(ketone|aldehyde)'],['Alkaline iodine: V has a CH₃CO– group','ch3co|methyl ketone|ch3 (\\w+ ){0,3}(c=o|carbonyl)|methyl (\\w+ ){0,5}(carbonyl|c=o)|ch3c=o|methyl carbonyl|ch3 c=o|ch3c\\(=o\\)|ch3ch\\(oh\\)'],['No reaction with Tollens’: V is not an aldehyde, so it is a ketone','not (\\w+ ){0,3}aldehyde|(is|must be|so) (\\w+ ){0,3}ketone|no (\\w+ )?aldehyde|ketone not']],3),
  T('Name V.',['butanone','butan-2-one'],1,'The only C₄ ketone: <b>butanone</b>.'),
  C('Which products form when V reacts with alkaline iodine?',['CHI₃ and CH₃CH₂COO⁻','CH₃I and CH₃CH₂CHO','CHI₃ and CH₃COO⁻','CI₄ and CH₃CH₂COO⁻'],1,'Yellow CHI₃, plus a carboxylate with one carbon fewer.'),
  T('V is reduced with NaBH₄. Name the product.',['butan-2-ol','2-butanol'],1,'A ketone gives a secondary alcohol: <b>butan-2-ol</b>.'),
  O('Describe how the 2,4-DNPH precipitate can be used to confirm the identity of V.',[['Recrystallise it and measure its melting point','melting (point|temperature)'],['Compare the value with data tables','compar\\w*|data|known|look\\w* up|database|literature|match\\w*|tables?|reference']],2)]},
{id:'carb-reduce',title:'Comparing reactivity of aldehydes and ketones',
 stem:`<p>Ethanal reacts faster than propanone with nucleophiles such as CN⁻.</p>`,
 parts:[
  O('Explain why the C=O carbon is attacked by nucleophiles.',[['Oxygen is more electronegative than carbon','oxygen|o|it|c=o + electronegativ\\w* OR (oxygen|o)( \\w+){0,5} (pull|attract|withdraw|draw)\\w*( \\w+){0,3} electron\\w* & !carbon (\\w+ ){0,3}more electronegative & !(oxygen|o)( [a-z]+){0,2} less electronegative'],['so the carbon is δ+','carbon|c|c=o|it + delta\\+|positive|electron deficient|electron poor & !carbon (\\w+ ){0,3}(delta-|negative)']],2),
  O('Give two reasons why ethanal reacts faster than propanone.',[['Propanone has two alkyl groups releasing electrons, so its carbon is less δ+','(releas|donat|push|inductive)\\w*|less (\\w+ )?(delta\\+|positive)|(delta\\+|positive|charge)( \\w+){0,6} (less|smaller|reduc|lower|weaker|decreas)\\w*|(reduc|lower|decreas)\\w* (\\w+ ){0,5}(delta\\+|positive)|more (\\w+ )?delta\\+|cmp OR ethanal( \\w+){0,6} (delta\\+|more positive) & !(alkyl|methyl)\\w* (\\w+ ){0,3}withdraw\\w* & !(propanone|its)( [a-z]+){0,4} more (delta\\+|positive|reactive)|(propanone|its carbon)( [^ ]+){0,8} (more delta-|delta-)'],['Two alkyl groups also hinder attack more','in the way OR steric\\w*|bulky|block\\w*|hinder\\w*|hindrance|crowd\\w*|(alkyl|methyl|groups?)( \\w+){0,5} (in the way|get in|obstruct)\\w*|(space|room|access\\w*)|smaller & !(propanone|ketone|its)( [a-z]+){0,3} less (\\w+ )?hind\\w*|hinder( [a-z]+){0,3} less']],2),
  C('Name the product of ethanal and HCN.',['2-hydroxypropanenitrile','2-hydroxyethanenitrile','Propanenitrile','Ethanenitrile'],1,'The nitrile carbon counts as C1.'),
  C('Why is KCN added along with the HCN (or acid)?',['To give enough CN⁻, because HCN is a weak acid','To remove water','To act as an oxidising agent','To make the solution acidic'],1,'CN⁻ is the nucleophile.'),
  C('The nitrile is then heated with dilute HCl. What forms?',['2-hydroxypropanoic acid (lactic acid)','Propanoic acid','2-aminopropanoic acid','Ethanoic acid'],1,'Hydrolysis turns –CN into –COOH.')]});
add('pu-acid',
{id:'acid-strength',title:'Ranking acids by structure',
 stem:`${TB(['Acid','CH₃CH₂COOH','CH₃COOH','ClCH₂COOH','Cl₂CHCOOH'],[['K<sub>a</sub> / mol dm⁻³','1.3 × 10⁻⁵','1.7 × 10⁻⁵','1.3 × 10⁻³','5.0 × 10⁻²']])}`,
 parts:[
  O('Explain why ClCH₂COOH is a stronger acid than CH₃COOH.',[['Chlorine is electronegative and withdraws electron density','cl|chlorine|it|electronegativ\\w* + electronegativ\\w*|withdraw\\w*|pull\\w*|draw\\w*|attract\\w*|inductive & !chlorine (\\w+ ){0,3}(donat|releas|push)\\w*'],['which weakens the O–H bond (or spreads the charge on the anion, making it more stable)','(o h|oh|bond)( \\w+){0,5} (weak|break|polar|easier)\\w*|weaken\\w*|stab\\w*|spread\\w*|dispers\\w*|delocalis\\w*|(los|donat|releas|giv)\\w* (\\w+ ){0,3}(h\\+|proton)( \\w+){0,3} (easier|easily|readily) & !(ion|anion|ate) (\\w+ )?less stable|strengthen\\w* (\\w+ )?o h & !anion( [a-z]+){0,3} unstable']],2),
  O('Predict whether 3-chloropropanoic acid is stronger or weaker than 2-chloropropanoic acid, and explain why.',[['Weaker','(3 chloro\\w*|it|this|yes|acid|is|be)( \\w+){0,4} weaker|^weaker|weaker acid|2 chloro\\w*( \\w+){0,4} stronger|less acidic & !3 chloro\\w*( \\w+){0,4} stronger|^stronger|it (is|will be) stronger'],['The Cl atom is further from the COOH group, so its effect is smaller','(further|distance|away|longer)( \\w+){0,10}|not (\\w+ ){0,2}(pull|withdraw|attract)( [^ ]+){0,8} as much|less effect|(cl|chlorine|2 chloro\\w*)( \\w+){0,8} closer|closer|inductive effect (\\w+ ){0,5}(smaller|weaker|less|decreas|reduc)\\w* & !(3 chloro\\w*)( \\w+){0,8} closer|^stronger|closer (\\w+ ){0,3}(cooh|carboxyl|acid)|effect is (larger|bigger|stronger)']],2),
  N('Calculate the pH of 0.100 mol dm⁻³ ethanoic acid.',-Math.log10(Math.sqrt(1.7e-6)),'',2,'[H⁺] = √(1.7 × 10⁻⁵ × 0.100) = 1.30 × 10⁻³, pH = <b>2.88</b>.',{tol:.01}),
  C('Which equation shows ethanoic acid with sodium carbonate?',['2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂','CH₃COOH + Na₂CO₃ → CH₃COONa + NaHCO₂','2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂CO','CH₃COOH + NaCO₃ → CH₃COONa + HCO₃'],1,'Fizzing with a carbonate is a good test for a carboxylic acid.'),
  C('Which reagent turns ethanoic acid into ethanol?',['LiAlH₄ in dry ether','NaBH₄ in water','Acidified KMnO₄','H₂SO₄'],1,'NaBH₄ is not strong enough to reduce acids.')]},
{id:'acid-special',title:'Methanoic and ethanedioic acids',
 stem:`<p>Methanoic acid, HCOOH, and ethanedioic acid, HOOC–COOH, can both be oxidised, unlike most carboxylic acids.</p><p>5(COOH)₂ + 2MnO₄⁻ + 6H⁺ → 10CO₂ + 2Mn²⁺ + 8H₂O</p>`,
 parts:[
  O('Explain, using its structure, why methanoic acid gives a silver mirror with Tollens’ reagent.',[['It has an H joined to the C=O, like an aldehyde (H–C=O)','aldehyde|h c=o|hc=o|cho|(h|hydrogen)( \\w+){0,6} (c=o|carbonyl)|h c\\(=o\\)'],['so it is oxidised, to CO₂ (or carbonate)','oxidis\\w*|co2|carbon dioxide|carbonate|reduc\\w* + ag\\+|silver|tollen\\w*|it OR reducing agent & !(it|methanoic acid) (is |gets |being )?reduced']],2),
  N('25.0 cm³ of ethanedioic acid needs 20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄. Calculate the concentration of the acid.',.02*.02*2.5/.025,'mol dm⁻³',3,'n(MnO₄⁻) = 4.00 × 10⁻⁴. × 5/2 = 1.00 × 10⁻³ mol in 25.0 cm³ = <b>0.0400 mol dm⁻³</b>.'),
  O('The titration is slow at first, then speeds up. Suggest why.',[['Mn²⁺, a product, is a catalyst for the reaction','mn2\\+|manganese|mn\\(ii\\)|products?'],['This is autocatalysis','auto ?catal\\w* OR own|itself|self + catalys\\w*']],2),
  C('What colour change shows the end point?',['Colourless to pale pink','Pink to colourless','Orange to green','Blue to colourless'],1,'KMnO₄ is in the burette, so the first excess drop leaves pink.')]});
add('pu-deriv',
{id:'deriv-ester',title:'Hydrolysing esters and making soap',
 stem:`<p>Methyl benzoate, C₆H₅COOCH₃, is heated under reflux with excess aqueous NaOH, then the mixture is acidified.</p><p>M<sub>r</sub>: methyl benzoate 136, benzoic acid 122</p>`,
 parts:[
  C('What organic products are present before the acid is added?',['Sodium benzoate and methanol','Benzoic acid and methanol','Sodium benzoate and sodium methoxide','Benzoic acid and methanal'],1,'In alkali the acid is present as its salt.'),
  O('What do you see when hydrochloric acid is added? Explain.',[['A white solid (precipitate) forms','white|solid|precipitat\\w*|crystals? & !no (precipitate|change)'],['Benzoic acid is much less soluble in water than its salt','insoluble|(less|not|low|poor\\w*|sparingly|only slightly) (\\w+ ){0,3}solub\\w*|benzoic acid( \\w+){0,5} (form|precip|not|insol|made|produc|crystal)\\w*|not (\\w+ ){0,3}dissolve|(protonat)\\w* & !(benzoic acid|it)( [a-z]+){0,4} (more|very) soluble|salt( [a-z]+){0,3} less soluble']],2),
  N('Calculate the percentage yield if 5.44 g of ester gives 3.66 g of benzoic acid.',3.66/(5.44/136*122)*100,'%',2,'0.0400 mol gives a maximum of 4.88 g. 3.66/4.88 = <b>75.0%</b>.'),
  O('Explain why alkaline hydrolysis gives a better yield than acid hydrolysis.',[['Acid hydrolysis is reversible and reaches equilibrium','acid\\w*|it|h\\+ + revers\\w*|equilibrium|not (\\w+ ){0,3}complet\\w* OR revers\\w* & acid\\w* & !acid (\\w+ ){0,3}(irreversible|not reversible)|alkaline (\\w+ ){0,3}(is )?reversible'],['Alkaline hydrolysis goes to completion, because the carboxylate ion does not react with the alcohol','complet\\w*|all the way|irrevers\\w*|not (\\w+ ){0,3}revers\\w*|(carboxylate|salt|ion)( \\w+){0,8} not (\\w+ ){0,2}react|one way|not (\\w+ ){0,3}equilibrium|(remov|convert)\\w* (\\w+ ){0,5}(acid|salt)|carboxylate & !not (\\w+ )?go to completion alk\\w* & !acid(ic)? hydrolysis( [a-z]+){0,3} (completion|irreversible|complete)']],2),
  O('Explain how a soap molecule removes grease.',[['Its long hydrocarbon chain dissolves in the grease','hydrocarbon|tail|chain|non ?polar|hydrophobic|lipophilic|end + grease|oil|fat|dissolv\\w*|hydrophobic|mix\\w*|attract\\w*|attach\\w*|sticks? & !(tail|chain|hydrophobic)( [a-z]+){0,4} (dissolv|attract)\\w*( [a-z]+){0,3} water'],['Its ionic COO⁻ end dissolves in water, so the grease is carried off as droplets','ionic|coo-|head|hydrophilic|carboxylate|charged|polar|end + water|hydrophilic|dissolv\\w* & !(head|hydrophilic|ionic|coo-)( [a-z]+){0,4} (dissolv|attract)\\w*( [a-z]+){0,3} (grease|oil|fat)']],2)]},
{id:'deriv-amide',title:'Acyl chlorides and amides',
 stem:`<p>Propanoyl chloride, CH₃CH₂COCl, reacts with several reagents at room temperature.</p>`,
 parts:[
  O('State what you see when propanoyl chloride is added to water, and give the equation.',[['Steamy (misty) white fumes','(steam|fume|mist|smok)\\w*|white (gas|cloud|fog)\\w*'],['CH₃CH₂COCl + H₂O → CH₃CH₂COOH + HCl','eqn(ch3ch2cocl/c2h5cocl + h2o -> ch3ch2cooh/c2h5cooh/ch3ch2co2h + hcl)']],2),
  C('Which product forms with excess ammonia?',['Propanamide, CH₃CH₂CONH₂','Propylamine, CH₃CH₂CH₂NH₂','Propanenitrile, CH₃CH₂CN','Ammonium propanoate only'],1,'NH₄Cl is also formed.'),
  O('Explain why acyl chlorides react much faster than chloroalkanes with water.',[['The carbonyl carbon is strongly δ+ because it is joined to both O and Cl','carbon|c|c=o|carbonyl|it|acyl + delta\\+|positive|electron deficient|both|2 electronegative|electronegativ\\w*|polar'],['so nucleophiles attack it easily (and it is planar, so easy to reach)','attack\\w*|nucleophil\\w*|water + easier|easily|more|better|stronger|readily|attract\\w*|susceptible|faster|planar|open|attack\\w* OR planar|less (steric )?hindrance & !attracts? (nucleophiles )?less|attack\\w* less|(less|harder) (\\w+ )?(easily|attack\\w*|reactive)']],2),
  O('Explain why amides are not basic, but amines are.',[['The lone pair on N in an amide is delocalised onto the C=O','(lone pair|electrons|n|nitrogen)( \\w+){0,10} (delocalis|c=o|carbonyl|spread|pull|withdraw|drawn|overlap|resonance)\\w*|delocalis\\w*|carbonyl (\\w+ ){0,3}withdraw\\w*|resonance'],['so it is not available to accept H⁺','not (\\w+ ){0,3}(available|accept|donat|free|bond|pick)\\w*|(less|un) ?(\\w+ )?(available|likely|able|easily)|unavailable|less (\\w+ )?(available|likely|able)|can not (\\w+ )?(accept|donate|gain) & !more available$']],2),
  C('What forms when propanamide is reduced with LiAlH₄?',['Propan-1-amine','Propan-1-ol','Propanal','Propane'],1,'C=O becomes CH₂.')]});
add('pu-amine',
{id:'amine-base',title:'Comparing the strength of amines as bases',
 stem:`${TB(['Base','Ammonia','Ethylamine','Phenylamine'],[['pK<sub>b</sub>','4.75','3.27','9.38']])}<p>The lower the pK<sub>b</sub>, the stronger the base.</p>`,
 parts:[
  O('Explain why ethylamine is a stronger base than ammonia.',[['The ethyl group releases electrons towards nitrogen','(ethyl|alkyl|c2h5|inductive|ch3ch2)( \\w+){0,5} (releas|donat|push|giv|inductive|effect|increas)\\w*|electron (releas|donat|push)\\w*|positive inductive|\\+i & !withdraw\\w*'],['so the lone pair is more available to accept H⁺','lone pair|electron density|nitrogen|n|electrons + (more|better|greater|increas\\w*|easier|easily|higher|stronger|readily) (\\w+ ){0,3}(available|accept|donat|attract|likely|able|density|h\\+|protons?|electron)\\w* OR more available|(accept|attract|bond|pick)\\w* (\\w+ ){0,6}(more|better|easier|stronger|easily|readily)|(grab|take|get)\\w* (\\w+ ){0,3}(h\\+|protons?) (\\w+ )?(easier|easily|better|more)|(better|easier|more easily|more readily|more likely) (\\w+ ){0,3}(accept|attract|bond|pick)\\w*|(electron density|availab\\w*) (\\w+ ){0,4}(increas|higher|greater)\\w* & !less available']],2),
  O('Explain why phenylamine is a much weaker base.',[['The lone pair on N is delocalised into the benzene ring','(lone pair|electrons|nitrogen|n)( \\w+){0,8} (delocalis|into|overlap|spread|join|part of)\\w*|delocalis\\w*'],['so it is less available to accept H⁺','(less|not|un) ?(\\w+ ){0,3}(available|able|likely|easily|readily|free|accept|attract|donat)\\w*|unavailable|(lower|less|reduc\\w*|decreas\\w*) (\\w+ ){0,3}electron density & !more available']],2),
  C('Phenylamine hardly dissolves in water but dissolves in dilute HCl. Why?',['It forms an ionic salt, C₆H₅NH₃⁺Cl⁻','It is hydrolysed to phenol','It is oxidised','It forms an amide'],1,'Ionic salts are soluble. Adding NaOH brings the oily amine back.'),
  C('Which method makes ethylamine with the least by-product?',['Reducing ethanenitrile with H₂ and Ni','Heating bromoethane with a little ammonia','Heating ethanol with nitrogen','Reducing nitrobenzene with Sn and HCl'],1,'Bromoethane also gives secondary and tertiary amines.'),
  O('How can the bromoethane route be changed to give mainly the primary amine?',[['Use a large excess of ammonia (so that bromoethane is more likely to meet NH₃ than the amine)','excess|(lots?|large|more|high)( \\w+){0,4} (ammonia|nh3) & !excess (of )?(bromoethane|c2h5br|halo\\w*)|less likely to meet (nh3|ammonia)']],1)]},
{id:'amine-nitrile',title:'Building with nitriles',
 stem:`<p>1-Bromopropane → <b>J</b> (C₄H₇N) → <b>K</b> (C₄H₁₁N)<br>J can also be turned into <b>L</b> (C₄H₈O₂), which fizzes with sodium carbonate.</p>`,
 parts:[
  T('Name J.',['butanenitrile'],1,'CH₃CH₂CH₂CN: count the nitrile carbon. <b>Butanenitrile</b>.'),
  T('Name K.',['butan-1-amine','butylamine','1-aminobutane'],1,'The nitrile is reduced: <b>butan-1-amine</b>.'),
  T('Name L.',['butanoic acid'],1,'<b>Butanoic acid</b>.'),
  O('Give reagents and conditions for J to K and for J to L.',[['J to K: LiAlH₄ in dry ether, or H₂ with a nickel catalyst and heat','lialh4|lithium aluminium hydride|lithium tetrahydridoaluminate\\w*|h2|hydrogen + ether|dry|ni|nickel|catalyst|pt|platinum|j|k OR lialh4|sodium in ethanol & !j to k (\\w+ )?kmno4'],['J to L: heat under reflux with dilute acid (HCl)','(dilute |aqueous |hot )*(hcl|h2so4|hydrochloric|sulfuric|acid|naoh)|acid hydrolysis & reflux\\w*|heat\\w*|boil\\w*|hydrolys\\w*']],2),
  C('K and L react together at room temperature. What forms?',['A salt','An amide','An ester','A nitrile'],1,'An acid and a base give a salt. Strong heating is needed to make the amide.')]});
add('pu-amino',
{id:'amino-peptide',title:'Building and breaking a dipeptide',
 stem:`<p>Glycine is H₂NCH₂COOH (M<sub>r</sub> 75.0). Alanine is H₂NCH(CH₃)COOH (M<sub>r</sub> 89.0).</p>`,
 parts:[
  N('How many different dipeptides can be made from one glycine and one alanine?',2,'',1,'Gly–Ala and Ala–Gly: <b>2</b>.',{tol:0}),
  N('Calculate the M<sub>r</sub> of Gly–Ala.',75+89-18,'',1,'75.0 + 89.0 − 18.0 (water) = <b>146</b>.',{tol:.002}),
  T('What is the name of the link between the two amino acids?',['peptide bond','peptide','amide','amide bond','peptide link'],1,'–CONH–, a <b>peptide</b> (amide) bond.'),
  O('Give the conditions for hydrolysing the dipeptide completely, and say in what form the amino acids are produced.',[['Heat (reflux) with about 6 mol dm⁻³ HCl','hcl|acid|h2so4|naoh|alkali & reflux\\w*|heat\\w*|boil\\w*|110|hot|6'],['As positive ions, with –NH₃⁺ groups','nh3\\+|h3n\\+|positive\\w*|cations?|protonated & !zwitterions?|negative ions']],2),
  O('Describe how paper chromatography is used to identify the amino acids in the mixture.',[['Run the mixture beside known amino acids','known|references?|standards?|beside|alongside|next to|pure (amino|samples?) & !rf( [a-z]+){0,3} known ones$'],['Spray with ninhydrin to make the spots visible','ninhydrin'],['Compare the R<sub>f</sub> values','rf\\b|r f|retardation|retention factor|(compar|match)\\w* (\\w+ ){0,5}(distance|height|spots?|position|known)|data']],3)]},
{id:'amino-protein',title:'What holds a protein in shape?',
 stem:`<p>Side chains (R groups): serine –CH₂OH, cysteine –CH₂SH, valine –CH(CH₃)₂, lysine –(CH₂)₄NH₂, aspartic acid –CH₂COOH.</p>`,
 parts:[
  T('Which structure level is the sequence of amino acids?',['primary','primary structure','1'],1,'<b>Primary</b> structure.'),
  O('Describe the bonding that holds an α-helix together.',[['Hydrogen bonds','hydrogen bond'],['between the C=O of one peptide group and the N–H of another, four residues along','c=o|carbonyl|co|oxygen & n h|nh|amine|amide h OR peptide (groups?|links?|bonds?) + between|every']],2),
  C('Which interaction forms between lysine and aspartic acid side chains at pH 7?',['Ionic attraction','Disulfide bridge','London forces only','Covalent peptide bond'],1,'–NH₃⁺ attracts –COO⁻.'),
  O('Explain how two cysteine side chains join.',[['They form a disulfide (S–S) bridge, a covalent bond','disul\\w*|s s\\b|di ?sulfur|sulfur sulfur'],['by oxidation (loss of hydrogen)','oxidi\\w*|(los|remov)\\w* (\\w+ ){0,4}(h\\b|hydrogen|h2|h atoms) & !reduction|reduced']],2),
  O('Explain why boiling an egg makes the protein solid.',[['Heat breaks the hydrogen bonds and other weak interactions, so the protein unfolds (denatures)','denatur\\w*|unfold\\w*|uncoil\\w*|unravel\\w*|(break|disrupt|destroy|broken|overcome)\\w* (\\w+ ){0,8}(bonds?|interactions?|structure|forces?)|(bonds?|interactions?|tertiary structure)( \\w+){0,5} (break|broken|disrupt|destroy|lost)\\w* & !peptide bonds? (\\w+ )?(break|broken)|break\\w* (\\w+ )?peptide'],['The unfolded chains tangle together, and the change cannot be reversed','tangl\\w*|clump\\w*|irrevers\\w*|coagul\\w*|aggregat\\w*|not (\\w+ ){0,3}revers\\w*|(stick|join|bond|link)\\w* (\\w+ ){0,3}(together|each other)|new bonds|permanent\\w*|insoluble']],2)]});
add('pu-poly',
{id:'poly-add',title:'Addition polymers and their properties',
 stem:`<p>Poly(chloroethene), PVC, is made from chloroethene, CH₂=CHCl. M<sub>r</sub>(chloroethene) = 62.5.</p>`,
 parts:[
  C('What is the repeat unit of PVC?',['–CH₂–CHCl–','–CH=CCl–','–CH₂=CHCl–','–CHCl–CHCl–'],1,'The C=C becomes C–C.'),
  N('A sample has an average M<sub>r</sub> of 100 000. How many repeat units are in each chain on average?',1600,'',1,'100 000/62.5 = <b>1600</b>.'),
  O('PVC is stiffer than poly(ethene). Explain why.',[['The C–Cl bonds are polar','c cl|chlorine|cl|pvc|it|bonds?|polar + polar|dipole|electronegativ\\w* & !poly\\(?ethene\\)?( \\w+){0,3} (is )?polar'],['so there are permanent dipole–dipole forces between chains, stronger than the London forces in poly(ethene)','permanent dipole|dipole dipole|(intermolecular )?(forces?|attractions?) + stronger|strong|dipole|greater & !only london (\\w+ ){0,3}pvc & !(pvc|chains)( [a-z]+){0,3} weaker|weaker than (the )?(london|poly)']],2),
  O('Explain what a plasticiser does.',[['Its molecules sit between the polymer chains and push them apart','(between|separat\\w*|push\\w*|apart|space|gets? in)( \\w+){0,5} (chains?|apart|molecules|polymers?)|(chains?|polymers?)( \\w+){0,4} (apart|further|separat|space)\\w* & !(pull|bring|hold)\\w* (\\w+ ){0,3}(chains )?(closer|together)|cross ?-?link\\w*'],['so the forces are weaker and the chains slide, making it flexible','flexib\\w*|soft\\w*|slid\\w*|slip\\w*|weak\\w*|bend\\w*|less (rigid|stiff|brittle)|reduc\\w* (\\w+ ){0,4}forces?|move (\\w+ )?(over|past)|pliable & !(more rigid|stiffer|less flexible|harder|stronger)']],2),
  O('Explain why burning waste PVC is a problem.',[['It releases HCl, an acidic toxic gas (or dioxins)','hcl|hydrogen chloride|dioxins?|toxic|poison\\w*|acidic (\\w+ )?gas\\w*|chlorine & !absorbs'],['which must be removed from the waste gases with a base','(remov|scrub|neutralis|treat|clean)\\w*|base|acid rain|lime|corrod\\w*|alkali|corros\\w*']],2)]},
{id:'poly-cond',title:'Kevlar and biodegradable polymers',
 stem:`<p>Kevlar is made from benzene-1,4-dicarboxylic acid and benzene-1,4-diamine. Poly(lactic acid), PLA, is made from CH₃CH(OH)COOH.</p>`,
 parts:[
  T('Name the type of polymerisation.',['condensation','condensation polymerisation'],1,'A small molecule is lost each time: <b>condensation</b>.'),
  C('What small molecule is lost when Kevlar forms from the diacid?',['H₂O','HCl','CO₂','NH₃'],1,'If the diacyl chloride is used, HCl is lost instead.'),
  O('Explain why Kevlar is so strong.',[['Its chains are straight and lie close together','straight|flat|close\\w*|line up|lined up|rigid|linear|parallel|align\\w*|planar|pack\\w*|benzene rings?'],['with many hydrogen bonds between C=O and N–H groups on neighbouring chains','hydrogen bond']],2),
  C('What is the repeat unit of PLA?',['–O–CH(CH₃)–CO–','–CH(CH₃)–CH(OH)–','–O–CH₂–CH₂–CO–','–NH–CH(CH₃)–CO–'],1,'One molecule has both the OH and the COOH, so one monomer is enough.'),
  O('Explain why PLA is biodegradable but poly(propene) is not.',[['PLA has ester links that can be hydrolysed','(pla|it|ester|poly lactic acid|polylactic)( \\w+){0,10} (hydrolys|broken|break|ester|attack)\\w*|ester (\\w+ )?(links?|linkages?|bonds?|groups?)|hydrolys\\w* & !poly\\(?propene\\)?( \\w+){0,4} (ester|hydrolysed)'],['Poly(propene) has only strong, non-polar C–C and C–H bonds','(poly\\(?propene\\)?|polypropene|polypropylene|it|only|which)[ \\w,()]* (non ?polar|c c|c h|strong|hydrocarbon|unreactive|saturated|inert)|only (\\w+ ){0,3}c c|non ?polar & !poly\\(?propene\\)?( [a-z]+){0,2} ester']],2)]});
add('pu-synth',
{id:'synth-aromatic',title:'Planning an aromatic synthesis',
 stem:`<p>A chemist wants to make methyl 3-nitrobenzoate starting from methylbenzene.</p>`,
 parts:[
  C('Which step should come first?',['Oxidise the CH₃ group to COOH','Nitrate the ring','Esterify with methanol','Chlorinate the ring'],1,'COOH directs to position 3. CH₃ directs to 2 and 4, so nitrating first gives the wrong isomer.'),
  O('Give the reagents and conditions for that step.',[['Alkaline KMnO₄, heat under reflux','kmno4|manganate\\w*|permanganate & reflux\\w*|heat\\w*|boil\\w*|hot|alkaline|acid\\w*'],['then add dilute acid','(then|add\\w*|after\\w*|follow\\w*|dilute|acidif\\w*)( \\w+| ,){0,6} (acid\\w*|hcl|h2so4|h\\+)|acidif(y|ied with)|dilute (\\w+ )?(acid|hcl|h2so4)']],2),
  O('Give the reagents for the nitration.',[['Concentrated HNO₃','hno3|nitric & conc\\w* & !dilute (hno3|nitric)'],['Concentrated H₂SO₄','h2so4|sulfuric & !dilute (h2so4|sulfuric)']],2),
  O('Give the reagents and conditions for the final step.',[['Methanol','methanol|ch3oh & !ethanol'],['Concentrated H₂SO₄ catalyst, heat under reflux','h2so4|sulfuric|acid catalyst|h\\+|conc\\w* acid & reflux\\w*|heat\\w*|warm\\w*|catalyst|conc\\w*|boil\\w*']],2),
  N('The three steps have yields of 80%, 70% and 75%. Calculate the overall yield.',42,'%',1,'0.80 × 0.70 × 0.75 = 0.42 = <b>42%</b>.')]},
{id:'synth-route',title:'From propene to an ester',
 stem:`<p>The target is <b>1-methylethyl propanoate</b>, CH₃CH₂COOCH(CH₃)₂. The only organic starting materials are propene and propan-1-ol.</p>`,
 parts:[
  C('Which two compounds react directly to give the target?',['Propan-2-ol and propanoic acid','Propan-1-ol and propanoic acid','Propan-2-ol and ethanoic acid','Propanone and propanoic acid'],1,'Split the ester at the C–O bond.'),
  O('Give the reagents and conditions to make propan-2-ol from propene.',[['Steam','steam|h2o|water & !bromine water'],['Phosphoric acid (H₃PO₄) catalyst, high temperature and pressure (or concentrated H₂SO₄, then water)','h3po4|phosph\\w*|h2so4|sulfuric']],2),
  O('Give the reagents and conditions to make propanoic acid from propan-1-ol.',[['Excess acidified K₂Cr₂O₇ (or KMnO₄)','dichromate|k2cr2o7|cr2o72-|kmno4|manganate\\w*|permanganate'],['Heat under reflux','reflux\\w*']],2),
  C('Which change gives a faster esterification that goes to completion?',['Turn the acid into propanoyl chloride first','Add water','Use a lower temperature','Use NaOH as the catalyst'],1,'Acyl chlorides react quickly and irreversibly with alcohols.'),
  O('How could infrared spectroscopy show that the ester contains no unreacted acid or alcohol?',[['No broad O–H absorption (2500–3000 for the acid, 3200–3600 cm⁻¹ for the alcohol)','no|not|absence|absent|lack\\w*|missing|without|disappear\\w* + o h|oh|broad|2500|3200|3\\d\\d\\d|acid'],['A C=O peak near 1735–1750 cm⁻¹ is still present','c=o|carbonyl|17\\d\\d|ester peak']],2)]});
add('pu-spec',
{id:'spec-nmr',title:'Proton NMR of an ester',
 stem:`<p>Ester <b>E</b>, C₄H₈O₂, has this ¹H NMR spectrum:</p>${TB(['δ / ppm','Splitting','Relative area'],[['1.26','triplet','3'],['2.04','singlet','3'],['4.12','quartet','2']])}`,
 parts:[
  O('Explain what the triplet and quartet together show.',[['An ethyl group, CH₃CH₂–','ethyl|ch3ch2|ch2ch3|c2h5'],['The CH₃ is split by 2 H atoms (2 + 1 = 3) and the CH₂ by 3 H atoms (3 + 1 = 4)','n ?\\+ ?1|split\\w*|neighbour\\w*|adjacent|next to|beside + 2|3|n|ch2|ch3']],2),
  O('Why is the CH₂ signal at a high δ value, 4.12?',[['It is joined to an electronegative oxygen atom','oxygen|o\\b|electronegative (atom|o)|och2|o ch2'],['which draws electrons away (deshields the protons)','deshield\\w*|withdraw\\w*|electronegativ\\w*|(draw|pull|attract)\\w* (\\w+ ){0,5}(electron|away|density)\\w*|(less|lower|reduc\\w*) (\\w+ )?(shield|electron density)\\w* & !^shielded|more shielded']],2),
  C('What is E?',['Ethyl ethanoate','Methyl propanoate','Propyl methanoate','Butanoic acid'],1,'CH₃CO– singlet at 2.04 and OCH₂CH₃.'),
  N('How many peaks does E show in its ¹³C NMR spectrum?',4,'',1,'Four different carbon environments: <b>4</b>.',{tol:0}),
  O('How would the ¹H spectrum of methyl propanoate differ?',[['A singlet near 3.7 ppm for OCH₃','singlet|3\\.[5-9]|och3 & !(och3|singlet|ch3)( \\w+){0,4} (2\\.\\d|1\\.\\d) & !all (\\w+ ){0,3}singlets'],['and the CH₂ quartet at about 2.3 ppm (next to C=O)','raw:2\\.[1-5][^.]{0,40}(quartet|ch2|c=o)|(quartet|ch2)[^\\n;]{0,45}2\\.[1-5] OR (quartet|ch2)( \\w+){0,6} (c=o|carbonyl|lower)']],2)]},
{id:'spec-gc',title:'Chromatography and mass spectra',
 stem:`<p>A gas chromatogram of a perfume shows three peaks with areas <b>12.0</b>, <b>30.0</b> and <b>8.0</b>. The mass spectrum of the first compound has a molecular ion at m/z = 88 with a relative height of <b>50.0</b>, an M+1 peak of <b>2.2</b>, and fragments at 43 and 45.</p>`,
 parts:[
  N('Calculate the percentage of the second compound in the mixture. Assume equal response.',60,'%',1,'30.0/50.0 × 100 = <b>60%</b>.'),
  O('What decides the retention time of a compound?',[['How strongly it interacts with (or dissolves in) the stationary phase','stationary|(attract|interact|dissolv|solub|affinity|adsor|absor|retain)\\w*( \\w+){0,6} (phase|column|liquid)|solubility & !only (\\w+ ){0,3}mobile'],['and its boiling point (volatility)','boiling|volatil\\w*|vapour pressure']],2),
  N('Calculate the number of carbon atoms in the first compound from the M+1 peak. (¹³C is 1.1%.)',4,'',2,'n = (100 × 2.2)/(1.1 × 50.0) = <b>4</b>.',{tol:.02}),
  C('Which ion gives the peak at m/z 43?',['CH₃CO⁺','C₂H₅O⁺','COOH⁺','C₄H₉⁺'],1,'12 × 2 + 3 + 16 = 43. (C₃H₇⁺ is also 43.)'),
  C('Which compound fits M = 88 with fragments at 43 (CH₃CO⁺) and 45 (C₂H₅O⁺)?',['CH₃COOC₂H₅','CH₃CH₂CH₂CH₂CH₂OH','HCOOC₃H₇','C₂H₅COOCH₃'],1,'Break the ester C–O bond: 43 + 45 = 88.')]});

/* ---------- JEE and NEET units ---------- */
add('pu-purify',
{id:'pur-lassaigne',title:'Detecting elements with Lassaigne’s test',
 stem:`<p>An organic compound is fused with sodium metal, and the product is extracted with water.</p>`,
 parts:[
  O('Explain why the compound must first be fused with sodium.',[['The elements are held by covalent bonds in the compound','covalent\\w*'],['Fusion turns them into ions (CN⁻, S²⁻, X⁻) that can be tested for','ions?\\b|ionic|cn-|nacn|na2s|sodium (cyanide|sulfide|halides?)|water soluble|inorganic']],2),
  C('A Prussian blue colour with FeSO₄ then acid shows which element?',['Nitrogen','Sulfur','Chlorine','Phosphorus'],1,'It is Fe₄[Fe(CN)₆]₃, formed from cyanide.'),
  C('Why is the extract boiled with nitric acid before adding AgNO₃ to test for halogens?',['To remove CN⁻ and S²⁻, which would also give precipitates','To make the halide more soluble','To oxidise the halide to halogen','To make the solution alkaline'],1,'AgCN is white and Ag₂S is black.'),
  T('What colour does S²⁻ give with sodium nitroprusside?',['violet','purple'],1,'<b>Violet</b>.'),
  C('A pale yellow precipitate, partly soluble in ammonia, forms with AgNO₃. Which halogen is present?',['Bromine','Chlorine','Iodine','Fluorine'],1,'AgCl is white and dissolves; AgI is yellow and does not.')]},
{id:'pur-quant',title:'Quantitative analysis of an organic compound',
 stem:`<p>In a Kjeldahl analysis, <b>0.500 g</b> of a compound releases ammonia that neutralises <b>10.0 cm³</b> of <b>0.500 mol dm⁻³</b> H₂SO₄.</p><p>In a Carius analysis, <b>0.200 g</b> of another compound gives <b>0.287 g</b> of AgCl.</p><p>A<sub>r</sub>: N 14.0, Cl 35.5, Ag 108. M<sub>r</sub>(AgCl) = 143.5</p>`,
 parts:[
  N('Calculate the amount of ammonia released.',.01,'mol',2,'H₂SO₄ = 5.00 × 10⁻³ mol; it neutralises twice as much NH₃: <b>0.0100 mol</b>.'),
  N('Calculate the percentage of nitrogen.',28,'%',1,'0.0100 × 14.0/0.500 × 100 = <b>28.0%</b>.'),
  N('Calculate the percentage of chlorine in the second compound.',.287/143.5*35.5/.2*100,'%',2,'0.287/143.5 = 2.00 × 10⁻³ mol; × 35.5/0.200 × 100 = <b>35.5%</b>.'),
  C('For which compound does the Kjeldahl method fail?',['Nitrobenzene','Urea','Glycine','Phenylamine'],1,'Nitrogen in nitro, azo and ring (pyridine) groups is not turned into ammonium sulfate.'),
  C('Which method best purifies a liquid that decomposes at its boiling point?',['Distillation under reduced pressure','Simple distillation','Sublimation','Crystallisation'],1,'Lower pressure lowers the boiling point. Glycerol is purified this way.')]});
add('pu-bio',
{id:'bio-nucleic',title:'DNA and RNA',
 stem:`<p>A sample of double-stranded DNA contains <b>30%</b> adenine.</p>`,
 parts:[
  N('Calculate the percentage of guanine.',20,'%',1,'T is also 30%, leaving 40% for G + C: <b>20%</b>.',{tol:0}),
  T('Which base in RNA replaces thymine?',['uracil','U'],1,'<b>Uracil</b>.'),
  O('State two other differences between DNA and RNA.',[['DNA has deoxyribose; RNA has ribose','deoxyribose & ribose|rna & !rna( \\w+){0,3} deoxyribose OR sugar + rna|dna + oh|oxygen|different OR rna( \\w+){0,3} ribose'],['DNA is usually double-stranded; RNA is usually single-stranded','(dna|it)( \\w+| -){0,5} (double|2 strand|helix|two)\\w*|rna( \\w+| -){0,5} (single|1 strand|one strand)\\w*|double (strand|helix)\\w*|single strand\\w* & !rna( \\w+){0,4} double|dna( \\w+){0,4} single']],2),
  O('Explain why DNA with more G–C pairs has a higher melting temperature.',[['G–C pairs have three hydrogen bonds; A–T pairs have two','(gc|g c|g|cg|guanine|they|it|pairs?)( \\w+| -){0,8} (3|three|more)( \\w+)? (hydrogen bonds?|h bonds?|bonds?)|3 hydrogen|(more|extra|additional|another) (hydrogen|h) bonds? & !(a t|at|adenine)( \\w+){0,4} (3|more) hydrogen|(gc|g c)( \\w+){0,3} 2 hydrogen & !(a t|at)( [a-z]+){0,3} more hydrogen'],['so more energy is needed to separate the strands','(more|higher|greater|extra|lot of|harder|difficult|stronger)( \\w+){0,5} (energy|heat|separate|pull|split|break|attract\\w*)|harder']],2),
  C('A nucleoside is made of:',['a base and a sugar','a base, a sugar and a phosphate','a sugar and a phosphate','two bases'],1,'Adding phosphate makes a nucleotide.')]},
{id:'bio-glucose',title:'The structure of glucose',
 stem:`<p>Open-chain glucose is written OHC–(CHOH)₄–CH₂OH.</p>`,
 parts:[
  C('Glucose reacts with HI on prolonged heating to give n-hexane. What does this show?',['Its six carbons are in a straight chain','It has an aldehyde group','It has five OH groups','It is a ring'],1,'No branches.'),
  C('Glucose gives a penta-acetate with ethanoic anhydride. What does this show?',['It has five OH groups on different carbons','It has a CHO group','It is a reducing sugar','It has a C=C bond'],1,'Each OH forms one ester.'),
  C('Which reagent oxidises only the CHO group, to give gluconic acid?',['Bromine water','Concentrated nitric acid','HI','NaBH₄'],1,'Nitric acid also oxidises the CH₂OH, giving saccharic acid.'),
  O('Glucose does not give Schiff’s test, although it has a CHO group in its open form. Explain why.',[['Almost all of it is in the ring (cyclic hemiacetal) form','ring|cyclic|hemiacetal|closed'],['so there is almost no free CHO group','(no|little|few|not|low|small|tiny|less|very little|hardly|almost no|not enough)( \\w+){0,6} (cho|aldehyde|open|free)( \\w+)?|not (\\w+ ){0,3}(free|available|aldehyde)']],2),
  C('α- and β-glucose differ only at C1. What are they called?',['Anomers','Enantiomers','Functional isomers','Tautomers'],1,'They interconvert in water through the open chain (mutarotation).'),
  C('Why is sucrose a non-reducing sugar?',['Both anomeric carbons are used in the glycosidic bond','It has no OH groups','It is a polysaccharide','It contains fructose only'],1,'Neither ring can open to give a free C=O group.')]});
add('pu-named',
{id:'named-aldol',title:'Aldol condensation and the haloform reaction',
 stem:`<p>Ethanal is treated with dilute NaOH, and the product is then warmed.</p>`,
 parts:[
  C('What is the aldol formed first?',['3-hydroxybutanal','2-hydroxybutanal','Butane-1,3-diol','4-hydroxybutanal'],1,'The α-carbon of one molecule attacks the C=O carbon of the other.'),
  T('Name the product after warming.',['but-2-enal','2-butenal','crotonaldehyde'],1,'Water is lost: <b>but-2-enal</b>.'),
  O('Explain why the α-hydrogen of ethanal is acidic.',[['The carbanion (enolate) formed is stabilised','enolate|carbanion|conjugate base|anion|ion|it|which|charge + stab\\w* OR resonance stabilis\\w*|enolate & !less stable|unstable'],['because its charge is delocalised onto the oxygen of the C=O group','delocalis\\w*|resonance|spread\\w*|onto (\\w+ )?(o|oxygen)|electron withdraw\\w*|(o|oxygen)( \\w+){0,5} (share|accept|take|stabilis)\\w*']],2),
  C('Which aldehyde cannot take part in a self-aldol reaction?',['Benzaldehyde','Ethanal','Propanal','Phenylethanal'],1,'It has no α-hydrogen, so with concentrated alkali it does the Cannizzaro reaction.'),
  C('Which compound gives a positive iodoform test?',['Propan-2-ol','Propan-1-ol','Pentan-3-one','Benzophenone'],1,'It has CH₃CH(OH)–.')]},
{id:'named-amine',title:'Hofmann, Gabriel and Sandmeyer',
 stem:`<p>These named reactions all involve nitrogen.</p>`,
 parts:[
  C('Propanamide is heated with Br₂ and NaOH. What amine forms?',['Ethanamine','Propan-1-amine','Methanamine','Propan-2-amine'],1,'Hofmann bromamide degradation removes the C=O carbon.'),
  C('Why can the Gabriel phthalimide synthesis not make phenylamine?',['Aryl halides do not undergo nucleophilic substitution with the phthalimide ion','Phenylamine is too basic','It gives only tertiary amines','Phthalimide has no N–H'],1,'The C–X bond in aryl halides has partial double-bond character.'),
  T('In the Sandmeyer reaction, a diazonium salt is treated with CuCl and HCl. Name the product from benzenediazonium chloride.',['chlorobenzene'],1,'N₂ is replaced by Cl: <b>chlorobenzene</b>.'),
  O('Explain why aromatic diazonium salts can be used at 0–5 °C, but aliphatic ones cannot.',[['The positive charge in the aromatic ion is stabilised by resonance with the ring','resonance|delocalis\\w*|(stabilis\\w*|stable)( \\w+){0,6} (ring|benzene|aromatic)|(ring|benzene)( \\w+){0,4} stabilis\\w*|conjugat\\w*|spread\\w* (\\w+ ){0,3}(charge|positive)'],['Aliphatic ones break down at once to N₂ and an alcohol','aliphatic|alkyl|they|which|not + decompos\\w*|break\\w*|unstable|n2|nitrogen|not (\\w+ )?(stab|resonance)\\w*|immediately|less stable & !aromatic( \\w+){0,3} (decompose at once|unstable)']],2),
  C('What does the carbylamine test detect?',['Primary amines','Tertiary amines','Amides','Nitriles'],1,'With CHCl₃ and alcoholic KOH they give foul-smelling isocyanides.')]});
})();
