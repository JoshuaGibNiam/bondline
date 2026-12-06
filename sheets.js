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

// ---------- Page 2 of each sheet (version 44.1: every sheet is double-sided) ----------
window.BL_SHEETS_P2 = {
groups:`
<div class="cs-box"><h3>Types of formula</h3>
<table class="cs-t"><tbody>
<tr><td>Molecular</td><td>actual atoms: C₄H₁₀O</td></tr>
<tr><td>Empirical</td><td>simplest whole-number ratio: C₂H₆O → C₂H₆O; C₄H₈ → CH₂</td></tr>
<tr><td>Structural</td><td>CH₃CH₂CH₂CH₂OH</td></tr>
<tr><td>Displayed</td><td>every atom and every bond drawn</td></tr>
<tr><td>Skeletal</td><td>zig-zag lines; each corner or end is a C; H on C not shown; heteroatoms and their H shown <i data-smi="CCCCO"></i></td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Homologous series</h3>
<table class="cs-t"><thead><tr><th>Series</th><th>General formula</th></tr></thead><tbody>
<tr><td>Alkanes</td><td>CₙH₂ₙ₊₂</td></tr><tr><td>Alkenes, cycloalkanes</td><td>CₙH₂ₙ</td></tr><tr><td>Alkynes</td><td>CₙH₂ₙ₋₂</td></tr>
<tr><td>Alcohols, ethers</td><td>CₙH₂ₙ₊₁OH (CₙH₂ₙ₊₂O)</td></tr><tr><td>Aldehydes, ketones</td><td>CₙH₂ₙO</td></tr>
<tr><td>Carboxylic acids, esters</td><td>CₙH₂ₙO₂</td></tr><tr><td>Halogenoalkanes</td><td>CₙH₂ₙ₊₁X</td></tr><tr><td>Amines</td><td>CₙH₂ₙ₊₁NH₂</td></tr>
</tbody></table>
<p>Each member differs by CH₂. Same functional group means similar chemistry; physical properties change gradually.</p></div>
<div class="cs-box"><h3>Substituent names</h3>
<table class="cs-t"><tbody>
<tr><td>isopropyl (propan-2-yl)</td><td>(CH₃)₂CH–</td></tr>
<tr><td>isobutyl (2-methylpropyl)</td><td>(CH₃)₂CHCH₂–</td></tr>
<tr><td>sec-butyl (butan-2-yl)</td><td>CH₃CH₂CH(CH₃)–</td></tr>
<tr><td>tert-butyl (2-methylpropan-2-yl)</td><td>(CH₃)₃C–</td></tr>
<tr><td>vinyl (ethenyl)</td><td>CH₂=CH–</td></tr>
<tr><td>allyl (prop-2-en-1-yl)</td><td>CH₂=CHCH₂–</td></tr>
<tr><td>phenyl / benzyl</td><td>C₆H₅– / C₆H₅CH₂–</td></tr>
<tr><td>acetyl (ethanoyl)</td><td>CH₃CO–</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Benzene rings</h3>
<p>Number the ring to give the lowest locants; with a named parent (phenol, benzoic acid, phenylamine) the group in the name is C1.</p>
<p><b>ortho</b> = 1,2 · <b>meta</b> = 1,3 · <b>para</b> = 1,4.</p>
<p><i data-smi="Cc1ccc(O)cc1"></i> 4-methylphenol (p-cresol) &nbsp; <i data-smi="OC(=O)c1ccccc1O"></i> 2-hydroxybenzoic acid</p></div>
<div class="cs-box"><h3>Esters, amides and amines</h3>
<p><b>Esters:</b> alkyl part (from the alcohol) first, then the acid part as -oate. CH₃COOCH₂CH₃ = ethyl ethanoate; HCOOCH₃ = methyl methanoate.</p>
<p><b>Amides:</b> groups on N get the locant N: CH₃CONHCH₃ = N-methylethanamide.</p>
<p><b>Amines:</b> longest chain on N is the parent; other groups get N-: CH₃CH₂NHCH₃ = N-methylethanamine. (CH₃)₃N = N,N-dimethylmethanamine (trimethylamine).</p></div>
<div class="cs-box"><h3>More naming rules</h3><ul>
<li>Two or more of the same group: di-, tri-, tetra- with a locant for each: 2,2-dimethylbutane.</li>
<li>Commas between numbers, hyphens between numbers and words.</li>
<li>Aldehydes and acids are always C1, so no locant is needed: butanal, not butan-1-al.</li>
<li>Ring carbons carrying the principal group are C1: 3-methylcyclohexanol.</li>
<li>Choose the parent chain by the principal group first, length second.</li></ul></div>
<div class="cs-box"><h3>Boiling points</h3><ul>
<li><b>Longer chain</b> → more London forces → higher bp.</li>
<li><b>Branching</b> → less surface contact → lower bp (pentane 36 °C, 2,2-dimethylpropane 10 °C).</li>
<li><b>Hydrogen bonding</b> (O–H, N–H) raises bp a lot: ethanol 78 °C vs methoxymethane −24 °C.</li>
<li>Carboxylic acids form hydrogen-bonded <b>dimers</b>, so they boil higher than alcohols of similar mass.</li>
<li>Small alcohols, acids and amines dissolve in water (hydrogen bonds); solubility falls as the chain grows.</li></ul></div>
<div class="cs-box"><h3>Common mistakes</h3><ul>
<li>"2-ethylpropane" is really 2-methylbutane: always find the longest chain.</li>
<li>Locants: 1,1,2 beats 1,2,2 at the first point of difference.</li>
<li>Ketone or alcohol in a ring with a substituent: number from the principal group.</li>
<li>Don't put the alkyl group of an ester at the end: it's methyl propanoate, not propanoate methyl.</li></ul></div>
`,
snse:`
<div class="cs-box"><h3>Worked decisions</h3>
<table class="cs-t"><thead><tr><th>Substrate + reagent</th><th>Main outcome</th></tr></thead><tbody>
<tr><td>CH₃CH₂Br + NaOH(aq), warm</td><td>SN2 → ethanol</td></tr>
<tr><td>CH₃CH₂Br + KOtBu</td><td>E2 → ethene (bulky base)</td></tr>
<tr><td>(CH₃)₃CBr + H₂O / ethanol</td><td>SN1 → 2-methylpropan-2-ol (some E1)</td></tr>
<tr><td>(CH₃)₃CBr + NaOEt in ethanol, heat</td><td>E2 → 2-methylpropene</td></tr>
<tr><td>2-bromobutane + NaOEt, heat</td><td>E2 → but-2-ene (trans major) + but-1-ene</td></tr>
<tr><td>2-bromobutane + KOtBu</td><td>E2 → but-1-ene (Hofmann)</td></tr>
<tr><td>2-bromobutane + NaCN in DMSO</td><td>SN2 → 2-methylbutanenitrile, inverted</td></tr>
<tr><td>(R)-2-bromobutane + H₂O</td><td>SN1 (slow) → racemic butan-2-ol</td></tr>
<tr><td>Butan-2-ol + conc. H₂SO₄, 170 °C</td><td>E1 → mostly but-2-ene</td></tr>
<tr><td>2-methylpropan-2-ol + HCl(conc.)</td><td>SN1 → 2-chloro-2-methylpropane</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Energy profiles</h3>
<p><b>SN2 / E2:</b> one hump; the top is the transition state, with partial bonds to both nucleophile (or base) and leaving group.</p>
<p><b>SN1 / E1:</b> two humps with the carbocation in the dip. The first step (forming the cation) has the higher barrier, so it is rate-determining.</p>
<p>Anything that stabilises the cation (alkyl groups, resonance, a polar protic solvent) lowers that barrier.</p></div>
<div class="cs-box"><h3>Telling them apart by experiment</h3><ul>
<li><b>Order:</b> double [Nu⁻]. Rate doubles → SN2; no change → SN1.</li>
<li><b>Stereochemistry:</b> an optically active substrate gives an inverted product (SN2) or a racemate (SN1).</li>
<li><b>Rearranged products</b> mean a carbocation, so SN1 or E1.</li>
<li><b>Rate vs halogen:</b> RI &gt; RBr &gt; RCl for both, because C–X bond strength controls it.</li></ul></div>
<div class="cs-box"><h3>SN2 in detail</h3><p>The nucleophile attacks the σ* orbital of C–X from the back, 180° from the leaving group. The three other groups flip like an umbrella in the wind.</p>
<p>Relative SN2 rate: CH₃X ≫ 1° &gt; 2° ≫ 3° (no reaction). Neopentyl halides are very slow despite being 1°.</p>
<p>Allylic and benzylic halides react fast by both SN1 and SN2.</p></div>
<div class="cs-box"><h3>Alcohols as substrates</h3><p>OH⁻ is a poor leaving group. Options:</p><ul>
<li><b>Protonate</b> with strong acid: R–OH₂⁺ loses water (3°, 2° via SN1/E1; 1° via SN2).</li>
<li><b>Tosylate</b> (TsCl, pyridine): keeps configuration at C, then SN2 inverts.</li>
<li><b>SOCl₂ or PBr₃</b>: R–OH → R–Cl or R–Br (PBr₃ inverts at the carbon).</li></ul></div>
<div class="cs-box"><h3>Vinyl and aryl halides</h3><p>Halogens on C=C or a benzene ring don't do SN1 or SN2 under normal conditions: the C–X bond is stronger (partial double-bond character) and backside attack is blocked.</p></div>
<div class="cs-box"><h3>Common exam mistakes</h3><ul>
<li>Drawing SN2 at a tertiary carbon.</li>
<li>Curly arrow from the minus sign instead of a lone pair.</li>
<li>Forgetting the δ+ and δ− on C–X, or the lone pair on the nucleophile.</li>
<li>For E2, forgetting that the base removes an H on the carbon <i>next to</i> C–X.</li>
<li>Writing "OH⁻ attacks" in SN1; the nucleophile there is usually water.</li></ul></div>
<div class="cs-box"><h3>Quick checklist</h3><ol>
<li>What kind of carbon carries the leaving group?</li>
<li>Is the reagent a strong base, a good nucleophile, both, or neither?</li>
<li>Protic or aprotic solvent? Heat?</li>
<li>Any stereocentre to invert or racemise?</li>
<li>Any cation that could rearrange?</li></ol></div>
`,
reactions:`
<div class="cs-box"><h3>Oxidising and reducing agents compared</h3>
<table class="cs-t"><thead><tr><th>Reagent</th><th>Does</th><th>Leaves alone</th></tr></thead><tbody>
<tr><td>K₂Cr₂O₇ / H⁺</td><td>1° → aldehyde → acid; 2° → ketone</td><td>3° alcohols, ketones</td></tr>
<tr><td>KMnO₄ / H⁺</td><td>as above (stronger); alkenes → diols or cleavage; alkylbenzene → benzoic acid</td><td>benzene ring</td></tr>
<tr><td>PCC (university)</td><td>1° → aldehyde, stops there</td><td>–</td></tr>
<tr><td>NaBH₄</td><td>aldehydes, ketones → alcohols</td><td>C=C, esters, acids, amides</td></tr>
<tr><td>LiAlH₄ (dry ether)</td><td>aldehydes, ketones, acids, esters → alcohols; amides, nitriles → amines</td><td>isolated C=C</td></tr>
<tr><td>H₂ / Ni or Pt</td><td>C=C, C≡C, C=O, C≡N</td><td>benzene (needs harsh conditions)</td></tr>
<tr><td>Sn / conc. HCl</td><td>Ar–NO₂ → Ar–NH₂</td><td>–</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Making C–C bonds</h3>
<table class="cs-t"><tbody>
<tr><td>R–X + KCN (ethanol)</td><td>R–CN: chain +1 C, then hydrolyse or reduce</td></tr>
<tr><td>Aldehyde/ketone + HCN</td><td>2-hydroxynitrile, +1 C</td></tr>
<tr><td>Friedel–Crafts</td><td>benzene + RCl or RCOCl, AlCl₃</td></tr>
<tr><td>Grignard (RMgBr, dry ether)</td><td>+ HCHO → 1° alcohol; + RCHO → 2°; + ketone → 3°; + CO₂ → acid</td></tr>
<tr><td>Aldol (university)</td><td>enolate + aldehyde → β-hydroxy carbonyl</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Directing effects on benzene</h3>
<table class="cs-t"><thead><tr><th>Group on ring</th><th>Effect</th><th>Directs to</th></tr></thead><tbody>
<tr><td>–OH, –NH₂, –OR</td><td>strongly activating</td><td>2,4 (ortho, para)</td></tr>
<tr><td>–CH₃, alkyl</td><td>activating</td><td>2,4</td></tr>
<tr><td>–Cl, –Br, –I</td><td>deactivating</td><td>2,4</td></tr>
<tr><td>–NO₂, –CN, –COOH, –CHO, –COR</td><td>deactivating</td><td>3 (meta)</td></tr>
</tbody></table>
<p>Phenol and phenylamine react with bromine water without a catalyst, because O and N lone pairs feed electron density into the ring.</p></div>
<div class="cs-box"><h3>Polymers</h3>
<table class="cs-t"><tbody>
<tr><td><b>Addition</b></td><td>C=C monomers, no by-product: poly(ethene), poly(propene), PVC (chloroethene), PTFE. Repeat unit has 2 C in the main chain. Not biodegradable.</td></tr>
<tr><td><b>Polyester</b></td><td>diacid (or diacyl chloride) + diol, loses H₂O (or HCl): PET (Terylene). Ester links hydrolyse.</td></tr>
<tr><td><b>Polyamide</b></td><td>diacid + diamine: nylon-6,6 (hexanedioic acid + 1,6-diaminohexane); Kevlar (aromatic). Proteins are polyamides of amino acids.</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Acidity and basicity</h3>
<p><b>Acid strength:</b> carboxylic acid &gt; phenol &gt; water &gt; alcohol. Only acids fizz with Na₂CO₃; phenol reacts with NaOH but not Na₂CO₃.</p>
<p><b>Base strength:</b> alkylamines &gt; ammonia &gt; phenylamine &gt; amides (not basic). Alkyl groups push electrons onto N; in phenylamine the lone pair is delocalised into the ring.</p></div>
<div class="cs-box"><h3>Planning a synthesis</h3><ol>
<li>Compare start and target: count carbons and note functional groups.</li>
<li>Extra C? Use KCN, HCN, Grignard or Friedel–Crafts.</li>
<li>Work backwards from the target (retrosynthesis).</li>
<li>Give reagents <b>and</b> conditions for every step, and name any intermediate.</li>
<li>Fewer steps means a higher overall yield: 3 steps at 70% each gives 34%.</li></ol></div>
<div class="cs-box"><h3>Key routes</h3>
<p>alkane → (Cl₂, UV) halogenoalkane → (NaOH aq) alcohol → (Cr₂O₇²⁻, distil) aldehyde → (Cr₂O₇²⁻, reflux) acid → (ROH, H₂SO₄) ester</p>
<p>halogenoalkane → (KCN) nitrile → (H₃O⁺) acid, or → (LiAlH₄) amine</p>
<p>alkene → (H₂O, H₃PO₄) alcohol; alcohol → (conc. H₂SO₄) alkene</p>
<p>benzene → (HNO₃/H₂SO₄) nitrobenzene → (Sn/HCl) phenylamine → (HNO₂, &lt;10 °C) diazonium → azo dye</p></div>
`,
tests:`
<div class="cs-box"><h3>Transition metal ion colours</h3>
<table class="cs-t"><tbody>
<tr><td>[Cu(H₂O)₆]²⁺</td><td>blue</td></tr>
<tr><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>deep blue</td></tr>
<tr><td>[CuCl₄]²⁻</td><td>yellow-green</td></tr>
<tr><td>[Fe(H₂O)₆]²⁺</td><td>pale green</td></tr>
<tr><td>[Fe(H₂O)₆]³⁺</td><td>yellow-brown (pale violet when pure)</td></tr>
<tr><td>[Co(H₂O)₆]²⁺ / [CoCl₄]²⁻</td><td>pink / blue</td></tr>
<tr><td>[Cr(H₂O)₆]³⁺</td><td>green (violet when pure)</td></tr>
<tr><td>CrO₄²⁻ / Cr₂O₇²⁻</td><td>yellow / orange</td></tr>
<tr><td>MnO₄⁻ / Mn²⁺</td><td>purple / very pale pink</td></tr>
<tr><td>[Ni(H₂O)₆]²⁺</td><td>green</td></tr>
<tr><td>V: +5, +4, +3, +2</td><td>yellow, blue, green, violet (Zn + acid)</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Halogens</h3>
<table class="cs-t"><thead><tr><th></th><th>In water</th><th>In hexane</th></tr></thead><tbody>
<tr><td>Cl₂</td><td>pale green / colourless</td><td>pale green</td></tr>
<tr><td>Br₂</td><td>orange / yellow</td><td>orange-red</td></tr>
<tr><td>I₂</td><td>brown</td><td>violet</td></tr></tbody></table>
<p><b>Displacement:</b> a more reactive halogen displaces a less reactive halide: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Iodine + starch → blue-black.</p></div>
<div class="cs-box"><h3>Precipitate colours</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>AgCl white</td><td>AgBr cream</td><td>AgI yellow</td></tr>
<tr><td>BaSO₄ white</td><td>PbI₂ bright yellow</td><td>PbCl₂ white</td></tr>
<tr><td>CuCO₃ green</td><td>Cu(OH)₂ blue</td><td>Fe(OH)₃ red-brown</td></tr>
<tr><td>CaCO₃ white</td><td>Ag₂CO₃ pale yellow</td><td>MnO₂ brown-black</td></tr></tbody></table></div>
<div class="cs-box"><h3>Indicators</h3>
<table class="cs-t"><thead><tr><th>Indicator</th><th>Acid</th><th>Alkali</th><th>pH range</th></tr></thead><tbody>
<tr><td>Methyl orange</td><td>red</td><td>yellow</td><td>3.1–4.4</td></tr>
<tr><td>Bromothymol blue</td><td>yellow</td><td>blue</td><td>6.0–7.6</td></tr>
<tr><td>Phenolphthalein</td><td>colourless</td><td>pink</td><td>8.3–10.0</td></tr>
<tr><td>Litmus</td><td>red</td><td>blue</td><td>5–8</td></tr>
<tr><td>Universal indicator</td><td>red → orange → yellow</td><td>green (7) → blue → purple</td><td>1–14</td></tr></tbody></table>
<table class="cs-t"><thead><tr><th>Titration</th><th>Use</th></tr></thead><tbody>
<tr><td>strong acid + strong base</td><td>either</td></tr>
<tr><td>weak acid + strong base</td><td>phenolphthalein</td></tr>
<tr><td>strong acid + weak base</td><td>methyl orange</td></tr>
<tr><td>weak acid + weak base</td><td>no sharp end point: use a pH meter</td></tr>
<tr><td>KMnO₄ redox</td><td>self-indicating: first permanent pink</td></tr>
<tr><td>iodine–thiosulfate</td><td>starch near the end: blue-black → colourless</td></tr></tbody></table></div>
<div class="cs-box"><h3>Practical techniques</h3>
<table class="cs-t"><tbody>
<tr><td>Reflux</td><td>heat for a long time without losing volatile liquid</td></tr>
<tr><td>Simple / fractional distillation</td><td>separate liquids by boiling point; collect at the right temperature</td></tr>
<tr><td>Separating funnel</td><td>immiscible layers; wash with NaHCO₃(aq) to remove acid, dry with anhydrous MgSO₄ or CaCl₂</td></tr>
<tr><td>Recrystallisation</td><td>dissolve in the minimum hot solvent, filter hot, cool slowly, filter under reduced pressure, wash with cold solvent, dry</td></tr>
<tr><td>Melting point</td><td>pure: sharp, matches the data value; impure: lower and over a range</td></tr>
<tr><td>Chromatography</td><td>R<sub>f</sub> = distance moved by spot ÷ distance moved by solvent front</td></tr>
<tr><td>Titration</td><td>concordant titres within 0.10 cm³; read the bottom of the meniscus</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Safety in one line each</h3><ul>
<li>Concentrated acids and alkalis: corrosive. Wear goggles and gloves.</li>
<li>Organic solvents: flammable. No naked flames; use a water bath or heating mantle.</li>
<li>Toxic gases (Cl₂, SO₂, NO₂, HCN): fume cupboard.</li>
<li>Never heat a sealed system; add anti-bumping granules before heating.</li></ul></div>
`,
irms:`
<div class="cs-box"><h3>Worked example: C₃H₆O</h3>
<table class="cs-t"><thead><tr><th></th><th>Propanal</th><th>Propanone</th></tr></thead><tbody>
<tr><td>IR</td><td>1730 + 2720 and 2820</td><td>1715, no aldehyde C–H</td></tr>
<tr><td>MS</td><td>m/z 29 (CHO⁺, C₂H₅⁺) strong</td><td>m/z 43 (CH₃CO⁺) base peak</td></tr>
<tr><td>Tollens'</td><td>silver mirror</td><td>no change</td></tr>
<tr><td>¹H NMR</td><td>3 signals; δ 9.8 (t, 1H)</td><td>1 signal; δ 2.2 (s, 6H)</td></tr>
</tbody></table>
<p>Prop-2-en-1-ol (also C₃H₆O) would show broad O–H at 3300 and C=C at 1650, with no C=O.</p></div>
<div class="cs-box"><h3>Fragmentation patterns</h3><ul>
<li><b>α-cleavage:</b> ketones, amines, alcohols and ethers break at the C–C bond next to the heteroatom, giving a resonance-stabilised cation (RC≡O⁺, CH₂=NH₂⁺, CH₂=OH⁺).</li>
<li><b>Alcohols:</b> weak M⁺, strong M−18 (loss of water), m/z 31 for 1° alcohols.</li>
<li><b>Benzylic cleavage:</b> alkylbenzenes give m/z 91.</li>
<li><b>McLafferty rearrangement:</b> carbonyls with a γ-H lose an alkene, giving an even-mass fragment (m/z 44 for aldehydes, 58 for methyl ketones, 60 for acids).</li>
<li>The more stable the cation (3° &gt; 2° &gt; 1°, acylium, benzyl), the taller its peak.</li></ul></div>
<div class="cs-box"><h3>High-resolution mass spec</h3>
<table class="cs-t cs-c"><tbody><tr><td>¹²C 12.0000</td><td>¹H 1.0078</td><td>¹⁶O 15.9949</td><td>¹⁴N 14.0031</td></tr></tbody></table>
<p>Exact mass separates formulae with the same nominal mass: CO 27.9949, N₂ 28.0062, C₂H₄ 28.0313.</p>
<p><b>Nitrogen rule:</b> an odd M⁺ means an odd number of N atoms.</p></div>
<div class="cs-box"><h3>Elemental analysis</h3><ol>
<li>Divide each % by the A<sub>r</sub>.</li>
<li>Divide by the smallest answer.</li>
<li>Scale to whole numbers: the empirical formula.</li>
<li>M<sub>r</sub> (from M⁺) ÷ empirical mass = multiplier.</li></ol>
<p>Example: C 40.0%, H 6.7%, O 53.3% → CH₂O; M⁺ = 60 → C₂H₄O₂ (ethanoic acid or methyl methanoate).</p>
<p><b>Combustion:</b> mass of C = mass CO₂ × 12/44; mass of H = mass H₂O × 2/18.</p></div>
<div class="cs-box"><h3>UV–visible spectroscopy</h3>
<p>Absorption comes from electrons moving to higher orbitals (π → π*, n → π*). More <b>conjugation</b> → smaller energy gap → longer λ<sub>max</sub>; enough conjugation puts it in the visible, so the compound is coloured (β-carotene, azo dyes).</p>
<p><b>Beer–Lambert law:</b> A = εcl (A absorbance, ε molar absorptivity, c concentration, l path length in cm). A = log(I₀/I).</p></div>
<div class="cs-box"><h3>IR: extra details</h3><ul>
<li>C–H stretches: just <b>above 3000</b> means sp² or sp; just <b>below 3000</b> means sp³.</li>
<li>Hydrogen bonding broadens O–H; a sharp O–H near 3600 is a "free" O–H (gas phase or dilute).</li>
<li>Aromatic rings show weak overtone bumps at 1650–2000 and C–H bends at 690–900.</li>
<li>Greenhouse gases absorb IR because their bonds change dipole as they vibrate (CO₂, H₂O, CH₄).</li></ul></div>
<div class="cs-box"><h3>Solving a structure, step by step</h3><ol>
<li><b>Formula</b> from MS or elemental analysis; work out the degree of unsaturation.</li>
<li><b>IR:</b> which functional groups are there (and which are definitely not)?</li>
<li><b>¹³C NMR:</b> how many carbon environments, and any C=O?</li>
<li><b>¹H NMR:</b> environments, integration, splitting, shift.</li>
<li><b>Build</b> fragments, join them, and check the structure against every spectrum.</li></ol></div>
`,
nmr:`
<div class="cs-box"><h3>Counting environments</h3>
<table class="cs-t"><thead><tr><th>Compound</th><th>¹H signals</th><th>¹³C signals</th></tr></thead><tbody>
<tr><td>Ethanol, CH₃CH₂OH</td><td>3</td><td>2</td></tr>
<tr><td>Propan-2-ol, (CH₃)₂CHOH</td><td>3</td><td>2</td></tr>
<tr><td>Propanone</td><td>1</td><td>2</td></tr>
<tr><td>Methyl propanoate</td><td>3</td><td>4</td></tr>
<tr><td>Benzene</td><td>1</td><td>1</td></tr>
<tr><td>Methylbenzene</td><td>4 (ring H often overlap)</td><td>5</td></tr>
<tr><td>1,4-dimethylbenzene</td><td>2</td><td>3</td></tr>
<tr><td>2-methylpropan-2-ol</td><td>2</td><td>2</td></tr>
</tbody></table>
<p>Look for symmetry: a mirror plane or rotation axis makes atoms equivalent.</p></div>
<div class="cs-box"><h3>Worked example: ethyl ethanoate</h3>
<p><i data-smi="CCOC(C)=O"></i> CH₃COOCH₂CH₃</p>
<table class="cs-t"><thead><tr><th>δ</th><th>Split</th><th>H</th><th>Assignment</th></tr></thead><tbody>
<tr><td>1.26</td><td>triplet</td><td>3</td><td>O–CH₂–<b>CH₃</b> (next to CH₂)</td></tr>
<tr><td>2.05</td><td>singlet</td><td>3</td><td><b>CH₃</b>–C=O (no H neighbours)</td></tr>
<tr><td>4.12</td><td>quartet</td><td>2</td><td>O–<b>CH₂</b> (next to CH₃, next to O)</td></tr></tbody></table>
<p>¹³C: δ 14 (CH₃), 21 (CH₃C=O), 60 (OCH₂), 171 (C=O).</p></div>
<div class="cs-box"><h3>Benzene ring patterns</h3>
<table class="cs-t"><tbody>
<tr><td>Monosubstituted</td><td>5H; one multiplet, or 2H + 2H + 1H</td></tr>
<tr><td>1,4- (para), different groups</td><td>two doublets, 2H each: a "roofed" AA′BB′ pattern</td></tr>
<tr><td>1,2- (ortho)</td><td>4H, complex multiplets</td></tr>
<tr><td>1,3- (meta)</td><td>4H; often a singlet-like H between the groups</td></tr>
</tbody></table>
<p>Electron-donating groups (OH, OCH₃, NH₂) shift ring H upfield (lower δ); withdrawing groups (NO₂, C=O) shift them downfield.</p></div>
<div class="cs-box"><h3>More on splitting</h3><ul>
<li>Equivalent protons don't split each other (CH₃ in ethane is a singlet).</li>
<li>Splitting usually reaches only H on <b>adjacent</b> carbons (3 bonds away).</li>
<li>Two different neighbour sets: (n + 1)(m + 1) peaks, e.g. a doublet of triplets. With similar J it simplifies to n + m + 1.</li>
<li>"Roofing": coupled multiplets lean towards each other.</li>
<li>O–H and N–H rarely split or get split in normal samples (fast exchange).</li></ul></div>
<div class="cs-box"><h3>Practical points</h3>
<table class="cs-t"><tbody>
<tr><td>Solvent</td><td>CDCl₃ (no ¹H signal; residual CHCl₃ at δ 7.26; ¹³C triplet at δ 77)</td></tr>
<tr><td>Reference</td><td>TMS, Si(CH₃)₄: δ 0, one sharp signal, inert, volatile</td></tr>
<tr><td>D₂O shake</td><td>O–H and N–H exchange to O–D and disappear</td></tr>
<tr><td>Field strength</td><td>higher field (e.g. 600 MHz) spreads signals out; J in Hz stays the same</td></tr>
<tr><td>Integration</td><td>gives a ratio, so scale it to the molecular formula</td></tr></tbody></table></div>
<div class="cs-box"><h3>2D NMR (university)</h3>
<table class="cs-t"><tbody>
<tr><td>COSY</td><td>¹H–¹H coupling: which H are neighbours</td></tr>
<tr><td>HSQC</td><td>each C with the H directly on it</td></tr>
<tr><td>HMBC</td><td>C and H two or three bonds apart: joins fragments across C=O and heteroatoms</td></tr>
<tr><td>NOESY</td><td>H close in space: stereochemistry</td></tr></tbody></table></div>
<div class="cs-box"><h3>Useful ¹³C values</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>CH₃–C 10–25</td><td>CH₃–O 50–60</td><td>CH₃–N 30–45</td></tr>
<tr><td>R–CH₂–OH 60–65</td><td>Ar C–O 150–160</td><td>Ar C–H 125–130</td></tr>
<tr><td>Ketone 205–220</td><td>Aldehyde 190–205</td><td>Ester/acid 165–180</td></tr></tbody></table></div>
`,
stereo:`
<div class="cs-box"><h3>Worked R/S example</h3>
<p>(R)-butan-2-ol <i data-smi="C[C@@H](O)CC"></i></p><ol>
<li>Priorities: OH (1) &gt; CH₂CH₃ (2) &gt; CH₃ (3) &gt; H (4). Ethyl beats methyl because its next atom set is (C,H,H) vs (H,H,H).</li>
<li>Put H at the back; trace 1 → 2 → 3.</li>
<li>Clockwise → <b>R</b>.</li></ol></div>
<div class="cs-box"><h3>Worked E/Z example</h3>
<p>1-bromo-2-chloroprop-1-ene, BrCH=C(Cl)CH₃.</p>
<p>Left carbon: Br &gt; H. Right carbon: Cl &gt; CH₃. Br and Cl on the same side → <b>Z</b>; opposite → <b>E</b>.</p>
<p>Note: E/Z does not always match trans/cis. (Z)-but-2-ene is cis-but-2-ene, but halogens can flip the correspondence.</p></div>
<div class="cs-box"><h3>Enantiomeric excess and rotation</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>ee = (major − minor) ÷ total × 100%</td><td>racemate: 0%; single enantiomer: 100%</td></tr>
<tr><td>[α] = α ÷ (l × c)</td><td>l in dm, c in g cm⁻³ (or g/100 cm³, by convention)</td></tr>
<tr><td>ee = observed [α] ÷ [α] of pure enantiomer</td><td>optical purity</td></tr></tbody></table>
<p>Example: 80% R + 20% S → ee = 60% R.</p></div>
<div class="cs-box"><h3>Disubstituted cyclohexanes</h3>
<table class="cs-t"><thead><tr><th></th><th>cis</th><th>trans</th></tr></thead><tbody>
<tr><td>1,2</td><td>axial + equatorial</td><td>both equatorial (or both axial)</td></tr>
<tr><td>1,3</td><td>both equatorial (or both axial)</td><td>axial + equatorial</td></tr>
<tr><td>1,4</td><td>axial + equatorial</td><td>both equatorial (or both axial)</td></tr></tbody></table>
<p>The isomer that can put both groups equatorial is the more stable one. tert-Butyl locks the ring with itself equatorial.</p></div>
<div class="cs-box"><h3>Conformation energies</h3>
<table class="cs-t"><tbody>
<tr><td>Ethane, eclipsed vs staggered</td><td>about 12 kJ mol⁻¹</td></tr>
<tr><td>Butane, gauche vs anti</td><td>about 3.8 kJ mol⁻¹</td></tr>
<tr><td>Butane, fully eclipsed vs anti</td><td>about 19 kJ mol⁻¹</td></tr>
<tr><td>Methylcyclohexane, axial vs equatorial</td><td>about 7 kJ mol⁻¹ (≈ 95% equatorial)</td></tr></tbody></table></div>
<div class="cs-box"><h3>Fischer projections and sugars</h3>
<p>Vertical bonds go back, horizontal bonds come forward. The carbon chain runs vertically with C1 (most oxidised) at the top.</p>
<p><b>D/L:</b> OH on the right of the lowest stereocentre = D (most natural sugars); amino acids in proteins are L (NH₂ on the left). D/L is not the same as R/S or +/−.</p>
<p>Rotating a Fischer projection by 180° keeps it the same molecule; 90° turns it into its enantiomer.</p></div>
<div class="cs-box"><h3>Chirality without a stereocentre</h3><ul>
<li><b>Allenes</b> R(H)C=C=C(H)R: the end groups sit in perpendicular planes.</li>
<li><b>Atropisomers:</b> hindered rotation about a single bond (some biaryls, like BINAP).</li>
<li>Any molecule with a mirror plane or a centre of inversion is achiral.</li></ul></div>
<div class="cs-box"><h3>Why it matters</h3>
<p>Enzymes and receptors are chiral, so enantiomers can act very differently. Thalidomide: one enantiomer treated morning sickness, the other caused birth defects (and the two interconvert in the body). Many drugs are now sold as single enantiomers, made by <b>resolution</b>, chiral catalysts or starting from natural chiral compounds.</p></div>
<div class="cs-box"><h3>Spotting a chiral carbon</h3><p>Four <b>different</b> groups on an sp³ carbon. Not chiral: CH₂, CH₃, C=C, C=O carbons, or a carbon with two identical groups. Ring carbons can be chiral if the two ways round the ring differ.</p></div>
`,
physical:`
<div class="cs-box"><h3>Enthalpy definitions (standard conditions)</h3>
<table class="cs-t"><tbody>
<tr><td>ΔH<sub>f</sub></td><td>1 mol of compound from its elements in standard states</td></tr>
<tr><td>ΔH<sub>c</sub></td><td>1 mol burned completely in oxygen</td></tr>
<tr><td>ΔH<sub>neut</sub></td><td>1 mol of water from acid + alkali (≈ −57 kJ mol⁻¹ for strong)</td></tr>
<tr><td>ΔH<sub>at</sub></td><td>1 mol of gaseous atoms from the element</td></tr>
<tr><td>1st ionisation energy</td><td>1 mol of e⁻ removed from 1 mol of gaseous atoms</td></tr>
<tr><td>1st electron affinity</td><td>1 mol of e⁻ added to 1 mol of gaseous atoms (exothermic)</td></tr>
<tr><td>Lattice enthalpy</td><td>1 mol of ionic solid from gaseous ions (formation, exothermic)</td></tr>
<tr><td>ΔH<sub>hyd</sub> / ΔH<sub>sol</sub></td><td>gaseous ions → aqueous ions / solid → aqueous solution</td></tr>
</tbody></table>
<p>Standard: 298 K, 100 kPa, 1 mol dm⁻³ solutions.</p></div>
<div class="cs-box"><h3>Born–Haber cycle (NaCl)</h3>
<p>ΔH<sub>f</sub> = ΔH<sub>at</sub>(Na) + IE₁(Na) + ΔH<sub>at</sub>(Cl) + EA₁(Cl) + ΔH<sub>latt</sub></p>
<p>Lattice enthalpy is more exothermic for <b>smaller ions</b> and <b>higher charges</b>. ΔH<sub>sol</sub> = −ΔH<sub>latt</sub>(formation) + ΣΔH<sub>hyd</sub>.</p></div>
<div class="cs-box"><h3>When is a reaction feasible?</h3>
<table class="cs-t"><thead><tr><th>ΔH</th><th>ΔS</th><th>ΔG = ΔH − TΔS</th></tr></thead><tbody>
<tr><td>−</td><td>+</td><td>always negative: feasible at any T</td></tr>
<tr><td>+</td><td>−</td><td>always positive: never feasible</td></tr>
<tr><td>−</td><td>−</td><td>feasible at low T</td></tr>
<tr><td>+</td><td>+</td><td>feasible at high T (above T = ΔH/ΔS)</td></tr></tbody></table>
<p>Entropy rises: solid → liquid → gas, more moles of gas, dissolving, higher T. Feasible doesn't mean fast.</p></div>
<div class="cs-box"><h3>Rates: graphs and mechanisms</h3>
<table class="cs-t"><thead><tr><th>Order</th><th>[A]–time</th><th>rate–[A]</th></tr></thead><tbody>
<tr><td>0</td><td>straight line down</td><td>horizontal line</td></tr>
<tr><td>1</td><td>curve, constant half-life</td><td>straight line through origin</td></tr>
<tr><td>2</td><td>steeper curve, half-life grows</td><td>upward curve (rate ∝ [A]²)</td></tr></tbody></table>
<p>Species in the rate equation appear in the <b>rate-determining step</b> (the slowest). A catalyst gives a lower-Eₐ route; more particles then exceed Eₐ (Maxwell–Boltzmann). A 10 °C rise often roughly doubles the rate.</p></div>
<div class="cs-box"><h3>Equilibrium calculations (ICE)</h3><ol>
<li><b>I</b>nitial moles.</li><li><b>C</b>hange, using the equation's ratios.</li><li><b>E</b>quilibrium moles, then divide by volume (or find partial pressures).</li><li>Substitute into K and work out its units.</li></ol>
<p>Example: H₂ + I₂ ⇌ 2HI has K<sub>c</sub> with no units (moles of gas equal on both sides).</p></div>
<div class="cs-box"><h3>Titration curves</h3>
<table class="cs-t"><thead><tr><th>Acid + base</th><th>pH at equivalence</th><th>Vertical section</th></tr></thead><tbody>
<tr><td>strong + strong</td><td>7</td><td>about 3–11</td></tr>
<tr><td>weak + strong</td><td>above 7 (8–9)</td><td>about 7–11</td></tr>
<tr><td>strong + weak</td><td>below 7 (5–6)</td><td>about 3–7</td></tr>
<tr><td>weak + weak</td><td>about 7</td><td>no steep section</td></tr></tbody></table>
<p>Strong base pH: [H⁺] = K<sub>w</sub> ÷ [OH⁻]. Example: 0.10 mol dm⁻³ NaOH → pH 13.0.</p></div>
<div class="cs-box"><h3>Electrochemistry details</h3><ul>
<li><b>Standard hydrogen electrode:</b> H₂ at 100 kPa, 1.00 mol dm⁻³ H⁺, Pt electrode, 298 K. E° = 0.00 V.</li>
<li><b>Cell notation:</b> Zn | Zn²⁺ ‖ Cu²⁺ | Cu (oxidation on the left; ‖ is the salt bridge).</li>
<li><b>Electrolysis of solutions:</b> at the cathode, the less reactive of the metal and H₂ forms; at the anode, halogens form from concentrated halides, otherwise O₂.</li>
<li>Oxidation happens at the <b>anode</b>, reduction at the <b>cathode</b> ("An Ox, Red Cat").</li></ul></div>
<div class="cs-box"><h3>Constants</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>R = 8.314 J K⁻¹ mol⁻¹</td><td>F = 96 500 C mol⁻¹</td></tr>
<tr><td>Lₐ = 6.022 × 10²³ mol⁻¹</td><td>e = 1.60 × 10⁻¹⁹ C</td></tr>
<tr><td>h = 6.63 × 10⁻³⁴ J s</td><td>c = 3.00 × 10⁸ m s⁻¹</td></tr>
<tr><td>K<sub>w</sub> = 1.00 × 10⁻¹⁴ (298 K)</td><td>V<sub>m</sub> = 24.0 dm³ mol⁻¹ (RTP)</td></tr></tbody></table>
<p>E = hν = hc ÷ λ for one photon.</p></div>
`
};

// ---------- Four more sheets (version 44.1), two pages each ----------
window.BL_SHEETS.push(
{id:'mechs',title:'Organic mechanisms',sub:'The curly-arrow mechanisms exams ask for',tags:'A Level · STPM · IB · university',
pages:[`
<div class="cs-box cs-wide"><h3>Curly-arrow rules</h3><p>An arrow shows a <b>pair of electrons</b> moving: it starts at a lone pair or a bond and ends at an atom (new lone pair) or between two atoms (new bond). A half-headed (fishhook) arrow moves one electron, for radicals. Show charges, δ+/δ−, and lone pairs on nucleophiles. Atoms never exceed their octet (C, N, O).</p></div>
<div class="cs-box"><h3>1 · Free-radical substitution</h3><p><b>CH₄ + Cl₂ → CH₃Cl + HCl</b> (UV light)</p>
<table class="cs-t"><tbody>
<tr><td>Initiation</td><td>Cl₂ → 2Cl• (homolytic fission by UV)</td></tr>
<tr><td>Propagation</td><td>Cl• + CH₄ → HCl + •CH₃<br>•CH₃ + Cl₂ → CH₃Cl + Cl•</td></tr>
<tr><td>Termination</td><td>Cl• + Cl• → Cl₂; •CH₃ + Cl• → CH₃Cl; •CH₃ + •CH₃ → C₂H₆</td></tr></tbody></table>
<p>Gives a mixture: further substitution (CH₂Cl₂, CHCl₃, CCl₄) and different positions on longer chains. Ethane in the products is evidence for the mechanism.</p></div>
<div class="cs-box"><h3>2 · Electrophilic addition: HBr + alkene</h3><ol>
<li>π bond attacks H of H–Br (Hδ+); H–Br bond breaks, electrons to Br.</li>
<li>Carbocation + Br⁻.</li>
<li>Br⁻ lone pair attacks C⁺.</li></ol>
<p><b>Markovnikov:</b> H adds to the carbon that already has more H, because that gives the more stable (more substituted) carbocation. Propene + HBr → mainly 2-bromopropane.</p></div>
<div class="cs-box"><h3>3 · Electrophilic addition: Br₂ + alkene</h3><ol>
<li>The π bond's electron cloud induces a dipole in Br–Br.</li>
<li>π bond attacks Brδ+; Br–Br breaks, giving Br⁻.</li>
<li>A carbocation (A Level) or cyclic bromonium ion (university) forms.</li>
<li>Br⁻ attacks from the opposite face: <b>anti addition</b>.</li></ol>
<p>In bromine water, H₂O competes with Br⁻, so a bromoalcohol forms as well.</p></div>
<div class="cs-box"><h3>4 · Nucleophilic substitution (SN2 and SN1)</h3>
<p><b>SN2:</b> Nu⁻ lone pair → Cδ+ while C–X bond → X; one step, transition state [Nu···C···X]⁻.</p>
<p><b>SN1:</b> C–X → X⁻ to give a carbocation (slow), then Nu⁻ → C⁺ (fast).</p>
<p>Ammonia: two equivalents; the second removes H⁺ from R–NH₃⁺. Excess halogenoalkane gives 2°, 3° amines and quaternary salts.</p></div>
<div class="cs-box"><h3>5 · Elimination (E2)</h3><p>OH⁻ (in ethanol) lone pair → H on the β-carbon; C–H bond → C=C; C–X bond → X⁻. All in one step.</p></div>
<div class="cs-box"><h3>6 · Nucleophilic addition: HCN + carbonyl</h3><ol>
<li>CN⁻ lone pair (on C) attacks Cδ+ of C=O; π bond → O.</li>
<li>Alkoxide O⁻ takes H⁺ from HCN (regenerating CN⁻) or from H₂O.</li></ol>
<p>KCN supplies CN⁻; HCN alone is a weak acid. A planar C=O can be attacked from either face → <b>racemic</b> product from unsymmetrical aldehydes and ketones.</p></div>
<div class="cs-box"><h3>7 · Nucleophilic addition: NaBH₄ reduction</h3><p>H⁻ (hydride from BH₄⁻) attacks Cδ+; π bond → O; O⁻ then takes H⁺ from water. Aldehyde → 1° alcohol, ketone → 2° alcohol. C=C is not attacked (not electrophilic).</p></div>
`,`
<div class="cs-box"><h3>8 · Addition–elimination: acyl chlorides</h3><ol>
<li><b>Addition:</b> Nu (H₂O, ROH, NH₃, RNH₂) lone pair attacks C of C=O; π bond → O⁻. Tetrahedral intermediate.</li>
<li><b>Elimination:</b> O⁻ lone pair re-forms C=O; C–Cl bond → Cl⁻.</li>
<li>Cl⁻ (or a second NH₃) removes H⁺ from the nucleophile's atom.</li></ol>
<table class="cs-t"><tbody>
<tr><td>+ H₂O</td><td>carboxylic acid + HCl</td></tr><tr><td>+ ROH</td><td>ester + HCl (faster, not reversible, unlike esterification)</td></tr>
<tr><td>+ NH₃ (2 mol)</td><td>amide + NH₄Cl</td></tr><tr><td>+ RNH₂</td><td>N-substituted amide</td></tr></tbody></table>
<p><b>Reactivity:</b> acyl chloride &gt; acid anhydride &gt; ester &gt; amide. The better the leaving group, the faster.</p></div>
<div class="cs-box"><h3>9 · Electrophilic substitution: nitration of benzene</h3><ol>
<li>Make the electrophile: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻.</li>
<li>Delocalised π electrons attack NO₂⁺: a positively charged intermediate with the ring's delocalisation partly broken (horseshoe drawn over 5 carbons).</li>
<li>C–H bond electrons return to the ring; H⁺ is lost (to HSO₄⁻), restoring aromaticity.</li></ol>
<p>Substitution, not addition, keeps the stability of the delocalised ring (≈ 150 kJ mol⁻¹ more stable than "cyclohexatriene").</p></div>
<div class="cs-box"><h3>10 · Halogenation and Friedel–Crafts</h3>
<table class="cs-t"><tbody>
<tr><td>Halogen carrier</td><td>Cl₂ + AlCl₃ → Cl⁺ + AlCl₄⁻ (or FeBr₃ for Br₂)</td></tr>
<tr><td>Alkylation</td><td>RCl + AlCl₃ → R⁺ + AlCl₄⁻</td></tr>
<tr><td>Acylation</td><td>RCOCl + AlCl₃ → RCO⁺ (acylium) + AlCl₄⁻</td></tr>
<tr><td>Regeneration</td><td>H⁺ + AlCl₄⁻ → AlCl₃ + HCl</td></tr></tbody></table>
<p>Then the same two steps as nitration: attack by the ring, then loss of H⁺.</p></div>
<div class="cs-box"><h3>11 · Esterification and ester hydrolysis</h3>
<p><b>Acid-catalysed esterification:</b> H⁺ protonates C=O, making C more electrophilic; ROH adds; proton transfer; water leaves; H⁺ is lost. Every step is reversible, so remove water or use excess alcohol.</p>
<p><b>Base hydrolysis (saponification):</b> OH⁻ adds to C=O, the tetrahedral intermediate expels RO⁻, then RO⁻ takes H⁺ from the acid → carboxylate + alcohol. Not reversible.</p></div>
<div class="cs-box"><h3>12 · Dehydration of alcohols</h3><p>H⁺ protonates –OH; water leaves (giving a carbocation for 2°/3°); a neighbouring C–H bond breaks to form C=C, losing H⁺. The catalyst (H⁺) is regenerated. More substituted alkene is major; E and Z both form.</p></div>
<div class="cs-box"><h3>Which mechanism? At a glance</h3>
<table class="cs-t"><thead><tr><th>Substrate</th><th>Reagent type</th><th>Mechanism</th></tr></thead><tbody>
<tr><td>Alkane</td><td>halogen + UV</td><td>free-radical substitution</td></tr>
<tr><td>Alkene</td><td>electrophile (HBr, Br₂, H₂SO₄)</td><td>electrophilic addition</td></tr>
<tr><td>Halogenoalkane</td><td>nucleophile / base</td><td>nucleophilic substitution / elimination</td></tr>
<tr><td>Aldehyde, ketone</td><td>nucleophile (CN⁻, H⁻)</td><td>nucleophilic addition</td></tr>
<tr><td>Acyl chloride, anhydride</td><td>nucleophile</td><td>addition–elimination</td></tr>
<tr><td>Benzene</td><td>electrophile (NO₂⁺, Cl⁺, R⁺, RCO⁺)</td><td>electrophilic substitution</td></tr></tbody></table></div>
<div class="cs-box"><h3>Electrophile or nucleophile?</h3>
<p><b>Nucleophiles</b> donate an electron pair: OH⁻, CN⁻, NH₃, H₂O, ROH, H⁻, RO⁻, halide ions.</p>
<p><b>Electrophiles</b> accept an electron pair: H⁺, NO₂⁺, Br₂ (polarised), carbocations, the δ+ carbon of C=O or C–X.</p>
<p>Alkenes and benzene are electron-rich, so they react with electrophiles. Carbonyl carbons are electron-poor, so they react with nucleophiles.</p></div>
`]},
{id:'bonding',title:'Bonding, structure and shapes',sub:'VSEPR, hybridisation, forces and electron configurations',tags:'SPM · A Level · STPM · IB · AP',
pages:[`
<div class="cs-box cs-wide"><h3>VSEPR shapes</h3>
<table class="cs-t"><thead><tr><th>Electron pairs</th><th>Bonding</th><th>Lone</th><th>Shape</th><th>Angle</th><th>Example</th></tr></thead><tbody>
<tr><td>2</td><td>2</td><td>0</td><td>linear</td><td>180°</td><td>CO₂, BeCl₂, HCN</td></tr>
<tr><td>3</td><td>3</td><td>0</td><td>trigonal planar</td><td>120°</td><td>BF₃, SO₃, CO₃²⁻</td></tr>
<tr><td>3</td><td>2</td><td>1</td><td>bent (V-shaped)</td><td>≈ 118°</td><td>SO₂, O₃</td></tr>
<tr><td>4</td><td>4</td><td>0</td><td>tetrahedral</td><td>109.5°</td><td>CH₄, NH₄⁺, SO₄²⁻</td></tr>
<tr><td>4</td><td>3</td><td>1</td><td>trigonal pyramidal</td><td>107°</td><td>NH₃, H₃O⁺, PCl₃</td></tr>
<tr><td>4</td><td>2</td><td>2</td><td>bent</td><td>104.5°</td><td>H₂O, H₂S</td></tr>
<tr><td>5</td><td>5</td><td>0</td><td>trigonal bipyramidal</td><td>90°, 120°</td><td>PCl₅</td></tr>
<tr><td>5</td><td>4</td><td>1</td><td>seesaw</td><td>≈ 90°, &lt;120°</td><td>SF₄</td></tr>
<tr><td>5</td><td>3</td><td>2</td><td>T-shaped</td><td>≈ 90°</td><td>ClF₃</td></tr>
<tr><td>5</td><td>2</td><td>3</td><td>linear</td><td>180°</td><td>XeF₂, I₃⁻</td></tr>
<tr><td>6</td><td>6</td><td>0</td><td>octahedral</td><td>90°</td><td>SF₆, [Fe(H₂O)₆]³⁺</td></tr>
<tr><td>6</td><td>5</td><td>1</td><td>square pyramidal</td><td>≈ 90°</td><td>BrF₅</td></tr>
<tr><td>6</td><td>4</td><td>2</td><td>square planar</td><td>90°</td><td>XeF₄</td></tr>
</tbody></table>
<p>Repulsion: lone–lone &gt; lone–bond &gt; bond–bond, so each lone pair closes the bond angle by about 2.5°. A double bond counts as one region.</p></div>
<div class="cs-box"><h3>Hybridisation</h3>
<table class="cs-t"><thead><tr><th>Regions</th><th>Hybrid</th><th>Geometry</th><th>Example C</th></tr></thead><tbody>
<tr><td>4</td><td>sp³</td><td>tetrahedral, 109.5°</td><td>CH₄, C–C single</td></tr>
<tr><td>3</td><td>sp²</td><td>trigonal planar, 120°</td><td>C=C, C=O, benzene</td></tr>
<tr><td>2</td><td>sp</td><td>linear, 180°</td><td>C≡C, C≡N, CO₂</td></tr></tbody></table>
<p>A single bond is σ; a double bond is σ + π; a triple bond is σ + 2π. π bonds come from sideways overlap of p orbitals and stop rotation.</p></div>
<div class="cs-box"><h3>Electronegativity (Pauling)</h3>
<table class="cs-t cs-c"><tbody><tr><td>H 2.2</td><td>C 2.5</td><td>N 3.0</td><td>O 3.5</td><td>F 4.0</td></tr><tr><td>Cl 3.2</td><td>Br 3.0</td><td>I 2.7</td><td>S 2.6</td><td>P 2.2</td></tr></tbody></table>
<p>Increases across a period and up a group. Bigger difference → more polar bond. Symmetrical molecules (CO₂, CCl₄, BF₃) are non-polar overall because the dipoles cancel.</p></div>
<div class="cs-box"><h3>Bond types</h3><ul>
<li><b>Ionic:</b> electrostatic attraction between oppositely charged ions in a lattice.</li>
<li><b>Covalent:</b> a shared pair of electrons attracted to both nuclei.</li>
<li><b>Dative (coordinate):</b> both electrons from one atom: NH₄⁺, H₃O⁺, Al₂Cl₆, complex ions, CO.</li>
<li><b>Metallic:</b> cations in a sea of delocalised electrons.</li></ul></div>
<div class="cs-box"><h3>Intermolecular forces</h3>
<table class="cs-t"><tbody>
<tr><td>London (dispersion)</td><td>all molecules; stronger with more electrons and more surface contact</td></tr>
<tr><td>Permanent dipole–dipole</td><td>polar molecules (HCl, CH₃Cl, propanone)</td></tr>
<tr><td>Hydrogen bonding</td><td>H on N, O or F, to a lone pair on N, O or F; strongest</td></tr></tbody></table>
<p>H₂O boils far higher than H₂S because of hydrogen bonding; ice is less dense than water because hydrogen bonds hold the molecules in an open lattice.</p></div>
`,`
<div class="cs-box cs-wide"><h3>Structures and properties</h3>
<table class="cs-t"><thead><tr><th>Structure</th><th>Example</th><th>Melting point</th><th>Conducts?</th><th>Why</th></tr></thead><tbody>
<tr><td>Giant ionic</td><td>NaCl, MgO</td><td>high</td><td>molten or dissolved only</td><td>strong ionic bonds; ions free to move when liquid</td></tr>
<tr><td>Giant covalent</td><td>diamond, SiO₂</td><td>very high</td><td>no</td><td>many strong covalent bonds to break</td></tr>
<tr><td>Graphite / graphene</td><td>C layers</td><td>very high</td><td>yes</td><td>one delocalised electron per C; layers slide (weak forces between)</td></tr>
<tr><td>Giant metallic</td><td>Cu, Fe</td><td>usually high</td><td>yes (solid and liquid)</td><td>delocalised electrons; layers slide, so malleable</td></tr>
<tr><td>Simple molecular</td><td>I₂, H₂O, CO₂</td><td>low</td><td>no</td><td>only weak intermolecular forces broken on melting</td></tr></tbody></table></div>
<div class="cs-box"><h3>Electron configurations</h3><ul>
<li><b>Aufbau:</b> fill lowest energy first: 1s 2s 2p 3s 3p 4s 3d 4p.</li>
<li><b>Hund:</b> fill orbitals of a subshell singly before pairing.</li>
<li><b>Pauli:</b> two electrons per orbital, opposite spins.</li>
<li><b>Exceptions:</b> Cr [Ar]3d⁵4s¹, Cu [Ar]3d¹⁰4s¹.</li>
<li>Transition metal ions lose 4s electrons first: Fe²⁺ is [Ar]3d⁶.</li></ul>
<p>s orbitals are spherical; p orbitals are dumbbells along x, y, z. Capacity: s 2, p 6, d 10, f 14.</p></div>
<div class="cs-box"><h3>Ionisation energy trends</h3><ul>
<li><b>Across a period:</b> generally increases (more protons, same shielding, smaller radius).</li>
<li><b>Dips:</b> group 13 (Al: new p subshell, higher energy) and group 16 (S: pairing repulsion in a p orbital).</li>
<li><b>Down a group:</b> decreases (more shells, more shielding, further from nucleus).</li>
<li><b>Successive IEs</b> rise; a big jump shows a new, inner shell. The jump after the 2nd IE means group 2.</li></ul></div>
<div class="cs-box"><h3>Delocalisation and resonance</h3>
<p>When electrons spread over several atoms, the real structure is a hybrid of the resonance forms, and it's more stable than any one of them.</p><ul>
<li>Benzene: all C–C bonds 0.139 nm, between single (0.154) and double (0.134).</li>
<li>Carboxylate ion: both C–O bonds equal; the negative charge is shared, so carboxylic acids are more acidic than alcohols.</li>
<li>Amides: N lone pair delocalised onto C=O, so amides are not basic and the C–N bond is planar.</li></ul></div>
<div class="cs-box"><h3>Molecular orbitals (IB, university)</h3>
<p>Combining atomic orbitals gives bonding (lower energy) and antibonding (higher) MOs.</p>
<p><b>Bond order</b> = (bonding e⁻ − antibonding e⁻) ÷ 2. H₂ 1, He₂ 0 (doesn't exist), N₂ 3, O₂ 2.</p>
<p>O₂ has two unpaired electrons in π* orbitals, so it is paramagnetic (a simple Lewis structure can't show this).</p></div>
<div class="cs-box"><h3>Formal charge</h3><p>Formal charge = valence electrons − lone-pair electrons − (bonding electrons ÷ 2). The best Lewis structure keeps formal charges small and puts negative charge on the more electronegative atom.</p>
<p>Expanded octets are possible from period 3 down (P, S, Cl, Xe) because d orbitals (or more space) are available: PCl₅, SF₆.</p></div>
<div class="cs-box"><h3>Bond length and strength</h3>
<table class="cs-t"><thead><tr><th>Bond</th><th>Length / nm</th><th>Enthalpy / kJ mol⁻¹</th></tr></thead><tbody>
<tr><td>C–C</td><td>0.154</td><td>347</td></tr><tr><td>C=C</td><td>0.134</td><td>612</td></tr><tr><td>C≡C</td><td>0.120</td><td>838</td></tr>
<tr><td>C–O / C=O</td><td>0.143 / 0.122</td><td>358 / 740 (in CO₂: 805)</td></tr></tbody></table>
<p>More shared pairs → shorter, stronger bond. A π bond is weaker than a σ bond, so alkenes react by breaking the π bond.</p></div>
`]},
{id:'inorganic',title:'Periodic table and inorganic chemistry',sub:'Trends, period 3, groups 2 and 17, transition metals',tags:'SPM · A Level · STPM · IB',
pages:[`
<div class="cs-box"><h3>Periodic trends</h3>
<table class="cs-t"><thead><tr><th>Property</th><th>Across a period →</th><th>Down a group ↓</th></tr></thead><tbody>
<tr><td>Atomic radius</td><td>decreases</td><td>increases</td></tr>
<tr><td>1st ionisation energy</td><td>increases (dips at groups 13, 16)</td><td>decreases</td></tr>
<tr><td>Electronegativity</td><td>increases</td><td>decreases</td></tr>
<tr><td>Metallic character</td><td>decreases</td><td>increases</td></tr></tbody></table>
<p>Across a period: more protons, same shielding → stronger pull. Down a group: extra shells shield the outer electrons.</p>
<p><b>Ionic radius:</b> cations are smaller than their atoms, anions larger. Isoelectronic ions shrink with nuclear charge: N³⁻ &gt; O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺ &gt; Al³⁺.</p></div>
<div class="cs-box"><h3>Period 3 melting points</h3>
<table class="cs-t"><tbody>
<tr><td>Na, Mg, Al</td><td>metallic; mp rises with more delocalised electrons and smaller, more charged ions</td></tr>
<tr><td>Si</td><td>giant covalent; highest mp</td></tr>
<tr><td>P₄, S₈, Cl₂, Ar</td><td>simple molecular; low mp, S₈ highest of these (most electrons)</td></tr></tbody></table></div>
<div class="cs-box"><h3>Period 3 oxides</h3>
<table class="cs-t"><thead><tr><th>Oxide</th><th>Bonding</th><th>With water</th><th>Nature</th></tr></thead><tbody>
<tr><td>Na₂O</td><td>ionic</td><td>NaOH, pH 13–14</td><td>basic</td></tr>
<tr><td>MgO</td><td>ionic</td><td>Mg(OH)₂, pH ≈ 9</td><td>basic</td></tr>
<tr><td>Al₂O₃</td><td>ionic (some covalent)</td><td>insoluble</td><td>amphoteric</td></tr>
<tr><td>SiO₂</td><td>giant covalent</td><td>insoluble</td><td>acidic (reacts with hot NaOH)</td></tr>
<tr><td>P₄O₁₀</td><td>molecular</td><td>H₃PO₄, pH ≈ 1</td><td>acidic</td></tr>
<tr><td>SO₂ / SO₃</td><td>molecular</td><td>H₂SO₃ / H₂SO₄</td><td>acidic</td></tr></tbody></table></div>
<div class="cs-box"><h3>Period 3 chlorides</h3>
<table class="cs-t"><thead><tr><th>Chloride</th><th>Bonding</th><th>With water</th></tr></thead><tbody>
<tr><td>NaCl</td><td>ionic</td><td>dissolves, pH 7</td></tr>
<tr><td>MgCl₂</td><td>ionic</td><td>dissolves, pH ≈ 6.5</td></tr>
<tr><td>AlCl₃ (Al₂Cl₆)</td><td>covalent</td><td>hydrolyses, pH ≈ 3; HCl fumes</td></tr>
<tr><td>SiCl₄</td><td>covalent</td><td>hydrolyses → SiO₂ + HCl, pH ≈ 1</td></tr>
<tr><td>PCl₅</td><td>covalent</td><td>hydrolyses → H₃PO₄ + HCl, pH ≈ 1</td></tr></tbody></table></div>
<div class="cs-box"><h3>Group 2</h3><ul>
<li>Reactivity with water <b>increases</b> down the group: Mg reacts with steam (→ MgO + H₂), Ca–Ba with cold water (→ M(OH)₂ + H₂).</li>
<li><b>Hydroxides</b> become <b>more soluble</b> down the group (Mg(OH)₂ is milk of magnesia; Ca(OH)₂ is limewater).</li>
<li><b>Sulfates</b> become <b>less soluble</b> down the group (BaSO₄ is insoluble: barium meals, sulfate test).</li>
<li><b>Thermal stability</b> of carbonates and nitrates <b>increases</b> down the group: larger cations polarise the anion less.</li>
<li>MCO₃ → MO + CO₂; 2M(NO₃)₂ → 2MO + 4NO₂ + O₂ (brown gas).</li></ul></div>
<div class="cs-box"><h3>Group 17 (halogens)</h3>
<table class="cs-t"><thead><tr><th></th><th>State (RT)</th><th>Colour</th></tr></thead><tbody>
<tr><td>F₂</td><td>gas</td><td>pale yellow</td></tr><tr><td>Cl₂</td><td>gas</td><td>green-yellow</td></tr><tr><td>Br₂</td><td>liquid</td><td>red-brown</td></tr><tr><td>I₂</td><td>solid</td><td>grey-black (violet vapour)</td></tr></tbody></table>
<p>Boiling point rises down the group (more electrons, stronger London forces). <b>Oxidising power falls</b> down the group; <b>halide reducing power rises</b>.</p></div>
`,`
<div class="cs-box"><h3>Halides with concentrated H₂SO₄</h3>
<table class="cs-t"><thead><tr><th>Halide</th><th>Products</th><th>Observations</th></tr></thead><tbody>
<tr><td>NaCl</td><td>HCl only</td><td>steamy fumes</td></tr>
<tr><td>NaBr</td><td>HBr, then Br₂ + SO₂</td><td>steamy fumes, orange-brown vapour</td></tr>
<tr><td>NaI</td><td>HI, then I₂ + SO₂, S, H₂S</td><td>purple vapour, black solid, yellow solid, bad-egg smell</td></tr></tbody></table>
<p>I⁻ is the strongest reducing agent, reducing S from +6 down to −2.</p></div>
<div class="cs-box"><h3>Chlorine chemistry</h3><ul>
<li><b>Water:</b> Cl₂ + H₂O ⇌ HCl + HClO (disproportionation; kills bacteria).</li>
<li><b>Cold dilute NaOH:</b> Cl₂ + 2NaOH → NaCl + NaClO + H₂O (bleach).</li>
<li><b>Hot concentrated NaOH:</b> 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O.</li></ul></div>
<div class="cs-box"><h3>Transition metals</h3><ul>
<li>Form at least one ion with a partly filled d subshell (so Sc and Zn are d-block but not transition metals).</li>
<li><b>Variable oxidation states</b> (4s and 3d energies are close).</li>
<li><b>Coloured ions:</b> ligands split the d orbitals; an electron absorbs visible light to jump the gap (ΔE = hν); we see the complementary colour. Changing the ligand, oxidation state or coordination number changes the colour.</li>
<li><b>Catalysts:</b> variable oxidation states and surfaces for adsorption.</li></ul></div>
<div class="cs-box"><h3>Complex ions</h3>
<table class="cs-t"><thead><tr><th>Coordination no.</th><th>Shape</th><th>Example</th></tr></thead><tbody>
<tr><td>6</td><td>octahedral</td><td>[Cu(H₂O)₆]²⁺, [Fe(CN)₆]³⁻</td></tr>
<tr><td>4</td><td>tetrahedral</td><td>[CuCl₄]²⁻, [CoCl₄]²⁻</td></tr>
<tr><td>4</td><td>square planar</td><td>cisplatin [Pt(NH₃)₂Cl₂]</td></tr>
<tr><td>2</td><td>linear</td><td>[Ag(NH₃)₂]⁺ (Tollens')</td></tr></tbody></table>
<p><b>Ligands:</b> monodentate (H₂O, NH₃, Cl⁻, CN⁻), bidentate (en, ethanedioate C₂O₄²⁻), hexadentate (EDTA⁴⁻). Replacing monodentate ligands with multidentate ones is favoured by entropy (the chelate effect).</p>
<p>Cl⁻ is larger than H₂O, so only four fit: [Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ + 6H₂O (blue → yellow-green).</p></div>
<div class="cs-box"><h3>Industrial catalysts</h3>
<table class="cs-t"><tbody>
<tr><td>Haber process</td><td>N₂ + 3H₂ ⇌ 2NH₃; Fe, 450 °C, 200 atm</td></tr>
<tr><td>Contact process</td><td>2SO₂ + O₂ ⇌ 2SO₃; V₂O₅, 450 °C, 1–2 atm</td></tr>
<tr><td>Hydrogenation</td><td>alkenes + H₂; Ni</td></tr>
<tr><td>Catalytic converter</td><td>2CO + 2NO → 2CO₂ + N₂; Pt, Pd, Rh</td></tr>
<tr><td>Decomposing H₂O₂</td><td>MnO₂</td></tr>
<tr><td>Ostwald process</td><td>NH₃ → NO; Pt/Rh gauze</td></tr></tbody></table>
<p>Temperatures and pressures are compromises between rate, yield and cost.</p></div>
<div class="cs-box"><h3>Redox titrations</h3>
<p><b>Manganate(VII):</b> MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. With Fe²⁺: ratio 1 MnO₄⁻ : 5 Fe²⁺. Acidify with dilute H₂SO₄ (not HCl, which MnO₄⁻ would oxidise).</p>
<p><b>Dichromate(VI):</b> Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (1 : 6 with Fe²⁺).</p>
<p><b>Iodine–thiosulfate:</b> I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻.</p></div>
<div class="cs-box"><h3>Oxidation numbers</h3><ul>
<li>Elements 0; simple ions = their charge; sum = overall charge.</li>
<li>O is −2 (−1 in peroxides, +2 in OF₂); H is +1 (−1 in metal hydrides); F is always −1.</li>
<li><b>OIL RIG:</b> oxidation is loss of electrons (oxidation number up); reduction is gain.</li>
<li>Disproportionation: the same element is oxidised and reduced.</li></ul></div>
`]},
{id:'biochem',title:'Biochemistry essentials',sub:'Amino acids, proteins, sugars, lipids, nucleic acids, enzymes',tags:'IChO · IB · AP · NEET · university',
pages:[`
<div class="cs-box"><h3>Amino acids</h3>
<p>General structure: H₂N–CH(R)–COOH <i data-smi="NC(C)C(=O)O"></i> (alanine, R = CH₃). All except glycine (R = H) are chiral; proteins use L-amino acids (mostly S).</p>
<p><b>Zwitterion:</b> in water and in the solid, H₃N⁺–CH(R)–COO⁻. High melting points; soluble in water.</p>
<table class="cs-t"><thead><tr><th>pH</th><th>Main form</th></tr></thead><tbody>
<tr><td>low (acid)</td><td>H₃N⁺–CHR–COOH (positive)</td></tr>
<tr><td>= pI (isoelectric point)</td><td>zwitterion (no net charge; doesn't move in electrophoresis)</td></tr>
<tr><td>high (alkali)</td><td>H₂N–CHR–COO⁻ (negative)</td></tr></tbody></table>
<p>For a neutral amino acid, pI ≈ (pKa₁ + pKa₂) ÷ 2.</p></div>
<div class="cs-box"><h3>Side-chain groups</h3>
<table class="cs-t"><tbody>
<tr><td>Non-polar</td><td>Gly, Ala, Val, Leu, Ile, Pro, Phe, Met, Trp</td></tr>
<tr><td>Polar, uncharged</td><td>Ser, Thr, Cys, Asn, Gln, Tyr</td></tr>
<tr><td>Acidic (−)</td><td>Asp, Glu</td></tr>
<tr><td>Basic (+)</td><td>Lys, Arg, His</td></tr></tbody></table>
<p>Cys forms disulfide bridges (–S–S–); Pro has a ring that kinks chains.</p></div>
<div class="cs-box"><h3>Peptides and proteins</h3>
<p><b>Peptide (amide) bond:</b> –CO–NH–, formed by condensation (loses H₂O), broken by hydrolysis (6 mol dm⁻³ HCl, reflux, or enzymes). It is planar because of delocalisation.</p>
<table class="cs-t"><tbody>
<tr><td>Primary</td><td>sequence of amino acids (peptide bonds)</td></tr>
<tr><td>Secondary</td><td>α-helix and β-pleated sheet: hydrogen bonds between C=O and N–H of the backbone</td></tr>
<tr><td>Tertiary</td><td>3D folding: side-chain interactions (disulfide bridges, ionic, hydrogen bonds, hydrophobic, London)</td></tr>
<tr><td>Quaternary</td><td>several polypeptide chains together (haemoglobin: 4)</td></tr></tbody></table>
<p><b>Denaturing</b> (heat, pH change, heavy metal ions) breaks tertiary and secondary structure but not peptide bonds.</p></div>
<div class="cs-box"><h3>Separating amino acids</h3><ul>
<li><b>Paper / thin-layer chromatography:</b> compare R<sub>f</sub> values; develop with ninhydrin (purple spots).</li>
<li><b>Electrophoresis:</b> at a buffer pH, positive forms move to the cathode, negative to the anode; at pI, no movement.</li></ul></div>
<div class="cs-box"><h3>Carbohydrates</h3>
<p><b>Glucose</b> C₆H₁₂O₆: an aldohexose; in water mostly a six-membered ring. <b>α</b>: OH on C1 below the ring (opposite side to CH₂OH); <b>β</b>: OH on C1 above. <b>Fructose</b>: a ketohexose (five-membered ring).</p>
<table class="cs-t"><thead><tr><th>Sugar</th><th>Made of</th><th>Link</th></tr></thead><tbody>
<tr><td>Maltose</td><td>glucose + glucose</td><td>α(1→4)</td></tr>
<tr><td>Lactose</td><td>galactose + glucose</td><td>β(1→4)</td></tr>
<tr><td>Sucrose</td><td>glucose + fructose</td><td>α1→β2 (non-reducing)</td></tr>
<tr><td>Starch (amylose)</td><td>α-glucose</td><td>α(1→4), helical</td></tr>
<tr><td>Amylopectin, glycogen</td><td>α-glucose</td><td>α(1→4) + α(1→6) branches</td></tr>
<tr><td>Cellulose</td><td>β-glucose</td><td>β(1→4), straight chains, H-bonded fibres</td></tr></tbody></table>
<p><b>Reducing sugars</b> (free C1 aldehyde in equilibrium) give a positive Benedict's or Fehling's test: glucose, maltose, lactose, but not sucrose. Iodine turns starch blue-black.</p></div>
`,`
<div class="cs-box"><h3>Lipids</h3>
<p><b>Triglyceride:</b> glycerol (propane-1,2,3-triol) + 3 fatty acids, joined by ester links.</p>
<ul><li><b>Saturated</b> (no C=C): straight chains pack closely; solid fats (animal).</li>
<li><b>Unsaturated</b> (C=C, usually cis): kinked chains; liquid oils (plant). <b>Iodine number</b> measures C=C content: grams of I₂ that add to 100 g of fat.</li>
<li><b>Hydrogenation</b> (H₂, Ni) hardens oils into margarine; partial hydrogenation can make trans fats.</li>
<li><b>Saponification:</b> fat + NaOH → glycerol + sodium salts of fatty acids (soap).</li></ul>
<p><b>Phospholipids</b> have two fatty acids and a phosphate head: hydrophilic head, hydrophobic tails, so they form bilayers (cell membranes). <b>Steroids</b> (cholesterol) have four fused rings.</p></div>
<div class="cs-box"><h3>Nucleic acids</h3>
<p><b>Nucleotide</b> = phosphate + pentose sugar + nitrogenous base. Nucleotides join by phosphodiester bonds (sugar 3′-OH to the next phosphate on 5′), giving a sugar–phosphate backbone.</p>
<table class="cs-t"><thead><tr><th></th><th>DNA</th><th>RNA</th></tr></thead><tbody>
<tr><td>Sugar</td><td>deoxyribose (no 2′-OH)</td><td>ribose</td></tr>
<tr><td>Bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
<tr><td>Structure</td><td>double helix, antiparallel strands</td><td>usually single strand</td></tr></tbody></table>
<p><b>Base pairing:</b> A=T (2 hydrogen bonds), G≡C (3 hydrogen bonds), so GC-rich DNA melts at a higher temperature. A and G are purines (two rings); C, T, U are pyrimidines (one ring).</p>
<p>The negative phosphate groups make DNA move to the anode in gel electrophoresis; smaller fragments move faster.</p></div>
<div class="cs-box"><h3>Enzymes</h3><ul>
<li>Protein catalysts with an <b>active site</b> complementary to the substrate (induced fit).</li>
<li>Lower the activation energy; don't change ΔH or the equilibrium position.</li>
<li><b>Optimum temperature and pH</b>; too hot or the wrong pH denatures the active site.</li>
<li>Stereospecific: usually act on one enantiomer only.</li></ul>
<p><b>Michaelis–Menten:</b> v = V<sub>max</sub>[S] ÷ (K<sub>m</sub> + [S]). K<sub>m</sub> = [S] at ½V<sub>max</sub>; small K<sub>m</sub> means high affinity.</p>
<table class="cs-t"><thead><tr><th>Inhibitor</th><th>Binds</th><th>V<sub>max</sub></th><th>K<sub>m</sub></th></tr></thead><tbody>
<tr><td>Competitive</td><td>active site; overcome by more substrate</td><td>same</td><td>increases</td></tr>
<tr><td>Non-competitive</td><td>elsewhere (allosteric site), changes shape</td><td>decreases</td><td>same</td></tr></tbody></table></div>
<div class="cs-box"><h3>Energy in cells</h3><p><b>ATP</b> → ADP + Pᵢ releases energy (ΔG ≈ −30 kJ mol⁻¹) used to drive reactions. <b>Respiration:</b> C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (ΔH ≈ −2800 kJ mol⁻¹). <b>Photosynthesis</b> is the reverse, powered by light.</p></div>
<div class="cs-box"><h3>Metal ions in biology</h3>
<table class="cs-t"><tbody>
<tr><td>Fe²⁺ in haem</td><td>carries O₂ in haemoglobin; CO binds more strongly (poisoning)</td></tr>
<tr><td>Mg²⁺</td><td>centre of chlorophyll; with ATP</td></tr>
<tr><td>Zn²⁺</td><td>in many enzymes (carbonic anhydrase)</td></tr>
<tr><td>Na⁺/K⁺</td><td>nerve impulses (ion pumps)</td></tr>
<tr><td>Pt (cisplatin)</td><td>binds guanine in DNA: an anticancer drug</td></tr></tbody></table></div>
<div class="cs-box"><h3>Buffers in the body</h3><p>Blood pH is kept at 7.35–7.45 mainly by H₂CO₃ ⇌ H⁺ + HCO₃⁻ (with CO₂ breathed out). Amino acids and proteins also buffer, because they have both acidic and basic groups.</p></div>
`]}
);

// ---------- Two data sheets: physical chemistry data, inorganic tests and trends. Two pages each ----------
window.BL_SHEETS.push(
{id:'physdata',title:'Physical chemistry: equations and data',sub:'Every symbol and unit, constants, conversions and data-booklet values',tags:'A Level · STPM · IB · AP',
pages:[`
<div class="cs-box"><h3>Amount of substance and gases</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>n = m ÷ M</td><td>n mol; m g; M g mol⁻¹</td></tr>
<tr><td>c = n ÷ V</td><td>c mol dm⁻³; V dm³ (cm³ ÷ 1000)</td></tr>
<tr><td>mass conc. = c × M</td><td>g dm⁻³</td></tr>
<tr><td>N = n × N<sub>A</sub></td><td>number of particles</td></tr>
<tr><td>pV = nRT</td><td>p Pa; V m³; T K; R = 8.314 J K⁻¹ mol⁻¹</td></tr>
<tr><td>M = mRT ÷ pV</td><td>molar mass from gas data</td></tr>
<tr><td>p₁V₁ ÷ T₁ = p₂V₂ ÷ T₂</td><td>fixed amount of gas; T in K</td></tr>
<tr><td>V = n × V<sub>m</sub></td><td>V<sub>m</sub> = 24.0 dm³ mol⁻¹ at RTP</td></tr>
<tr><td>p<sub>A</sub> = x<sub>A</sub> × p<sub>total</sub></td><td>mole fraction x<sub>A</sub> = n<sub>A</sub> ÷ n<sub>total</sub></td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Energetics</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>q = mcΔT</td><td>q J; m g of <i>solution</i>; c J g⁻¹ K⁻¹; ΔT K (same size as °C)</td></tr>
<tr><td>ΔH = −q ÷ (1000 n)</td><td>kJ mol⁻¹; n of the limiting reagent</td></tr>
<tr><td>ΔH<sub>r</sub> = ΣΔH<sub>f</sub>(prod) − ΣΔH<sub>f</sub>(react)</td><td>Hess</td></tr>
<tr><td>ΔH<sub>r</sub> = ΣΔH<sub>c</sub>(react) − ΣΔH<sub>c</sub>(prod)</td><td>Hess (order reversed)</td></tr>
<tr><td>ΔH = Σ(broken) − Σ(made)</td><td>bond enthalpies, gases only</td></tr>
</tbody></table>
<p><b>Born–Haber:</b> ΔH<sub>f</sub> = ΔH<sub>at</sub>(metal) + ΣIE + ΔH<sub>at</sub>(non-metal) + ΣEA + ΔH<sub>latt</sub>. For MgO use IE₁ + IE₂ and EA₁ + EA₂ (EA₂ is endothermic).</p>
<p><b>Solution:</b> ΔH<sub>sol</sub> = −ΔH<sub>latt</sub> + ΣΔH<sub>hyd</sub> (ΔH<sub>latt</sub> taken as formation, negative).</p></div>
<div class="cs-box"><h3>Entropy and free energy</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>ΔS = ΣS(prod) − ΣS(react)</td><td>J K⁻¹ mol⁻¹</td></tr>
<tr><td>ΔG = ΔH − TΔS</td><td>kJ mol⁻¹: divide ΔS by 1000 first</td></tr>
<tr><td>T = ΔH ÷ ΔS</td><td>temperature where ΔG = 0</td></tr>
<tr><td>ΔG° = −nFE°<sub>cell</sub></td><td>J mol⁻¹; n = mol e⁻ transferred</td></tr>
<tr><td>ΔG° = −RT ln K</td><td>J mol⁻¹; K = e<sup>−ΔG°/RT</sup></td></tr>
</tbody></table>
<p>ΔG° &lt; 0 ⟺ E°<sub>cell</sub> &gt; 0 ⟺ K &gt; 1.</p></div>
<div class="cs-box"><h3>Kinetics</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>rate = k[A]ᵐ[B]ⁿ</td><td>rate mol dm⁻³ s⁻¹</td></tr>
<tr><td>units of k</td><td>(mol dm⁻³)<sup>1−(m+n)</sup> s⁻¹</td></tr>
<tr><td>t½ = ln 2 ÷ k</td><td>first order; = 0.693 ÷ k</td></tr>
<tr><td>ln[A] = ln[A]₀ − kt</td><td>first order; [A] = [A]₀e<sup>−kt</sup></td></tr>
<tr><td>k = A e<sup>−Eₐ/RT</sup></td><td>Eₐ J mol⁻¹; T K; A same units as k</td></tr>
<tr><td>ln k = ln A − Eₐ ÷ RT</td><td>ln k vs 1/T: gradient −Eₐ/R</td></tr>
<tr><td>ln(k₂ ÷ k₁) = (Eₐ ÷ R)(1/T₁ − 1/T₂)</td><td>two temperatures</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Equilibria</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>K<sub>c</sub> = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ</td><td>equilibrium conc., mol dm⁻³</td></tr>
<tr><td>K<sub>p</sub> = p<sub>C</sub>ᶜp<sub>D</sub>ᵈ ÷ p<sub>A</sub>ᵃp<sub>B</sub>ᵇ</td><td>partial pressures (Pa, kPa or atm)</td></tr>
<tr><td>K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup></td><td>Δn = mol gas products − reactants</td></tr>
<tr><td>units of K<sub>c</sub></td><td>(mol dm⁻³)<sup>Δn</sup>; none if Δn = 0</td></tr>
<tr><td>K<sub>sp</sub> = s² (MX); 4s³ (MX₂)</td><td>s = solubility, mol dm⁻³</td></tr>
<tr><td>K<sub>pc</sub> = [X]<sub>org</sub> ÷ [X]<sub>aq</sub></td><td>partition coefficient</td></tr>
</tbody></table>
<p>Q &lt; K: net forward reaction. Q &gt; K: net backward. Only T changes K.</p></div>
<div class="cs-box"><h3>Acids and bases (298 K)</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>pH = −log₁₀[H⁺]</td><td>[H⁺] = 10<sup>−pH</sup></td></tr>
<tr><td>K<sub>w</sub> = [H⁺][OH⁻]</td><td>1.00 × 10⁻¹⁴ mol² dm⁻⁶; pK<sub>w</sub> = 14.00</td></tr>
<tr><td>strong acid: [H⁺] = c</td><td>monoprotic (HCl, HNO₃)</td></tr>
<tr><td>strong base: [H⁺] = K<sub>w</sub> ÷ [OH⁻]</td><td>or pH = 14 − pOH</td></tr>
<tr><td>K<sub>a</sub> = [H⁺][A⁻] ÷ [HA]</td><td>mol dm⁻³; pK<sub>a</sub> = −log K<sub>a</sub></td></tr>
<tr><td>weak acid: [H⁺] = √(K<sub>a</sub>c)</td><td>assumes [HA] ≈ c, [H⁺] = [A⁻]</td></tr>
<tr><td>K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub></td><td>conjugate pair: pK<sub>a</sub> + pK<sub>b</sub> = 14</td></tr>
<tr><td>pH = pK<sub>a</sub> + log([A⁻] ÷ [HA])</td><td>buffer; a mole ratio works too</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Electrochemistry</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></td><td>V; more positive − less positive</td></tr>
<tr><td>E = E° + (0.059 ÷ z) log([ox] ÷ [red])</td><td>Nernst, 298 K</td></tr>
<tr><td>E = E° − (RT ÷ zF) ln Q</td><td>general form; z = e⁻ transferred</td></tr>
<tr><td>Q = It</td><td>Q C; I A; t s</td></tr>
<tr><td>n(e⁻) = Q ÷ F</td><td>F = 96 485 C mol⁻¹ = N<sub>A</sub>e</td></tr>
<tr><td>m = (It ÷ zF) × M</td><td>mass deposited; z = charge on ion</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Light and solutions</h3>
<table class="cs-t cs-eq"><tbody>
<tr><td>E = hf = hc ÷ λ</td><td>J per photon (× N<sub>A</sub> per mole); λ m</td></tr>
<tr><td>A = εcl = log₁₀(I₀ ÷ I)</td><td>ε dm³ mol⁻¹ cm⁻¹; c mol dm⁻³; l cm; A no unit</td></tr>
<tr><td>ΔT<sub>b</sub> = iK<sub>b</sub>b; ΔT<sub>f</sub> = iK<sub>f</sub>b</td><td>b = molality, mol kg⁻¹ of solvent</td></tr>
<tr><td>Π = icRT</td><td>osmotic pressure; c in mol m⁻³ for Pa</td></tr>
<tr><td>p = x<sub>solvent</sub> × p°</td><td>Raoult's law (vapour pressure)</td></tr>
</tbody></table>
<p>Water: K<sub>b</sub> = 0.512, K<sub>f</sub> = 1.86 K kg mol⁻¹. van 't Hoff factor i: glucose 1, NaCl ≈ 2, CaCl₂ ≈ 3.</p></div>
`,`
<div class="cs-box"><h3>Constants</h3>
<table class="cs-t"><tbody>
<tr><td>N<sub>A</sub> (L)</td><td>6.022 × 10²³ mol⁻¹ (Avogadro)</td></tr>
<tr><td>R</td><td>8.314 J K⁻¹ mol⁻¹ (0.0821 dm³ atm K⁻¹ mol⁻¹)</td></tr>
<tr><td>F</td><td>96 485 C mol⁻¹ (9.65 × 10⁴)</td></tr>
<tr><td>e</td><td>1.602 × 10⁻¹⁹ C</td></tr>
<tr><td>h</td><td>6.626 × 10⁻³⁴ J s</td></tr>
<tr><td>c</td><td>3.00 × 10⁸ m s⁻¹</td></tr>
<tr><td>K<sub>w</sub></td><td>1.00 × 10⁻¹⁴ mol² dm⁻⁶ (298 K)</td></tr>
<tr><td>V<sub>m</sub></td><td>24.0 dm³ mol⁻¹ at RTP (≈ 20 °C, 101 kPa)</td></tr>
<tr><td></td><td>22.4 dm³ mol⁻¹ at STP (273 K, 101 kPa)</td></tr>
<tr><td>c(water)</td><td>4.18 J g⁻¹ K⁻¹; density 1.00 g cm⁻³</td></tr>
<tr><td>standard (°)</td><td>298 K, 100 kPa, 1.00 mol dm⁻³</td></tr>
</tbody></table>
<p>IB uses V<sub>m</sub> = 22.7 dm³ mol⁻¹ at 273 K and 100 kPa.</p></div>
<div class="cs-box"><h3>Unit conversions</h3>
<table class="cs-t"><tbody>
<tr><td>cm³ → dm³ → m³</td><td>÷ 1000 at each step; 1 dm³ = 1 L</td></tr>
<tr><td>kPa → Pa</td><td>× 1000; 1 atm = 101.3 kPa; 1 bar = 100 kPa</td></tr>
<tr><td>°C → K</td><td>+ 273 (exactly 273.15)</td></tr>
<tr><td>kJ → J</td><td>× 1000; J K⁻¹ → kJ K⁻¹: ÷ 1000</td></tr>
<tr><td>g → kg; t → g</td><td>÷ 1000; × 10⁶</td></tr>
<tr><td>mol dm⁻³</td><td>× 1000 → mol m⁻³</td></tr>
<tr><td>nm → m; min → s</td><td>× 10⁻⁹; × 60</td></tr>
</tbody></table>
<p>kPa × dm³ = J, so pV = nRT also works with kPa and dm³.</p></div>
<div class="cs-box"><h3>Standard electrode potentials, E° / V</h3>
<table class="cs-t"><tbody>
<tr><td>F₂ + 2e⁻ ⇌ 2F⁻</td><td>+2.87</td></tr>
<tr><td>MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O</td><td>+1.51</td></tr>
<tr><td>Cl₂ + 2e⁻ ⇌ 2Cl⁻</td><td>+1.36</td></tr>
<tr><td>Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O</td><td>+1.33</td></tr>
<tr><td>O₂ + 4H⁺ + 4e⁻ ⇌ 2H₂O</td><td>+1.23</td></tr>
<tr><td>Br₂ + 2e⁻ ⇌ 2Br⁻</td><td>+1.07</td></tr>
<tr><td>Ag⁺ + e⁻ ⇌ Ag</td><td>+0.80</td></tr>
<tr><td>Fe³⁺ + e⁻ ⇌ Fe²⁺</td><td>+0.77</td></tr>
<tr><td>I₂ + 2e⁻ ⇌ 2I⁻</td><td>+0.54</td></tr>
<tr><td>Cu²⁺ + 2e⁻ ⇌ Cu</td><td>+0.34</td></tr>
<tr><td>2H⁺ + 2e⁻ ⇌ H₂</td><td>0.00</td></tr>
<tr><td>Pb²⁺ + 2e⁻ ⇌ Pb</td><td>−0.13</td></tr>
<tr><td>Fe²⁺ + 2e⁻ ⇌ Fe</td><td>−0.44</td></tr>
<tr><td>Zn²⁺ + 2e⁻ ⇌ Zn</td><td>−0.76</td></tr>
<tr><td>Al³⁺ + 3e⁻ ⇌ Al</td><td>−1.66</td></tr>
<tr><td>Mg²⁺ + 2e⁻ ⇌ Mg</td><td>−2.37</td></tr>
<tr><td>Na⁺ + e⁻ ⇌ Na</td><td>−2.71</td></tr>
<tr><td>Li⁺ + e⁻ ⇌ Li</td><td>−3.04</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>pK<sub>a</sub> values (298 K)</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>CCl₃COOH 0.66</td><td>HSO₄⁻ 1.99</td></tr>
<tr><td>H₃PO₄ 2.15</td><td>CH₂ClCOOH 2.87</td></tr>
<tr><td>HF 3.20</td><td>HCOOH 3.75</td></tr>
<tr><td>C₆H₅COOH 4.20</td><td>CH₃COOH 4.76</td></tr>
<tr><td>H₂CO₃ 6.35</td><td>HCN 9.21</td></tr>
<tr><td>NH₄⁺ 9.25</td><td>C₆H₅OH 9.99</td></tr>
</tbody></table>
<p>Lower pK<sub>a</sub> = stronger acid. HCl, HNO₃ are fully dissociated.</p></div>
<div class="cs-box"><h3>Standard entropies, S° / J K⁻¹ mol⁻¹</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>C(diamond) 2.4</td><td>C(graphite) 5.7</td><td>Mg(s) 32.7</td></tr>
<tr><td>CaO(s) 38.1</td><td>NaCl(s) 72.1</td><td>CaCO₃(s) 91.7</td></tr>
<tr><td>H₂O(l) 70.0</td><td>H₂(g) 130.7</td><td>CH₄(g) 186.3</td></tr>
<tr><td>H₂O(g) 188.8</td><td>N₂(g) 191.6</td><td>NH₃(g) 192.8</td></tr>
<tr><td>O₂(g) 205.2</td><td>CO₂(g) 213.8</td><td>Cl₂(g) 223.1</td></tr>
</tbody></table>
<p>Elements have S° &gt; 0 even though their ΔH<sub>f</sub> = 0.</p></div>
<div class="cs-box"><h3>Mean bond enthalpies / kJ mol⁻¹</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>H–H 436</td><td>C–H 413</td><td>C–C 347</td><td>C=C 612</td></tr>
<tr><td>C≡C 838</td><td>C–O 358</td><td>C=O 740*</td><td>O–H 463</td></tr>
<tr><td>O=O 498</td><td>N≡N 945</td><td>N–H 391</td><td>C–Cl 338</td></tr>
<tr><td>Cl–Cl 242</td><td>Br–Br 193</td><td>I–I 151</td><td>H–Cl 431</td></tr>
</tbody></table>
<p>*805 in CO₂. Booklets differ slightly: use yours.</p></div>
<div class="cs-box"><h3>Enthalpy data / kJ mol⁻¹</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>ΔH<sub>f</sub> H₂O(l) −286</td><td>H₂O(g) −242</td><td>CO₂(g) −394</td></tr>
<tr><td>CO(g) −111</td><td>CH₄(g) −75</td><td>NH₃(g) −46</td></tr>
<tr><td>NaCl(s) −411</td><td>CaO(s) −635</td><td>CaCO₃(s) −1207</td></tr>
<tr><td>ΔH<sub>c</sub> H₂ −286</td><td>CH₄ −890</td><td>C₂H₅OH −1367</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Born–Haber in numbers: NaCl</h3>
<p>ΔH<sub>at</sub>(Na) +107, IE₁ +496, ΔH<sub>at</sub>(Cl) +122, EA₁ −349, ΔH<sub>f</sub> −411, so ΔH<sub>latt</sub> = −411 − (107 + 496 + 122 − 349) = <b>−787 kJ mol⁻¹</b>.</p></div>
<div class="cs-box"><h3>Common slips</h3><ul>
<li>ΔS in J, ΔH in kJ: divide ΔS by 1000 before ΔG = ΔH − TΔS.</li>
<li>Arrhenius: Eₐ in J mol⁻¹, T in K.</li>
<li>pV = nRT: Pa with m³ (or kPa with dm³), never cm³.</li>
<li>q = mcΔT: m is the solution, not the solid added.</li>
<li>Don't multiply E° when you scale a half-equation.</li>
<li>K uses <i>equilibrium</i> values; no solids or pure liquids.</li>
<li>log₁₀ for pH; ln for half-life, Arrhenius and ΔG° = −RT ln K.</li></ul></div>
`]},
{id:'inorgtests',title:'Inorganic: colours, tests and trends',sub:'Precipitates, gases, flames, complex colours, period 3, groups 2 and 17',tags:'IGCSE · SPM · A Level · STPM · IB',
pages:[`
<div class="cs-box cs-wide"><h3>Cations: add NaOH(aq) or NH₃(aq) a few drops at a time, then in excess</h3>
<table class="cs-t"><thead><tr><th>Ion</th><th>NaOH(aq): few drops → excess</th><th>NH₃(aq): few drops → excess</th></tr></thead><tbody>
<tr><td>Al³⁺</td><td>white ppt Al(OH)₃ → dissolves, colourless [Al(OH)₄]⁻</td><td>white ppt → insoluble</td></tr>
<tr><td>Zn²⁺</td><td>white ppt Zn(OH)₂ → dissolves, [Zn(OH)₄]²⁻</td><td>white ppt → dissolves, [Zn(NH₃)₄]²⁺</td></tr>
<tr><td>Mg²⁺</td><td>white ppt Mg(OH)₂ → insoluble</td><td>white ppt → insoluble</td></tr>
<tr><td>Ca²⁺ / Ba²⁺</td><td>white ppt only if concentrated / no ppt (faint white at most)</td><td>no ppt</td></tr>
<tr><td>Cu²⁺</td><td>pale blue ppt Cu(OH)₂ → insoluble</td><td>pale blue ppt → dissolves, deep blue [Cu(NH₃)₄(H₂O)₂]²⁺</td></tr>
<tr><td>Fe²⁺</td><td>green ppt Fe(OH)₂, browns in air → insoluble</td><td>green ppt → insoluble</td></tr>
<tr><td>Fe³⁺</td><td>red-brown ppt Fe(OH)₃ → insoluble</td><td>red-brown ppt → insoluble</td></tr>
<tr><td>Cr³⁺</td><td>grey-green ppt Cr(OH)₃ → dissolves, dark green [Cr(OH)₆]³⁻</td><td>grey-green ppt → insoluble</td></tr>
<tr><td>Mn²⁺</td><td>off-white ppt, browns in air → insoluble</td><td>off-white ppt → insoluble</td></tr>
<tr><td>Ni²⁺</td><td>green ppt Ni(OH)₂ → insoluble</td><td>green ppt → dissolves, blue-violet [Ni(NH₃)₆]²⁺</td></tr>
<tr><td>Co²⁺</td><td>blue ppt, turns pink, browns in air → insoluble</td><td>blue-green ppt → dissolves, straw-brown [Co(NH₃)₆]²⁺</td></tr>
<tr><td>Ag⁺</td><td>brown ppt Ag₂O → insoluble</td><td>brown ppt → dissolves, colourless [Ag(NH₃)₂]⁺</td></tr>
<tr><td>NH₄⁺</td><td colspan="2">no ppt; warm with NaOH(aq): NH₃ given off, turns damp red litmus blue</td></tr>
</tbody></table>
<p>Amphoteric hydroxides (Al, Zn, Cr, Pb) dissolve in excess NaOH. Ammine complexes (Cu, Zn, Ni, Co, Ag) dissolve in excess NH₃.</p></div>
<div class="cs-box"><h3>Anions</h3>
<table class="cs-t"><tbody>
<tr><td>Cl⁻ Br⁻ I⁻</td><td>dilute HNO₃, then AgNO₃(aq): white / cream / yellow ppt. Then NH₃(aq): AgCl dissolves in dilute, AgBr in conc. only, AgI in neither.</td></tr>
<tr><td>SO₄²⁻</td><td>dilute HCl, then BaCl₂(aq): white BaSO₄, stays in acid</td></tr>
<tr><td>SO₃²⁻</td><td>dilute acid, warm: SO₂ turns acidified K₂Cr₂O₇ orange → green. With Ba²⁺: white ppt that dissolves in acid.</td></tr>
<tr><td>CO₃²⁻</td><td>dilute acid: fizzing; CO₂ turns limewater milky</td></tr>
<tr><td>NO₃⁻</td><td>NaOH(aq) + Al foil or Devarda's alloy, warm: NH₃ turns damp red litmus blue (rule out NH₄⁺ first)</td></tr>
</tbody></table>
<p><b>Why acidify?</b> To remove CO₃²⁻ and SO₃²⁻, which also give white ppts. Use HNO₃ before AgNO₃ (HCl adds Cl⁻); never H₂SO₄ before Ba²⁺.</p></div>
<div class="cs-box"><h3>Gases</h3>
<table class="cs-t"><tbody>
<tr><td>H₂</td><td>lighted splint: squeaky pop</td></tr>
<tr><td>O₂</td><td>relights a glowing splint</td></tr>
<tr><td>CO₂</td><td>limewater milky (CaCO₃); clears in excess CO₂</td></tr>
<tr><td>NH₃</td><td>pungent; damp red litmus → blue; white smoke with HCl</td></tr>
<tr><td>Cl₂</td><td>green-yellow; damp blue litmus → red → white (bleached); starch–iodide paper → blue-black</td></tr>
<tr><td>HCl</td><td>steamy fumes; damp blue litmus → red</td></tr>
<tr><td>SO₂</td><td>choking; acidified K₂Cr₂O₇ orange → green</td></tr>
<tr><td>NO₂</td><td>brown; damp blue litmus → red</td></tr>
<tr><td>H₂S</td><td>bad eggs; lead(II) ethanoate paper → black</td></tr>
<tr><td>H₂O</td><td>anhydrous CuSO₄ white → blue; cobalt chloride paper blue → pink</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Flame colours</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>Li⁺ crimson</td><td>Na⁺ yellow-orange</td><td>K⁺ lilac</td></tr>
<tr><td>Rb⁺ red-violet</td><td>Cs⁺ blue-violet</td><td>Cu²⁺ blue-green</td></tr>
<tr><td>Ca²⁺ brick-red</td><td>Sr²⁺ crimson-red</td><td>Ba²⁺ apple-green</td></tr>
</tbody></table>
<p>Nichrome wire cleaned in conc. HCl, blue flame. Excited electrons fall back, emitting set wavelengths. View K through cobalt glass (Na masks it). Mg²⁺: no colour.</p></div>
<div class="cs-box"><h3>Transition metal colours</h3>
<table class="cs-t"><tbody>
<tr><td>[Cu(H₂O)₆]²⁺</td><td>pale blue</td></tr>
<tr><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>deep blue (excess NH₃)</td></tr>
<tr><td>[CuCl₄]²⁻</td><td>yellow-green (conc. HCl)</td></tr>
<tr><td>[Co(H₂O)₆]²⁺ / [CoCl₄]²⁻</td><td>pink / blue (conc. HCl)</td></tr>
<tr><td>[Fe(H₂O)₆]²⁺</td><td>pale green</td></tr>
<tr><td>[Fe(H₂O)₆]³⁺</td><td>yellow-brown (violet when pure)</td></tr>
<tr><td>Fe³⁺ + SCN⁻</td><td>blood-red [Fe(SCN)(H₂O)₅]²⁺</td></tr>
<tr><td>[Cr(H₂O)₆]³⁺</td><td>violet; usually green in solution</td></tr>
<tr><td>Cr₂O₇²⁻ / CrO₄²⁻</td><td>orange (acid) / yellow (alkali)</td></tr>
<tr><td>MnO₄⁻ / Mn²⁺</td><td>purple / very pale pink</td></tr>
<tr><td>[Ni(H₂O)₆]²⁺</td><td>green</td></tr>
<tr><td>V(+5, +4, +3, +2)</td><td>yellow, blue, green, violet</td></tr>
</tbody></table>
<p>Colourless: Sc³⁺, Ti⁴⁺ (d⁰); Cu⁺, Zn²⁺ (d¹⁰).</p></div>
`,`
<div class="cs-box cs-wide"><h3>Period 3 at a glance</h3>
<table class="cs-t"><thead><tr><th></th><th>Na</th><th>Mg</th><th>Al</th><th>Si</th><th>P</th><th>S</th><th>Cl</th><th>Ar</th></tr></thead><tbody>
<tr><td>Structure</td><td colspan="3">giant metallic (1, 2, 3 delocalised e⁻)</td><td>giant covalent</td><td>P₄</td><td>S₈</td><td>Cl₂</td><td>atoms</td></tr>
<tr><td>m.p. / °C</td><td>98</td><td>650</td><td>660</td><td>1414</td><td>44</td><td>115</td><td>−101</td><td>−189</td></tr>
<tr><td>Burns in O₂</td><td>yellow flame</td><td>white flame</td><td>as powder</td><td>strong heat</td><td>white smoke</td><td>blue flame</td><td colspan="2">–</td></tr>
<tr><td>Oxide</td><td>Na₂O</td><td>MgO</td><td>Al₂O₃</td><td>SiO₂</td><td>P₄O₁₀</td><td>SO₂, SO₃</td><td>Cl₂O₇</td><td>–</td></tr>
<tr><td>Bonding</td><td colspan="2">ionic</td><td>ionic / covalent</td><td>giant covalent</td><td colspan="3">simple molecular</td><td>–</td></tr>
<tr><td>+ water</td><td>NaOH, pH 14</td><td>pH ≈ 9</td><td>insoluble</td><td>insoluble</td><td>H₃PO₄, pH ≈ 1</td><td>pH ≈ 2 / 1</td><td>pH ≈ 1</td><td>–</td></tr>
<tr><td>Nature</td><td colspan="2">basic</td><td>amphoteric</td><td colspan="4">acidic</td><td>–</td></tr>
<tr><td>Chloride</td><td>NaCl</td><td>MgCl₂</td><td>Al₂Cl₆</td><td>SiCl₄</td><td>PCl₅</td><td colspan="3"></td></tr>
<tr><td>Bonding</td><td colspan="2">ionic</td><td colspan="3">covalent</td><td colspan="3"></td></tr>
<tr><td>+ water</td><td>pH 7</td><td>pH ≈ 6.5</td><td>pH ≈ 3</td><td>pH ≈ 1</td><td>pH ≈ 1</td><td colspan="3"></td></tr>
</tbody></table>
<p>Max. oxidation number rises +1 to +7. Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]; SiO₂ + 2NaOH → Na₂SiO₃ + H₂O (hot, conc.); SiCl₄ + 2H₂O → SiO₂ + 4HCl; PCl₅ + 4H₂O → H₃PO₄ + 5HCl.</p></div>
<div class="cs-box"><h3>Group 2 (Mg → Ba)</h3>
<table class="cs-t cs-c"><thead><tr><th></th><th>Mg</th><th>Ca</th><th>Sr</th><th>Ba</th></tr></thead><tbody>
<tr><td>1st IE / kJ mol⁻¹</td><td>738</td><td>590</td><td>550</td><td>503</td></tr>
<tr><td>M²⁺ radius / pm</td><td>72</td><td>100</td><td>118</td><td>135</td></tr>
</tbody></table><ul>
<li><b>Atomic radius</b> up; <b>IE</b> down (more shells, more shielding).</li>
<li><b>Reactivity with water</b> up: M + 2H₂O → M(OH)₂ + H₂. Mg is very slow with cold water but burns in steam → MgO + H₂.</li>
<li><b>Hydroxides</b> more soluble (more alkaline solutions); <b>sulfates</b> less soluble (BaSO₄ insoluble).</li>
<li><b>Carbonates, nitrates</b> more stable to heat: larger M²⁺ polarises the anion less. MCO₃ → MO + CO₂; 2M(NO₃)₂ → 2MO + 4NO₂ + O₂.</li>
<li><b>Uses:</b> Mg(OH)₂ antacid; Ca(OH)₂ for acidic soil; CaO / CaCO₃ remove SO₂ from flue gas; BaSO₄ barium meal.</li></ul></div>
<div class="cs-box"><h3>Group 2 equations</h3>
<table class="cs-t"><tbody>
<tr><td>with O₂</td><td>2M + O₂ → 2MO (Mg: white flame)</td></tr>
<tr><td>oxide + water</td><td>MO + H₂O → M(OH)₂ (CaO: slaked lime, exothermic)</td></tr>
<tr><td>oxide + acid</td><td>MO + 2HCl → MCl₂ + H₂O</td></tr>
<tr><td>carbonate + acid</td><td>MCO₃ + 2HCl → MCl₂ + H₂O + CO₂</td></tr>
<tr><td>with H₂SO₄</td><td>Ca, Sr, Ba soon stop: insoluble MSO₄ coats the solid</td></tr>
<tr><td>limewater</td><td>Ca(OH)₂ + CO₂ → CaCO₃ + H₂O</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Group 17 (F → I)</h3>
<table class="cs-t cs-c"><thead><tr><th></th><th>F₂</th><th>Cl₂</th><th>Br₂</th><th>I₂</th></tr></thead><tbody>
<tr><td>Room temp</td><td>pale yellow gas</td><td>green-yellow gas</td><td>red-brown liquid</td><td>grey-black solid</td></tr>
<tr><td>b.p. / °C</td><td>−188</td><td>−34</td><td>59</td><td>184</td></tr>
<tr><td>X–X / kJ mol⁻¹</td><td>158</td><td>242</td><td>193</td><td>151</td></tr>
<tr><td>E° / V</td><td>+2.87</td><td>+1.36</td><td>+1.07</td><td>+0.54</td></tr>
</tbody></table><ul>
<li>Volatility falls (stronger London forces). F–F is weak: lone pairs repel in a short bond.</li>
<li><b>Oxidising power</b> falls; <b>halide reducing power</b> rises. Cl₂ displaces Br⁻ and I⁻; Br₂ displaces I⁻ only.</li>
<li><b>H–X</b> less stable: H–Cl 431, H–Br 366, H–I 299 kJ mol⁻¹; a hot rod splits HI (violet I₂).</li></ul></div>
<div class="cs-box"><h3>Halides with conc. H₂SO₄</h3>
<table class="cs-t"><tbody>
<tr><td>NaCl</td><td>NaCl + H₂SO₄ → NaHSO₄ + HCl: steamy fumes only</td></tr>
<tr><td>NaBr</td><td>HBr, then 2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O: orange-brown fumes (S +6 → +4)</td></tr>
<tr><td>NaI</td><td>HI, then I₂ with SO₂ (+4), S (0, yellow) and H₂S (−2, bad eggs): 8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O</td></tr>
</tbody></table></div>
<div class="cs-box"><h3>Silver halides</h3>
<table class="cs-t cs-c"><tbody>
<tr><td>AgCl white</td><td>AgBr cream</td><td>AgI yellow</td></tr>
<tr><td>K<sub>sp</sub> 1.8 × 10⁻¹⁰</td><td>5.4 × 10⁻¹³</td><td>8.5 × 10⁻¹⁷</td></tr>
</tbody></table>
<p>AgF is soluble. NH₃ forms [Ag(NH₃)₂]⁺, lowering [Ag⁺]; only AgCl dissolves easily. All darken in light: 2AgX → 2Ag + X₂.</p></div>
`]}
);
// Every original sheet gets its second page.
window.BL_SHEETS.forEach(function (s) { if (!s.pages) s.pages = [s.body, window.BL_SHEETS_P2[s.id]].filter(Boolean); });
