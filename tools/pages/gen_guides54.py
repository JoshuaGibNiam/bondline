"""Builds the 14 guides added in version 54, then links them from /guides/, the sitemap and the guides they relate to.
Safe to run again. Every count or number that can be worked out is checked with an assert before anything is written."""
import json, math, re, os
from rdkit import Chem
from rdkit.Chem.rdMolDescriptors import CalcMolFormula
from blsite import guide_page, mol_svg, E, ROOT

DATE, SHOWN = "2026-12-24", "24 December 2026"
near = lambda a, b, tol: abs(a - b) <= tol


def fig(smi, cap, hl=None, w=230, h=170, color=(1.0, 0.35, 0.24)):
    at = None
    if hl:
        m = Chem.MolFromSmiles(smi); at = list(m.GetSubstructMatch(Chem.MolFromSmarts(hl))); assert at, (smi, hl)
    return f'<figure class="mol"><div class="sv">{mol_svg(smi, w, h, hl=at, hl_color=color, label=re.sub("<[^>]*>", "", cap))}</div><figcaption>{cap}</figcaption></figure>'


figs = lambda *f: '<div class="figs sm">' + ''.join(f) + '</div>'
T = lambda head, rows: (f'<div class="tbl" tabindex="0" role="region" aria-label="Table: {re.sub("<[^>]*>", "", str(head[0]))}">' if len(head) > 3 else '<div class="tbl">') + '<table><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>'
ex = lambda title, *p: f'<div class="ex"><p><b>Worked example: {title}</b></p>' + ''.join(f'<p>{x}</p>' for x in p) + '</div>'
tryit = lambda *qa: '<h2>Try these</h2><div class="faq">' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in qa) + '</div>'
ul = lambda *x: '<ul>' + ''.join(f'<li>{i}</li>' for i in x) + '</ul>'
F = lambda s: CalcMolFormula(Chem.MolFromSmiles(s))
sub = lambda f: re.sub(r'(\d+)', r'<sub>\1</sub>', f)


def sigma_pi(smi):
    m = Chem.AddHs(Chem.MolFromSmiles(smi)); Chem.Kekulize(m, clearAromaticFlags=True)
    o = [int(b.GetBondTypeAsDouble()) for b in m.GetBonds()]
    return len(o), sum(o) - len(o)


def dou(smi):
    m = Chem.AddHs(Chem.MolFromSmiles(smi)); n = {}
    for a in m.GetAtoms(): n[a.GetSymbol()] = n.get(a.GetSymbol(), 0) + 1
    d = (2 * n.get('C', 0) + 2 + n.get('N', 0) - n.get('H', 0) - sum(n.get(x, 0) for x in ('F', 'Cl', 'Br', 'I'))) / 2
    assert d == m.GetRingInfo().NumRings() + sigma_pi(smi)[1]
    return int(d)


G = []
def guide(slug, title, desc, h1, lede, about, meta, topic, card, body, unit, tool, rel):
    assert len(title) <= 60 and 110 <= len(desc) <= 158, (slug, len(title), len(desc))
    G.append(dict(slug=slug, title=title, desc=desc, h1=h1, lede=lede, about=about, meta=meta, topic=topic, card=card, body=body, unit=unit, tool=tool, rel=rel))


# ------------------------------------------------------------------ 1H NMR
assert F('CCOC(C)=O') == 'C4H8O2' and F('CCC=O') == 'C3H6O'
guide('1h-nmr-chemical-shifts', '1H NMR Chemical Shift Table and How to Use It',
 'A clear proton NMR chemical shift table in ppm, why each group appears where it does, and how to read a spectrum step by step with worked examples.',
 '¹H NMR chemical shifts', 'The shift tells you what a hydrogen is next to. Learn five regions and you can place almost any peak.',
 'Organic chemistry', 'Spectroscopy · Cambridge 9701 topic 37 · STPM Semester 3', 'Spectroscopy',
 ('¹H NMR chemical shift table', 'Where each type of hydrogen appears in ppm, and how to read a spectrum.'),
 '<h2>¹H NMR chemical shift table</h2><p>Shifts are in ppm (δ) relative to TMS, which is set at 0.</p>' +
 T(['Type of hydrogen', 'Example', 'Shift, ppm'], [
  ['Alkane', 'R–CH<sub>3</sub>, R–CH<sub>2</sub>–R', '0.9–1.7'], ['On an alkyne', 'C≡C–H', '1.8–3.1'], ['Next to C=O', 'CH<sub>3</sub>–C=O', '2.2–3.0'],
  ['Next to a benzene ring', 'CH<sub>3</sub>–C<sub>6</sub>H<sub>5</sub>', '2.3–3.0'], ['Next to an electronegative atom', 'CH<sub>3</sub>–O, CH<sub>2</sub>–Cl', '3.2–4.0'],
  ['On an alkene', 'C=C–H', '4.5–6.0'], ['On a benzene ring', 'C<sub>6</sub>H<sub>5</sub>–H', '6.0–9.0'], ['Aldehyde', 'R–CHO', '9.3–10.5'], ['Carboxylic acid', 'R–COOH', '9.0–13.0'],
  ['Alcohol', 'R–OH', '0.5–6.0'], ['Phenol', 'C<sub>6</sub>H<sub>5</sub>–OH', '4.5–7.0'], ['Amine', 'R–NH<sub>2</sub>', '1.0–5.0'], ['Amide', 'R–CONH–R', '5.0–12.0']]) +
 '<p>These are typical ranges. Real peaks can fall slightly outside them, and your exam’s data booklet may give slightly different numbers, so use that one in the exam.</p>'
 '<h2>Why the shift changes</h2><p>Electrons around a hydrogen shield it from the magnet. Take electron density away and the hydrogen is <b>deshielded</b>, so its peak moves to a higher ppm (to the left).</p>' +
 ul('<b>Electronegative atoms</b> pull electrons away. The closer they are, the bigger the effect.', '<b>Pi bonds</b> have circulating electrons that add to the field at C=C–H, benzene and aldehyde hydrogens. That is why they appear so far left.', '<b>Hydrogen bonding</b> moves O–H and N–H peaks around, so their shifts depend on concentration and solvent.') +
 '<h2>How to read a spectrum</h2><ol class="steps"><li><b>Count the peaks.</b> That is the number of hydrogen environments.</li><li><b>Read the shifts</b> to see what each environment is next to.</li><li><b>Use the areas</b> (integration) for the ratio of hydrogens.</li><li><b>Use the splitting.</b> A peak split into n + 1 lines has n hydrogens on the neighbouring carbons.</li><li><b>Build the molecule</b>, then check that every peak fits.</li></ol>' +
 ex('C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>', 'A compound shows a triplet at 1.3 ppm (3H), a singlet at 2.0 ppm (3H) and a quartet at 4.1 ppm (2H).', '<b>Triplet and quartet, 3H and 2H:</b> an ethyl group, CH<sub>3</sub>CH<sub>2</sub>–.', '<b>4.1 ppm:</b> that CH<sub>2</sub> is bonded to oxygen. Ester O–CH<sub>2</sub> peaks sit just above the usual 3.2–4.0 range.', '<b>Singlet at 2.0 ppm:</b> a CH<sub>3</sub> next to C=O, with no neighbouring hydrogens.', '<b>Answer:</b> ethyl ethanoate, CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub>.') +
 figs(fig('CCOC(C)=O', 'Ethyl ethanoate: the O–CH<sub>2</sub> gives the quartet at 4.1 ppm', '[CH2]O'), fig('CCC=O', 'Propanal: the CHO hydrogen appears near 9.8 ppm', '[CH]=O')) +
 '<h2>Finding O–H and N–H with D<sub>2</sub>O</h2><p>Shake the sample with D<sub>2</sub>O and run the spectrum again. O–H and N–H hydrogens swap with deuterium, which doesn’t show in a ¹H spectrum, so their peaks disappear.</p>'
 '<h2>Common mistakes</h2>' + ul('Reading the area as the number of hydrogens. It is a ratio, so 3:2 could be 6H and 4H.', 'Counting equivalent hydrogens twice. All six in propanone are the same, so it gives one peak.', 'Expecting O–H to split. In most spectra it is a singlet and doesn’t split its neighbours.') +
 tryit(('How many peaks does propan-2-ol give?', 'Three: the six CH<sub>3</sub> hydrogens (doublet), the CH (septet) and the OH (singlet).'), ('A compound has one singlet at 2.1 ppm and formula C<sub>3</sub>H<sub>6</sub>O. What is it?', 'Propanone. All six hydrogens are equivalent and next to C=O.'), ('Which hydrogen in propanal is furthest left?', 'The aldehyde hydrogen, at about 9.8 ppm.')),
 ('cie', 'pu-spec'), ('/lab/nmr/', 'Virtual NMR spectrometer'), ['nmr-splitting-n-plus-1-rule', '13c-nmr-chemical-shifts', 'ir-spectroscopy-table', 'mass-spectrometry-fragmentation'])

# ------------------------------------------------------------------ nucleophiles
guide('nucleophiles-and-electrophiles', 'Nucleophile vs Electrophile: Examples and How to Tell',
 'What nucleophiles and electrophiles are, lists of common examples, how to spot them in a molecule, and how a nucleophile differs from a base.',
 'Nucleophiles and electrophiles', 'Nucleophiles give a pair of electrons and electrophiles take one. Most organic mechanisms are one attacking the other.',
 'Organic chemistry', 'Mechanisms · Cambridge 9701 topic 13 · STPM Semester 3', 'Mechanisms',
 ('Nucleophile vs electrophile', 'How to spot each one, with lists of common examples.'),
 '<h2>The definitions</h2>' + T(['Feature', 'Nucleophile', 'Electrophile'], [['Electrons', 'Donates an electron pair', 'Accepts an electron pair'], ['Look for', 'A lone pair, a negative charge or a pi bond', 'A positive charge, δ+ or an empty orbital'], ['Curly arrow', 'Starts here', 'Points here'], ['Also a', 'Lewis base', 'Lewis acid']]) +
 '<p>The names help: nucleophile means “nucleus loving” (attracted to positive) and electrophile means “electron loving”.</p><h2>Common nucleophiles</h2>' +
 T(['Nucleophile', 'Electrons it uses', 'Typical reaction'], [['OH⁻', 'Lone pair on O', 'Halogenoalkane → alcohol'], ['CN⁻', 'Lone pair on C', 'Adds one carbon to the chain'], ['NH<sub>3</sub> and amines', 'Lone pair on N', 'Halogenoalkane → amine'], ['H<sub>2</sub>O and alcohols', 'Lone pair on O', 'Slow hydrolysis, ester formation'], ['I⁻, Br⁻, Cl⁻', 'Lone pair on the halide', 'Substitution'], ['Alkenes and benzene', 'Pi electrons', 'Electrophilic addition or substitution'], ['Grignard reagents, RMgX', 'The C–Mg bond (C is δ−)', 'Addition to C=O']]) +
 '<h2>Common electrophiles</h2>' + T(['Electrophile', 'Why it accepts electrons'], [['H⁺ from HBr or H<sub>2</sub>SO<sub>4</sub>', 'H is δ+ or fully positive'], ['Br<sub>2</sub> near an alkene', 'The pi electrons polarise Br–Br, making one end δ+'], ['NO<sub>2</sub>⁺', 'Positive nitrogen; made from concentrated HNO<sub>3</sub> and H<sub>2</sub>SO<sub>4</sub>'], ['Carbon in C–Cl or C–Br', 'The halogen pulls electrons away'], ['Carbon in C=O', 'Oxygen pulls electrons away'], ['Carbocations', 'Only six electrons on the carbon'], ['AlCl<sub>3</sub>, BF<sub>3</sub>', 'An empty orbital on Al or B']]) +
 figs(fig('CCBr', 'Bromoethane: the C bonded to Br is electrophilic', '[CH2]'), fig('CC(C)=O', 'Propanone: the C=O carbon is electrophilic', '[CX3]=O'), fig('CCN', 'Ethylamine: the N lone pair is nucleophilic', '[NH2]')) +
 ex('spot them in CH<sub>3</sub>Br + CN⁻', '<b>CN⁻</b> has a negative charge and a lone pair on carbon, so it is the nucleophile.', '<b>The carbon in CH<sub>3</sub>Br</b> is δ+ because bromine is more electronegative, so it is the electrophile.', '<b>First arrow:</b> from the lone pair on C of CN⁻ to the carbon. <b>Second arrow:</b> from the C–Br bond to Br.', '<b>Products:</b> CH<sub>3</sub>CN and Br⁻.') +
 '<h2>Nucleophile or base?</h2><p>The same particle can be both. OH⁻ is acting as a <b>nucleophile</b> when it attacks a carbon, and as a <b>base</b> when it takes an H⁺. With halogenoalkanes, warm aqueous OH⁻ favours substitution (nucleophile), and hot ethanolic OH⁻ favours elimination (base). Bulky bases, such as <i>tert</i>-butoxide, can’t reach the carbon easily, so they mostly take a hydrogen.</p>'
 '<h2>What makes a stronger nucleophile</h2>' + ul('<b>A negative charge:</b> OH⁻ is stronger than H<sub>2</sub>O.', '<b>Lower electronegativity across a period:</b> NH<sub>3</sub> is stronger than H<sub>2</sub>O.', '<b>Going down a group</b> in water or alcohols: I⁻ is stronger than Br⁻, then Cl⁻, because small ions are held tightly by the solvent.', '<b>Less crowding</b> around the atom that attacks.') +
 tryit(('Is NH<sub>4</sub>⁺ a nucleophile?', 'No. Its nitrogen has no lone pair left, because all four pairs are in N–H bonds.'), ('In HBr + ethene, which is the electrophile?', 'HBr, at its δ+ hydrogen. Ethene’s pi electrons are the nucleophile.'), ('Why does CN⁻ attack a ketone at carbon and not oxygen?', 'The C=O carbon is δ+ because oxygen is more electronegative. The oxygen is δ−, which repels CN⁻.')),
 ('cie', 'pu-org'), ('/draw/', 'Draw a mechanism by hand'), ['how-to-draw-curly-arrows', 'sn1-sn2-e1-e2', 'types-of-organic-reactions', 'carbocation-stability', 'pka-table-organic-chemistry'])

# ------------------------------------------------------------------ carbocations
hyper = lambda smi: sum(n.GetTotalNumHs() for a in Chem.MolFromSmiles(smi).GetAtoms() if a.GetFormalCharge() == 1 for n in a.GetNeighbors())
assert [hyper(s) for s in ('C[C+](C)C', 'C[CH+]C', 'C[CH2+]', '[CH3+]')] == [9, 6, 3, 0]
guide('carbocation-stability', 'Carbocation Stability Order and Rearrangements',
 'Why tertiary carbocations are more stable than secondary and primary, where allylic and benzylic ones fit, and how hydride shifts change the product.',
 'Carbocation stability', 'More alkyl groups on the positive carbon make it more stable. That one idea explains Markovnikov, SN1 and most surprising products.',
 'Organic chemistry', 'Mechanisms · Cambridge 9701 topics 14 and 15 · STPM Semester 3', 'Mechanisms',
 ('Carbocation stability', 'The order, the reasons, and when a carbocation rearranges.'),
 '<h2>The order</h2><p class="cond">tertiary &gt; secondary &gt; primary &gt; methyl</p>' + figs(fig('C[C+](C)C', '<b>Tertiary</b>: three alkyl groups, most stable'), fig('C[CH+]C', '<b>Secondary</b>: two alkyl groups'), fig('C[CH2+]', '<b>Primary</b>: one alkyl group'), fig('[CH3+]', '<b>Methyl</b>: none, least stable', w=150)) +
 '<h2>Why alkyl groups help</h2>' + ul('<b>Inductive effect:</b> alkyl groups push electron density towards the positive carbon, which spreads out the charge. This is the explanation A Level mark schemes ask for.', '<b>Hyperconjugation:</b> electrons in neighbouring C–H bonds overlap with the empty p orbital. A <i>tert</i>-butyl cation has 9 of these C–H bonds, a propan-2-yl cation 6 and an ethyl cation 3.') +
 '<h2>Resonance matters more</h2><p>If the positive carbon is next to a C=C or a benzene ring, the charge is shared over several atoms. Allylic and benzylic carbocations are much more stable than ordinary primary ones, even though they look primary.</p>' +
 figs(fig('C=C[CH2+]', '<b>Allylic</b>: charge shared by two carbons'), fig('[CH2+]c1ccccc1', '<b>Benzylic</b>: charge shared with the ring')) +
 '<p>Carbocations directly on a C=C (vinylic) or a benzene ring (aryl) are very unstable. That is one reason chlorobenzene doesn’t undergo S<sub>N</sub>1.</p><h2>Where it decides the product</h2>' +
 T(['Reaction', 'What the carbocation decides'], [['HBr + an unsymmetrical alkene', 'H adds so that the more stable carbocation forms, then Br⁻ joins it (Markovnikov)'], ['S<sub>N</sub>1', 'Tertiary halogenoalkanes react fastest because they form tertiary carbocations'], ['E1 dehydration of alcohols', 'Tertiary alcohols lose water most easily']]) +
 ex('HBr + propene', '<b>H⁺ on C1</b> gives CH<sub>3</sub>CH⁺CH<sub>3</sub>, which is secondary.', '<b>H⁺ on C2</b> gives CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>⁺, which is primary.', 'The secondary carbocation is more stable, so it forms faster. The <b>major product is 2-bromopropane</b>.') +
 '<h2>Rearrangements</h2><p>A hydrogen or a methyl group on the next carbon can move across with its pair of electrons, if that gives a more stable carbocation. These are called <b>1,2-hydride</b> and <b>1,2-methyl shifts</b>. They are university content, and not needed for A Level or STPM.</p>' +
 ex('HBr + 3-methylbut-1-ene', 'H⁺ adds to C1 and gives a <b>secondary</b> carbocation on C2.', 'The hydrogen on C3 shifts to C2, giving a <b>tertiary</b> carbocation on C3.', 'Br⁻ attacks there, so <b>2-bromo-2-methylbutane</b> forms as well as the expected 2-bromo-3-methylbutane.') +
 figs(fig('C[CH+]C(C)C', 'Before the shift: secondary'), fig('CC[C+](C)C', 'After the hydride shift: tertiary')) +
 '<h2>Common mistakes</h2>' + ul('Saying the major <i>product</i> is more stable. The reason is the stability of the carbocation <b>intermediate</b>.', 'Calling the allyl cation “just primary”. Check for resonance first.', 'Moving a hydrogen without its electrons. The curly arrow starts at the C–H bond.') +
 tryit(('Put these in order of stability: ethyl, <i>tert</i>-butyl and propan-2-yl cations.', '<i>tert</i>-Butyl (tertiary), then propan-2-yl (secondary), then ethyl (primary).'), ('What is the major product of HCl + methylpropene?', '2-Chloro-2-methylpropane, through the tertiary carbocation.'), ('Does an S<sub>N</sub>2 reaction involve a carbocation?', 'No. It happens in one step, so there is no carbocation and no rearrangement.')),
 ('cie', 'pu-alkene'), ('/learn/mechanisms/', 'Interactive lesson: SN1 or SN2?'), ['markovnikovs-rule', 'sn1-sn2-e1-e2', 'how-to-draw-resonance-structures', 'nucleophiles-and-electrophiles'])

# ------------------------------------------------------------------ degrees of unsaturation
D = [('Hexane', 'CCCCCC', 'No rings or pi bonds'), ('Cyclohexane', 'C1CCCCC1', '1 ring'), ('Benzene', 'c1ccccc1', '1 ring and 3 C=C'), ('Propanone', 'CC(C)=O', '1 C=O'), ('Ethanenitrile', 'CC#N', '1 C≡N, which counts as 2'), ('Paracetamol', 'CC(=O)Nc1ccc(O)cc1', 'Benzene ring (4) and 1 C=O'), ('Aspirin', 'CC(=O)Oc1ccccc1C(=O)O', 'Benzene ring (4) and 2 C=O')]
assert [dou(s) for _, s, _ in D] == [0, 1, 4, 1, 2, 5, 6] and dou('CC(=O)CCCl') == 1 and F('CC(=O)CCCl') == 'C4H7ClO' and dou('Cn1c(=O)c2c(ncn2C)n(C)c1=O') == 6 and F('Cn1c(=O)c2c(ncn2C)n(C)c1=O') == 'C8H10N4O2' and dou('O=Cc1ccccc1') == 5 and F('O=Cc1ccccc1') == 'C7H6O'
guide('degrees-of-unsaturation', 'Degrees of Unsaturation: Formula and Examples',
 'Use the degrees of unsaturation formula (DBE or IHD) to count rings and pi bonds from a molecular formula, with nitrogen and halogen examples worked out.',
 'Degrees of unsaturation', 'One short formula tells you how many rings and pi bonds a molecule has, before you look at a single spectrum.',
 'Organic chemistry', 'Structures · Also called DBE, double bond equivalents or IHD', 'Structures',
 ('Degrees of unsaturation', 'Count rings and pi bonds from the molecular formula.'),
 '<h2>The formula</h2><p class="cond">Degrees of unsaturation = (2C + 2 + N − H − X) ÷ 2</p><p>C, N and H are the numbers of those atoms, and X is the number of halogens. <b>Leave out oxygen and sulfur</b>, because they form two bonds and don’t change the hydrogen count.</p>'
 '<h2>What one degree means</h2>' + T(['Feature', 'Degrees'], [['A ring', '1'], ['A double bond (C=C, C=O, C=N)', '1'], ['A triple bond (C≡C, C≡N)', '2'], ['A benzene ring', '4 (1 ring and 3 double bonds)']]) +
 '<h2>Why it works</h2><p>An alkane has the most hydrogens possible: C<sub>n</sub>H<sub>2n+2</sub>. Making a ring or a pi bond removes two hydrogens. So count how many hydrogens are missing and divide by two. A halogen takes the place of one hydrogen, and each nitrogen brings one extra.</p>'
 '<h2>Examples</h2>' + T(['Molecule', 'Formula', 'Degrees', 'Where they are'], [[n, sub(F(s)), dou(s), w] for n, s, w in D]) +
 ex('C<sub>7</sub>H<sub>6</sub>O', '(2×7 + 2 − 6) ÷ 2 = 10 ÷ 2 = <b>5</b>', 'Four or more often means a benzene ring. That uses 4 and leaves <b>1</b>.', 'With one oxygen, the last degree is probably a C=O. <b>Benzaldehyde</b>, C<sub>6</sub>H<sub>5</sub>CHO, fits. An IR peak near 1700 cm⁻¹ would support it.') +
 ex('C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub> (caffeine)', '(2×8 + 2 + 4 − 10) ÷ 2 = 12 ÷ 2 = <b>6</b>', 'Caffeine has 2 rings, 2 C=O, 1 C=C and 1 C=N, which makes 6.') + figs(fig('O=Cc1ccccc1', 'Benzaldehyde: 5 degrees'), fig('Cn1c(=O)c2c(ncn2C)n(C)c1=O', 'Caffeine: 6 degrees')) +
 '<h2>Using it with spectra</h2>' + ul('<b>0:</b> no C=O, C=C or rings, so an oxygen must be in an alcohol or an ether.', '<b>1:</b> one double bond or one ring. Check the IR for C=O near 1700 cm⁻¹.', '<b>4 or more:</b> look for benzene hydrogens at 6–9 ppm in the ¹H NMR.') +
 '<h2>Common mistakes</h2>' + ul('Adding oxygen to the formula. It never appears.', 'Getting a half or a negative number. That means the formula or the arithmetic is wrong.', 'Forgetting rings. C<sub>6</sub>H<sub>12</sub> could be hexene or cyclohexane.') +
 tryit(('How many for C<sub>4</sub>H<sub>7</sub>ClO?', '(8 + 2 − 7 − 1) ÷ 2 = 1. For example, a C=O.'), ('How many for C<sub>5</sub>H<sub>5</sub>N (pyridine)?', '(10 + 2 + 1 − 5) ÷ 2 = 4: one ring and three pi bonds.'), ('Can C<sub>3</sub>H<sub>8</sub>O be a ketone?', 'No. (6 + 2 − 8) ÷ 2 = 0, so there is no C=O. It is an alcohol or an ether.')),
 ('cie', 'pu-spec'), ('/toolkit/#spectra', 'Spectra tools'), ['structural-isomers', 'ir-spectroscopy-table', 'mass-spectrometry-fragmentation', 'empirical-and-molecular-formula', '1h-nmr-chemical-shifts'])
assert dou('c1ccncc1') == 4 and dou('CCCO') == 0

# ------------------------------------------------------------------ structural isomers
def iso(rows, formula):
    c = {Chem.MolToSmiles(Chem.MolFromSmiles(s)) for s, _ in rows}; assert len(c) == len(rows) and all(F(s) == formula for s, _ in rows), formula
    return figs(*[fig(s, n, w=200, h=140) for s, n in rows])
def alkanes(n):
    level = {'C'}
    for _ in range(n - 1):
        nxt = set()
        for s in level:
            m = Chem.MolFromSmiles(s)
            for a in m.GetAtoms():
                if a.GetDegree() < 4:
                    r = Chem.RWMol(m); i = r.AddAtom(Chem.Atom(6)); r.AddBond(a.GetIdx(), i, Chem.BondType.SINGLE); q = r.GetMol(); Chem.SanitizeMol(q); nxt.add(Chem.MolToSmiles(q))
        level = nxt
    return len(level)
NA = [alkanes(i) for i in range(1, 11)]; assert NA == [1, 1, 1, 2, 3, 5, 9, 18, 35, 75]
c5 = iso([('CCCCC', 'pentane'), ('CCC(C)C', '2-methylbutane'), ('CC(C)(C)C', '2,2-dimethylpropane')], 'C5H12')
c6 = iso([('CCCCCC', 'hexane'), ('CCCC(C)C', '2-methylpentane'), ('CCC(C)CC', '3-methylpentane'), ('CC(C)C(C)C', '2,3-dimethylbutane'), ('CCC(C)(C)C', '2,2-dimethylbutane')], 'C6H14')
c4o = iso([('CCCCO', 'butan-1-ol'), ('CCC(C)O', 'butan-2-ol'), ('CC(C)CO', '2-methylpropan-1-ol'), ('CC(C)(C)O', '2-methylpropan-2-ol'), ('CCOCC', 'ethoxyethane'), ('CCCOC', '1-methoxypropane'), ('COC(C)C', '2-methoxypropane')], 'C4H10O')
iso([('C=CCC', ''), ('CC=CC', ''), ('C=C(C)C', ''), ('C1CCC1', ''), ('CC1CC1', '')], 'C4H8')
guide('structural-isomers', 'Structural Isomers: How to Draw Them All',
 'A method for drawing every structural isomer without repeats, with all the isomers of C5H12, C6H14 and C4H10O drawn and named, and the number for each alkane.',
 'Structural isomers', 'Same molecular formula, different connections. Work in order and you’ll find every isomer without drawing one twice.',
 'Organic chemistry', 'Structures · Cambridge 9701 topic 13 · STPM Semester 3', 'Structures',
 ('Structural isomers', 'Find every isomer with no repeats: C₅H₁₂, C₆H₁₄ and C₄H₁₀O drawn out.'),
 '<h2>The three types</h2>' + T(['Type', 'What changes', 'Example'], [['Chain', 'The carbon skeleton', 'Butane and 2-methylpropane'], ['Positional', 'Where the functional group is', 'Propan-1-ol and propan-2-ol'], ['Functional group', 'The type of group', 'Ethanol and methoxymethane']]) +
 '<p>Structural isomers have atoms joined in a different order. If the order is the same and only the arrangement in space differs, they are <b>stereoisomers</b>, such as <a href="/guides/e-z-vs-cis-trans/">E/Z</a> and optical isomers.</p>'
 '<h2>How to find them all</h2><ol class="steps"><li>Draw the longest straight chain.</li><li>Shorten the chain by one carbon and attach it as a methyl group in every different position, but never on an end carbon.</li><li>Shorten again and place two carbons, together or apart.</li><li>If there is a functional group, move it along each skeleton. Then try other groups with the same formula.</li><li><b>Name each one.</b> If two have the same name, they are the same molecule.</li></ol>'
 '<h2>C<sub>5</sub>H<sub>12</sub>: 3 isomers</h2>' + c5 + '<h2>C<sub>6</sub>H<sub>14</sub>: 5 isomers</h2>' + c6 + '<h2>C<sub>4</sub>H<sub>10</sub>O: 7 isomers</h2><p>Four alcohols and three ethers.</p>' + c4o +
 '<h2>How many isomers each alkane has</h2>' + T(['Alkane', 'Formula', 'Structural isomers'], [[n, f'C<sub>{i}</sub>H<sub>{2*i+2}</sub>'.replace('<sub>1</sub>H', 'H'), NA[i - 1]] for i, n in enumerate(['Methane', 'Ethane', 'Propane', 'Butane', 'Pentane', 'Hexane', 'Heptane', 'Octane', 'Nonane', 'Decane'], 1)]) +
 ex('structural isomers of C<sub>4</sub>H<sub>8</sub>', 'It has two hydrogens fewer than butane, so it has <b>one double bond or one ring</b>.', '<b>Alkenes:</b> but-1-ene, but-2-ene and methylpropene.', '<b>Rings:</b> cyclobutane and methylcyclopropane.', 'That is <b>5 structural isomers</b>. But-2-ene also has E and Z forms, so there are 6 if the question includes stereoisomers.') +
 '<h2>Boiling points of chain isomers</h2><p>More branching means less contact between molecules and weaker London forces, so the boiling point falls: pentane 36 °C, 2-methylbutane 28 °C and 2,2-dimethylpropane 10 °C.</p>'
 '<h2>Common mistakes</h2>' + ul('Drawing the same molecule bent a different way. Bends don’t make a new isomer.', 'Putting a methyl on the end carbon. That only makes the chain longer.', 'Forgetting ethers when the formula fits an alcohol, or rings when it fits an alkene.') +
 tryit(('How many structural isomers does C<sub>3</sub>H<sub>8</sub>O have?', 'Three: propan-1-ol, propan-2-ol and methoxyethane.'), ('Are 2-methylpentane and 4-methylpentane isomers?', 'No, they are the same molecule. Number from the end nearest the branch, so 2-methylpentane is the correct name.'), ('Name a functional group isomer of propanal.', 'Propanone. Both are C<sub>3</sub>H<sub>6</sub>O.')),
 ('cie', 'pu-iso'), ('/toolkit/#groups', 'Functional group trainer'), ['degrees-of-unsaturation', 'how-to-name-organic-compounds', 'how-to-draw-organic-structures', 'e-z-vs-cis-trans', 'melting-and-boiling-points'])

# ------------------------------------------------------------------ oxidation of alcohols
guide('oxidation-of-alcohols', 'Oxidation of Alcohols: Primary, Secondary, Tertiary',
 'What primary, secondary and tertiary alcohols oxidise to, the reagents and conditions, distillation vs reflux, colour changes and balanced equations.',
 'Oxidation of alcohols', 'Primary alcohols give aldehydes or acids, secondary alcohols give ketones, and tertiary alcohols don’t react.',
 'Organic chemistry', 'Reactions · Cambridge 9701 topic 16 · STPM Semester 3', 'Reactions',
 ('Oxidation of alcohols', 'What each type gives, distil or reflux, and the equations.'),
 '<h2>Summary</h2>' + T(['Alcohol', 'Product', 'How'], [['Primary', 'Aldehyde', 'Distil it off as it forms'], ['Primary', 'Carboxylic acid', 'Heat under reflux, excess oxidising agent'], ['Secondary', 'Ketone', 'Heat under reflux'], ['Tertiary', 'No reaction', '–']]) +
 '<p>The usual reagent is <b>potassium dichromate(VI), K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, acidified with dilute sulfuric acid</b>. It turns from <b>orange to green</b> with primary and secondary alcohols, and stays orange with tertiary ones. Acidified potassium manganate(VII), KMnO<sub>4</sub>, also works, and turns from purple to colourless.</p><h2>The products</h2>' +
 figs(fig('CCCO', 'Propan-1-ol (primary)', '[CH2]O'), fig('CCC=O', 'Propanal, by distillation', '[CH]=O'), fig('CCC(=O)O', 'Propanoic acid, under reflux', 'C(=O)O'), fig('CC(C)O', 'Propan-2-ol (secondary)', '[CH]O'), fig('CC(C)=O', 'Propanone', 'C=O'), fig('CC(C)(C)O', '2-Methylpropan-2-ol (tertiary): no reaction', '[CX4;H0]O')) +
 '<h2>Equations with [O]</h2><p class="cond">CH<sub>3</sub>CH<sub>2</sub>OH + [O] → CH<sub>3</sub>CHO + H<sub>2</sub>O</p><p class="cond">CH<sub>3</sub>CH<sub>2</sub>OH + 2[O] → CH<sub>3</sub>COOH + H<sub>2</sub>O</p><p class="cond">CH<sub>3</sub>CH(OH)CH<sub>3</sub> + [O] → CH<sub>3</sub>COCH<sub>3</sub> + H<sub>2</sub>O</p>'
 '<h2>Distil or reflux?</h2><p>An aldehyde is easier to oxidise than the alcohol it came from, so you have to remove it quickly. Aldehydes have no O–H, so they can’t hydrogen bond to each other and they boil at a lower temperature than the alcohol. Ethanal boils at 20 °C and ethanol at 78 °C, so ethanal distils off as it forms.</p><p>To get the acid, heat under <b>reflux</b>. The condenser returns the aldehyde to the flask until it is fully oxidised.</p>'
 '<h2>Why tertiary alcohols don’t react</h2><p>Oxidation removes the hydrogen from O–H and a hydrogen <b>from the carbon holding the OH</b>. A tertiary alcohol has no hydrogen on that carbon, so it would have to break a C–C bond instead.</p>' +
 ex('the full ionic equation for ethanol to ethanal', '<b>Reduction:</b> Cr<sub>2</sub>O<sub>7</sub>²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H<sub>2</sub>O', '<b>Oxidation:</b> CH<sub>3</sub>CH<sub>2</sub>OH → CH<sub>3</sub>CHO + 2H⁺ + 2e⁻, multiplied by 3', '<b>Overall:</b> 3CH<sub>3</sub>CH<sub>2</sub>OH + Cr<sub>2</sub>O<sub>7</sub>²⁻ + 8H⁺ → 3CH<sub>3</sub>CHO + 2Cr³⁺ + 7H<sub>2</sub>O') +
 '<h2>Testing the product</h2>' + T(['Test', 'Aldehyde', 'Ketone'], [['2,4-DNPH', 'Orange precipitate', 'Orange precipitate'], ['Tollens’ reagent, warmed', 'Silver mirror', 'No change'], ['Fehling’s solution, warmed', 'Brick-red precipitate', 'No change']]) +
 '<h2>At university</h2><p>PCC, Dess–Martin periodinane and the Swern oxidation stop at the aldehyde without distilling, because they are used without water. An aldehyde needs water to form the hydrate that gets oxidised to the acid.</p>'
 '<h2>Common mistakes</h2>' + ul('Writing “potassium dichromate” without “acidified”.', 'Saying the colour goes from green to orange. It starts orange, from Cr(VI), and ends green, from Cr(III).', 'Forgetting the water in [O] equations.') +
 tryit(('What does butan-2-ol give when it is oxidised?', 'Butanone. It is a secondary alcohol.'), ('An alcohol C<sub>4</sub>H<sub>10</sub>O leaves acidified dichromate orange. What is it?', '2-Methylpropan-2-ol, the only tertiary alcohol with that formula.'), ('How would you make propanal from propan-1-ol?', 'Warm it with acidified potassium dichromate(VI) and distil off the propanal as it forms.')),
 ('cie', 'pu-oh'), ('/practical/', 'Practical exam simulator (Pro)'), ['organic-functional-group-tests', 'organic-reagents-cheat-sheet', 'how-to-balance-redox-equations', 'types-of-organic-reactions', 'oxidation-numbers'])

# ------------------------------------------------------------------ directing groups
guide('directing-groups-benzene', 'Ortho, Para and Meta Directing Groups on Benzene',
 'A table of ortho/para and meta directing groups, why each one directs where it does, and how to choose the order of steps in a benzene synthesis.',
 'Directing groups on benzene', 'The group already on the ring decides where the next one goes. Learn two lists and one exception.',
 'Organic chemistry', 'Reactions · Cambridge 9701 topics 30 and 32 · STPM Semester 3', 'Reactions',
 ('Directing groups on benzene', 'Which groups send the next one to 2,4 or 3, and why.'),
 '<h2>Directing group table</h2>' + T(['Group on the ring', 'Directs to', 'Ring reacts'], [['–NH<sub>2</sub>, –OH', '2 and 4 (ortho, para)', 'Much faster than benzene'], ['–OCH<sub>3</sub>, –NHCOCH<sub>3</sub>', '2 and 4', 'Faster'], ['Alkyl, such as –CH<sub>3</sub>', '2 and 4', 'Slightly faster'], ['–F, –Cl, –Br, –I', '2 and 4', '<b>Slower</b> (the exception)'], ['–CHO, –COR, –COOH, –COOR', '3 (meta)', 'Slower'], ['–CN, –SO<sub>3</sub>H', '3', 'Slower'], ['–NO<sub>2</sub>, –NR<sub>3</sub>⁺', '3', 'Much slower']]) +
 '<p>Positions are counted from the group already there: 2 and 6 are <b>ortho</b>, 3 and 5 are <b>meta</b>, and 4 is <b>para</b>.</p>'
 '<p><b>A quick check:</b> look at the atom joined to the ring. If it has a lone pair, or the group is an alkyl, it directs to 2 and 4. If that atom is positive or δ+, as in –NO<sub>2</sub> or –C=O, it directs to 3.</p><h2>Why it happens</h2>' +
 ul('<b>2,4-directing:</b> the group gives electrons to the ring. When the electrophile adds at 2 or 4, the positive charge can sit on the carbon carrying the group, which stabilises it.', '<b>3-directing:</b> the group pulls electrons away. Attack at 2 or 4 would put the positive charge right next to it, which is bad. Attack at 3 avoids that.', '<b>Halogens:</b> they pull electrons through the sigma bond, so the ring is slower. Their lone pairs still stabilise the charge for attack at 2 and 4.') +
 ex('nitration of methylbenzene', '<b>Reagents:</b> concentrated HNO<sub>3</sub> and concentrated H<sub>2</sub>SO<sub>4</sub>, which make NO<sub>2</sub>⁺.', '–CH<sub>3</sub> is 2,4-directing, so the main products are <b>2-nitromethylbenzene and 4-nitromethylbenzene</b>. Very little of the 3-isomer forms.') +
 figs(fig('Cc1ccccc1[N+](=O)[O-]', '2-nitromethylbenzene'), fig('Cc1ccc([N+](=O)[O-])cc1', '4-nitromethylbenzene'), fig('O=[N+]([O-])c1cccc([N+](=O)[O-])c1', '1,3-dinitrobenzene, from nitrobenzene')) +
 '<h2>Order matters in synthesis</h2><p>Hot alkaline KMnO<sub>4</sub>, followed by acid, turns –CH<sub>3</sub> into –COOH. That changes a 2,4-director into a 3-director, so you can choose the product by choosing the order.</p>' +
 T(['Target from methylbenzene', 'First step', 'Second step'], [['4-nitrobenzoic acid', 'Nitrate (–CH<sub>3</sub> directs to 4), separate the isomers', 'Oxidise –CH<sub>3</sub>'], ['3-nitrobenzoic acid', 'Oxidise –CH<sub>3</sub>', 'Nitrate (–COOH directs to 3)']]) +
 '<h2>Phenol is a special case</h2><p>The –OH makes the ring so reactive that bromine water works at room temperature with no catalyst. It gives a white precipitate of <b>2,4,6-tribromophenol</b>, and the bromine water loses its colour.</p>' + figs(fig('Oc1c(Br)cc(Br)cc1Br', '2,4,6-tribromophenol')) +
 '<h2>Common mistakes</h2>' + ul('Putting halogens with the activating groups. They direct to 2 and 4, but slow the ring down.', 'Mixing up –NH<sub>2</sub> and –NO<sub>2</sub>. The first has a lone pair on N and the second doesn’t.', 'Drawing the electrophile on the carbon that already has the group.') +
 tryit(('Where does Br go when nitrobenzene reacts with Br<sub>2</sub> and FeBr<sub>3</sub>?', 'Position 3, giving 1-bromo-3-nitrobenzene.'), ('Which reacts faster with an electrophile: phenol or benzene?', 'Phenol. A lone pair on its oxygen is shared with the ring, which raises the electron density.'), ('How do you make 1-bromo-4-nitrobenzene from benzene?', 'Brominate first, because –Br directs to 2 and 4, then nitrate and separate the 4-isomer. Nitrating first would send Br to position 3.')),
 ('cie', 'pu-arene'), ('/reactions/nitration/', 'Nitration of benzene, step by step'), ['aromaticity-huckels-rule', 'nucleophiles-and-electrophiles', 'how-to-draw-resonance-structures', 'organic-reagents-cheat-sheet'])

# ------------------------------------------------------------------ aromaticity
AR = [('Benzene', 'c1ccccc1', 6), ('Pyridine', 'c1ccncc1', 6), ('Pyrrole', 'c1cc[nH]c1', 6), ('Furan', 'c1ccoc1', 6), ('Naphthalene', 'c1ccc2ccccc2c1', 10)]
for n, s, e in AR: assert all(a.GetIsAromatic() for a in Chem.MolFromSmiles(s).GetAtoms()) and (e - 2) % 4 == 0
assert 3 * 120 - 208 == 152
guide('aromaticity-huckels-rule', 'Aromaticity and Hückel’s Rule (4n + 2) Explained',
 'How to tell if a molecule is aromatic, antiaromatic or non-aromatic using Hückel’s 4n + 2 rule, how to count pi electrons, and the evidence for benzene.',
 'Aromaticity and Hückel’s rule', 'Four checks tell you whether a ring is aromatic. The one people get wrong is which lone pairs to count.',
 'Organic chemistry', 'Structures · Evidence for benzene: Cambridge 9701 topic 29 · Hückel’s rule: university and olympiad', 'Structures',
 ('Aromaticity and Hückel’s rule', 'Aromatic, antiaromatic or neither: four checks and a table.'),
 '<h2>The four checks</h2><p>A molecule is aromatic if it is:</p><ol class="steps"><li><b>cyclic</b></li><li><b>flat</b> (planar)</li><li><b>fully conjugated</b>, with a p orbital on every atom in the ring</li><li>holding <b>4n + 2 pi electrons</b>, where n is 0, 1, 2 and so on: 2, 6, 10, 14…</li></ol>' +
 T(['Result', 'Meaning'], [['All four are true', '<b>Aromatic</b>: unusually stable'], ['First three are true, with 4n pi electrons (4, 8…)', '<b>Antiaromatic</b>: unusually unstable'], ['Any of the first three fails', '<b>Non-aromatic</b>: ordinary']]) + '<h2>How to count pi electrons</h2>' +
 ul('Each double bond in the ring counts as <b>2</b>.', 'A negative charge on a ring carbon counts as <b>2</b>.', 'A positive charge counts as <b>0</b>, but its empty p orbital keeps the ring conjugated.', 'A lone pair counts as <b>2</b> only if the atom has <b>no double bond</b> in the ring. Count one lone pair at most from each atom.') +
 '<h2>Examples</h2>' + T(['Molecule', 'Pi electrons', 'Result'], [[n, e, 'Aromatic'] for n, s, e in AR] + [['Cyclopentadienyl anion', 6, 'Aromatic'], ['Cycloheptatrienyl (tropylium) cation', 6, 'Aromatic'], ['Cyclopropenyl cation', 2, 'Aromatic'], ['Cyclobutadiene', 4, 'Antiaromatic'], ['Cyclooctatetraene', 8, 'Non-aromatic: it bends into a tub shape'], ['Cyclohexa-1,3-diene', 4, 'Non-aromatic: two CH<sub>2</sub> groups break the conjugation']]) +
 ex('pyridine and pyrrole', '<b>Pyridine:</b> the nitrogen is already in a double bond, so its lone pair points out of the ring and doesn’t count. Three double bonds give 6.', '<b>Pyrrole:</b> the nitrogen has no double bond, so its lone pair joins the ring. Two double bonds and one lone pair give 6.', '<b>What follows:</b> pyridine’s lone pair is free to accept H⁺, so pyridine is a much stronger base than pyrrole.') +
 figs(fig('c1ccncc1', 'Pyridine: the lone pair is not counted', 'n'), fig('c1cc[nH]c1', 'Pyrrole: the lone pair is counted', '[nH]'), fig('c1ccoc1', 'Furan: one of two lone pairs is counted', 'o')) +
 '<h2>The evidence for benzene</h2>' + ul('<b>Bond lengths:</b> all six C–C bonds are the same, about 0.139 nm. That is between C=C (0.134 nm) and C–C (0.154 nm).', '<b>Hydrogenation:</b> cyclohexene gives −120 kJ mol⁻¹, so three separate double bonds should give −360. Benzene gives only −208, so it is about <b>152 kJ mol⁻¹</b> more stable.', '<b>Reactions:</b> benzene doesn’t decolourise bromine water. It prefers substitution, which keeps the ring of delocalised electrons.') +
 '<h2>Common mistakes</h2>' + ul('Using the total number of pi electrons without checking that the ring is conjugated.', 'Trying to use n as the number of carbons. It is just any whole number.', 'Counting both of oxygen’s lone pairs in furan.') +
 tryit(('Is the cyclopentadienyl cation aromatic?', 'No. It has two double bonds and an empty p orbital, so 4 pi electrons. That makes it antiaromatic.'), ('Why is cyclopentadiene unusually acidic for a hydrocarbon (pKa about 16)?', 'Losing H⁺ gives an anion with 6 pi electrons, which is aromatic and very stable.'), ('How many pi electrons does thiophene count?', 'Six: two double bonds and one lone pair on sulfur.')),
 ('cie', 'pu-arene'), ('/draw/', 'Draw the structures yourself'), ['directing-groups-benzene', 'how-to-draw-resonance-structures', 'hybridisation-sp-sp2-sp3', 'sigma-and-pi-bonds'])

# ------------------------------------------------------------------ pKa
assert near(15.7 - 10.0, 5.7, .01) and near(6.4 - 10.0, -3.6, .01) and near(6.4 - 4.8, 1.6, .01)
PK = [('Hydrochloric acid', 'HCl', 'Cl⁻', '−7'), ('Hydronium', 'H<sub>3</sub>O⁺', 'H<sub>2</sub>O', '−1.7'), ('Trifluoroethanoic acid', 'CF<sub>3</sub>COOH', 'CF<sub>3</sub>COO⁻', '0.2'), ('Benzoic acid', 'C<sub>6</sub>H<sub>5</sub>COOH', 'C<sub>6</sub>H<sub>5</sub>COO⁻', '4.2'), ('Phenylammonium', 'C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>⁺', 'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>', '4.6'), ('Ethanoic acid', 'CH<sub>3</sub>COOH', 'CH<sub>3</sub>COO⁻', '4.8'), ('Carbonic acid', 'H<sub>2</sub>CO<sub>3</sub>', 'HCO<sub>3</sub>⁻', '6.4'), ('Ammonium', 'NH<sub>4</sub>⁺', 'NH<sub>3</sub>', '9.2'), ('Phenol', 'C<sub>6</sub>H<sub>5</sub>OH', 'C<sub>6</sub>H<sub>5</sub>O⁻', '10.0'), ('Alkylammonium', 'RNH<sub>3</sub>⁺', 'RNH<sub>2</sub>', '10.6'), ('Water', 'H<sub>2</sub>O', 'OH⁻', '15.7'), ('Ethanol', 'C<sub>2</sub>H<sub>5</sub>OH', 'C<sub>2</sub>H<sub>5</sub>O⁻', '16'), ('Ketone, next to C=O', 'CH<sub>3</sub>COCH<sub>3</sub>', 'enolate', '19–20'), ('Ester, next to C=O', 'CH<sub>3</sub>COOR', 'enolate', '25'), ('Terminal alkyne', 'RC≡CH', 'RC≡C⁻', '25'), ('Hydrogen', 'H<sub>2</sub>', 'H⁻', '35'), ('Ammonia', 'NH<sub>3</sub>', 'NH<sub>2</sub>⁻', '38'), ('Alkene', 'CH<sub>2</sub>=CH<sub>2</sub>', 'CH<sub>2</sub>=CH⁻', '44'), ('Alkane', 'CH<sub>4</sub>', 'CH<sub>3</sub>⁻', 'about 50')]
guide('pka-table-organic-chemistry', 'pKa Table for Organic Chemistry (with Trends)',
 'A pKa table of common organic acids with their conjugate bases, how to use it to predict which way an acid–base reaction goes, and the trends behind it.',
 'pKa table for organic chemistry', 'A lower pKa means a stronger acid. Compare two numbers and you know which way a proton moves.',
 'Organic chemistry', 'Reactions · Cambridge 9701 topics 25, 32 and 33 · University organic chemistry', 'Reactions',
 ('pKa table for organic chemistry', 'Common acids and their conjugate bases, and how to use them.'),
 '<h2>pKa table</h2>' + T(['Acid', 'pKa', 'Formula', 'Conjugate base'], [[r[0], r[3].replace('about ', '~'), r[1], r[2]] for r in PK]) +
 '<p>These are approximate values. Those below about −2 or above 16 can’t be measured directly in water, so different books give slightly different numbers. Water is often listed as 15.7 in organic textbooks and as 14.0 elsewhere.</p>'
 '<h2>What pKa means</h2><p class="cond">pK<sub>a</sub> = −log<sub>10</sub> K<sub>a</sub></p>' + ul('One unit is a factor of ten in K<sub>a</sub>.', 'A <b>strong acid</b> has a <b>weak conjugate base</b>, and a weak acid has a strong one.', 'So the strongest bases are at the bottom of the table.') +
 '<h2>Predicting the direction</h2><p>The proton moves so that the <b>weaker acid</b> (higher pKa) is formed. The equilibrium constant is:</p><p class="cond">K = 10<sup>(pKa of the acid formed − pKa of the acid used)</sup></p>' +
 ex('which bases can deprotonate phenol?', '<b>With NaOH:</b> the acid formed is water, 15.7. K = 10<sup>15.7 − 10.0</sup> = 10<sup>5.7</sup>, so phenol reacts and dissolves.', '<b>With NaHCO<sub>3</sub>:</b> the acid formed is carbonic acid, 6.4. K = 10<sup>6.4 − 10.0</sup> = 10<sup>−3.6</sup>, so there is no fizzing.', '<b>Ethanoic acid</b> (4.8) does react with NaHCO<sub>3</sub>: K = 10<sup>1.6</sup>, and CO<sub>2</sub> escapes, which pulls the reaction over. This is how you tell a carboxylic acid from a phenol.') +
 '<h2>Why some acids are stronger</h2><p>Look at the conjugate base. The more stable it is, the stronger the acid. Check in this order:</p>' +
 T(['Factor', 'Example'], [['<b>Atom:</b> which atom holds the charge', 'Across a period, more electronegative is better: O–H is more acidic than N–H, then C–H. Down a group, bigger is better: HI is stronger than HF'], ['<b>Resonance:</b> can the charge spread out?', 'Ethanoic acid (4.8) and ethanol (16): the charge in ethanoate is shared by two oxygens'], ['<b>Induction:</b> electronegative atoms nearby', 'CF<sub>3</sub>COOH (0.2) and CH<sub>3</sub>COOH (4.8)'], ['<b>Orbital:</b> more s character', 'Alkyne sp (25), alkene sp² (44), alkane sp³ (about 50)']]) +
 figs(fig('CC(=O)[O-]', 'Ethanoate: charge shared over two oxygens', 'C(=O)[O-]'), fig('[O-]c1ccccc1', 'Phenoxide: charge partly shared with the ring', '[O-]c'), fig('CC[O-]', 'Ethoxide: charge stuck on one oxygen', '[O-]')) +
 '<h2>Common mistakes</h2>' + ul('Reading a high pKa as a strong acid. It is the other way round.', 'Mixing up an amine’s two values. RNH<sub>3</sub>⁺ is about 10.6, and RNH<sub>2</sub> losing a proton is about 38.', 'Choosing NaOH to deprotonate a terminal alkyne. Water (15.7) is a stronger acid than the alkyne (25), so you need NaNH<sub>2</sub>.') +
 tryit(('Which is the stronger acid, phenol or ethanol?', 'Phenol (10.0 against 16). The phenoxide charge is partly delocalised into the ring.'), ('Can NaNH<sub>2</sub> deprotonate a terminal alkyne?', 'Yes. The acid formed is NH<sub>3</sub> (38), much weaker than the alkyne (25), so K is about 10<sup>13</sup>.'), ('What is the conjugate base of HCO<sub>3</sub>⁻?', 'CO<sub>3</sub>²⁻. Remove one H⁺.')),
 ('cie', 'pu-acidbase'), ('/toolkit/#ph', 'pH calculator'), ['acid-base-ph-calculations', 'buffer-solutions', 'how-to-draw-resonance-structures', 'nucleophiles-and-electrophiles', 'organic-functional-group-tests'])

# ------------------------------------------------------------------ solubility rules
guide('solubility-rules', 'Solubility Rules Chart for Ionic Compounds',
 'A simple solubility rules chart with the exceptions, the colours of common precipitates, and how to predict a precipitate and write its ionic equation.',
 'Solubility rules', 'Six rules cover nearly every salt you’ll meet. Use them to predict precipitates and pick a way to make a salt.',
 'Inorganic chemistry', 'Inorganic chemistry · A Level, STPM, AP, IB, JEE and NEET', 'Inorganic chemistry',
 ('Solubility rules', 'A chart with the exceptions, and precipitate colours.'),
 '<h2>Solubility rules chart</h2>' + T(['Ion', 'Soluble?', 'Exceptions'], [['Na⁺, K⁺, NH<sub>4</sub>⁺', 'Always soluble', 'None you need'], ['NO<sub>3</sub>⁻', 'Always soluble', 'None'], ['Cl⁻, Br⁻, I⁻', 'Usually soluble', 'Insoluble with Ag⁺ and Pb²⁺ (PbCl<sub>2</sub> dissolves in hot water)'], ['SO<sub>4</sub>²⁻', 'Usually soluble', 'Insoluble: BaSO<sub>4</sub>, SrSO<sub>4</sub>, PbSO<sub>4</sub>. Slightly soluble: CaSO<sub>4</sub>, Ag<sub>2</sub>SO<sub>4</sub>'], ['OH⁻', 'Usually insoluble', 'Soluble with Na⁺, K⁺ and Ba²⁺. Slightly soluble: Ca(OH)<sub>2</sub>, Sr(OH)<sub>2</sub>'], ['CO<sub>3</sub>²⁻, PO<sub>4</sub>³⁻', 'Usually insoluble', 'Soluble with Na⁺, K⁺ and NH<sub>4</sub>⁺']]) +
 '<p>If two rules clash, the higher one wins. Sodium carbonate is soluble because sodium salts always are.</p><h2>Precipitate colours</h2>' +
 T(['Precipitate', 'Colour'], [['AgCl', 'White'], ['AgBr', 'Cream'], ['AgI', 'Yellow'], ['PbI<sub>2</sub>', 'Bright yellow'], ['BaSO<sub>4</sub>', 'White'], ['CaCO<sub>3</sub>', 'White'], ['Cu(OH)<sub>2</sub>', 'Pale blue'], ['Fe(OH)<sub>2</sub>', 'Green'], ['Fe(OH)<sub>3</sub>', 'Red-brown']]) +
 '<h2>How to predict a precipitate</h2><ol class="steps"><li>Write down the ions in both solutions.</li><li>Swap the partners.</li><li>Check each new pair against the chart. If one is insoluble, it precipitates.</li><li>Write the ionic equation with only the ions that form the solid.</li></ol>' +
 ex('lead(II) nitrate and potassium iodide', '<b>Ions:</b> Pb²⁺, NO<sub>3</sub>⁻, K⁺, I⁻.', '<b>New pairs:</b> KNO<sub>3</sub> is soluble. PbI<sub>2</sub> is an exception for iodides, so it is insoluble.', '<b>Ionic equation:</b> Pb²⁺(aq) + 2I⁻(aq) → PbI<sub>2</sub>(s), a bright yellow solid.', 'K⁺ and NO<sub>3</sub>⁻ stay dissolved. They are <b>spectator ions</b>.') +
 '<h2>Choosing how to make a salt</h2>' + T(['Salt you want', 'Method'], [['Insoluble', 'Mix two soluble salts, filter, wash and dry'], ['Soluble, with Na⁺, K⁺ or NH<sub>4</sub>⁺', 'Titrate an acid with an alkali'], ['Other soluble salts', 'Add excess solid metal, oxide or carbonate to an acid, then filter and crystallise']]) +
 '<h2>Is “insoluble” really insoluble?</h2><p>No. A tiny amount always dissolves, and the <a href="/guides/solubility-product-ksp/">solubility product, K<sub>sp</sub></a>, tells you how much. Down Group 2, hydroxides become <b>more</b> soluble and sulfates become <b>less</b> soluble.</p>'
 '<h2>Common mistakes</h2>' + ul('Forgetting that PbCl<sub>2</sub> is insoluble in cold water.', 'Writing spectator ions in an ionic equation.', 'Leaving out state symbols. A precipitate is always (s).') +
 tryit(('Does a precipitate form when Na<sub>2</sub>SO<sub>4</sub>(aq) and BaCl<sub>2</sub>(aq) mix?', 'Yes, white BaSO<sub>4</sub>: Ba²⁺(aq) + SO<sub>4</sub>²⁻(aq) → BaSO<sub>4</sub>(s).'), ('Does one form with KNO<sub>3</sub>(aq) and NaCl(aq)?', 'No. Every possible salt is soluble, so nothing happens.'), ('How would you make copper(II) carbonate?', 'Mix solutions of copper(II) sulfate and sodium carbonate, then filter, wash and dry the solid.')),
 ('cie', 'pu-g2'), ('/toolkit/#salt', 'Salt analysis practice'), ['solubility-product-ksp', 'qualitative-analysis-ion-tests', 'polyatomic-ions-list', 'group-2-trends', 'flame-test-colours'])

# ------------------------------------------------------------------ flame tests
_e = 6.626e-34 * 2.998e8 / 589e-9; assert near(_e * 1e19, 3.37, .01) and near(_e * 6.022e23 / 1000, 203, .5)
guide('flame-test-colours', 'Flame Test Colours: Table, Method and Explanation',
 'Flame test colours for lithium, sodium, potassium, calcium, strontium, barium and copper, how to do the test properly, and why each metal gives a colour.',
 'Flame test colours', 'Heat a metal compound and its electrons give out light. The colour tells you which metal ion is there.',
 'Inorganic chemistry', 'Inorganic chemistry · Ion tests for A Level, STPM, IB, JEE and NEET', 'Inorganic chemistry',
 ('Flame test colours', 'The colour for each metal ion, the method, and why it happens.'),
 '<h2>Flame test colours</h2>' + T(['Metal ion', 'Flame colour'], [['Li⁺', '<span aria-hidden="true" style="color:#d0123f">⬤</span> Crimson red'], ['Na⁺', '<span aria-hidden="true" style="color:#f5a800">⬤</span> Intense yellow-orange'], ['K⁺', '<span aria-hidden="true" style="color:#a77bd8">⬤</span> Lilac'], ['Rb⁺', '<span aria-hidden="true" style="color:#a8286e">⬤</span> Red-violet'], ['Cs⁺', '<span aria-hidden="true" style="color:#5a5fe0">⬤</span> Blue-violet'], ['Ca²⁺', '<span aria-hidden="true" style="color:#e0532a">⬤</span> Orange-red (brick red)'], ['Sr²⁺', '<span aria-hidden="true" style="color:#e01525">⬤</span> Bright red'], ['Ba²⁺', '<span aria-hidden="true" style="color:#8fce4a">⬤</span> Pale (apple) green'], ['Cu²⁺', '<span aria-hidden="true" style="color:#12a88a">⬤</span> Blue-green'], ['Mg²⁺', 'No colour']]) +
 '<p>Mark schemes vary a little, so use the words in your own syllabus. Magnesium <i>metal</i> burns with a bright white light, but that is a different reaction, not a flame test.</p>'
 '<h2>How to do the test</h2><ol class="steps"><li>Dip a clean nichrome or platinum wire in concentrated hydrochloric acid.</li><li>Hold it in a roaring blue Bunsen flame. Repeat until it gives no colour.</li><li>Dip it in the acid again, then in the solid sample.</li><li>Hold it at the edge of the blue flame and note the colour.</li></ol><p>The acid cleans the wire and turns the sample into a chloride, which vaporises easily. Concentrated acid is corrosive, so wear goggles and gloves.</p>'
 '<h2>Why metals give colours</h2><ol class="steps"><li>Heat from the flame lifts electrons to higher energy levels.</li><li>They fall back down and give out the energy as light.</li><li>The size of the drop sets the wavelength, and so the colour. Each metal has its own set of energy levels.</li></ol><p>Magnesium’s energy drops give light outside the visible range, so you see no colour.</p>' +
 ex('the energy behind sodium’s yellow light', 'Sodium’s light has a wavelength of 589 nm. Use E = hc ÷ λ.', 'E = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) ÷ (589 × 10⁻⁹) = <b>3.37 × 10⁻¹⁹ J</b> for one photon', 'For one mole: 3.37 × 10⁻¹⁹ × 6.022 × 10²³ = about <b>203 kJ mol⁻¹</b>.') +
 '<h2>Problems to watch for</h2>' + ul('<b>Sodium hides everything.</b> A trace of it gives a strong yellow. Look through blue cobalt glass, which blocks the yellow, to see potassium’s lilac.', '<b>Li⁺, Sr²⁺ and Ca²⁺</b> all look red. Confirm with another test: Sr²⁺ gives a white precipitate with sulfate, and Li⁺ doesn’t.', '<b>Mixtures</b> give mixed colours, so a flame test works best on one salt.') +
 '<h2>From colours to concentrations</h2><p>A flame photometer measures how bright the light is, which gives the concentration of ions such as Na⁺ and K⁺. <a href="/guides/atomic-absorption-spectroscopy/">Atomic absorption spectroscopy</a> does the reverse and measures the light atoms absorb.</p>' +
 tryit(('A white solid gives a lilac flame and a white precipitate with acidified silver nitrate. What is it?', 'Potassium chloride. Lilac shows K⁺, and white AgCl shows Cl⁻.'), ('Why do you clean the wire first?', 'To remove traces of other metals, above all sodium, which would hide the colour.'), ('Why does a flame test not identify chloride?', 'The colours come from the metal ion’s electrons. Test for chloride with silver nitrate instead.')),
 ('cie', 'pu-g2'), ('/lab/', 'Virtual lab, with a flame test bench'), ['qualitative-analysis-ion-tests', 'solubility-rules', 'group-2-trends', 'electron-configuration', 'atomic-absorption-spectroscopy'])

# ------------------------------------------------------------------ Nernst
k = 8.314 * 298 * math.log(10) / 96485; assert near(k, .0591, .0001)
assert near(1.10 - k / 2 * 2, 1.04, .005) and near(.34 + k / 2 * math.log10(.010), .28, .005) and near(-k * 7, -.41, .005) and near(2 * 1.10 / k, 37.2, .1) and near(2 * 96485 * 1.10 / 1000, 212, .5) and near(k / 2 * 2, .059, .001) and near(1.52 - k * 8 / 5 * 3, 1.24, .005) and near(.80 + k * math.log10(.0010), .62, .005)
guide('nernst-equation', 'Nernst Equation: Formula and Worked Examples',
 'How to use the Nernst equation for half-cells, full cells, pH and concentration cells, with every step worked out, and how E relates to K and ΔG.',
 'The Nernst equation', 'Standard electrode potentials need 1 mol dm⁻³ solutions. The Nernst equation tells you the voltage for any other concentration.',
 'Physical chemistry', 'Physical chemistry · Cambridge 9701 topic 24 · STPM Semester 2 · AP, JEE and NEET', 'Physical chemistry',
 ('The Nernst equation', 'Half-cells, full cells, pH and concentration cells, worked out.'),
 '<h2>The equation</h2><p>For any cell or half-cell at 298 K:</p><p class="cond">E = E° − (0.059 ÷ n) log<sub>10</sub> Q</p>' + ul('<b>E°</b> is the standard potential, in volts.', '<b>n</b> is the number of electrons transferred (Cambridge uses z).', '<b>Q</b> is the reaction quotient: products over reactants, each raised to its number in the equation. Leave out solids and water.') +
 '<p>For a half-cell written as a reduction, Cambridge gives the same thing turned round:</p><p class="cond">E = E° + (0.059 ÷ z) log<sub>10</sub> ([oxidised species] ÷ [reduced species])</p><p>At other temperatures use E = E° − (RT ÷ nF) ln Q. The 0.059 is just RT ln 10 ÷ F at 298 K.</p>' +
 ex('a half-cell', 'Find E for Cu²⁺/Cu when [Cu²⁺] = 0.010 mol dm⁻³. E° = +0.34 V.', 'Copper is a solid, so only [Cu²⁺] appears, and z = 2.', 'E = 0.34 + (0.059 ÷ 2) × log<sub>10</sub>(0.010) = 0.34 + 0.0295 × (−2) = <b>+0.28 V</b>') +
 ex('a full cell', 'Zn + Cu²⁺ → Zn²⁺ + Cu, with [Zn²⁺] = 1.0 and [Cu²⁺] = 0.010 mol dm⁻³. E°<sub>cell</sub> = 0.34 − (−0.76) = 1.10 V.', 'Q = [Zn²⁺] ÷ [Cu²⁺] = 1.0 ÷ 0.010 = 100, and n = 2.', 'E = 1.10 − (0.059 ÷ 2) × log<sub>10</sub>(100) = 1.10 − 0.059 = <b>1.04 V</b>') +
 '<p><b>Check it makes sense.</b> Less Cu²⁺ means less reactant, so the reaction pushes forward less strongly and the voltage falls. This is Le Chatelier’s principle.</p><h2>Concentration cells</h2><p>Two electrodes of the same metal in different concentrations still make a voltage. E° is 0, and the only drive is the difference in concentration. For copper with 1.0 and 0.010 mol dm⁻³:</p><p class="cond">E = 0 − (0.059 ÷ 2) × log<sub>10</sub>(0.010 ÷ 1.0) = +0.059 V</p>'
 '<h2>Electrodes and pH</h2><p>If H⁺ is in the half-equation, the potential depends on pH. For 2H⁺ + 2e⁻ ⇌ H<sub>2</sub> at 1 bar:</p><p class="cond">E = −0.059 × pH</p><p>At pH 7 that is −0.41 V, not 0.</p>' +
 ex('manganate(VII) at pH 3', 'MnO<sub>4</sub>⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H<sub>2</sub>O, E° = +1.52 V, with [MnO<sub>4</sub>⁻] = [Mn²⁺].', 'E = 1.52 − 0.059 × (8 ÷ 5) × 3 = 1.52 − 0.28 = <b>+1.24 V</b>', 'It is a weaker oxidising agent when less acidic, which is why you acidify it.') +
 '<h2>Links to K and ΔG</h2>' + ul('<b>At equilibrium, E = 0</b> and Q = K, so log<sub>10</sub> K = nE° ÷ 0.059. For the zinc–copper cell that is about 37, so the reaction goes almost to completion.', '<b>ΔG° = −nFE°.</b> For the same cell: −2 × 96 500 × 1.10 = −212 kJ mol⁻¹.', 'A flat battery is a cell that has reached equilibrium.') +
 '<h2>Common mistakes</h2>' + ul('Putting Q upside down. In E° − (…) log Q, products go on top.', 'Including solid metals in Q.', 'Forgetting to raise [H⁺] to its power, such as 8 for manganate(VII).', 'Multiplying E° when you multiply a half-equation. E° doesn’t change.') +
 tryit(('Find E for Ag⁺/Ag when [Ag⁺] = 0.0010 mol dm⁻³. E° = +0.80 V.', 'E = 0.80 + 0.059 × log<sub>10</sub>(0.0010) = 0.80 − 0.177 = +0.62 V.'), ('What happens to the zinc–copper cell’s voltage if you raise [Zn²⁺]?', 'It falls. Q gets bigger, so more is taken away from E°.'), ('Why can’t you use E° alone to say a reaction will happen?', 'E° is only for standard conditions, and it says nothing about the rate. A feasible reaction may still be too slow to see.')),
 ('cie', 'pu-electro'), ('/toolkit/#cellbuilder', 'Cell builder'), ['electrochemical-cells', 'gibbs-free-energy', 'electrolysis-calculations', 'le-chateliers-principle', 'how-to-balance-redox-equations'])

# ------------------------------------------------------------------ sigma and pi
SP = [('Methane', 'C', 'CH<sub>4</sub>'), ('Ethene', 'C=C', 'CH<sub>2</sub>=CH<sub>2</sub>'), ('Ethyne', 'C#C', 'HC≡CH'), ('Nitrogen', 'N#N', 'N≡N'), ('Carbon dioxide', 'O=C=O', 'O=C=O'), ('Hydrogen cyanide', 'C#N', 'H–C≡N'), ('Ethanoic acid', 'CC(=O)O', 'CH<sub>3</sub>COOH'), ('Benzene', 'c1ccccc1', 'C<sub>6</sub>H<sub>6</sub>'), ('But-1-en-3-yne', 'C=CC#C', 'CH<sub>2</sub>=CH–C≡CH')]
assert [sigma_pi(s) for _, s, _ in SP] == [(4, 0), (5, 1), (3, 2), (1, 2), (2, 2), (2, 2), (7, 1), (12, 3), (7, 3)] and sigma_pi('CC=O') == (6, 1) and sigma_pi('C=CC#N') == (6, 3) and 610 - 350 == 260
guide('sigma-and-pi-bonds', 'Sigma and Pi Bonds: Difference and How to Count',
 'The difference between sigma and pi bonds, how each one forms, how to count them in any molecule, and why pi bonds stop rotation and react first.',
 'Sigma and pi bonds', 'Every bond contains one sigma bond. Double and triple bonds add pi bonds, and those are where most reactions start.',
 'Physical chemistry', 'Atoms and bonding · Cambridge 9701 topics 3 and 13 · STPM Semester 1', 'Atoms and bonding',
 ('Sigma and pi bonds', 'How they form, how to count them, and why pi bonds react.'),
 '<h2>The difference</h2>' + T(['Feature', 'Sigma (σ) bond', 'Pi (π) bond'], [['Overlap', 'End to end (head-on)', 'Sideways'], ['Where the electrons are', 'Directly between the two nuclei', 'Above and below that line'], ['Made from', 's, p or hybrid orbitals', 'p orbitals side by side'], ['Strength (C–C)', 'Stronger', 'Weaker'], ['Rotation', 'Free', 'Restricted'], ['Found in', 'Every covalent bond', 'Double and triple bonds only']]) +
 '<h2>How to count them</h2>' + T(['Bond', 'σ', 'π'], [['Single', 1, 0], ['Double', 1, 1], ['Triple', 1, 2]]) + '<p>Draw every bond, including the C–H bonds. The number of σ bonds is the number of pairs of joined atoms.</p>' +
 T(['Molecule', 'Structure', 'σ bonds', 'π bonds'], [[n, f, *sigma_pi(s)] for n, s, f in SP]) +
 ex('CH<sub>3</sub>COOH', '<b>σ bonds:</b> 3 C–H, 1 C–C, 1 in C=O, 1 C–O and 1 O–H, which makes <b>7</b>.', '<b>π bonds:</b> 1, in the C=O.') +
 '<h2>Why a C=C isn’t twice as strong</h2><p>A C–C bond has an energy of about 350 kJ mol⁻¹ and a C=C about 610. If both parts were equal, C=C would be 700. The π part adds only about 260, because sideways overlap is less effective.</p><h2>What pi bonds do</h2>' +
 ul('<b>They react first.</b> The π electrons are weakly held and exposed above and below the molecule, so electrophiles attack them. That is why alkenes undergo addition.', '<b>They stop rotation.</b> Turning one end of a C=C would break the sideways overlap. This is why <a href="/guides/e-z-vs-cis-trans/">E and Z isomers</a> exist.', '<b>They keep molecules flat.</b> The atoms joined to a C=C all lie in one plane.', '<b>They can spread out.</b> In benzene, six p orbitals overlap to give one delocalised ring of electrons.') +
 '<h2>Link to hybridisation</h2>' + T(['Carbon', 'σ bonds', 'π bonds', 'Hybridisation', 'Bond angle'], [['4 single bonds', 4, 0, 'sp³', '109.5°'], ['1 double bond', 3, 1, 'sp²', '120°'], ['1 triple bond, or 2 double bonds', 2, 2, 'sp', '180°']]) +
 '<h2>Common mistakes</h2>' + ul('Saying a double bond is two π bonds. It is one σ and one π.', 'Forgetting C–H bonds when you count σ bonds.', 'Explaining restricted rotation with the σ bond. It is the π bond that stops it.') +
 tryit(('How many σ and π bonds are in ethanal, CH<sub>3</sub>CHO?', '6 σ (four C–H, one C–C, one in C=O) and 1 π.'), ('How many are in propenenitrile, CH<sub>2</sub>=CH–C≡N?', '6 σ and 3 π.'), ('Why can’t two carbon atoms form four bonds with each other in ordinary molecules?', 'After one σ and two π bonds, the remaining orbital on each carbon points away from the other atom, so it can’t overlap well.')),
 ('cie', 'pu-bond'), ('/toolkit/#shapes', 'Shapes of molecules in 3D'), ['hybridisation-sp-sp2-sp3', 'e-z-vs-cis-trans', 'lewis-structures', 'aromaticity-huckels-rule', 'ionic-vs-covalent-bonds'])

# ------------------------------------------------------------------ ligands
guide('ligands-and-complex-ions', 'Ligands, Complex Ions and Coordination Number',
 'What ligands and complex ions are, how to work out coordination number and oxidation state, the shapes, ligand exchange colours, isomers and naming.',
 'Ligands and complex ions', 'A complex ion is a metal ion with ligands holding on through lone pairs. Count the bonds and you can work out the rest.',
 'Inorganic chemistry', 'Inorganic chemistry · Cambridge 9701 topic 28 · STPM Semester 2', 'Inorganic chemistry',
 ('Ligands and complex ions', 'Coordination number, shapes, ligand exchange, isomers and names.'),
 '<h2>Key words</h2>' + ul('<b>Ligand:</b> a molecule or ion that gives a lone pair to a metal ion to form a dative (coordinate) bond.', '<b>Complex ion:</b> a central metal ion surrounded by ligands.', '<b>Coordination number:</b> the number of dative bonds to the metal ion.') +
 '<h2>Types of ligand</h2>' + T(['Type', 'Bonds per ligand', 'Examples'], [['Monodentate', 1, 'H<sub>2</sub>O, NH<sub>3</sub>, Cl⁻, CN⁻'], ['Bidentate', 2, '1,2-diaminoethane (en), ethanedioate C<sub>2</sub>O<sub>4</sub>²⁻'], ['Polydentate', '6 for EDTA⁴⁻', 'EDTA⁴⁻. The haem group in blood uses 4']]) +
 figs(fig('NCCN', '1,2-diaminoethane: a lone pair on each N', '[NH2]CC[NH2]'), fig('O=C([O-])C(=O)[O-]', 'Ethanedioate: bonds through two O⁻')) +
 '<h2>Shapes</h2>' + T(['Coordination number', 'Shape', 'Bond angle', 'Example'], [[6, 'Octahedral', '90°', '[Cu(H<sub>2</sub>O)<sub>6</sub>]²⁺'], [4, 'Tetrahedral', '109.5°', '[CoCl<sub>4</sub>]²⁻, [CuCl<sub>4</sub>]²⁻'], [4, 'Square planar', '90°', '[Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>], [Ni(CN)<sub>4</sub>]²⁻'], [2, 'Linear', '180°', '[Ag(NH<sub>3</sub>)<sub>2</sub>]⁺']]) +
 '<p>Cl⁻ is bigger than H<sub>2</sub>O and NH<sub>3</sub>, and it is charged, so usually only four fit round a metal ion.</p>' +
 ex('coordination number and oxidation state of [Co(en)<sub>2</sub>Cl<sub>2</sub>]⁺', '<b>Coordination number:</b> 2 en × 2 bonds + 2 Cl × 1 bond = <b>6</b>. Count bonds, not ligands.', '<b>Oxidation state:</b> en is neutral and each Cl is −1. x + 2(−1) = +1, so x = <b>+3</b>.', 'It is octahedral.') +
 '<h2>Ligand exchange</h2><p>One ligand can replace another, often with a colour change. For copper(II):</p>' +
 T(['Add to [Cu(H<sub>2</sub>O)<sub>6</sub>]²⁺ (pale blue)', 'What forms', 'What you see'], [['A few drops of NH<sub>3</sub>(aq)', 'Cu(OH)<sub>2</sub>', 'Pale blue precipitate'], ['Excess NH<sub>3</sub>(aq)', '[Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]²⁺', 'Deep blue solution'], ['Concentrated HCl', '[CuCl<sub>4</sub>]²⁻', 'Yellow solution (green while both are present)']]) +
 '<p class="cond">[Cu(H<sub>2</sub>O)<sub>6</sub>]²⁺ + 4Cl⁻ ⇌ [CuCl<sub>4</sub>]²⁻ + 6H<sub>2</sub>O</p>'
 '<h2>Stability constants and the chelate effect</h2><p>The stability constant, K<sub>stab</sub>, is the equilibrium constant for forming a complex in water. A bigger value means a more stable complex, so the ligand with the larger K<sub>stab</sub> replaces the other. Water is left out of the expression.</p><p>Ligands that hold on in more than one place form more stable complexes. In [Ni(NH<sub>3</sub>)<sub>6</sub>]²⁺ + 3en → [Ni(en)<sub>3</sub>]²⁺ + 6NH<sub>3</sub>, 4 particles become 7, so entropy increases while the bonds stay similar.</p>'
 '<h2>Isomers</h2>' + ul('<b>Cis and trans:</b> in square planar [Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>] and octahedral [Co(NH<sub>3</sub>)<sub>4</sub>Cl<sub>2</sub>]⁺. The cis platinum complex is cisplatin, a cancer drug.', '<b>Optical:</b> octahedral complexes with three bidentate ligands, such as [Ni(en)<sub>3</sub>]²⁺, have mirror images that can’t be superimposed.') +
 '<h2>Naming</h2><p>Name the ligands in alphabetical order, ignoring di, tri and tetra, then the metal with its oxidation state. Water is aqua, NH<sub>3</sub> is ammine and Cl⁻ is chloro (or chlorido). If the complex is negative, the metal ends in <b>-ate</b>, such as cuprate or ferrate.</p>' +
 T(['Formula', 'Name'], [['[Cu(H<sub>2</sub>O)<sub>6</sub>]²⁺', 'hexaaquacopper(II)'], ['[Ag(NH<sub>3</sub>)<sub>2</sub>]⁺', 'diamminesilver(I)'], ['[CuCl<sub>4</sub>]²⁻', 'tetrachlorocuprate(II)'], ['[Fe(CN)<sub>6</sub>]⁴⁻', 'hexacyanoferrate(II)']]) +
 '<h2>Common mistakes</h2>' + ul('Counting ligands instead of bonds. [Ni(en)<sub>3</sub>]²⁺ has three ligands and a coordination number of 6.', 'Writing “amine” for NH<sub>3</sub> in a complex. It is <b>ammine</b>, with two m’s.', 'Drawing dative bonds pointing from the metal. The arrow goes from the ligand’s lone pair to the metal.') +
 tryit(('What is the oxidation state of iron in [Fe(CN)<sub>6</sub>]³⁻?', '+3. x + 6(−1) = −3.'), ('Why can’t NH<sub>4</sub>⁺ be a ligand?', 'Its nitrogen has no lone pair to donate.'), ('What is the coordination number in [Cr(C<sub>2</sub>O<sub>4</sub>)<sub>3</sub>]³⁻?', '6. Three ethanedioate ions form two bonds each.')),
 ('cie', 'pu-trans'), ('/toolkit/#complexes', 'Complex ion builder'), ['transition-metal-colours', 'qualitative-analysis-ion-tests', 'oxidation-numbers', 'polyatomic-ions-list', 'vsepr-shapes-of-molecules'])

# ================================================================== write everything
idx = open(f'{ROOT}/guides/index.html', encoding='utf8').read()
new = {g['slug']: g for g in G}
def name(slug):
    if slug in new: return new[slug]['h1']
    m = re.search(rf'href="/guides/{slug}/"[^>]*>.*?<b>(.*?)</b>', idx); assert m, slug
    return m.group(1)
li = lambda s: f'<li><a href="/guides/{s}/">{name(s)}</a></li>'
for g in G:
    same = [x['slug'] for x in G if x['topic'] == g['topic'] and x is not g]
    old = [s for s in re.findall(r'href="/guides/([a-z0-9-]+)/"', idx[idx.index(f'<h2 class="topic">{g["topic"]}</h2>'):].split('<h2 class="topic">')[1]) if s not in new]
    more = [s for s in same + old if s not in g['rel']][:7]
    url = f'https://bondline.site/guides/{g["slug"]}/'
    crumb = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Bondline", "item": "https://bondline.site/?about"}, {"@type": "ListItem", "position": 2, "name": "Guides", "item": "https://bondline.site/guides/"}, {"@type": "ListItem", "position": 3, "name": g['h1']}]}
    c, u = g['unit']
    body = g['body'] + f'\n<div class="cta"><p><b>Practise this in Bondline</b>Lessons and exam-style questions, with free questions in every unit. No account needed.</p><a href="/?course={c}&amp;unit={u}">Start practising</a></div>\n<div class="rel"><h2>Try it</h2><ul><li><a href="{g["tool"][0]}">{g["tool"][1]}</a></li></ul></div>\n<div class="rel"><h2>Related guides</h2><ul>' + ''.join(li(s) for s in g['rel']) + '</ul></div>'
    guide_page(f'/guides/{g["slug"]}/', g['title'], g['desc'], g['h1'], g['lede'], f'{g["meta"]} · Updated {SHOWN}', body, '<h2>More guides</h2><ul>' + ''.join(li(s) for s in more) + '</ul>', about=g['about'],
               extra_head=f'<meta property="article:modified_time" content="{DATE}">\n<script type="application/ld+json">{json.dumps(crumb, ensure_ascii=False)}</script>\n')
    p = f'{ROOT}/guides/{g["slug"]}/index.html'; s = open(p, encoding='utf8').read()
    s = s.replace('"datePublished": "2026-11-21", "dateModified": "2026-11-21"', f'"datePublished": "{DATE}", "dateModified": "{DATE}"'); assert DATE in s
    open(p, 'w', encoding='utf8').write(s)
    # a card on /guides/
    if f'href="/guides/{g["slug"]}/"' not in idx:
        a = idx.index(f'<h2 class="topic">{g["topic"]}</h2>'); b = idx.index('</div>', a)
        idx = idx[:b] + f'<a class="card" href="/guides/{g["slug"]}/"><span class="k">{g["topic"]}</span><b>{g["card"][0]}</b><span>{g["card"][1]}</span></a>' + idx[b:]
open(f'{ROOT}/guides/index.html', 'w', encoding='utf8').write(idx)
# links back from the older guides
for g in G:
    for s in g['rel']:
        if s in new: continue
        p = f'{ROOT}/guides/{s}/index.html'; h = open(p, encoding='utf8').read()
        if f'href="/guides/{g["slug"]}/"' in h: continue
        L = f'<li><a href="/guides/{g["slug"]}/">{g["h1"]}</a></li>'
        m = re.search(r'<div class="rel"><h2>Related guides</h2><ul>', h)
        if m: h = h[:m.end()] + L + h[m.end():]
        else: i = h.index('  </article>'); h = h[:i] + f'<div class="rel"><h2>Related guides</h2><ul>{L}</ul></div>\n' + h[i:]
        open(p, 'w', encoding='utf8').write(h)
sm = open(f'{ROOT}/sitemap.xml', encoding='utf8').read()
for g in G:
    if f'/guides/{g["slug"]}/<' not in sm: sm = sm.replace('</urlset>', f'  <url><loc>https://bondline.site/guides/{g["slug"]}/</loc><lastmod>{DATE}</lastmod></url>\n</urlset>')
for u in ('', 'guides/', 'pricing/'): sm, n = re.subn(rf'(<loc>https://bondline\.site/{u}</loc><lastmod>)[^<]*', rf'\g<1>{DATE}', sm); assert n == 1, u
open(f'{ROOT}/sitemap.xml', 'w', encoding='utf8').write(sm)
words = [len(re.sub('<[^>]*>', ' ', re.sub('<svg.*?</svg>', '', g['body'])).split()) for g in G]
print(len(G), 'guides', dict(zip(new, words)))
