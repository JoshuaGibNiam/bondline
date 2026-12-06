/* Bondline toolkit v45: flashcards with spaced repetition (a simplified SM-2). Progress is kept in this browser
   (localStorage "bondline.fc"). Definitions are written in Bondline's own words; check your syllabus for exact wording. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc;
  var DECKS = {
    ions: ['Ion tests and colours', [
      ['Cu²⁺(aq) + a little NaOH(aq)', 'Pale blue precipitate of Cu(OH)₂, insoluble in excess'], ['Cu²⁺(aq) + excess NH₃(aq)', 'Deep blue solution, [Cu(NH₃)₄(H₂O)₂]²⁺'], ['Fe²⁺(aq) + NaOH(aq)', 'Green precipitate of Fe(OH)₂, turning brown at the surface in air'], ['Fe³⁺(aq) + NaOH(aq)', 'Red-brown precipitate of Fe(OH)₃'],
      ['Fe³⁺(aq) + SCN⁻(aq)', 'Blood-red solution'], ['Al³⁺(aq) + NaOH(aq), then excess', 'White precipitate that dissolves in excess (amphoteric)'], ['Zn²⁺(aq) + NH₃(aq), then excess', 'White precipitate that dissolves in excess ammonia'], ['Mg²⁺(aq) + NaOH(aq)', 'White precipitate, insoluble in excess'],
      ['NH₄⁺: test', 'Warm with NaOH(aq): ammonia gas turns damp red litmus blue'], ['Cl⁻: test and result', 'Acidify with HNO₃, add AgNO₃: white AgCl, dissolves in dilute NH₃'], ['Br⁻: test and result', 'Acidified AgNO₃: cream AgBr, dissolves in concentrated NH₃'], ['I⁻: test and result', 'Acidified AgNO₃: yellow AgI, insoluble in NH₃'],
      ['SO₄²⁻: test and result', 'Acidify, add BaCl₂(aq): white precipitate of BaSO₄'], ['CO₃²⁻: test and result', 'Add dilute acid: fizzing; CO₂ turns limewater milky'], ['NO₃⁻: test', 'Warm with NaOH and aluminium (Devarda’s alloy): NH₃ turns damp red litmus blue'], ['[Co(H₂O)₆]²⁺ and [CoCl₄]²⁻', 'Pink and blue'],
      ['Cr₂O₇²⁻ → Cr³⁺ (colour change)', 'Orange to green'], ['MnO₄⁻ → Mn²⁺ (colour change)', 'Purple to colourless (very pale pink)'], ['I₂ in water / with starch', 'Brown (yellow when dilute) / blue-black'], ['[Ni(H₂O)₆]²⁺', 'Green']]],
    gases: ['Gas tests and flame colours', [
      ['Hydrogen: test', 'Lighted splint gives a squeaky pop'], ['Oxygen: test', 'Relights a glowing splint'], ['Carbon dioxide: test', 'Turns limewater milky (cloudy)'], ['Chlorine: test', 'Bleaches damp litmus paper (turns red first, then white)'], ['Ammonia: test', 'Turns damp red litmus blue; white smoke with HCl'],
      ['Lithium flame colour', 'Crimson red'], ['Sodium flame colour', 'Yellow-orange'], ['Potassium flame colour', 'Lilac'], ['Calcium flame colour', 'Brick red (orange-red)'], ['Barium flame colour', 'Apple green (pale green)'], ['Copper(II) flame colour', 'Blue-green'], ['Strontium flame colour', 'Red (crimson)']]],
    organic: ['Organic reagents and tests', [
      ['Bromine water + an alkene', 'Orange to colourless (electrophilic addition)'], ['Acidified K₂Cr₂O₇ + a primary or secondary alcohol, warm', 'Orange to green (alcohol oxidised)'], ['Tollens’ reagent + an aldehyde, warm', 'Silver mirror (ketones: no change)'], ['Fehling’s solution + an aldehyde, warm', 'Blue to brick-red precipitate of Cu₂O'],
      ['2,4-DNPH + an aldehyde or ketone', 'Orange precipitate (melting point identifies the carbonyl)'], ['Iodine + NaOH(aq) (iodoform test)', 'Pale yellow CHI₃ precipitate with CH₃CO– or CH₃CH(OH)– groups'], ['NaHCO₃ + a carboxylic acid', 'Fizzing (CO₂)'], ['Acidified AgNO₃ + a halogenoalkane in ethanol, warm', 'Precipitate of AgX: chloride slowest, iodide fastest'],
      ['Ethanol → ethene: reagent and conditions', 'Excess hot concentrated H₂SO₄ (or Al₂O₃ at 300 °C)'], ['Alkene → alcohol (industrial)', 'Steam, H₃PO₄ catalyst, 300 °C, 60 atm'], ['Primary alcohol → carboxylic acid', 'Excess acidified K₂Cr₂O₇, heat under reflux'], ['Primary alcohol → aldehyde', 'Acidified K₂Cr₂O₇, distil off the aldehyde as it forms'],
      ['Halogenoalkane → alcohol', 'NaOH(aq), heat under reflux (nucleophilic substitution)'], ['Halogenoalkane → alkene', 'NaOH in ethanol, heat (elimination)'], ['Halogenoalkane → nitrile', 'KCN in ethanol, heat under reflux (adds one carbon)'], ['Nitrile → carboxylic acid', 'Dilute acid, heat under reflux (hydrolysis)'],
      ['Aldehyde or ketone → alcohol', 'NaBH₄ (reduction)'], ['Benzene → nitrobenzene', 'Concentrated HNO₃ and H₂SO₄, below 55 °C'], ['Benzene → methylbenzene', 'CH₃Cl with AlCl₃ catalyst (Friedel–Crafts alkylation)'], ['Carboxylic acid + alcohol → ester', 'Concentrated H₂SO₄ catalyst, heat']]],
    defs: ['Definitions', [
      ['Relative atomic mass, Ar', 'The weighted mean mass of an atom of an element, compared with 1/12 of the mass of a carbon-12 atom'], ['Isotopes', 'Atoms of the same element with the same number of protons but different numbers of neutrons'], ['First ionisation energy', 'The energy needed to remove one electron from each atom in one mole of gaseous atoms, forming one mole of gaseous 1+ ions'],
      ['Electronegativity', 'The ability of an atom to attract the bonding pair of electrons in a covalent bond'], ['Standard enthalpy change of formation', 'The enthalpy change when one mole of a compound forms from its elements in their standard states, under standard conditions'], ['Standard enthalpy change of combustion', 'The enthalpy change when one mole of a substance burns completely in oxygen under standard conditions'],
      ['Activation energy', 'The minimum energy that colliding particles need for a reaction to happen'], ['Catalyst', 'A substance that speeds up a reaction by providing a route with a lower activation energy, and is unchanged at the end'], ['Le Chatelier’s principle', 'If the conditions of a system at equilibrium change, the position of equilibrium shifts to oppose the change'],
      ['Dynamic equilibrium', 'Forward and reverse reactions happen at the same rate, so concentrations stay constant (closed system)'], ['Brønsted–Lowry acid', 'A proton (H⁺) donor'], ['Buffer solution', 'A solution that resists changes in pH when small amounts of acid or alkali are added'], ['Oxidising agent', 'A species that accepts electrons (and is itself reduced)'],
      ['Ligand', 'A molecule or ion with a lone pair that forms a dative bond to a central metal ion'], ['Transition element', 'A d-block element that forms one or more stable ions with a partly filled d sub-shell'], ['Lattice energy (formation)', 'The enthalpy change when one mole of an ionic solid forms from its gaseous ions'],
      ['Half-life', 'The time taken for the amount (or concentration) of a reactant, or of radioactive nuclei, to fall to half'], ['Standard electrode potential', 'The voltage of a half-cell compared with the standard hydrogen electrode, at 298 K, 1 mol dm⁻³ and 100 kPa'], ['Homologous series', 'A family of compounds with the same functional group and general formula, each member differing by CH₂'],
      ['Nucleophile', 'An electron-pair donor that attacks an electron-poor (δ+) atom'], ['Electrophile', 'An electron-pair acceptor that attacks an electron-rich region'], ['Chiral centre', 'A carbon atom bonded to four different groups'], ['Stereoisomers', 'Same structural formula, different arrangement of atoms in space'], ['Rate constant, k', 'The constant linking rate to concentrations in the rate equation; it changes only with temperature (and a catalyst)']]],
    named: ['Named processes and reactions', [
      ['Haber process', 'N₂ + 3H₂ ⇌ 2NH₃; iron catalyst, about 450 °C, 200 atm'], ['Contact process', '2SO₂ + O₂ ⇌ 2SO₃; V₂O₅ catalyst, about 450 °C, 1–2 atm'], ['Ostwald process', 'NH₃ oxidised to NO over Pt/Rh, then to NO₂ and HNO₃'], ['Chlor-alkali process', 'Electrolysis of brine: Cl₂, H₂ and NaOH'],
      ['Fermentation', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; yeast, 30–40 °C, no air'], ['Cracking', 'Long alkanes broken into shorter alkanes and alkenes (zeolite catalyst, ~450 °C)'], ['Thermite reaction', '2Al + Fe₂O₃ → Al₂O₃ + 2Fe: aluminium is more reactive'], ['Blast furnace (reduction step)', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂'],
      ['Saponification', 'Ester + NaOH → carboxylate salt + alcohol (soap from fats)'], ['Friedel–Crafts acylation', 'Benzene + acyl chloride, AlCl₃ → aromatic ketone'], ['Markovnikov’s rule', 'In HX addition, H goes to the carbon that already has more H atoms (via the more stable carbocation)'], ['Hess’s law', 'The total enthalpy change is the same whatever route is taken, if the start and end are the same']]]
  };
  var DAY = 864e5;
  function load() { return B.store('fc') || {}; }
  function save(s) { B.store('fc', s); }
  function key(d, i) { return d + ':' + i; }
  B.def('flashcards', function (root) {
    var S = load(), q = [], cur = null, flipped = false, deck = 'ions', rev = false;
    function counts(d) { var now = Date.now(), c = DECKS[d][1], due = 0, fresh = 0, known = 0; c.forEach(function (x, i) { var s = S[key(d, i)]; if (!s) fresh++; else if (s.due <= now) due++; else if (s.iv >= 7) known++; }); return { due: due, fresh: fresh, known: known, n: c.length }; }
    function home() {
      root.innerHTML = '<p>Rate each card after you flip it. Cards you find easy come back less often; cards you miss come back soon. Up to 10 new cards a session.</p><div class="tk-grid2">' + Object.keys(DECKS).map(function (d) { var c = counts(d); return '<button class="tk-box" data-d="' + d + '" style="text-align:left;cursor:pointer;font:inherit"><b>' + DECKS[d][0] + '</b><br><span class="tk-note">' + c.n + ' cards · ' + c.due + ' due · ' + c.fresh + ' new · ' + c.known + ' well known</span><span class="tk-bar" style="--w:' + Math.round(100 * (c.n - c.fresh) / c.n) + '%;display:block;width:100%;margin-top:8px"></span></button>'; }).join('') + '</div><label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="fcRev"' + (rev ? ' checked' : '') + '> Reverse the cards (see the answer, recall the question)</label><p class="tk-note">Progress is saved on this device.</p>';
      root.querySelector('.tk-grid2').onclick = function (e) { var b = e.target.closest('[data-d]'); if (b) { deck = b.dataset.d; rev = $('#fcRev').checked; start(); } };
    }
    function start() {
      var now = Date.now(), c = DECKS[deck][1], due = [], fresh = [];
      c.forEach(function (x, i) { var s = S[key(deck, i)]; if (!s) fresh.push(i); else if (s.due <= now) due.push(i); });
      q = due.sort(function () { return Math.random() - .5; }).concat(fresh.slice(0, 10));
      if (!q.length) { root.innerHTML = '<p class="tk-good">Nothing due in this deck. Come back tomorrow, or practise anyway.</p><div class="tk-row"><button class="tk-btn pri" id="fcAll">Practise the whole deck</button><button class="tk-btn" id="fcH">All decks</button></div>'; $('#fcAll').onclick = function () { q = c.map(function (x, i) { return i; }).sort(function () { return Math.random() - .5; }); show(); }; $('#fcH').onclick = home; return; }
      show();
    }
    function show() {
      if (!q.length) { root.innerHTML = '<div class="tk-big"><b>Session done</b></div><p>' + DECKS[deck][0] + ': ' + counts(deck).due + ' still due.</p><button class="tk-btn pri" id="fcH">All decks</button>'; $('#fcH').onclick = home; return; }
      cur = q[0]; flipped = false; var card = DECKS[deck][1][cur], front = rev ? card[1] : card[0], back = rev ? card[0] : card[1];
      root.innerHTML = '<div class="tk-row" style="justify-content:space-between"><span class="tk-tag">' + DECKS[deck][0] + '</span><span class="tk-note">' + q.length + ' left</span></div>' +
        '<button id="fcC" class="tk-box" style="width:100%;min-height:200px;font:inherit;cursor:pointer;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;font-size:21px;gap:12px"><b>' + esc(front) + '</b><span id="fcBk" hidden style="color:#1f5fd1;font-size:19px">' + esc(back) + '</span><span class="tk-note" id="fcHint" style="font-size:13px">Tap to flip (space)</span></button>' +
        '<div class="tk-row" id="fcR" hidden><button class="tk-btn bad" data-g="0">Again</button><button class="tk-btn" data-g="1">Hard</button><button class="tk-btn ok" data-g="2">Good</button><button class="tk-btn" data-g="3">Easy</button></div><p><button class="tk-btn" id="fcH">All decks</button></p>';
      $('#fcC').onclick = flip; $('#fcH').onclick = home;
      $('#fcR').onclick = function (e) { var b = e.target.closest('[data-g]'); if (b) grade(+b.dataset.g); };
    }
    function flip() { if (flipped) return; flipped = true; $('#fcBk').hidden = false; $('#fcHint').hidden = true; $('#fcR').hidden = false; }
    function grade(g) {
      var k = key(deck, cur), s = S[k] || { ef: 2.5, iv: 0, n: 0 };
      if (g === 0) { s.n = 0; s.iv = 0; s.ef = Math.max(1.3, s.ef - 0.2); q.push(q.shift()); s.due = Date.now() + 10 * 60000; }
      else { s.n++; s.ef = Math.max(1.3, s.ef + [0, -0.15, 0, 0.15][g]); s.iv = s.n === 1 ? (g === 3 ? 3 : 1) : s.n === 2 ? (g === 1 ? 2 : 4) : Math.round(s.iv * s.ef * (g === 1 ? 0.7 : g === 3 ? 1.3 : 1)); s.due = Date.now() + s.iv * DAY; q.shift(); }
      S[k] = s; save(S); show();
    }
    function key2(e) { if (!document.getElementById('fcC')) { removeEventListener('keydown', key2); return; } if (e.target.closest('input,textarea,select')) return; if (e.key === ' ') { e.preventDefault(); flip(); } else if (flipped && /^[1-4]$/.test(e.key)) grade(+e.key - 1); }
    addEventListener('keydown', key2); B.cleanup = function () { removeEventListener('keydown', key2); };
    home();
  });
})();
