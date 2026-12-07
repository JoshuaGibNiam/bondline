/* Bondline version 47: plain-words introductions and check-yourself questions, part 4
   (alkanes, alkenes, arenes, halogenoalkanes, alcohols, phenol, carbonyls, carboxylic acids, acid derivatives). */
(function(){
const D=window.BL_DEEP=window.BL_DEEP||{};
const big=(body,an,keys)=>`<div class="co-big">${body}${an?`<div class="co-analogy"><span>${an}</span></div>`:''}<ul class="co-keys"><span class="co-keys-h">Key ideas</span>${keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>`;
const chk=list=>list.map(([q,a])=>`<details class="co-chk"><summary>${q}</summary><div>${a}</div></details>`).join('');
const add=(id,intro,checks)=>{(D[id]=D[id]||[]).push({h:'The big idea, in plain words',first:true,html:intro},{h:'Check your understanding',html:`<p>Answer each one in your head (or on paper) before you open it.</p>${chk(checks)}`})};

add('pu-alkane',big(`<p>Alkanes are the simplest organic compounds: just carbon and hydrogen, joined by single bonds. Because C–C and C–H bonds are strong and almost non-polar, alkanes have no weak spot for other chemicals to attack, so they are <b>unreactive</b>. That is why they make good fuels and solvents.</p>
 <p>They do two main reactions. <b>Combustion</b>: with plenty of oxygen they burn to CO₂ and water, releasing lots of energy; with too little oxygen they give poisonous carbon monoxide or soot. <b>Free-radical substitution</b>: in UV light, chlorine splits into radicals (Cl•) that pull hydrogen atoms off the alkane, in a chain reaction of initiation, propagation and termination steps.</p>
 <p>Crude oil is a mixture of alkanes, separated by <b>fractional distillation</b> by boiling point. Long chains are less useful, so they are <b>cracked</b> into shorter alkanes and alkenes.</p>`,
 `A free-radical chain reaction is like a game of tag: each radical "tags" a molecule, which becomes the next radical, and the game only stops when two radicals meet.`,
 ['Alkanes: saturated, CₙH₂ₙ₊₂, unreactive (strong, non-polar bonds).','Complete combustion gives CO₂ + H₂O; incomplete gives CO or C.','Free-radical substitution: initiation, propagation, termination.','Boiling point increases with chain length; branching lowers it.']),
 [['Write the equation for the complete combustion of propane.','C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.'],
  ['What is needed to start the reaction of methane with chlorine?','Ultraviolet light, to split Cl₂ into radicals.'],
  ['Give a termination step for the chlorination of methane.','Cl• + •CH₃ → CH₃Cl (or two radicals of the same kind joining).'],
  ['Why does cracking produce alkenes?','There are not enough hydrogen atoms to make all the products saturated, so some must contain C=C double bonds.']]);

add('pu-alkene',big(`<p>Alkenes contain a <b>C=C double bond</b>. One part of it is a <b>π bond</b>: a cloud of electrons above and below the line between the carbons. That π cloud is exposed and electron-rich, so it attracts <b>electrophiles</b> (electron-pair seekers). This makes alkenes far more reactive than alkanes.</p>
 <p>Their typical reaction is <b>electrophilic addition</b>: the double bond opens and two new atoms add on, one to each carbon. They add hydrogen (to make alkanes), halogens (bromine water turns from orange to colourless, the test for C=C), hydrogen halides and steam (to make alcohols).</p>
 <p>When an unsymmetrical molecule like HBr adds to an unsymmetrical alkene like propene, the H goes to the carbon that already has more hydrogens. The reason is that this route goes through the more stable <b>carbocation</b> (Markovnikov’s rule). Alkenes can also join together in their thousands to make <b>addition polymers</b> like poly(ethene).</p>`,
 `A π bond is like a fragile bridge above a solid road: electrophiles break the bridge easily, and the road (the σ bond) is left intact.`,
 ['C=C = one σ bond + one π bond; the π bond is the reactive part.','Electrophilic addition: H₂, X₂, HX, H₂O add across C=C.','Bromine water: orange → colourless shows an alkene.','Major product comes from the more stable carbocation.']),
 [['What is the product when ethene reacts with bromine?','1,2-dibromoethane.'],
  ['What conditions turn ethene into ethanol?','Steam, phosphoric acid catalyst, about 300 °C and 60–70 atm.'],
  ['Why is a tertiary carbocation more stable than a primary one?','Three alkyl groups push electron density towards the positive carbon, spreading out the charge.'],
  ['Draw (in words) the repeat unit of poly(propene).','–CH₂–CH(CH₃)–, with bonds extending at each end.']]);

add('pu-arene',big(`<p>Benzene, C₆H₆, looks as if it should have three double bonds, but it does not behave like an alkene. Its six π electrons are spread evenly around the whole ring (<b>delocalised</b>), forming rings of electron density above and below the plane. All six C–C bonds are the same length, between a single and a double bond.</p>
 <p>This delocalisation makes benzene unusually <b>stable</b>. So instead of addition, which would destroy the ring of electrons, benzene does <b>electrophilic substitution</b>: an electrophile replaces a hydrogen and the stable ring is restored. Examples are nitration (conc. HNO₃ + conc. H₂SO₄), halogenation (with an AlCl₃ or FeBr₃ catalyst) and Friedel–Crafts reactions.</p>
 <p>Groups already on the ring change how fast it reacts and where the next group goes. Electron-donating groups (–OH, –NH₂, –CH₃) make the ring more reactive and direct to positions 2 and 4; electron-withdrawing groups (–NO₂) slow it down and direct to position 3.</p>`,
 `Benzene’s delocalised electrons are like a ring of dancers holding hands: to keep the ring, a new dancer (electrophile) can only cut in by replacing someone (a hydrogen), not by breaking the circle.`,
 ['Benzene has six delocalised π electrons; all C–C bonds are equal.','It is more stable than expected (lower enthalpy of hydrogenation).','It undergoes electrophilic substitution, not addition.','Activating groups direct 2/4; –NO₂ directs to 3.']),
 [['What is the electrophile in nitration?','The nitronium ion, NO₂⁺.'],
  ['Why does benzene not decolourise bromine water?','Its delocalised electrons are stable and spread out, so it does not polarise Br₂ enough; addition would destroy the stable ring.'],
  ['What catalyst is needed for benzene to react with chlorine?','AlCl₃ (or FeCl₃), a halogen carrier.'],
  ['Why does methylbenzene react faster than benzene in nitration?','The methyl group donates electron density into the ring, making it more attractive to electrophiles.']]);

add('pu-halo',big(`<p>Halogenoalkanes have a halogen (Cl, Br, I) bonded to carbon. The C–X bond is <b>polar</b>: the carbon is δ+, so it attracts <b>nucleophiles</b> (species with a lone pair), which replace the halogen. This is <b>nucleophilic substitution</b>.</p>
 <p>With OH⁻ (warm aqueous NaOH) you get an alcohol; with CN⁻ (KCN in ethanol) a nitrile, which adds a carbon to the chain; with NH₃ (in ethanol, under pressure) an amine. The rate depends mostly on <b>bond strength</b>: C–I is weakest, so iodoalkanes react fastest.</p>
 <p>There are two mechanisms. <b>S<sub>N</sub>2</b> is one step: the nucleophile attacks as the halide leaves (typical for primary halogenoalkanes). <b>S<sub>N</sub>1</b> is two steps: the halide leaves first to make a carbocation, which the nucleophile then attacks (typical for tertiary). With hot <b>ethanolic</b> KOH, OH⁻ acts as a base instead and removes H⁺, giving an alkene (<b>elimination</b>).</p>`,
 `S<sub>N</sub>2 is like a revolving door: one person comes in as the other goes out. S<sub>N</sub>1 is like a room where someone leaves first and a new person walks in later.`,
 ['The C–X bond is polar; carbon is δ+.','Nucleophilic substitution: OH⁻ → alcohol, CN⁻ → nitrile, NH₃ → amine.','Reactivity: C–I > C–Br > C–Cl (bond strength).','Aqueous NaOH → substitution; hot ethanolic KOH → elimination.']),
 [['What forms when 1-bromopropane is warmed with aqueous NaOH?','Propan-1-ol.'],
  ['Which mechanism does 2-bromo-2-methylpropane follow?','S<sub>N</sub>1: it is tertiary, so it forms a stable tertiary carbocation.'],
  ['Why does KCN increase the length of the carbon chain?','The cyanide carbon becomes bonded to the chain, adding one carbon.'],
  ['What product forms when 2-bromopropane is heated with ethanolic KOH?','Propene (by elimination of HBr).']]);

add('pu-oh',big(`<p>Alcohols contain the <b>–OH</b> group. That group can form <b>hydrogen bonds</b>, so alcohols have much higher boiling points than alkanes of similar size, and the small ones mix completely with water.</p>
 <p>Alcohols are classified by how many carbons are attached to the carbon carrying the OH: <b>primary</b> (one), <b>secondary</b> (two) or <b>tertiary</b> (three). This matters for <b>oxidation</b> with acidified potassium dichromate (orange → green). Primary alcohols oxidise to aldehydes (distil them off as they form) and then to carboxylic acids (heat under reflux). Secondary alcohols give ketones. Tertiary alcohols do not oxidise, because there is no hydrogen on the carbon with the OH.</p>
 <p>Other key reactions: <b>dehydration</b> to alkenes (hot conc. H₂SO₄ or Al₂O₃), <b>substitution</b> by halides to make halogenoalkanes, <b>esterification</b> with carboxylic acids, and burning as fuels.</p>`,
 `Oxidising an alcohol needs a hydrogen to remove from the carbon holding the OH. A tertiary alcohol has none, so it is like trying to pay with an empty wallet.`,
 ['–OH group: hydrogen bonding, higher boiling points, water-soluble when small.','Primary → aldehyde → carboxylic acid; secondary → ketone; tertiary: no reaction.','Distil for the aldehyde; reflux for the acid.','Dehydration with conc. H₂SO₄ or Al₂O₃ gives an alkene.']),
 [['Classify propan-2-ol.','Secondary: the C with the OH is bonded to two other carbons.'],
  ['What colour change shows that an alcohol has been oxidised by acidified dichromate?','Orange to green.'],
  ['How do you make ethanoic acid from ethanol?','Heat under reflux with excess acidified potassium dichromate.'],
  ['Why is ethanol soluble in water but hexanol much less so?','Both can hydrogen bond, but hexanol’s long non-polar chain disrupts the water’s hydrogen bonding.']]);

add('pu-phenol',big(`<p>Phenol is an –OH group attached directly to a benzene ring. That small change makes it very different from an alcohol. A lone pair on the oxygen overlaps with the ring’s delocalised electrons, which does two things.</p>
 <p>First, it makes phenol <b>weakly acidic</b>. When phenol loses H⁺, the negative charge on the phenoxide ion spreads into the ring and is stabilised. Phenol reacts with NaOH, but it is too weak to react with carbonates (unlike carboxylic acids).</p>
 <p>Second, it makes the ring <b>much more reactive</b> towards electrophiles, because the ring now has more electron density. Phenol decolourises bromine water at room temperature, with no catalyst, and gives a white precipitate of 2,4,6-tribromophenol. It also nitrates with dilute nitric acid. Phenols are used to make antiseptics, plastics and dyes.</p>`,
 `The oxygen’s lone pair is like an extra power supply plugged into the benzene ring: the ring becomes "charged up" with electrons and reacts much more readily.`,
 ['Lone pair on O is delocalised into the ring.','Phenol is a weak acid: reacts with NaOH, not with Na₂CO₃.','Ring is activated: bromine water gives white 2,4,6-tribromophenol.','Acidity order: ethanol < water < phenol < carboxylic acids.']),
 [['Write the equation for phenol with sodium hydroxide.','C₆H₅OH + NaOH → C₆H₅ONa + H₂O.'],
  ['Why does phenol react with bromine more easily than benzene?','The O lone pair increases the electron density of the ring, making it more attractive to electrophiles.'],
  ['How could you tell phenol from ethanol using bromine water?','Phenol decolourises it and forms a white precipitate; ethanol does not.'],
  ['Why is phenol more acidic than ethanol?','The phenoxide ion’s negative charge is delocalised into the ring, stabilising it.']]);

add('pu-carbonyl',big(`<p>Aldehydes and ketones both contain the <b>C=O (carbonyl)</b> group. In aldehydes it is at the end of the chain (–CHO); in ketones it is in the middle. The C=O bond is polar: oxygen is δ− and carbon is δ+, so <b>nucleophiles attack the carbon</b>.</p>
 <p>Their typical reaction is <b>nucleophilic addition</b>: for example HCN adds to make a hydroxynitrile, and NaBH₄ (a source of H⁻) reduces them to alcohols. Because the C=O group is flat, a nucleophile can attack from either side, which often gives a racemic mixture.</p>
 <p>To tell them apart, remember that aldehydes can be <b>oxidised</b> further and ketones cannot. So aldehydes give a silver mirror with Tollens’ reagent and a brick-red precipitate with Fehling’s or Benedict’s solution, while ketones do nothing. 2,4-DNPH gives an orange precipitate with both, which shows a carbonyl is present.</p>`,
 `An aldehyde is a carbonyl with a hydrogen still attached, a "spare handle" that oxidising agents can grab. A ketone has carbon groups on both sides and no handle.`,
 ['C=O is polar; nucleophiles attack the δ+ carbon.','Nucleophilic addition: HCN, NaBH₄ (reduction to alcohols).','2,4-DNPH: orange precipitate with any aldehyde or ketone.','Tollens’ (silver mirror) and Fehling’s (brick red) only with aldehydes.']),
 [['Name CH₃COCH₃.','Propanone (acetone).'],
  ['What forms when propanal is reduced with NaBH₄?','Propan-1-ol.'],
  ['What do you see when an aldehyde is warmed with Tollens’ reagent?','A silver mirror forms on the inside of the tube.'],
  ['Why is KCN added in the reaction with HCN?','It supplies CN⁻ ions, the nucleophile; HCN itself is a weak acid and gives very few.']]);

add('pu-acid',big(`<p>Carboxylic acids contain the <b>–COOH</b> group. They are <b>weak acids</b>: they partly give away H⁺ to form carboxylate ions (–COO⁻), whose negative charge is shared over two oxygens. They are strong enough to react with carbonates, giving off CO₂, which is a handy test.</p>
 <p>They react like other acids with metals, bases and carbonates to form salts. Their most important organic reaction is <b>esterification</b>: heating with an alcohol and a little concentrated sulfuric acid forms an <b>ester</b> and water. It is reversible, so the yield is limited by equilibrium. Esters often smell fruity and are used in flavourings and perfumes.</p>
 <p>Carboxylic acids are made by oxidising primary alcohols or aldehydes, or by hydrolysing nitriles. Chlorine atoms near the –COOH group make the acid stronger, because they pull electron density away and stabilise the carboxylate ion.</p>`,
 `The carboxylate ion shares its negative charge between two oxygens, like two people carrying a heavy box together. Sharing the load makes it stable, which is why the acid lets go of its H⁺.`,
 ['–COOH: weak acid; carboxylate ion stabilised by delocalisation.','Reacts with carbonates to give CO₂ (fizzing).','Acid + alcohol ⇌ ester + water (conc. H₂SO₄ catalyst, reversible).','Electron-withdrawing groups (like Cl) increase acid strength.']),
 [['Name the ester formed from ethanoic acid and methanol.','Methyl ethanoate.'],
  ['Write the equation for ethanoic acid and sodium carbonate.','2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂.'],
  ['Why is esterification done under reflux?','To heat for a long time without losing the volatile reactants and products.'],
  ['Which is stronger: CH₃COOH or ClCH₂COOH?','ClCH₂COOH: chlorine withdraws electrons and stabilises the anion.']]);

add('pu-deriv',big(`<p>Acyl chlorides, acid anhydrides, esters and amides are all <b>derivatives</b> of carboxylic acids: the –OH of –COOH is replaced by –Cl, –OCOR, –OR or –NH₂. They share one key reaction: <b>nucleophilic addition–elimination</b>. A nucleophile adds to the δ+ carbonyl carbon, then the C=O reforms and the leaving group is pushed out.</p>
 <p>How easily this happens depends on how good the leaving group is. <b>Acyl chlorides</b> are the most reactive: they react vigorously with water (giving steamy HCl fumes), with alcohols (making esters, without needing a catalyst or reaching equilibrium), and with ammonia and amines (making amides). <b>Anhydrides</b> do the same more gently, which is why industry uses them to make aspirin.</p>
 <p><b>Esters</b> and <b>amides</b> are much less reactive, but they can be <b>hydrolysed</b> by heating with acid or alkali. Alkaline hydrolysis of fats (esters) makes soap. Amide bonds hold proteins and nylon together.</p>`,
 `The derivatives are a ladder of reactivity: acyl chlorides at the top (reactive, with an excellent leaving group), amides at the bottom (very stable, which is why proteins don’t fall apart).`,
 ['Mechanism: nucleophilic addition–elimination.','Reactivity: acyl chloride > anhydride > ester > amide.','Acyl chloride + water → acid + HCl; + alcohol → ester; + amine → amide.','Esters and amides are hydrolysed by acid or alkali.']),
 [['What forms when ethanoyl chloride reacts with ammonia?','Ethanamide (and ammonium chloride).'],
  ['Why is it better to make an ester from an acyl chloride than from a carboxylic acid?','The reaction is fast, goes to completion (not reversible) and needs no catalyst.'],
  ['What are the products of hydrolysing methyl ethanoate with NaOH?','Sodium ethanoate and methanol.'],
  ['What is saponification?','Alkaline hydrolysis of a fat or oil (a triester), giving glycerol and soap (carboxylate salts).']]);
})();
