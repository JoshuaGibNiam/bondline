/* Bondline version 47: structured exam questions, part 6 (AP Chemistry units 3 to 9, free-response style).
   Format: see sq.js. */
(function(){
const S=window.BL_SQ=window.BL_SQ||{};
const N=(q,a,unit,m,why,x)=>Object.assign({k:'num',q,a,unit,m,why},x||{});
const C=(q,o,m,why,x)=>Object.assign({k:'mcq',q,o,m,why},x||{});
const T=(q,a,m,why,x)=>Object.assign({k:'text',q,a,m,why},x||{});
const O=(q,ms,m,why,x)=>Object.assign({k:'open',q,ms,m,why},x||{});
const TB=(head,rows)=>`<div class="nm-tablewrap"><table class="nm-table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

S['ap-gas']=[
{id:'apg-beer',title:'Beer–Lambert analysis of a dye',
 stem:`<p>A student makes standard solutions of a blue dye and measures their absorbance at 630 nm in a 1.00 cm cuvette.</p>${TB(['Concentration / M','Absorbance'],[['2.0 × 10⁻⁶','0.165'],['4.0 × 10⁻⁶','0.331'],['6.0 × 10⁻⁶','0.497'],['8.0 × 10⁻⁶','0.662']])}`,
 parts:[
  O('Explain why the wavelength 630 nm is chosen.',[['It is the wavelength of maximum absorbance (λ<sub>max</sub>) for the dye','(maximum|max|most|highest|greatest|peak|strongest|strongly|best)( \\w+){0,4} (absor\\w*|absorbance|light)|absor\\w*( \\w+){0,5} (maximum|max|most|highest|greatest|strongest|strongly|stronger|peak|best)|lambda ?max|peak (absorbance|wavelength) & !(minimum|least|lowest) absor\\w*'],['This gives the greatest sensitivity / smallest relative error','sensitiv\\w*|accura\\w*|error|precis\\w*|uncertaint\\w*|(small|slight) (\\w+ )?(change|difference)s?|deviat\\w*']],2,''),
  N('Use the data to calculate the molar absorptivity ε, in M⁻¹ cm⁻¹.',82800,'M⁻¹ cm⁻¹',2,'<p>A = εbc. Slope of A against c = 0.662 ÷ 8.0 × 10⁻⁶ ≈ 8.28 × 10⁴. With b = 1.00 cm, <b>ε ≈ 8.28 × 10⁴ M⁻¹ cm⁻¹</b>.</p>',{tol:0.02}),
  N('A sports drink has an absorbance of 0.248. Calculate the dye concentration, in M.',3.0e-6,'M',1,'<p>c = A ÷ εb = 0.248 ÷ 8.28 × 10⁴ = <b>3.0 × 10⁻⁶ M</b>.</p>',{tol:0.02}),
  O('The student’s cuvette had fingerprints on its clear sides. Explain the effect on the calculated concentration of the drink.',[['Fingerprints scatter / absorb light, so the measured absorbance is too high','(absorbance|absorb\\w*|reading|scatter\\w*|block\\w*|light|less light)( \\w+){0,10} (high|higher|increas|more|greater|larger|scatter|block|reach|detector)\\w*|(scatter|block|absorb|deflect)\\w* (\\w+ ){0,4}(light|beam)|(high|higher|greater|larger|increas\\w*) (\\w+ )?absorbance|less (light|transmit\\w*) & !absorbance (\\w+ ){0,3}(too low|lower|decreas\\w*)'],['so the calculated concentration is too high','(conc|concentration|it|calculated|value|answer|result|overestimat\\w*)( \\w+){0,8} (high|higher|greater|overestimat\\w*|larger|increas\\w*)|overestimat\\w*|(high|higher|greater|larger) (\\w+ )?(conc|concentration) & !(conc|concentration)( \\w+){0,5} (lower|too low|less|smaller|same|not affected)']],2,''),
  O('Explain, at the particle level, why a gas at high pressure and low temperature deviates from the ideal gas law.',[['Particles are close together, so their own volume is significant','volume|size|space + (of|taken up by|occupied by) (the )?(\\w+ )?(particles|molecules|atoms|gas)|negligible|significant|own|they|ignored|matters|finite|not zero|particles OR (particles|molecules|atoms) (\\w+ ){0,3}volume'],['Intermolecular attractions are significant at low kinetic energy, reducing the pressure exerted','forces?|attract\\w*|interact\\w* & !(no|negligible) (\\w+ )?(attractions?|forces?)$']],2,'')]}
];

S['ap-rxn']=[
{id:'apr-titr',title:'Precipitation and a gravimetric analysis',
 stem:`<p>A 0.500 g sample of a soluble chloride salt is dissolved in water. Excess AgNO₃(aq) is added and the precipitate is filtered, dried and weighed: <b>1.226 g of AgCl</b>.</p>`,
 parts:[
  O('Write the net ionic equation for the precipitation.',[['Ag⁺(aq) + Cl⁻(aq) → AgCl(s)','eqn(ag+ + cl- -> agcl)']],1,''),
  N('Calculate the mass of chloride in the sample. (Molar mass AgCl = 143.32 g mol⁻¹, Cl = 35.45)',0.3033,'g',2,'<p>n(AgCl) = 1.226 ÷ 143.32 = 8.554 × 10⁻³ mol. Mass Cl = 8.554 × 10⁻³ × 35.45 = <b>0.3033 g</b>.</p>',{tol:0.01}),
  N('Calculate the mass percent of chlorine in the salt.',60.7,'%',1,'<p>0.3033 ÷ 0.500 × 100 = <b>60.7%</b>.</p>',{tol:0.01}),
  C('Which salt fits the data best?',['NaCl (60.7% Cl)','KCl (47.6% Cl)','MgCl₂ (74.5% Cl)','CaCl₂ (63.9% Cl)'],1,'<p>NaCl: 35.45 ÷ 58.44 = 60.7%.</p>'),
  O('If the precipitate was not completely dried, explain how the calculated percent of chlorine would be affected.',[['The mass of "AgCl" would be too high (it includes water)','mass|agcl|precipitate|weigh\\w*|water|it|heavier + (too |be )?(high|higher|more|greater|large|larger|heavier|increas\\w*|extra|includ\\w*|add\\w*)|overestimat\\w* & !mass (\\w+ ){0,3}(too low|lower|less) & !too (low|small)'],['so the calculated % Cl would be too high','(percent\\w*|%|calculated|chlorine|cl|it|value|result|answer)( \\w+){0,8} (too high|higher|greater|larger|overestimat\\w*|high|increas\\w*|too large)|overestimat\\w* OR raw:% ?(of )?(cl|chlorine)?[^.]*(high|greater|larger|overestimat) & !(percent\\w*|%|chlorine)( \\w+){0,5} (too low|lower|smaller|decreas\\w*|underestimat\\w*)']],2,'')]}
];

S['ap-kin']=[
{id:'apk-graph',title:'Determining order from concentration–time data',
 stem:`<p>The decomposition of N₂O₅ was followed at 45 °C.</p>${TB(['Time / s','0','600','1200','1800','2400'],[['[N₂O₅] / M','0.0200','0.0137','0.0094','0.0064','0.0044']])}`,
 parts:[
  O('Describe how you would use graphs to show the reaction is first order.',[['Plot ln[N₂O₅] against time','ln\\b|ln ?\\[|ln\\(|natural log\\w*|log\\w* & time|\\bt\\b|x axis'],['A straight line (linear) shows first order; the slope is −k','straight|linear|gradient|slope|line & !raw:1/\\[']],2,''),
  N('Calculate the half-life from the data, in seconds.',1100,'s',2,'<p>Concentration halves from 0.0200 to 0.0100 at about 1100 s, and from 0.0137 to 0.0068 over about the same time: constant half-life ≈ <b>1100 s</b>.</p>',{tol:0.06}),
  N('Calculate the rate constant k, in s⁻¹.',6.3e-4,'s⁻¹',1,'<p>k = 0.693 ÷ t½ = 0.693 ÷ 1100 = <b>6.3 × 10⁻⁴ s⁻¹</b>.</p>',{tol:0.06}),
  O('The proposed mechanism has a slow first step: N₂O₅ → NO₂ + NO₃. Explain whether it is consistent with the rate law.',[['The slow (rate-determining) step involves one N₂O₅','slow|slow step|first step|rate determining + (1|one|single|only|n2o5|unimolecular|a) & !have 2 n2o5|(not|isn) consistent & !fast( [^ ]+){0,3} (rate determining|rds)'],['so rate = k[N₂O₅], first order, which matches the data: consistent','consistent|match\\w*|agree\\w*|first order|fits?|supports?|k ?\\[n2o5\\] & !not consistent|inconsistent|does not (agree|match)']],2,''),
  C('What is NO₃ in this mechanism?',['An intermediate','A catalyst','A product','A transition state'],1,'<p>It is made in one step and used up in a later one.</p>')]}
];

S['ap-thermo']=[
{id:'apt-cal',title:'Coffee-cup calorimetry of dissolving',
 stem:`<p>5.35 g of NH₄Cl is dissolved in 100.0 g of water in a coffee-cup calorimeter. The temperature falls from 22.50 °C to 18.90 °C. Assume the specific heat of the solution is 4.18 J g⁻¹ °C⁻¹.</p>`,
 parts:[
  N('Calculate the heat absorbed by the dissolving process, in J. Use the mass of the whole solution.',1585,'J',2,'<p>q = mcΔT = 105.35 × 4.18 × 3.60 = <b>1585 J</b>. The solution lost this heat; the dissolving process absorbed it.</p>',{tol:0.01}),
  N('Calculate ΔH<sub>soln</sub> in kJ mol⁻¹. (Molar mass NH₄Cl = 53.49)',15.8,'kJ mol⁻¹',2,'<p>n = 5.35 ÷ 53.49 = 0.1000 mol. ΔH = +1.585 kJ ÷ 0.1000 mol = <b>+15.8 kJ mol⁻¹</b> (endothermic).</p>',{tol:0.02}),
  O('Explain, in terms of bonds and interactions broken and formed, why dissolving NH₄Cl is endothermic.',[['Energy is needed to separate the ions in the lattice (overcome ionic attractions) and some hydrogen bonds in water','energy|heat|absorb\\w*|endothermic|need\\w*|requir\\w*|break\\w*|overcome\\w*|separat\\w* + lattice|ions?|ionic|hydrogen bonds?|bonds? + break\\w*|separat\\w*|overcom\\w*|apart|need\\w*|requir\\w*|broken|tak\\w*|absorb\\w* & !making bonds than|(making|forming) (\\w+ )?bonds (\\w+ ){0,3}(tak|need|requir|absorb)\\w*|break\\w* (\\w+ ){0,3}(gives?|releas)\\w*|makes strong bonds'],['Energy released by ion–dipole attractions with water is less than the energy needed','(energy|heat|releas\\w*|hydration|ion dipole|given)( \\w+){0,12} (less|smaller|lower|not (\\w+ ){0,3}(enough|compensat)|than)|(less|smaller|lower|not enough) (\\w+ ){0,3}(energy|heat|than)( \\w+){0,4}|ion dipole|(more|greater|larger) (\\w+ )?(energy|heat)( \\w+){0,10} than & !making bonds than|(releases?|given out)( \\w+){0,2} more energy & !(released|given out)( [^ ]+){0,8} (more|greater) than']],2,''),
  O('NH₄Cl dissolves even though it is endothermic. Explain using ΔG = ΔH − TΔS.',[['ΔS is positive: ions spread through the solution (more dispersal)','up(entropy|ds|disorder|dispersal|randomness) OR ds|entropy( change)? + positive OR more (disorder\\w*|random|dispers\\w*|spread) & !entropy (\\w+ )?decreas\\w*|(ds|entropy)( [a-z]+){0,2} negative'],['TΔS is larger than ΔH, so ΔG is negative and dissolving is thermodynamically favourable','(tds|t ds) + larger|bigger|greater|outweigh\\w*|more|exceed\\w*|overcome\\w*|>|higher OR dg|gibbs|free energy + negative|less than (0|zero)|< ?0 & !dg (is )?positive']],2,'')]}
];

S['ap-eq']=[
{id:'ape-ice',title:'An ICE table for hydrogen iodide',
 stem:`<p>H₂(g) + I₂(g) ⇌ 2HI(g)   K<sub>c</sub> = 50.0 at 445 °C</p><p>0.200 mol H₂ and 0.200 mol I₂ are placed in a 1.00 L flask at 445 °C.</p>`,
 parts:[
  O('Explain how you can tell whether the system is at equilibrium at the start, using Q.',[['Q = [HI]²/[H₂][I₂] = 0 at the start (no HI)','q + 0|zero OR no (hi|products?)|(only|just) (\\w+ )?(reactants|h2)|(hi|\\[hi\\])( \\w+| =){0,3} (0|zero) & !q (= )?k\\b'],['Q < K, so the reaction proceeds in the forward direction','q ?(<|is less than|less than|is smaller than|is lower than) ?k|forward|right|not (\\w+ )?(at )?equilibrium & !q ?(>|is greater than) ?k|left|reverse']],2,''),
  N('Calculate the equilibrium concentration of HI, in M.',0.312,'M',3,'<p>Let x react: [HI] = 2x, [H₂] = [I₂] = 0.200 − x. 50.0 = (2x)² ÷ (0.200 − x)². Taking square roots: 7.07 = 2x ÷ (0.200 − x), so x = 1.414 ÷ 9.07 = 0.156. [HI] = <b>0.312 M</b>.</p>',{tol:0.02}),
  N('Calculate the equilibrium concentration of H₂, in M.',0.044,'M',1,'<p>0.200 − 0.156 = <b>0.044 M</b>.</p>',{tol:0.05}),
  O('The volume of the flask is halved at constant temperature. Predict the effect on the amount of HI and explain.',[['No change in the amount of HI','no (change|effect|difference|shift)|unchanged|same amount|not (\\w+ ){0,3}(chang|affect|shift|alter)\\w*|(stays?|remains?) (\\w+ )?(same|constant)|unaffected'],['There are equal numbers of moles of gas on each side (2 and 2), so Q stays equal to K','(equal|same|2)( \\w+){0,5} (moles?|molecules?|gas|sides?|number|particles) OR raw:2[^.]{0,40}2|q (\\w+ ){0,5}(k|same|unchanged|equal) & !more moles|fewer']],2,''),
  O('ΔH° for the forward reaction is −9.4 kJ mol⁻¹. Predict how K<sub>c</sub> changes if the temperature is raised, and explain.',[['K decreases','(k|kc|it|value)( \\w+){0,4} (decreas|smaller|lower|less|fall|drop|reduc|goes down)\\w*|^(it )?(decreas|falls?|smaller)\\w*|(lower|smaller) (\\w+ )?kc? & !kc? (\\w+ ){0,3}(increas|larger|higher|bigger)\\w*'],['The forward reaction is exothermic, so raising T favours the reverse (endothermic) direction','favou?rs? (\\w+ ){0,2}(reverse|endothermic|backward) OR exothermic|reverse|endothermic|left|backwards?|backward\\w*|towards (the )?reactants & !(forward|it) (\\w+ ){0,4}(is )?endothermic (so|and)|shift\\w* (\\w+ ){0,3}(right|forward|products) & !(favou?rs?|towards?|shifts?)( [a-z]+){0,1} (forward|exothermic|products?|right) & !(goes up|increases?) (since|because|as) (\\w+ ){0,3}endothermic']],2,'')]}
];

S['ap-acid']=[
{id:'apa-titr',title:'Titration curve of a weak acid',
 stem:`<p>25.00 mL of 0.100 M HF (K<sub>a</sub> = 6.8 × 10⁻⁴) is titrated with 0.100 M NaOH.</p>`,
 parts:[
  N('Calculate the initial pH of the HF solution.',2.08,'',2,'<p>[H⁺] = √(K<sub>a</sub>C) = √(6.8 × 10⁻⁵) = 8.2 × 10⁻³ M. pH = <b>2.08</b>. (Strictly, the 5% rule fails slightly; solving the quadratic gives pH 2.11.)</p>',{tol:0,abs:0.04}),
  N('Calculate the pH after 12.50 mL of NaOH is added.',3.17,'',2,'<p>This is the half-equivalence point: [HF] = [F⁻], so pH = pK<sub>a</sub> = −log(6.8 × 10⁻⁴) = <b>3.17</b>.</p>',{tol:0,abs:0.02}),
  O('Explain why the pH at the equivalence point is greater than 7.',[['At equivalence, the solution contains F⁻ (NaF) only','f-|fluoride ions?|naf|salt & !hf (\\w+ )?(remains|left|excess)'],['F⁻ is a weak base and reacts with water: F⁻ + H₂O ⇌ HF + OH⁻, so [OH⁻] > [H⁺]','(oh-|hydroxide)( ions?)?( \\w+| ,){0,6} (form|produc|made|releas|generat|more|greater|>|giv|left)\\w*|(form|produc|mak|releas|giv|generat|creat)\\w* (\\w+ ){0,3}(oh-|hydroxide)|hydrolys\\w*|weak base|(f-|fluoride)( \\w+){0,5} (accept|react|tak)\\w*( \\w+){0,6} (water|h\\+|proton|h2o)|\\[oh-?\\] ?> ?\\[h|eqn OR eqn(f- + h2o -> hf + oh-) & !excess (naoh|oh-|base|hydroxide)']],2,''),
  C('Which indicator is most suitable for this titration?',['Phenolphthalein (range 8.2–10)','Methyl orange (range 3.1–4.4)','Methyl red (range 4.4–6.2)','Any indicator works'],1,'<p>The equivalence point is about pH 8, in the steep part of the curve where phenolphthalein changes colour.</p>'),
  O('The student accidentally used 0.100 M HCl instead of HF. Describe two ways the titration curve would differ.',[['Lower starting pH (1.00)','(start|initial|begin|first)\\w*( \\w+){0,5} (lower|low|1|1\\.0\\d*|smaller)|(lower|smaller)( \\w+){0,3} (start|initial|ph at the start|beginning)\\w*|ph (\\w+ ){0,4}(start|begin)\\w*( \\w+){0,3} (lower|1)|start\\w* at (\\w+ )?(ph )?(lower|1\\b) & !(start|initial)\\w*( \\w+){0,3} higher'],['No buffer region / no gently sloping region before equivalence','(no|not|lacks?|without|missing)( \\w+){0,5} (buffer|flat|gentl|gradual|slop|half equivalence)\\w*|flatter (\\w+ ){0,3}before'],['Equivalence point at pH 7 (same volume, 25.00 mL)','(ph|equivalence( point)?|it|at)( \\w+| =){0,6} 7\\b|neutral|equivalence (\\w+ ){0,5}lower & !equivalence( \\w+){0,4} (above 7|not 7|greater than 7)']],2,'')]}
];

S['ap-app']=[
{id:'apap-cell',title:'Galvanic cells and thermodynamic favourability',
 stem:`<p>A galvanic cell is built from Ag⁺/Ag (E° = +0.80 V) and Ni²⁺/Ni (E° = −0.25 V) half-cells. F = 96 485 C mol⁻¹.</p>`,
 parts:[
  O('Write the balanced overall reaction for the cell.',[['2Ag⁺(aq) + Ni(s) → 2Ag(s) + Ni²⁺(aq)','eqn(2ag+ + ni -> 2ag + ni2+)']],1,''),
  N('Calculate E°<sub>cell</sub>, in V.',1.05,'V',1,'<p>0.80 − (−0.25) = <b>+1.05 V</b>.</p>',{tol:0.005}),
  N('Calculate ΔG° for the reaction, in kJ mol⁻¹.',-203,'kJ mol⁻¹',2,'<p>ΔG° = −nFE° = −2 × 96 485 × 1.05 = −202 600 J = <b>−203 kJ mol⁻¹</b>. n = 2 electrons are transferred.</p>',{tol:0.01}),
  O('State whether K for this reaction is greater or less than 1, and justify without calculating it.',[['K > 1 (much greater)','k|it|ratio|value|yes + greater than 1|> ?1|larger than 1|more than 1|much (greater|larger)|very large|large|bigger than 1|>> ?1|above 1 OR ^greater|greater than 1 & !k (is )?(less than|smaller than|<) ?1'],['ΔG° is negative / E° is positive, so products are favoured at equilibrium','(dg|free energy|gibbs)( \\w+| =){0,4} (negative|less than|< ?0)|(e|ecell|cell|potential|voltage|emf|e cell)( \\w+| =| \\+){0,6} (positive|greater than 0|> ?0)|positive (\\w+ ){0,3}(e|potential|voltage|cell)|spontaneous|products? (\\w+ ){0,2}favou?r\\w*|favou?r\\w* (\\w+ ){0,2}products?|thermodynamically & !(e|ecell)( \\w+){0,4} negative|dg( \\w+){0,3} positive|not spontaneous & !less than 1|< ?1']],2,''),
  O('After some time, the cell voltage falls to zero. Explain in terms of Q and K.',[['As the cell runs, [Ni²⁺] rises and [Ag⁺] falls, so Q increases','q( \\w+){0,5} (increas|ris|larger|greater|goes up|grow|approach|gets)\\w*|(ni2\\+|nickel ions|products?)( \\w+|\\]| \\]){0,6} (increas|ris|build|higher|more)\\w*|(ag\\+|silver ions|reactants?)( \\w+|\\]){0,6} (decreas|fall|used|lower|drop)\\w* & !q( \\w+){0,2} (decreas|fall|drop)\\w*'],['When Q = K, the system is at equilibrium, ΔG = 0 and E = 0','q ?(=|equals?|is equal to|becomes?|reaches?|becomes equal to|is the same as|gets to|and|eventually reaches) ?(the )?k|equilibrium|dg (\\w+ ){0,3}(0|zero) & !not at equilibrium']],2,'')]}
];
})();
