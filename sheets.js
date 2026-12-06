// Bondline printable cheat sheets (version 44). One A4 page each. Loaded when the cheat sheets open.
// <i data-smi="SMILES"></i> is drawn as a structure by the app. Keep every sheet to one printed page.
window.BL_SHEETS = [
{id:'groups',free:true,title:'Functional groups and naming',sub:'IUPAC names, priorities and common names',tags:'All courses',
body:`
<div class="cs-box cs-wide"><h3>Functional groups in priority order (highest first)</h3>
<table class="cs-t"><thead><tr><th>Group</th><th>Structure</th><th>Suffix</th><th>Prefix</th><th>Example</th></tr></thead><tbody>
<tr><td>Carboxylic acid</td><td>R–COOH</td><td>-oic acid</td><td>carboxy-</td><td>ethanoic acid <i data-smi="CC(=O)O"></i></td></tr>
<tr><td>Acid anhydride</td><td>(RCO)₂O</td><td>-oic anhydride</td><td>–</td><td>ethanoic anhydride</td></tr>
<tr><td>Ester</td><td>R–COO–R′</td><td>alkyl -oate</td><td>alkoxycarbonyl-</td><td>methyl ethanoate <i data-smi="CC(=O)OC"></i></td></tr>
<tr><td>Acyl halide</td><td>R–COCl</td><td>-oyl chloride</td><td>chlorocarbonyl-</td><td>ethanoyl chloride</td></tr>
<tr><td>Amide</td><td>R–CONH₂</td><td>-amide</td><td>carbamoyl-</td><td>ethanamide <i data-smi="CC(N)=O"></i></td></tr>
<tr><td>Nitrile</td><td>R–C≡N</td><td>-nitrile</td><td>cyano-</td><td>propanenitrile (CH₃CH₂CN)</td></tr>
<tr><td>Aldehyde</td><td>R–CHO</td><td>-al</td><td>oxo- (formyl-)</td><td>propanal <i data-smi="CCC=O"></i></td></tr>
<tr><td>Ketone</td><td>R–CO–R′</td><td>-one</td><td>oxo-</td><td>propanone <i data-smi="CC(C)=O"></i></td></tr>
<tr><td>Alcohol</td><td>R–OH</td><td>-ol</td><td>hydroxy-</td><td>propan-2-ol <i data-smi="CC(C)O"></i></td></tr>
<tr><td>Amine</td><td>R–NH₂</td><td>-amine</td><td>amino-</td><td>ethylamine / ethanamine</td></tr>
<tr><td>Alkene / alkyne</td><td>C=C / C≡C</td><td>-ene / -yne</td><td>–</td><td>but-2-ene, propyne</td></tr>
<tr><td>Ether</td><td>R–O–R′</td><td>(named as substituent)</td><td>alkoxy-</td><td>methoxyethane</td></tr>
<tr><td>Halogenoalkane</td><td>R–X</td><td>–</td><td>fluoro-, chloro-, bromo-, iodo-</td><td>2-bromopropane</td></tr>
<tr><td>Nitro</td><td>R–NO₂</td><td>–</td><td>nitro-</td><td>nitrobenzene</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Naming in five steps</h3><ol>
<li><b>Principal group:</b> the highest group in the table gets the suffix; the rest become prefixes.</li>
<li><b>Parent chain:</b> the longest chain that contains the principal group (then the most C=C/C≡C).</li>
<li><b>Number</b> to give the lowest locant to the principal group, then to multiple bonds, then to substituents at the first point of difference.</li>
<li><b>Prefixes</b> in alphabetical order. Ignore di-, tri-, sec-, tert- when sorting; iso- counts.</li>
<li><b>Stereo</b> (E/Z, R/S) goes in brackets at the front: (2<i>E</i>)-pent-2-ene.</li></ol></div>
<div class="cs-box"><h3>Chain lengths</h3>
<table class="cs-t cs-c"><tbody><tr><td>1 meth</td><td>2 eth</td><td>3 prop</td><td>4 but</td><td>5 pent</td></tr><tr><td>6 hex</td><td>7 hept</td><td>8 oct</td><td>9 non</td><td>10 dec</td></tr></tbody></table>
<p>Rings add <b>cyclo-</b>: cyclohexanol. Benzene as a substituent is <b>phenyl-</b>; C₆H₅CH₂– is <b>benzyl-</b>.</p></div>
<div class="cs-box"><h3>Worked example</h3><p><i data-smi="CC(C)C(O)CC(=O)O"></i></p><p>Acid is the principal group (C1). Chain of 5. OH on C3, methyl on C4: <b>3-hydroxy-4-methylpentanoic acid</b>.</p></div>
<div class="cs-box"><h3>Common names you'll still see</h3>
<table class="cs-t"><tbody>
<tr><td>acetone</td><td>propanone</td></tr><tr><td>acetic acid</td><td>ethanoic acid</td></tr><tr><td>formaldehyde</td><td>methanal</td></tr>
<tr><td>toluene</td><td>methylbenzene</td></tr><tr><td>aniline</td><td>phenylamine (benzenamine)</td></tr><tr><td>chloroform</td><td>trichloromethane</td></tr>
<tr><td>ethyl acetate</td><td>ethyl ethanoate</td></tr><tr><td>isopropyl alcohol</td><td>propan-2-ol</td></tr></tbody></table></div>
<div class="cs-box"><h3>Classifying alcohols, halides and amines</h3>
<p><b>1°/2°/3° alcohols and halogenoalkanes:</b> count the carbons bonded to the carbon carrying the OH or X (1, 2 or 3).</p>
<p><b>1°/2°/3° amines:</b> count the carbons bonded to the <i>nitrogen</i>.</p></div>
`},
{id:'snse',title:'SN1, SN2, E1 and E2',sub:'Choosing the mechanism, every time',tags:'A Level · STPM · IB · AP · university',
body:`
<div class="cs-box cs-wide"><h3>The four mechanisms side by side</h3>
<table class="cs-t"><thead><tr><th></th><th>SN2</th><th>SN1</th><th>E2</th><th>E1</th></tr></thead><tbody>
<tr><td>Rate</td><td>k[RX][Nu⁻]</td><td>k[RX]</td><td>k[RX][B⁻]</td><td>k[RX]</td></tr>
<tr><td>Steps</td><td>One, concerted</td><td>Two: ionise, then attack</td><td>One, concerted</td><td>Two: ionise, then lose H⁺</td></tr>
<tr><td>Intermediate</td><td>None (transition state)</td><td>Carbocation</td><td>None</td><td>Carbocation</td></tr>
<tr><td>Substrate</td><td>Methyl &gt; 1° &gt; 2° (never 3°)</td><td>3° &gt; 2° (allylic, benzylic)</td><td>3° &gt; 2° &gt; 1°</td><td>3° &gt; 2°</td></tr>
<tr><td>Reagent</td><td>Good nucleophile</td><td>Weak nucleophile (H₂O, ROH)</td><td>Strong base (OH⁻, RO⁻)</td><td>Weak base, heat</td></tr>
<tr><td>Solvent</td><td>Polar aprotic</td><td>Polar protic</td><td>Any; often the base's alcohol</td><td>Polar protic</td></tr>
<tr><td>Stereo</td><td>Inversion (Walden)</td><td>Racemisation (mostly)</td><td>Anti-periplanar H and X</td><td>Most stable alkene</td></tr>
<tr><td>Watch for</td><td>Steric hindrance</td><td>Rearrangements</td><td>Zaitsev vs Hofmann</td><td>Rearrangements</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Decision guide</h3>
<table class="cs-t"><thead><tr><th>Substrate</th><th>Likely outcome</th></tr></thead><tbody>
<tr><td>Methyl</td><td>SN2 only</td></tr>
<tr><td>Primary (1°)</td><td>SN2. E2 with a bulky strong base (KOtBu).</td></tr>
<tr><td>Secondary (2°)</td><td>Good nucleophile, weak base, aprotic → SN2. Strong base → E2. Weak nucleophile, protic → SN1/E1.</td></tr>
<tr><td>Tertiary (3°)</td><td>Strong base → E2. Weak nucleophile → SN1 (E1 with heat). Never SN2.</td></tr>
</tbody></table>
<p><b>Heat favours elimination.</b> In A Level terms: NaOH(aq), warm → substitution; NaOH in ethanol, hot → elimination.</p></div>
<div class="cs-box"><h3>Leaving groups</h3><p>Best to worst: TsO⁻ ≈ I⁻ &gt; Br⁻ &gt; Cl⁻ ≫ F⁻. The weaker the conjugate base, the better it leaves. C–I is the weakest bond, so iodoalkanes react fastest.</p>
<p>OH⁻ and OR⁻ leave badly: protonate first (H⁺ makes H₂O the leaving group) or convert to a tosylate.</p></div>
<div class="cs-box"><h3>Nucleophiles and solvents</h3>
<p><b>Polar protic</b> (H₂O, ROH) hydrogen-bond to anions and slow SN2. Nucleophilicity: I⁻ &gt; Br⁻ &gt; Cl⁻ &gt; F⁻.</p>
<p><b>Polar aprotic</b> (DMSO, DMF, acetone, MeCN) leave anions bare and speed up SN2.</p>
<p>Strong nucleophiles, weak bases: I⁻, Br⁻, CN⁻, N₃⁻, RS⁻. Strong, bulky bases: KOtBu, LDA.</p></div>
<div class="cs-box"><h3>Carbocations</h3><p>Stability: 3° &gt; 2° &gt; 1° &gt; methyl, because alkyl groups donate electron density (inductive effect, hyperconjugation). Allylic and benzylic cations are stabilised by resonance.</p>
<p>Cations rearrange by a <b>1,2-hydride or 1,2-methyl shift</b> when that makes a more stable cation.</p></div>
<div class="cs-box"><h3>Which alkene?</h3><p><b>Zaitsev:</b> the more substituted (more stable) alkene is the major product with small bases.</p>
<p><b>Hofmann:</b> a bulky base (KOtBu) removes the most accessible H, so the less substituted alkene wins.</p>
<p>E2 needs H and leaving group <b>anti-periplanar</b>; in cyclohexanes both must be axial.</p></div>
<div class="cs-box"><h3>Curly arrows</h3><p>Arrows start at electrons (a lone pair or a bond) and end where the new bond forms or the atom that takes the pair. SN2: Nu⁻ lone pair → C, C–X bond → X. E2: B⁻ → H, C–H bond → C=C, C–X bond → X.</p></div>
`},
{id:'reactions',title:'Organic reactions and conditions',sub:'Reagents, conditions and reaction types',tags:'SPM · A Level · STPM · IB',
body:`
<div class="cs-box cs-wide"><table class="cs-t cs-rx"><thead><tr><th>From → to</th><th>Reagents and conditions</th><th>Type</th></tr></thead><tbody>
<tr class="cs-sh"><td colspan="3">Alkanes and alkenes</td></tr>
<tr><td>alkane → halogenoalkane</td><td>Cl₂ or Br₂, UV light</td><td>free-radical substitution</td></tr>
<tr><td>alkene → alkane</td><td>H₂, Ni catalyst, 150 °C (Pt or Pd at room temp)</td><td>addition (hydrogenation)</td></tr>
<tr><td>alkene → halogenoalkane</td><td>HBr(g), room temp</td><td>electrophilic addition (Markovnikov)</td></tr>
<tr><td>alkene → dihalide</td><td>Br₂, room temp (bromine water decolourises)</td><td>electrophilic addition</td></tr>
<tr><td>alkene → alcohol</td><td>H₂O(g), H₃PO₄ catalyst, 300 °C, 60–70 atm</td><td>hydration</td></tr>
<tr><td>alkene → diol</td><td>cold, dilute acidified KMnO₄ (purple → colourless)</td><td>oxidation</td></tr>
<tr><td>alkene → C=O / acid / CO₂</td><td>hot, concentrated acidified KMnO₄</td><td>oxidative cleavage</td></tr>
<tr class="cs-sh"><td colspan="3">Halogenoalkanes</td></tr>
<tr><td>R–X → alcohol</td><td>NaOH(aq), heat under reflux</td><td>nucleophilic substitution</td></tr>
<tr><td>R–X → nitrile (+1 C)</td><td>KCN in ethanol, heat under reflux</td><td>nucleophilic substitution</td></tr>
<tr><td>R–X → amine</td><td>excess concentrated NH₃ in ethanol, heat in a sealed tube</td><td>nucleophilic substitution</td></tr>
<tr><td>R–X → alkene</td><td>NaOH (or KOH) in ethanol, heat</td><td>elimination</td></tr>
<tr class="cs-sh"><td colspan="3">Alcohols</td></tr>
<tr><td>1° alcohol → aldehyde</td><td>K₂Cr₂O₇ / H₂SO₄, heat, distil off as it forms</td><td>oxidation (orange → green)</td></tr>
<tr><td>1° alcohol → carboxylic acid</td><td>excess K₂Cr₂O₇ / H₂SO₄, heat under reflux</td><td>oxidation</td></tr>
<tr><td>2° alcohol → ketone</td><td>K₂Cr₂O₇ / H₂SO₄, heat under reflux</td><td>oxidation (3°: no reaction)</td></tr>
<tr><td>alcohol → alkene</td><td>conc. H₂SO₄ or H₃PO₄, ~170 °C; or Al₂O₃, heat</td><td>dehydration (elimination)</td></tr>
<tr><td>alcohol → halogenoalkane</td><td>HBr (NaBr + conc. H₂SO₄); PCl₅; SOCl₂</td><td>substitution</td></tr>
<tr class="cs-sh"><td colspan="3">Carbonyls, acids and derivatives</td></tr>
<tr><td>aldehyde/ketone → alcohol</td><td>NaBH₄ in water or methanol; LiAlH₄ in dry ether</td><td>reduction (nucleophilic addition)</td></tr>
<tr><td>aldehyde/ketone → hydroxynitrile</td><td>HCN with KCN catalyst (pH ~8), room temp</td><td>nucleophilic addition</td></tr>
<tr><td>aldehyde → carboxylic acid</td><td>K₂Cr₂O₇ / H₂SO₄, reflux; Tollens'; Fehling's</td><td>oxidation</td></tr>
<tr><td>nitrile → carboxylic acid</td><td>dilute HCl or H₂SO₄, heat under reflux</td><td>hydrolysis</td></tr>
<tr><td>nitrile → amine</td><td>LiAlH₄ in dry ether, or H₂ / Ni</td><td>reduction</td></tr>
<tr><td>acid + alcohol → ester</td><td>conc. H₂SO₄ catalyst, heat under reflux (reversible)</td><td>esterification (condensation)</td></tr>
<tr><td>acid → acyl chloride</td><td>SOCl₂, or PCl₅, or PCl₃</td><td>substitution</td></tr>
<tr><td>acyl chloride → ester / amide / acid</td><td>alcohol / NH₃ or amine / water, room temp (steamy HCl fumes)</td><td>nucleophilic addition–elimination</td></tr>
<tr><td>ester → acid + alcohol</td><td>dilute acid, reflux (reversible); or NaOH(aq), reflux → carboxylate salt</td><td>hydrolysis</td></tr>
<tr class="cs-sh"><td colspan="3">Arenes and amines</td></tr>
<tr><td>benzene → nitrobenzene</td><td>conc. HNO₃ + conc. H₂SO₄, below 55 °C</td><td>electrophilic substitution (NO₂⁺)</td></tr>
<tr><td>benzene → chlorobenzene</td><td>Cl₂ with AlCl₃ or FeCl₃ catalyst</td><td>electrophilic substitution</td></tr>
<tr><td>benzene → alkyl/acyl benzene</td><td>R–Cl or RCOCl with AlCl₃, heat</td><td>Friedel–Crafts</td></tr>
<tr><td>nitrobenzene → phenylamine</td><td>Sn + conc. HCl, heat under reflux, then NaOH(aq)</td><td>reduction</td></tr>
<tr><td>phenylamine → diazonium salt</td><td>NaNO₂ + HCl (HNO₂), below 10 °C</td><td>diazotisation</td></tr>
<tr><td>diazonium → azo dye</td><td>phenol in NaOH(aq), below 10 °C</td><td>coupling</td></tr>
<tr><td>phenol → 2,4,6-tribromophenol</td><td>bromine water, room temp (white precipitate)</td><td>electrophilic substitution</td></tr>
</tbody></table></div>
<div class="cs-box cs-wide cs-note"><p><b>Reflux</b> heats without losing volatile liquid; <b>distil</b> to collect a product as soon as it forms. Check your own syllabus for the exact conditions your exam board accepts.</p></div>
`},
{id:'tests',title:'Chemical tests',sub:'Functional groups, ions, flames and gases',tags:'SPM · IGCSE · A Level · STPM',
body:`
<div class="cs-box"><h3>Organic functional groups</h3>
<table class="cs-t"><thead><tr><th>Test</th><th>Positive result</th><th>Shows</th></tr></thead><tbody>
<tr><td>Bromine water</td><td>orange → colourless</td><td>C=C (alkene)</td></tr>
<tr><td>Acidified K₂Cr₂O₇, warm</td><td>orange → green</td><td>1° or 2° alcohol, aldehyde</td></tr>
<tr><td>Acidified KMnO₄</td><td>purple → colourless</td><td>C=C, 1°/2° alcohol, aldehyde</td></tr>
<tr><td>2,4-DNPH</td><td>orange/yellow precipitate</td><td>C=O (aldehyde or ketone)</td></tr>
<tr><td>Tollens' reagent, warm</td><td>silver mirror</td><td>aldehyde</td></tr>
<tr><td>Fehling's or Benedict's, warm</td><td>blue → brick-red precipitate</td><td>aliphatic aldehyde</td></tr>
<tr><td>I₂ + NaOH(aq), warm</td><td>pale yellow precipitate (CHI₃)</td><td>CH₃CO– or CH₃CH(OH)–</td></tr>
<tr><td>NaHCO₃ or Na₂CO₃</td><td>fizzing; CO₂ turns limewater milky</td><td>carboxylic acid</td></tr>
<tr><td>Sodium metal</td><td>fizzing (H₂)</td><td>–OH (alcohol, phenol, acid)</td></tr>
<tr><td>Neutral FeCl₃(aq)</td><td>violet/purple colour</td><td>phenol</td></tr>
<tr><td>NaOH(aq), warm, then HNO₃ + AgNO₃</td><td>white / cream / yellow precipitate</td><td>R–Cl / R–Br / R–I</td></tr>
<tr><td>PCl₅</td><td>steamy fumes of HCl</td><td>–OH</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Cations: add NaOH(aq), then NH₃(aq)</h3>
<table class="cs-t"><thead><tr><th>Ion</th><th>NaOH(aq)</th><th>NH₃(aq)</th></tr></thead><tbody>
<tr><td>Cu²⁺</td><td>blue ppt, insoluble in excess</td><td>blue ppt → deep blue solution in excess</td></tr>
<tr><td>Fe²⁺</td><td>green ppt (browns in air)</td><td>green ppt, insoluble</td></tr>
<tr><td>Fe³⁺</td><td>red-brown ppt</td><td>red-brown ppt, insoluble</td></tr>
<tr><td>Al³⁺</td><td>white ppt, dissolves in excess</td><td>white ppt, insoluble</td></tr>
<tr><td>Zn²⁺</td><td>white ppt, dissolves in excess</td><td>white ppt, dissolves in excess</td></tr>
<tr><td>Pb²⁺</td><td>white ppt, dissolves in excess</td><td>white ppt, insoluble</td></tr>
<tr><td>Mg²⁺</td><td>white ppt, insoluble</td><td>white ppt, insoluble</td></tr>
<tr><td>Ca²⁺</td><td>white ppt, insoluble</td><td>no ppt (or very slight)</td></tr>
<tr><td>Cr³⁺</td><td>grey-green ppt, dissolves → green solution</td><td>grey-green ppt</td></tr>
<tr><td>Mn²⁺</td><td>off-white ppt, darkens in air</td><td>off-white ppt</td></tr>
<tr><td>NH₄⁺</td><td>warm: NH₃ turns damp red litmus blue</td><td>–</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Anions</h3>
<table class="cs-t"><tbody>
<tr><td>CO₃²⁻</td><td>dilute acid → fizzing; CO₂ turns limewater milky</td></tr>
<tr><td>Cl⁻ / Br⁻ / I⁻</td><td>HNO₃ then AgNO₃: white / cream / yellow ppt. AgCl dissolves in dilute NH₃, AgBr in concentrated NH₃, AgI in neither.</td></tr>
<tr><td>SO₄²⁻</td><td>HCl (or HNO₃) then BaCl₂ (or Ba(NO₃)₂): white ppt</td></tr>
<tr><td>NO₃⁻</td><td>NaOH + aluminium foil, warm: NH₃ turns damp red litmus blue</td></tr>
<tr><td>SO₃²⁻</td><td>dilute acid, warm: SO₂ turns acidified K₂Cr₂O₇ orange → green</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Flame tests</h3>
<table class="cs-t cs-c"><tbody><tr><td>Li⁺ crimson</td><td>Na⁺ yellow-orange</td><td>K⁺ lilac</td></tr><tr><td>Ca²⁺ orange-red</td><td>Sr²⁺ red</td><td>Ba²⁺ pale green</td></tr><tr><td colspan="3">Cu²⁺ blue-green</td></tr></tbody></table></div>
<div class="cs-box"><h3>Gases</h3>
<table class="cs-t"><tbody>
<tr><td>H₂</td><td>lighted splint: squeaky pop</td></tr>
<tr><td>O₂</td><td>relights a glowing splint</td></tr>
<tr><td>CO₂</td><td>turns limewater milky</td></tr>
<tr><td>NH₃</td><td>turns damp red litmus blue</td></tr>
<tr><td>Cl₂</td><td>bleaches damp litmus paper</td></tr>
<tr><td>SO₂</td><td>acidified K₂Cr₂O₇ orange → green</td></tr>
<tr><td>HCl</td><td>steamy fumes; white smoke with NH₃</td></tr>
</tbody></table></div>
`},
{id:'irms',title:'IR spectroscopy and mass spectrometry',sub:'Absorptions, fragments and isotope patterns',tags:'A Level · STPM · IB · AP · university',
body:`
<div class="cs-box"><h3>Infrared absorptions</h3>
<table class="cs-t"><thead><tr><th>Bond</th><th>Wavenumber / cm⁻¹</th><th>Look</th></tr></thead><tbody>
<tr><td>O–H (alcohol, phenol)</td><td>3200–3550</td><td>strong, broad</td></tr>
<tr><td>O–H (carboxylic acid)</td><td>2500–3300</td><td>very broad, over C–H</td></tr>
<tr><td>N–H (amine, amide)</td><td>3300–3500</td><td>medium; 1° amines show two</td></tr>
<tr><td>≡C–H</td><td>~3300</td><td>sharp</td></tr>
<tr><td>=C–H (alkene, arene)</td><td>3000–3100</td><td>medium</td></tr>
<tr><td>C–H (alkyl)</td><td>2850–3000</td><td>strong</td></tr>
<tr><td>C–H (aldehyde)</td><td>~2720 and ~2820</td><td>two weak peaks</td></tr>
<tr><td>C≡N</td><td>2200–2260</td><td>medium, sharp</td></tr>
<tr><td>C≡C</td><td>2100–2260</td><td>weak</td></tr>
<tr><td>C=O (acyl chloride)</td><td>~1800</td><td>strong</td></tr>
<tr><td>C=O (ester)</td><td>1735–1750</td><td>strong</td></tr>
<tr><td>C=O (aldehyde, ketone)</td><td>1705–1740</td><td>strong</td></tr>
<tr><td>C=O (carboxylic acid)</td><td>1700–1725</td><td>strong</td></tr>
<tr><td>C=O (amide)</td><td>1630–1690</td><td>strong</td></tr>
<tr><td>C=C (alkene)</td><td>1620–1680</td><td>weak to medium</td></tr>
<tr><td>C=C (aromatic)</td><td>1450–1600</td><td>several peaks</td></tr>
<tr><td>C–O</td><td>1000–1300</td><td>strong</td></tr>
</tbody></table>
<p>Below about 1500 cm⁻¹ is the <b>fingerprint region</b>: compare with a known spectrum to identify a compound. Conjugation lowers C=O by 20–30 cm⁻¹.</p></div>
<div class="cs-box"><h3>Reading a spectrum</h3><ol>
<li>Broad 2500–3300 and 1700? <b>Carboxylic acid.</b></li>
<li>Strong 1700–1750 without broad O–H? <b>C=O</b>: check 2720/2820 (aldehyde) and 1000–1300 (ester).</li>
<li>Broad 3200–3550 alone? <b>Alcohol</b>.</li>
<li>Peak at 2200–2260? <b>Nitrile</b>.</li></ol></div>
<div class="cs-box"><h3>Mass spectrometry</h3>
<p><b>M⁺ peak</b> (highest m/z, ignoring small isotope peaks) = relative molecular mass.</p>
<p><b>M+1 peak</b> from ¹³C: number of carbons ≈ 100 × (height of M+1) ÷ (1.1 × height of M).</p>
<p><b>Chlorine:</b> M and M+2 in a 3 : 1 ratio. <b>Bromine:</b> M and M+2 in a 1 : 1 ratio. Two Br atoms: M, M+2, M+4 as 1 : 2 : 1.</p>
<p>Fragments are cations (the radical is not detected): M⁺• → X⁺ + Y•.</p></div>
<div class="cs-box"><h3>Common fragments</h3>
<table class="cs-t"><thead><tr><th>m/z</th><th>Ion</th><th>m/z</th><th>Ion</th></tr></thead><tbody>
<tr><td>15</td><td>CH₃⁺</td><td>57</td><td>C₄H₉⁺</td></tr>
<tr><td>29</td><td>C₂H₅⁺ or CHO⁺</td><td>77</td><td>C₆H₅⁺</td></tr>
<tr><td>31</td><td>CH₂OH⁺</td><td>91</td><td>C₇H₇⁺ (benzyl)</td></tr>
<tr><td>43</td><td>C₃H₇⁺ or CH₃CO⁺</td><td>105</td><td>C₆H₅CO⁺</td></tr>
<tr><td>45</td><td>COOH⁺</td><td></td><td></td></tr>
</tbody></table>
<p><b>Common losses:</b> M−15 (CH₃), M−17 (OH), M−18 (H₂O, alcohols), M−29 (C₂H₅ or CHO), M−45 (COOH).</p></div>
<div class="cs-box"><h3>Degree of unsaturation</h3><p>DoU = (2C + 2 + N − H − X) ÷ 2. Each ring or π bond counts 1; a benzene ring counts 4. Ignore O.</p>
<p>Example: C₇H₈O → (14 + 2 − 8) ÷ 2 = 4, so likely a benzene ring.</p></div>
`},
{id:'nmr',title:'NMR spectroscopy',sub:'¹H and ¹³C shifts, splitting and DEPT',tags:'A Level · STPM · IB · university',
body:`
<div class="cs-box"><h3>¹H chemical shifts (δ / ppm)</h3>
<table class="cs-t"><thead><tr><th>Proton environment</th><th>δ</th></tr></thead><tbody>
<tr><td>R–CH₃</td><td>0.7–1.2</td></tr>
<tr><td>R–CH₂–R</td><td>1.2–1.4</td></tr>
<tr><td>R₃C–H</td><td>1.4–1.6</td></tr>
<tr><td>H–C–C=O (CH₃CO–)</td><td>2.0–2.6</td></tr>
<tr><td>Ar–CH₃ (benzylic)</td><td>2.2–2.5</td></tr>
<tr><td>H–C–N</td><td>2.3–3.0</td></tr>
<tr><td>≡C–H</td><td>2.5–3.1</td></tr>
<tr><td>H–C–Cl / H–C–Br</td><td>3.0–4.2</td></tr>
<tr><td>H–C–O (alcohol, ether)</td><td>3.3–4.0</td></tr>
<tr><td>H–C–O (ester, O side)</td><td>3.7–4.3</td></tr>
<tr><td>=C–H (alkene)</td><td>4.5–6.5</td></tr>
<tr><td>Ar–H (aromatic)</td><td>6.5–8.0</td></tr>
<tr><td>R–CHO (aldehyde)</td><td>9.4–10.0</td></tr>
<tr><td>R–COOH</td><td>10–13 (broad)</td></tr>
<tr><td>R–OH, R–NH₂</td><td>0.5–5 (variable, broad)</td></tr>
<tr><td>Ar–OH (phenol)</td><td>4–7</td></tr>
</tbody></table>
<p>Electronegative atoms and π systems <b>deshield</b> nearby protons: higher δ. Reference: TMS at δ 0; solvent CDCl₃.</p></div>
<div class="cs-box"><h3>Reading a ¹H spectrum</h3><ol>
<li><b>Number of signals</b> = number of proton environments.</li>
<li><b>Integration</b> = relative number of H in each.</li>
<li><b>Shift</b> = what the H is near.</li>
<li><b>Splitting (n + 1 rule):</b> n neighbouring H on adjacent carbons give n + 1 peaks.</li></ol>
<table class="cs-t"><thead><tr><th>Neighbours</th><th>Pattern</th><th>Ratio</th></tr></thead><tbody>
<tr><td>0</td><td>singlet</td><td>1</td></tr><tr><td>1</td><td>doublet</td><td>1 : 1</td></tr><tr><td>2</td><td>triplet</td><td>1 : 2 : 1</td></tr><tr><td>3</td><td>quartet</td><td>1 : 3 : 3 : 1</td></tr><tr><td>6</td><td>septet</td><td>1 : 6 : 15 : 20 : 15 : 6 : 1</td></tr>
</tbody></table>
<p>O–H and N–H usually appear as singlets (fast exchange) and <b>vanish after shaking with D₂O</b>.</p></div>
<div class="cs-box"><h3>Patterns worth knowing</h3>
<table class="cs-t"><tbody>
<tr><td>Ethyl, CH₃CH₂–</td><td>quartet (2H) + triplet (3H)</td></tr>
<tr><td>Isopropyl, (CH₃)₂CH–</td><td>septet (1H) + doublet (6H)</td></tr>
<tr><td>tert-Butyl</td><td>singlet (9H), δ ≈ 1.0–1.3</td></tr>
<tr><td>Methyl ester, –COOCH₃</td><td>singlet (3H), δ ≈ 3.7</td></tr>
<tr><td>Methyl ketone, CH₃CO–</td><td>singlet (3H), δ ≈ 2.1</td></tr>
<tr><td>Para-disubstituted benzene</td><td>two doublets (2H each), δ 6.5–8</td></tr>
<tr><td>Monosubstituted benzene</td><td>5H multiplet near δ 7.2–7.4</td></tr>
</tbody></table>
<p>Typical coupling: ³J ≈ 7 Hz in alkyl chains; trans alkene ≈ 15 Hz, cis ≈ 10 Hz.</p></div>
<div class="cs-box"><h3>¹³C chemical shifts (δ / ppm)</h3>
<table class="cs-t"><tbody>
<tr><td>C–C (alkyl)</td><td>5–40</td></tr>
<tr><td>C–Cl, C–Br</td><td>10–70</td></tr>
<tr><td>C–N</td><td>30–65</td></tr>
<tr><td>C–O</td><td>50–90</td></tr>
<tr><td>C≡C</td><td>65–90</td></tr>
<tr><td>C=C (alkene)</td><td>100–150</td></tr>
<tr><td>Aromatic C</td><td>110–160</td></tr>
<tr><td>C≡N</td><td>110–125</td></tr>
<tr><td>C=O (acid, ester, amide)</td><td>160–185</td></tr>
<tr><td>C=O (aldehyde, ketone)</td><td>190–220</td></tr>
</tbody></table>
<p>¹³C spectra are usually proton-decoupled: one line per carbon environment, no splitting, and peak heights are not reliable for counting.</p></div>
<div class="cs-box"><h3>DEPT</h3><table class="cs-t"><thead><tr><th></th><th>CH₃</th><th>CH₂</th><th>CH</th><th>C</th></tr></thead><tbody>
<tr><td>DEPT-135</td><td>up</td><td>down</td><td>up</td><td>absent</td></tr>
<tr><td>DEPT-90</td><td>absent</td><td>absent</td><td>up</td><td>absent</td></tr></tbody></table>
<p>Compare with the full ¹³C spectrum to find quaternary carbons (including C=O).</p></div>
`},
{id:'stereo',title:'Isomerism and stereochemistry',sub:'Structural isomers, E/Z, R/S and conformations',tags:'A Level · STPM · IB · AP · university',
body:`
<div class="cs-box"><h3>Types of isomer</h3>
<table class="cs-t"><tbody>
<tr><td rowspan="3"><b>Structural</b><br>(different connectivity)</td><td>Chain: different carbon skeleton</td></tr>
<tr><td>Position: group in a different place</td></tr>
<tr><td>Functional group: e.g. aldehyde vs ketone, alcohol vs ether</td></tr>
<tr><td rowspan="3"><b>Stereoisomers</b><br>(same connectivity)</td><td>E/Z (geometric): restricted rotation about C=C or in rings</td></tr>
<tr><td>Enantiomers: non-superimposable mirror images</td></tr>
<tr><td>Diastereomers: stereoisomers that are not mirror images</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>CIP priority rules</h3><ol>
<li>Higher atomic number of the atom attached = higher priority (Br &gt; Cl &gt; O &gt; N &gt; C &gt; H).</li>
<li>Tie? Compare the sets of atoms attached to each, in order, at the first point of difference.</li>
<li>Double and triple bonds count as duplicated (or triplicated) atoms: C=O counts as C(O,O).</li>
<li>Isotopes: higher mass wins (D &gt; H).</li></ol></div>
<div class="cs-box"><h3>E/Z</h3><p>On each carbon of the C=C, rank the two groups. Higher priorities on the <b>same side → Z</b> (zusammen); on <b>opposite sides → E</b> (entgegen).</p>
<p>Needs two different groups on <i>each</i> carbon of the double bond. cis/trans only works when the two carbons share a group, so E/Z is the safer name.</p></div>
<div class="cs-box"><h3>R/S in three steps</h3><ol>
<li>Rank the four groups 1–4.</li>
<li>Point group 4 (lowest) away from you.</li>
<li>Trace 1 → 2 → 3: <b>clockwise = R</b>, anticlockwise = S.</li></ol>
<p>Lowest priority pointing <b>towards</b> you (on a wedge)? Read the direction, then reverse it.</p>
<p><b>Fischer projection:</b> horizontal bonds come towards you. If group 4 is horizontal, reverse the answer.</p>
<p>Swapping any two groups swaps R and S.</p></div>
<div class="cs-box"><h3>Counting stereoisomers</h3><p>With n stereocentres (chiral centres plus stereogenic C=C) there are at most <b>2ⁿ</b> stereoisomers.</p>
<p><b>Meso compounds</b> have stereocentres but an internal mirror plane, so they are achiral and reduce the count (tartaric acid: 3, not 4).</p></div>
<div class="cs-box"><h3>Optical activity</h3><p>Enantiomers have identical physical properties except that they rotate plane-polarised light by equal amounts in opposite directions (+/−). A <b>racemic mixture</b> (50 : 50) shows no rotation.</p>
<p>Diastereomers have different physical properties and can be separated by ordinary methods.</p>
<p>R/S and +/− are unrelated: you can't predict one from the other.</p></div>
<div class="cs-box"><h3>Stereochemistry and mechanism</h3>
<table class="cs-t"><tbody>
<tr><td>SN2</td><td>inversion of configuration</td></tr>
<tr><td>SN1</td><td>planar carbocation: racemic mixture</td></tr>
<tr><td>HCN + aldehyde</td><td>attack from either face: racemic mixture</td></tr>
<tr><td>Br₂ + alkene</td><td>anti addition (bromonium ion)</td></tr>
<tr><td>E2</td><td>anti-periplanar H and leaving group</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Conformations</h3><p><b>Newman projections:</b> staggered (lowest energy; anti is lowest of all) vs eclipsed (highest energy).</p>
<p><b>Cyclohexane chair:</b> each carbon has one axial and one equatorial position. Bulky groups prefer <b>equatorial</b> (avoids 1,3-diaxial strain). A ring flip swaps axial and equatorial.</p></div>
`},
{id:'physical',title:'Physical chemistry equations',sub:'Moles, energetics, kinetics, equilibria, acids, electrochemistry',tags:'SPM · A Level · STPM · IB · AP',
body:`
<div class="cs-box"><h3>Amount of substance</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>n = m ÷ M</td><td>moles from mass</td></tr>
<tr><td>c = n ÷ V</td><td>V in dm³; mol dm⁻³</td></tr>
<tr><td>pV = nRT</td><td>p in Pa, V in m³, T in K; R = 8.314 J K⁻¹ mol⁻¹</td></tr>
<tr><td>V = n × 24.0 dm³</td><td>gas at room temperature and pressure (22.4 dm³ at 0 °C, 1 atm)</td></tr>
<tr><td>% yield = actual ÷ theoretical × 100</td><td></td></tr>
<tr><td>atom economy = M(desired) ÷ M(all products) × 100</td><td></td></tr>
<tr><td>N = n × Lₐ</td><td>Lₐ = 6.022 × 10²³ mol⁻¹</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Energetics and thermodynamics</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>q = mcΔT</td><td>c(water) = 4.18 J g⁻¹ K⁻¹</td></tr>
<tr><td>ΔH = −q ÷ n</td><td>negative for exothermic</td></tr>
<tr><td>ΔH = Σ(bonds broken) − Σ(bonds made)</td><td>mean bond enthalpies</td></tr>
<tr><td>ΔH = ΣΔH<sub>f</sub>(products) − ΣΔH<sub>f</sub>(reactants)</td><td>Hess's law</td></tr>
<tr><td>ΔS = ΣS(products) − ΣS(reactants)</td><td>J K⁻¹ mol⁻¹</td></tr>
<tr><td>ΔG = ΔH − TΔS</td><td>feasible when ΔG ≤ 0; convert ΔS to kJ</td></tr>
<tr><td>ΔG° = −RT ln K</td><td></td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Kinetics</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>rate = k[A]ᵐ[B]ⁿ</td><td>overall order = m + n</td></tr>
<tr><td>t½ = ln 2 ÷ k</td><td>first order: constant half-life</td></tr>
<tr><td>k = A e<sup>−Eₐ/RT</sup></td><td>Arrhenius equation</td></tr>
<tr><td>ln k = ln A − Eₐ ÷ RT</td><td>plot ln k against 1/T: gradient = −Eₐ/R</td></tr>
</tbody></table>
<p>Units of k: zero order mol dm⁻³ s⁻¹; first s⁻¹; second dm³ mol⁻¹ s⁻¹.</p></div>
<div class="cs-box"><h3>Equilibria</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>K<sub>c</sub> = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ</td><td>for aA + bB ⇌ cC + dD</td></tr>
<tr><td>p<sub>A</sub> = x<sub>A</sub> × p<sub>total</sub></td><td>mole fraction × total pressure</td></tr>
<tr><td>K<sub>p</sub> = p<sub>C</sub>ᶜ p<sub>D</sub>ᵈ ÷ p<sub>A</sub>ᵃ p<sub>B</sub>ᵇ</td><td>gases only; no solids or pure liquids</td></tr>
<tr><td>K<sub>sp</sub> = [Mⁿ⁺]ᵃ[Xᵐ⁻]ᵇ</td><td>solubility product</td></tr>
</tbody></table>
<p>Only temperature changes K. Le Chatelier tells you which way the position shifts.</p></div>
<div class="cs-box"><h3>Acids, bases and buffers</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>pH = −log[H⁺]</td><td>[H⁺] = 10<sup>−pH</sup></td></tr>
<tr><td>K<sub>w</sub> = [H⁺][OH⁻]</td><td>1.00 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K</td></tr>
<tr><td>K<sub>a</sub> = [H⁺][A⁻] ÷ [HA]</td><td>pKa = −log Ka</td></tr>
<tr><td>[H⁺] = √(K<sub>a</sub> × c)</td><td>weak acid, small dissociation</td></tr>
<tr><td>pH = pKa + log([A⁻] ÷ [HA])</td><td>buffer (Henderson–Hasselbalch)</td></tr>
<tr><td>pH = pKa</td><td>at half-neutralisation</td></tr>
<tr><td>pH + pOH = 14</td><td>at 298 K</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Electrochemistry</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>E°<sub>cell</sub> = E°<sub>reduction</sub> − E°<sub>oxidation</sub></td><td>(right − left; cathode − anode)</td></tr>
<tr><td>ΔG° = −nFE°<sub>cell</sub></td><td>F = 96 500 C mol⁻¹</td></tr>
<tr><td>Q = It</td><td>charge (C) = current (A) × time (s)</td></tr>
<tr><td>n(e⁻) = Q ÷ F</td><td>electrolysis calculations</td></tr>
<tr><td>E = E° − (0.059 ÷ z) log Q</td><td>Nernst equation at 298 K</td></tr>
</tbody></table>
<p>A reaction is feasible when E°<sub>cell</sub> &gt; 0. The more positive E°, the stronger the oxidising agent.</p></div>
`}
];
