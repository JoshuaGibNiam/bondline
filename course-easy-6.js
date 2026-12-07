/* Bondline version 47: plain-words introductions and check-yourself questions, part 6 (IChO course units u1–u15). */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{};
const big=(body,an,keys)=>`<div class="co-big">${body}${an?`<div class="co-analogy"><span>${an}</span></div>`:''}<ul class="co-keys"><span class="co-keys-h">Key ideas</span>${keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
const chk=list=>list.map(([q,a])=>`<details class="co-chk"><summary>${q}</summary><div>${a}</div></details>`).join('');
const add=(id,intro,checks)=>{(D[id]=D[id]||[]).push({h:'The big idea, in plain words',first:true,html:intro},{h:'Check your understanding',html:`<p>Answer each one in your head (or on paper) before you open it.</p>${chk(checks)}`})};

add('u1',big(`<p>Olympiad organic chemistry starts with one question: <b>where are the electrons?</b> Hybridisation (sp³, sp², sp) tells you the shape and how tightly a carbon holds its electrons. <b>Resonance</b> tells you when electrons are spread over several atoms, which makes a molecule more stable and changes bond lengths, acidity and reactivity.</p>
 <p>Two effects move electron density around. The <b>inductive effect</b> pulls (or pushes) electrons through σ bonds and fades quickly with distance. The <b>mesomeric (resonance) effect</b> moves electrons through π systems and can reach far across a conjugated molecule. Almost every olympiad argument about reactivity comes down to these two.</p>`,
 `Resonance structures are not molecules flipping back and forth; they are like several photos of one object from different angles, which together show its true shape.`,
 ['sp³ (109.5°), sp² (120°), sp (180°); more s character holds electrons closer.','Resonance spreads charge and stabilises molecules and ions.','Inductive effects act through σ bonds and fade with distance.','Mesomeric effects act through π systems.']),
 [['Why is the C–C bond in buta-1,3-diene’s middle shorter than a normal single bond?','Conjugation gives it partial double-bond character.'],
  ['Which is more acidic: an sp C–H or an sp³ C–H?','sp C–H: the carbanion’s lone pair is in an orbital with 50% s character, held closer to the nucleus.'],
  ['Does an –OCH₃ group donate or withdraw electrons from a benzene ring?','It withdraws inductively but donates more strongly by resonance, so overall it donates.']]);

add('u2',big(`<p>Stereochemistry is about 3D arrangement. A carbon with four different groups is a <b>stereocentre</b>, labelled <b>R</b> or <b>S</b> using CIP priorities (higher atomic number first; look further out to break ties). A molecule with n stereocentres can have up to 2ⁿ stereoisomers, fewer if some are <b>meso</b> (achiral because of an internal mirror plane).</p>
 <p><b>Enantiomers</b> are mirror images and have identical physical properties except for how they rotate plane-polarised light and how they interact with other chiral things, such as enzymes. <b>Diastereomers</b> are stereoisomers that are not mirror images, and they have different physical properties, so they can be separated.</p>`,
 `To assign R/S, point the lowest-priority group away from you like the steering column of a car, then follow 1 → 2 → 3: turning clockwise is R (right), anticlockwise is S.`,
 ['CIP: higher atomic number = higher priority.','Up to 2ⁿ stereoisomers; meso compounds reduce the count.','Enantiomers: mirror images. Diastereomers: everything else.','Diastereomers have different physical properties.']),
 [['How many stereoisomers does tartaric acid (two identical stereocentres) have?','Three: R,R; S,S; and meso.'],
  ['Which has higher priority: –CH₂OH or –CH(CH₃)₂?','–CH₂OH: the first point of difference is O versus C.'],
  ['Can enantiomers be separated by distillation?','No: they have the same boiling point. Diastereomers can be.']]);

add('u3',big(`<p>Most organic reactions are acids meeting bases, or nucleophiles meeting electrophiles, which are really the same idea with electron pairs. A <b>pK<sub>a</sub> table</b> is the most powerful tool you have: a base can deprotonate any acid with a lower pK<sub>a</sub> than its own conjugate acid.</p>
 <p>Acid strength depends on how stable the conjugate base is: the negative charge is more stable on a more electronegative atom, on a larger atom, when spread by resonance, when pulled by electron-withdrawing groups, and in orbitals with more s character. <b>Nucleophilicity</b> is related to basicity, but it also depends on size, solvent and steric hindrance.</p>`,
 `Acid–base reactions run "downhill": the proton moves to whichever base holds it more tightly, like water flowing to the lower tank.`,
 ['Stable conjugate base = strong acid (ARIO: atom, resonance, induction, orbital).','Equilibrium favours the weaker acid and weaker base.','Nucleophilicity ≠ basicity: polarisability and solvent matter.','Polar aprotic solvents make anions more nucleophilic.']),
 [['Can NaOH (water pK<sub>a</sub> 15.7) deprotonate ethyne (pK<sub>a</sub> 25)?','No: ethyne is a weaker acid than water, so the equilibrium lies to the left.'],
  ['Which is more nucleophilic in methanol: F⁻ or I⁻?','I⁻: it is large, polarisable and less strongly solvated.'],
  ['Why is ethanoic acid more acidic than ethanol?','The ethanoate ion’s charge is spread over two oxygens by resonance.']]);

add('u4',big(`<p>Substitution and elimination compete whenever a leaving group sits on an sp³ carbon. Four questions decide the outcome: what is the <b>substrate</b> (methyl, primary, secondary, tertiary)? Is the reagent a strong <b>nucleophile</b>, a strong <b>base</b>, or both? What is the <b>solvent</b> (polar protic or polar aprotic)? What is the <b>temperature</b> (heat favours elimination)?</p>
 <p><b>S<sub>N</sub>2</b> is one step with backside attack and inversion; it likes primary substrates and polar aprotic solvents. <b>S<sub>N</sub>1</b> and <b>E1</b> go through carbocations, which like tertiary substrates and polar protic solvents. <b>E2</b> needs a strong base and an anti-periplanar H; bulky bases give the less substituted (Hofmann) alkene.</p>`,
 `Think of S<sub>N</sub>2 as a pickpocket who must sneak up from behind: a crowded (tertiary) carbon blocks the way, so the reaction cannot happen.`,
 ['S<sub>N</sub>2: one step, inversion, best for methyl/primary.','S<sub>N</sub>1/E1: carbocation, best for tertiary in protic solvents.','E2: strong base, anti-periplanar H, heat.','Bulky base → Hofmann; small base → Zaitsev.']),
 [['Which reacts faster by S<sub>N</sub>2: bromomethane or 2-bromo-2-methylpropane?','Bromomethane: it has no steric hindrance.'],
  ['Why do carbocation rearrangements happen?','A hydride or alkyl shift can give a more stable carbocation.'],
  ['Which product dominates when 2-bromobutane reacts with NaOEt in hot ethanol?','But-2-ene (mostly E), by E2 (the Zaitsev product).']]);

add('u5',big(`<p>Alkenes and alkynes react through their π bonds. <b>Electrophilic addition</b> follows the most stable carbocation (Markovnikov), unless a reaction avoids carbocations: hydroboration–oxidation gives the anti-Markovnikov alcohol, and radical HBr addition (with peroxides) gives the anti-Markovnikov bromide. Stereochemistry matters: bromination is <b>anti</b>; hydrogenation and hydroboration are <b>syn</b>.</p>
 <p>Thinking in terms of <b>oxidation level</b> helps organise everything: alkane → alcohol → aldehyde/ketone → carboxylic acid → CO₂, with each step removing H or adding O. Knowing a carbon’s oxidation level tells you whether you need an oxidising or a reducing agent to get to your target.</p>`,
 `The redox ladder is like floors in a building: each step up (more bonds to O) is an oxidation, each step down a reduction, and reagents are the lifts that move between floors.`,
 ['Markovnikov via carbocations; anti-Markovnikov via hydroboration or radicals.','Br₂ adds anti; H₂ and BH₃ add syn.','Lindlar → cis-alkene; Na/NH₃ → trans-alkene.','Oxidation level: count bonds from C to O (or other heteroatoms).']),
 [['What does hydroboration–oxidation of propene give?','Propan-1-ol (anti-Markovnikov).'],
  ['Is turning an aldehyde into a carboxylic acid an oxidation or a reduction?','An oxidation.'],
  ['What does ozonolysis of but-2-ene give (reductive work-up)?','Two molecules of ethanal.']]);

add('u6',big(`<p>Aromatic rings have 4n + 2 π electrons in a flat, cyclic, conjugated system (<b>Hückel’s rule</b>), which gives them special stability. To keep it, they react by <b>electrophilic aromatic substitution</b>: the electrophile adds to form a positively charged intermediate (the σ complex), then H⁺ is lost to restore aromaticity.</p>
 <p>Substituents decide both rate and position. <b>Electron donors</b> (–OH, –NH₂, –OR, alkyl) speed up the reaction and direct to <b>ortho/para</b>, because they stabilise the σ complex. <b>Withdrawing groups</b> (–NO₂, –CN, –COR, –SO₃H) slow it down and direct to <b>meta</b>. Halogens are the odd case: deactivating but ortho/para directing.</p>`,
 `Planning an aromatic synthesis is like putting on socks and shoes: the order matters. Put the directing group on first so that the next group lands where you want it.`,
 ['Hückel: 4n + 2 π electrons, cyclic, planar, conjugated.','EAS: add electrophile, then lose H⁺.','Donors: activating, o/p. Withdrawers: deactivating, meta.','Halogens: deactivating but o/p directing.']),
 [['Is cyclopentadienyl anion aromatic?','Yes: six π electrons in a planar ring.'],
  ['What is the main product of nitrating methoxybenzene?','A mixture of 2- and 4-nitromethoxybenzene (mostly para).'],
  ['Why doesn’t aniline undergo Friedel–Crafts reactions well?','Its lone pair binds to the Lewis acid catalyst, turning –NH₂ into a strongly deactivating group.']]);

add('u7',big(`<p>Carbonyl chemistry is the heart of organic synthesis. The C=O carbon is electrophilic, so nucleophiles <b>add</b> to it. If there is a leaving group (acid derivatives), addition is followed by <b>elimination</b>. The carbon next to C=O (the α-carbon) has acidic hydrogens, because removing one gives a resonance-stabilised <b>enolate</b>.</p>
 <p>Enolates are carbon nucleophiles. They attack other carbonyls (<b>aldol</b> and <b>Claisen</b> reactions) and alkyl halides (alkylation), building new C–C bonds. With α,β-unsaturated carbonyls, soft nucleophiles add to the β-carbon (<b>conjugate or Michael addition</b>), while hard ones add directly to C=O.</p>`,
 `A carbonyl compound has two personalities: its carbon is an electrophile that welcomes nucleophiles, and its α-carbon can become a nucleophile once a base removes a proton.`,
 ['Nucleophiles add to C=O; acid derivatives then eliminate.','α-H atoms are acidic (pK<sub>a</sub> about 20 for ketones).','Enolates form C–C bonds: aldol, Claisen, alkylation.','Soft nucleophiles: 1,4-addition; hard: 1,2-addition.']),
 [['What forms when two molecules of ethanal undergo an aldol reaction?','3-hydroxybutanal.'],
  ['Why are 1,3-dicarbonyl compounds so acidic (pK<sub>a</sub> about 9–11)?','The enolate is stabilised by resonance over both carbonyl groups.'],
  ['Does a Grignard reagent usually add 1,2 or 1,4 to an enone?','Mostly 1,2 (directly to C=O).']]);

add('u8',big(`<p>Polymers are huge molecules, and they are never all the same length. So we describe them with averages: <b>M<sub>n</sub></b> (number-average) counts every chain equally, while <b>M<sub>w</sub></b> (weight-average) gives heavier chains more say. Their ratio, the <b>dispersity</b> Đ = M<sub>w</sub>/M<sub>n</sub>, measures how varied the chain lengths are (1 means all identical).</p>
 <p><b>Chain-growth</b> polymerisation (radical, cationic or anionic) adds monomers one at a time to a few active chains. <b>Step-growth</b> polymerisation joins any two molecules with reactive ends, so long chains only form at very high conversion (Carothers equation). <b>Surfactants</b> have a water-loving head and an oil-loving tail; above the critical micelle concentration they gather into micelles.</p>`,
 `M<sub>n</sub> is like the average age of everyone in a room; M<sub>w</sub> is like asking a random kilogram of people their age. Heavier members get more votes.`,
 ['M<sub>n</sub> = Σn<sub>i</sub>M<sub>i</sub>/Σn<sub>i</sub>; M<sub>w</sub> = Σn<sub>i</sub>M<sub>i</sub>²/Σn<sub>i</sub>M<sub>i</sub>.','Đ = M<sub>w</sub>/M<sub>n</sub> ≥ 1.','Step-growth needs very high conversion for long chains.','Surfactants form micelles above the CMC.']),
 [['What is Đ for a polymer whose chains are all the same length?','<b>1</b>.'],
  ['In step-growth polymerisation, what is the average chain length (in monomers) at 99% conversion?','X<sub>n</sub> = 1/(1 − p) = <b>100</b>.'],
  ['Why does soap remove grease?','Its oil-loving tails dissolve in the grease and its charged heads face the water, so micelles carry the grease away.']]);

add('u9',big(`<p>The molecules of life are built from a few small units. <b>Amino acids</b> (with a chiral α-carbon, all L in proteins) join through peptide bonds. <b>Sugars</b> exist mostly as rings (pyranoses and furanoses), with a special anomeric carbon that can be α or β. <b>Lipids</b> are mostly long hydrocarbon chains joined to glycerol by ester bonds.</p>
 <p>Olympiad problems often ask you to work out a structure from clues: hydrolysis products, enzyme cleavage, how many stereoisomers, or how the molecule behaves at different pH values. Keep careful track of charges at each pH and of which carbon is which.</p>`,
 `Peptide sequencing is like reassembling a sentence from overlapping fragments: each enzyme cuts at known letters, and the overlaps tell you the order.`,
 ['Proteins use L-amino acids; peptide bonds link them.','Sugars cyclise; the anomeric carbon is α or β.','Isoelectric point: average of the pK<sub>a</sub> values around the neutral form.','Trypsin cuts after Lys/Arg; chymotrypsin after Phe/Tyr/Trp.']),
 [['What is the isoelectric point of an amino acid with pK<sub>a</sub> values 2.3 and 9.7?','(2.3 + 9.7) ÷ 2 = <b>6.0</b>.'],
  ['What is the difference between α- and β-glucose?','The position of the OH on the anomeric carbon (C-1): axial in α, equatorial in β.'],
  ['Which end of a peptide does Edman degradation remove?','The N-terminus.']]);

add('u10',big(`<p><b>Heterocycles</b> are rings that contain atoms other than carbon, usually N, O or S. Many drugs and all DNA bases are heterocycles. The key question is always whether a heteroatom’s lone pair is <b>part of the aromatic system</b> or not.</p>
 <p>In <b>pyridine</b>, nitrogen’s lone pair points outwards, so pyridine is basic and the ring is electron-poor: it resists electrophiles but reacts with nucleophiles at C-2 and C-4. In <b>pyrrole</b>, the lone pair is part of the aromatic sextet, so pyrrole is hardly basic and the ring is electron-rich, reacting easily with electrophiles. <b>Nucleophilic aromatic substitution (S<sub>N</sub>Ar)</b> needs electron-withdrawing groups ortho or para to the leaving group.</p>`,
 `Pyridine’s lone pair is like a hand held out to grab a proton; pyrrole’s lone pair is already holding hands with the ring and can’t let go without breaking the circle.`,
 ['Pyridine: lone pair not in the ring system; basic; electron-poor ring.','Pyrrole, furan, thiophene: lone pair in the aromatic sextet; electron-rich.','S<sub>N</sub>Ar: addition–elimination via a Meisenheimer complex.','Electron-withdrawing groups at o/p speed up S<sub>N</sub>Ar.']),
 [['Which is the stronger base: pyridine or pyrrole?','Pyridine.'],
  ['Where does pyrrole react with electrophiles?','At C-2 (next to N), where the intermediate is most stabilised.'],
  ['Why does 4-fluoronitrobenzene react faster in S<sub>N</sub>Ar than 4-iodonitrobenzene?','The slow step is nucleophilic addition, which the very electronegative F speeds up; leaving-group ability matters less.']]);

add('u11',big(`<p>Molecules are not rigid: groups rotate about single bonds, and some arrangements (<b>conformations</b>) are lower in energy than others. In ethane and butane, <b>staggered</b> conformations beat eclipsed ones, and <b>anti</b> beats gauche.</p>
 <p>Cyclohexane adopts a strain-free <b>chair</b>. Each carbon has one axial and one equatorial position, and a ring flip swaps them. Large groups prefer <b>equatorial</b> positions to avoid 1,3-diaxial clashes. These preferences control which reactions can happen: E2 needs axial H and leaving group (anti-periplanar), and nucleophiles often attack from the less hindered face. That is <b>stereoselectivity</b>.</p>`,
 `A cyclohexane chair is like a sun lounger: equatorial positions stick out comfortably to the side, while axial positions point straight up and bump into their neighbours.`,
 ['Staggered < eclipsed in energy; anti < gauche.','Chair cyclohexane: axial and equatorial positions swap on ring flip.','Bulky groups prefer equatorial (A-values).','E2 in rings needs trans-diaxial H and leaving group.']),
 [['Which conformer of methylcyclohexane is more stable?','The one with the methyl equatorial.'],
  ['Why does tert-butylcyclohexane hardly ring-flip?','Putting the huge tert-butyl axial costs about 21 kJ mol⁻¹, so it stays locked equatorial.'],
  ['What is the dihedral angle between two groups that are anti?','180°.']]);

add('u12',big(`<p>Structure determination is detective work. Start with the formula and work out the <b>degree of unsaturation</b> (rings + π bonds). Then use <b>IR</b> for functional groups, <b>¹³C NMR</b> to count carbon environments (and symmetry), and <b>¹H NMR</b> to build fragments from shift, integration and splitting. <b>Mass spectrometry</b> confirms the molecular mass and shows characteristic fragments and isotope patterns (Cl gives 3 : 1, Br gives 1 : 1 for M and M + 2).</p>
 <p>Put fragments together, check every piece of data against your proposed structure, and make sure nothing is left unexplained.</p>`,
 `Solving a spectrum is like a jigsaw: find the edge pieces first (formula and degrees of unsaturation), then the distinctive bits (functional groups), then fit the rest.`,
 ['DBE = (2C + 2 + N − H − X) ÷ 2.','Symmetry reduces the number of NMR signals.','Cl: M : M+2 = 3 : 1; Br: 1 : 1.','Every peak must be explained by the final structure.']),
 [['What is the DBE of C₆H₆?','<b>4</b> (one ring and three π bonds).'],
  ['A mass spectrum shows peaks at M and M + 2 in a 1 : 1 ratio. What does this suggest?','One bromine atom.'],
  ['How many ¹³C signals does 1,4-dimethylbenzene show?','Three.']]);

add('u13',big(`<p>Enzymes are protein catalysts that speed up reactions enormously, often by binding the transition state more tightly than the substrate. Their kinetics follow the <b>Michaelis–Menten</b> equation: at low [S] the rate rises almost linearly; at high [S] the enzyme is saturated and the rate levels off at V<sub>max</sub>. <b>K<sub>M</sub></b> is the substrate concentration that gives half of V<sub>max</sub>.</p>
 <p><b>Inhibitors</b> change this picture in recognisable ways: competitive inhibitors raise the apparent K<sub>M</sub> but leave V<sub>max</sub> alone; non-competitive inhibitors lower V<sub>max</sub>. A Lineweaver–Burk plot (1/v against 1/[S]) turns the curve into a straight line so you can read off both constants.</p>`,
 `An enzyme is like a ticket booth: with few customers it serves them as they arrive, but in a big crowd it works flat out (V<sub>max</sub>) and adding more people won’t make it faster.`,
 ['v = V<sub>max</sub>[S]/(K<sub>M</sub> + [S]).','K<sub>M</sub> = [S] at half V<sub>max</sub>.','k<sub>cat</sub> = V<sub>max</sub>/[E]<sub>total</sub>.','Competitive: K<sub>M</sub> up, V<sub>max</sub> same; non-competitive: V<sub>max</sub> down.']),
 [['At [S] = K<sub>M</sub>, what fraction of V<sub>max</sub> is the rate?','One half.'],
  ['What is the y-intercept of a Lineweaver–Burk plot?','1/V<sub>max</sub>.'],
  ['How can a high substrate concentration overcome a competitive inhibitor?','Substrate outcompetes the inhibitor for the active site.']]);

add('u14',big(`<p>Carbohydrates and nucleic acids are where stereochemistry meets biology. Sugars are drawn as <b>Fischer projections</b> (open chains) and <b>Haworth</b> or chair forms (rings). In water, glucose constantly opens and closes, switching between α and β forms (<b>mutarotation</b>). Sugars that can open to an aldehyde are <b>reducing sugars</b>.</p>
 <p><b>Nucleic acids</b> have a sugar–phosphate backbone with bases attached. DNA uses deoxyribose and the bases A, T, G and C; RNA uses ribose and U instead of T. Base pairing (A–T with two hydrogen bonds, G–C with three) makes the double helix and lets DNA be copied accurately.</p>`,
 `DNA is like a zip: two strands lock together by matching teeth (base pairs), and you can unzip it and use each side as a template to make a new zip.`,
 ['D/L from the OH on the stereocentre furthest from C=O in a Fischer projection.','Anomers α and β interconvert via the open chain (mutarotation).','Reducing sugars have a free hemiacetal.','A–T (2 H bonds), G–C (3 H bonds); RNA uses U.']),
 [['Is sucrose a reducing sugar?','No: both anomeric carbons are tied up in the glycosidic bond.'],
  ['What sugar is in RNA?','Ribose.'],
  ['If DNA is 30% A, what percentage is G?','A = T = 30%, so G + C = 40% and G = <b>20%</b>.']]);

add('u15',big(`<p>Supramolecular chemistry is "chemistry beyond the molecule": molecules held together by <b>non-covalent</b> forces such as hydrogen bonds, ion–dipole forces and π-stacking. Crown ethers wrapping around metal ions, molecular machines like rotaxanes, and enzymes binding substrates all rely on these weaker, reversible forces. The key ideas are <b>complementarity</b> (host and guest must fit in size and shape) and <b>preorganisation</b> (a rigid host loses less entropy when it binds).</p>
 <p>Advanced polymer chemistry adds control: <b>living polymerisations</b> (with no termination) give chains of nearly equal length and allow block copolymers to be built one block at a time.</p>`,
 `A crown ether and its metal ion are like a lock and key made of soft rubber: no permanent bond, but a snug fit holds them firmly together.`,
 ['Non-covalent forces: H bonds, ion–dipole, π-stacking, hydrophobic effect.','Complementarity and preorganisation make strong hosts.','Crown ether cavity size selects the metal ion.','Living polymerisation: Đ ≈ 1; can make block copolymers.']),
 [['Which metal ion does 18-crown-6 bind best?','K⁺.'],
  ['What is a rotaxane?','A ring threaded onto an axle, trapped by bulky stoppers at each end.'],
  ['Why can living polymerisation make block copolymers?','The chain ends stay active, so adding a second monomer extends every chain with a new block.']]);
})();
