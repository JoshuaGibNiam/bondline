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
  O('Explain why the wavelength 630 nm is chosen.',[['It is the wavelength of maximum absorbance (λ<sub>max</sub>) for the dye','maximum|λ.?max|most strongly'],['This gives the greatest sensitivity / smallest relative error','sensitiv|accura|error']],2,''),
  N('Use the data to calculate the molar absorptivity ε, in M⁻¹ cm⁻¹.',82800,'M⁻¹ cm⁻¹',2,'<p>A = εbc. Slope of A against c = 0.662 ÷ 8.0 × 10⁻⁶ ≈ 8.28 × 10⁴. With b = 1.00 cm, <b>ε ≈ 8.28 × 10⁴ M⁻¹ cm⁻¹</b>.</p>',{tol:0.02}),
  N('A sports drink has an absorbance of 0.248. Calculate the dye concentration, in M.',3.0e-6,'M',1,'<p>c = A ÷ εb = 0.248 ÷ 8.28 × 10⁴ = <b>3.0 × 10⁻⁶ M</b>.</p>',{tol:0.02}),
  O('The student’s cuvette had fingerprints on its clear sides. Explain the effect on the calculated concentration of the drink.',[['Fingerprints scatter / absorb light, so the measured absorbance is too high','too high|higher|scatter'],['so the calculated concentration is too high','concentration.*(too high|higher|greater)']],2,''),
  O('Explain, at the particle level, why a gas at high pressure and low temperature deviates from the ideal gas law.',[['Particles are close together, so their own volume is significant','volume'],['Intermolecular attractions are significant at low kinetic energy, reducing the pressure exerted','attract|intermolecular']],2,'')]}
];

S['ap-rxn']=[
{id:'apr-titr',title:'Precipitation and a gravimetric analysis',
 stem:`<p>A 0.500 g sample of a soluble chloride salt is dissolved in water. Excess AgNO₃(aq) is added and the precipitate is filtered, dried and weighed: <b>1.226 g of AgCl</b>.</p>`,
 parts:[
  O('Write the net ionic equation for the precipitation.',[['Ag⁺(aq) + Cl⁻(aq) → AgCl(s)','Ag.*Cl.*AgCl']],1,''),
  N('Calculate the mass of chloride in the sample. (Molar mass AgCl = 143.32 g mol⁻¹, Cl = 35.45)',0.3033,'g',2,'<p>n(AgCl) = 1.226 ÷ 143.32 = 8.554 × 10⁻³ mol. Mass Cl = 8.554 × 10⁻³ × 35.45 = <b>0.3033 g</b>.</p>',{tol:0.01}),
  N('Calculate the mass percent of chlorine in the salt.',60.7,'%',1,'<p>0.3033 ÷ 0.500 × 100 = <b>60.7%</b>.</p>',{tol:0.01}),
  C('Which salt fits the data best?',['NaCl (60.7% Cl)','KCl (47.6% Cl)','MgCl₂ (74.5% Cl)','CaCl₂ (63.9% Cl)'],1,'<p>NaCl: 35.45 ÷ 58.44 = 60.7%.</p>'),
  O('If the precipitate was not completely dried, explain how the calculated percent of chlorine would be affected.',[['The mass of "AgCl" would be too high (it includes water)','too high|heavier|includes water'],['so the calculated % Cl would be too high','% .*too high|percent.*(too high|higher)|overestimat']],2,'')]}
];

S['ap-kin']=[
{id:'apk-graph',title:'Determining order from concentration–time data',
 stem:`<p>The decomposition of N₂O₅ was followed at 45 °C.</p>${TB(['Time / s','0','600','1200','1800','2400'],[['[N₂O₅] / M','0.0200','0.0137','0.0094','0.0064','0.0044']])}`,
 parts:[
  O('Describe how you would use graphs to show the reaction is first order.',[['Plot ln[N₂O₅] against time','ln'],['A straight line (linear) shows first order; the slope is −k','straight|linear|slope']],2,''),
  N('Calculate the half-life from the data, in seconds.',1100,'s',2,'<p>Concentration halves from 0.0200 to 0.0100 at about 1100 s, and from 0.0137 to 0.0068 over about the same time: constant half-life ≈ <b>1100 s</b>.</p>',{tol:0.06}),
  N('Calculate the rate constant k, in s⁻¹.',6.3e-4,'s⁻¹',1,'<p>k = 0.693 ÷ t½ = 0.693 ÷ 1100 = <b>6.3 × 10⁻⁴ s⁻¹</b>.</p>',{tol:0.06}),
  O('The proposed mechanism has a slow first step: N₂O₅ → NO₂ + NO₃. Explain whether it is consistent with the rate law.',[['The slow (rate-determining) step involves one N₂O₅','slow|rate.determining'],['so rate = k[N₂O₅], first order, which matches the data: consistent','consistent|matches|first order']],2,''),
  C('What is NO₃ in this mechanism?',['An intermediate','A catalyst','A product','A transition state'],1,'<p>It is made in one step and used up in a later one.</p>')]}
];

S['ap-thermo']=[
{id:'apt-cal',title:'Coffee-cup calorimetry of dissolving',
 stem:`<p>5.35 g of NH₄Cl is dissolved in 100.0 g of water in a coffee-cup calorimeter. The temperature falls from 22.50 °C to 18.90 °C. Assume the specific heat of the solution is 4.18 J g⁻¹ °C⁻¹.</p>`,
 parts:[
  N('Calculate the heat absorbed by the dissolving process, in J. Use the mass of the whole solution.',1585,'J',2,'<p>q = mcΔT = 105.35 × 4.18 × 3.60 = <b>1585 J</b>. The solution lost this heat; the dissolving process absorbed it.</p>',{tol:0.01}),
  N('Calculate ΔH<sub>soln</sub> in kJ mol⁻¹. (Molar mass NH₄Cl = 53.49)',15.8,'kJ mol⁻¹',2,'<p>n = 5.35 ÷ 53.49 = 0.1000 mol. ΔH = +1.585 kJ ÷ 0.1000 mol = <b>+15.8 kJ mol⁻¹</b> (endothermic).</p>',{tol:0.02}),
  O('Explain, in terms of bonds and interactions broken and formed, why dissolving NH₄Cl is endothermic.',[['Energy is needed to separate the ions in the lattice (overcome ionic attractions) and some hydrogen bonds in water','separate|lattice|break'],['Energy released by ion–dipole attractions with water is less than the energy needed','ion.dipole|less|smaller']],2,''),
  O('NH₄Cl dissolves even though it is endothermic. Explain using ΔG = ΔH − TΔS.',[['ΔS is positive: ions spread through the solution (more dispersal)','ΔS.*positive|entropy increase|disorder|dispers'],['TΔS is larger than ΔH, so ΔG is negative and dissolving is thermodynamically favourable','TΔS|ΔG.*negative|favourable']],2,'')]}
];

S['ap-eq']=[
{id:'ape-ice',title:'An ICE table for hydrogen iodide',
 stem:`<p>H₂(g) + I₂(g) ⇌ 2HI(g)   K<sub>c</sub> = 50.0 at 445 °C</p><p>0.200 mol H₂ and 0.200 mol I₂ are placed in a 1.00 L flask at 445 °C.</p>`,
 parts:[
  O('Explain how you can tell whether the system is at equilibrium at the start, using Q.',[['Q = [HI]²/[H₂][I₂] = 0 at the start (no HI)','Q.*0|no HI|zero'],['Q < K, so the reaction proceeds in the forward direction','Q.?<.?K|forward|right']],2,''),
  N('Calculate the equilibrium concentration of HI, in M.',0.312,'M',3,'<p>Let x react: [HI] = 2x, [H₂] = [I₂] = 0.200 − x. 50.0 = (2x)² ÷ (0.200 − x)². Taking square roots: 7.07 = 2x ÷ (0.200 − x), so x = 1.414 ÷ 9.07 = 0.156. [HI] = <b>0.312 M</b>.</p>',{tol:0.02}),
  N('Calculate the equilibrium concentration of H₂, in M.',0.044,'M',1,'<p>0.200 − 0.156 = <b>0.044 M</b>.</p>',{tol:0.05}),
  O('The volume of the flask is halved at constant temperature. Predict the effect on the amount of HI and explain.',[['No change in the amount of HI','no change|no effect|unchanged|same'],['There are equal numbers of moles of gas on each side (2 and 2), so Q stays equal to K','equal|same number|2.*2']],2,''),
  O('ΔH° for the forward reaction is −9.4 kJ mol⁻¹. Predict how K<sub>c</sub> changes if the temperature is raised, and explain.',[['K decreases','decrease|smaller|lower'],['The forward reaction is exothermic, so raising T favours the reverse (endothermic) direction','exothermic|reverse|endothermic']],2,'')]}
];

S['ap-acid']=[
{id:'apa-titr',title:'Titration curve of a weak acid',
 stem:`<p>25.00 mL of 0.100 M HF (K<sub>a</sub> = 6.8 × 10⁻⁴) is titrated with 0.100 M NaOH.</p>`,
 parts:[
  N('Calculate the initial pH of the HF solution.',2.08,'',2,'<p>[H⁺] = √(K<sub>a</sub>C) = √(6.8 × 10⁻⁵) = 8.2 × 10⁻³ M. pH = <b>2.08</b>. (Strictly, the 5% rule fails slightly; solving the quadratic gives pH 2.11.)</p>',{tol:0,abs:0.04}),
  N('Calculate the pH after 12.50 mL of NaOH is added.',3.17,'',2,'<p>This is the half-equivalence point: [HF] = [F⁻], so pH = pK<sub>a</sub> = −log(6.8 × 10⁻⁴) = <b>3.17</b>.</p>',{tol:0,abs:0.02}),
  O('Explain why the pH at the equivalence point is greater than 7.',[['At equivalence, the solution contains F⁻ (NaF) only','F⁻|fluoride|NaF|conjugate base'],['F⁻ is a weak base and reacts with water: F⁻ + H₂O ⇌ HF + OH⁻, so [OH⁻] > [H⁺]','OH|hydrolys|weak base|basic']],2,''),
  C('Which indicator is most suitable for this titration?',['Phenolphthalein (range 8.2–10)','Methyl orange (range 3.1–4.4)','Methyl red (range 4.4–6.2)','Any indicator works'],1,'<p>The equivalence point is about pH 8, in the steep part of the curve where phenolphthalein changes colour.</p>'),
  O('The student accidentally used 0.100 M HCl instead of HF. Describe two ways the titration curve would differ.',[['Lower starting pH (1.00)','lower.*start|initial pH.*(lower|1)'],['No buffer region / no gently sloping region before equivalence','buffer|flat|gentl'],['Equivalence point at pH 7 (same volume, 25.00 mL)','pH 7|neutral']],2,'')]}
];

S['ap-app']=[
{id:'apap-cell',title:'Galvanic cells and thermodynamic favourability',
 stem:`<p>A galvanic cell is built from Ag⁺/Ag (E° = +0.80 V) and Ni²⁺/Ni (E° = −0.25 V) half-cells. F = 96 485 C mol⁻¹.</p>`,
 parts:[
  O('Write the balanced overall reaction for the cell.',[['2Ag⁺(aq) + Ni(s) → 2Ag(s) + Ni²⁺(aq)','2\\s*Ag.*Ni.*2\\s*Ag|Ni.*2\\s*Ag']],1,''),
  N('Calculate E°<sub>cell</sub>, in V.',1.05,'V',1,'<p>0.80 − (−0.25) = <b>+1.05 V</b>.</p>',{tol:0.005}),
  N('Calculate ΔG° for the reaction, in kJ mol⁻¹.',-203,'kJ mol⁻¹',2,'<p>ΔG° = −nFE° = −2 × 96 485 × 1.05 = −202 600 J = <b>−203 kJ mol⁻¹</b>. n = 2 electrons are transferred.</p>',{tol:0.01}),
  O('State whether K for this reaction is greater or less than 1, and justify without calculating it.',[['K > 1 (much greater)','greater|>\\s*1|large'],['ΔG° is negative / E° is positive, so products are favoured at equilibrium','negative|positive E|favour']],2,''),
  O('After some time, the cell voltage falls to zero. Explain in terms of Q and K.',[['As the cell runs, [Ni²⁺] rises and [Ag⁺] falls, so Q increases','Q increase|Q rises'],['When Q = K, the system is at equilibrium, ΔG = 0 and E = 0','Q.?=.?K|equilibrium']],2,'')]}
];
})();
