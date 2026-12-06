/* Bondline toolkit v46: inorganic chemistry 2. Period 3 explorer, Group 2 and Group 17 lab, redox titration simulator,
   isomerism in complexes (three.js).
   Data sources:
   - Melting points: CRC Handbook of Chemistry and Physics (97th ed.), cross-checked with Greenwood & Earnshaw, Chemistry of the
     Elements (2nd ed.). Data books differ by up to about 2% for the refractory oxides (MgO, Al2O3); these are the usual A Level values.
   - Pauling electronegativities: CRC Handbook / IUPAC. Ionic radii (6-coordinate): Shannon (1976), as in Housecroft & Sharpe.
   - Group 2 solubilities (mol per 100 g water, 298 K): Nuffield Advanced Chemistry data book (as quoted by Chemguide).
     Carbonate decomposition temperatures: approximate values from Greenwood & Earnshaw (depend on CO2 pressure and heating rate).
   - Standard electrode potentials: Atkins' Physical Chemistry / CRC Handbook.
   - cis-[Co(NH3)4Cl2]+ violet ("violeo") and trans green ("praseo"): Werner (1907); Greenwood & Earnshaw ch. 26.
   - Cisplatin binding to adjacent guanine N7 atoms on DNA: Housecroft & Sharpe, Inorganic Chemistry (5th ed.), ch. 23. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig, chem = B.chem;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function css() {
    if (document.getElementById('tk-inorganic2-css')) return;
    var s = document.createElement('style'); s.id = 'tk-inorganic2-css';
    s.textContent = '.i2-els{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;margin:8px 0}' +
      '.i2-els button{font:inherit;min-height:44px;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:pointer;padding:4px 2px;line-height:1.1}' +
      '.i2-els button b{display:block;font-size:17px}.i2-els button small{display:block;font-size:10.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.i2-els button.on{background:#121a24;color:#fff;border-color:#121a24}.i2-els button.on small{color:#c9d3df}' +
      '.i2-eq{font-size:16px;line-height:1.8;padding:6px 10px;border-radius:10px;background:#f4f7fc;border:1px solid var(--line);margin:6px 0;overflow-wrap:anywhere}' +
      '.i2-eq .ar{color:var(--mut);margin:0 6px}.i2-eq small{font-size:.72em;color:var(--mut)}' +
      '.i2-tabs{flex-wrap:wrap}.i2-tabs button{min-height:36px}' +
      '.i2-grid{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr));gap:5px;align-items:stretch;margin:8px 0}' +
      '.i2-grid button{font:inherit;font-size:14px;min-height:44px;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:pointer;padding:4px}' +
      '.i2-grid button.on{outline:3px solid #1f5fd1;outline-offset:1px}.i2-grid span{font-size:12.5px;color:var(--mut);display:flex;align-items:center;justify-content:center;text-align:center;font-weight:600}' +
      '.i2-act{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.i2-act .tk-btn{min-height:40px}' +
      '.i2-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.i2-chips button{font:inherit;font-size:14px;min-height:38px;padding:5px 11px;border-radius:999px;border:1px solid var(--line);background:#fff;cursor:pointer}' +
      '.i2-chips button.on{background:#121a24;color:#fff;border-color:#121a24}' +
      '.i2-3d{display:grid;grid-template-columns:1fr 1fr;gap:10px;position:relative}.i2-3d canvas{height:320px}' +
      '.i2-3d figure{margin:0;min-width:0}.i2-3d figcaption{font-size:14px;text-align:center;margin-top:4px}' +
      '.i2-mir{position:absolute;left:50%;top:6px;height:306px;border-left:2px dashed #8aa0b8;transform:translateX(-1px);pointer-events:none}' +
      '.i2-geo tbody th{width:26%!important}.i2-geo td{width:37%}.i2-tab td,.i2-tab th{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:14px}' +
      '.i2-calc .tk-f{min-width:200px}.i2-ok{color:#1f8a5b;font-weight:700}.i2-no{color:#c62828;font-weight:700}' +
      '.i2-two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.i2-nar{grid-template-columns:minmax(0,240px) minmax(0,1fr)}.i2-rx{grid-template-columns:minmax(260px,360px) minmax(0,1fr)}' +
      '@media (max-width:900px){.i2-two,.i2-nar,.i2-rx{grid-template-columns:minmax(0,1fr)}}' +
      '@media (max-width:600px){.i2-3d canvas{height:230px}.i2-mir{height:216px}.i2-els button b{font-size:15px}.i2-eq{font-size:15px}}';
    document.head.appendChild(s);
  }
  function tabs(list, cur, cls) { return '<div class="tk-tabs i2-tabs ' + (cls || '') + '">' + list.map(function (t) { return '<button data-t="' + t[0] + '"' + (t[0] === cur ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>'; }
  function onTabs(el, cb) { el.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (!b) return; $$('button', el).forEach(function (x) { x.classList.toggle('on', x === b); }); cb(b.dataset.t); }); }

  // ---------- equations: '2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)' → HTML, with a conservation check ----------
  function chg(f) {
    var m;
    if ((m = /^(.*\])(\d*)([+\-])$/.exec(f))) return [m[1], (m[2] || '1') + m[3]];
    if ((m = /^([A-Z][a-z]?)(\d)([+\-])$/.exec(f))) return [m[1], m[2] + m[3]];
    if ((m = /^(.*?)(\d*)([+\-])$/.exec(f)) && m[1]) { var d = m[2]; return d.length >= 2 ? [m[1] + d.slice(0, -1), d.slice(-1) + m[3]] : [m[1] + d, '1' + m[3]]; }
    return [f, ''];
  }
  function tok(t) {
    t = t.trim(); var st = '', m = /\((s|l|g|aq)\)$/.exec(t); if (m) { st = m[1]; t = t.slice(0, m.index); }
    var n = 1, c = /^(\d+)(?=[A-Z\[(e])/.exec(t); if (c) { n = +c[1]; t = t.slice(c[1].length); }
    return { n: n, f: t, st: st };
  }
  var CHECKED = {};
  function check(s) {
    if (CHECKED[s]) return; CHECKED[s] = 1;
    try {
      var sides = s.split(/\s(?:->|<=>)\s/), tot = [{}, {}], q = [0, 0];
      sides.forEach(function (sd, i) { sd.split(' + ').forEach(function (t) { var k = tok(t), c = chg(k.f), p = B.parseFormula(c[1] ? c[0] + '^' + c[1] : c[0]); for (var el in p.counts) tot[i][el] = (tot[i][el] || 0) + p.counts[el] * k.n; q[i] += p.charge * k.n; }); });
      var bad = q[0] !== q[1] || Object.keys(tot[0]).concat(Object.keys(tot[1])).some(function (el) { return tot[0][el] !== tot[1][el]; });
      if (bad) console.warn('inorganic2: unbalanced equation', s);
    } catch (e) { console.warn('inorganic2: cannot parse', s, e.message); }
  }
  function eqH(s, plain) {
    check(s);
    var h = s.split(/\s(->|<=>)\s/).map(function (p, i) {
      if (i % 2) return '<span class="ar">' + (p === '->' ? '→' : '⇌') + '</span>';
      return p.split(' + ').map(function (t) { var k = tok(t); return '<span class="tk-sp">' + (k.n > 1 ? k.n : '') + chem(k.f) + (k.st ? '<small>(' + k.st + ')</small>' : '') + '</span>'; }).join(' + ');
    }).join('');
    return plain ? h : '<div class="i2-eq">' + h + '</div>';
  }

  // ---------- simple SVG bar chart ----------
  function bars(items, o) {
    var W = 420, H = o.h || 240, L = 48, R = 8, T = 22, Bt = H - 44, n = items.length, bw = (W - L - R) / n;
    var lg = !!o.log, lo = lg ? Math.log10(o.min) : (o.min || 0), hi = lg ? Math.log10(o.max) : o.max;
    var y = function (v) { var t = lg ? Math.log10(v) : v; return Bt - (t - lo) / (hi - lo) * (Bt - T); };
    var s = '<svg class="tk-svg" style="max-width:640px" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.title || 'bar chart') + '">';
    (o.ticks || []).forEach(function (t) { var Y = y(t); s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y + '" y2="' + Y + '" stroke="#e1e7ef"/><text x="' + (L - 5) + '" y="' + (Y + 4) + '" font-size="11" text-anchor="end" fill="#5a6878">' + (o.tfmt ? o.tfmt(t) : t) + '</text>'; });
    s += '<text x="12" y="' + ((T + Bt) / 2) + '" font-size="12" font-weight="600" text-anchor="middle" transform="rotate(-90 12 ' + ((T + Bt) / 2) + ')" fill="#121a24">' + esc(o.ylab || '') + '</text>';
    items.forEach(function (it, i) {
      var x = L + i * bw, cx = x + bw / 2;
      s += '<g data-i="' + i + '" style="cursor:' + (o.click ? 'pointer' : 'default') + '"><rect x="' + x + '" y="' + T + '" width="' + bw + '" height="' + (Bt - T) + '" fill="transparent"/>';
      if (it.v != null) {
        var Y = Math.min(Bt - 1, y(it.v));
        s += '<rect x="' + (x + bw * 0.17) + '" y="' + Y + '" width="' + (bw * 0.66) + '" height="' + (Bt - Y) + '" rx="3" fill="' + (it.hi ? '#1f5fd1' : (it.col || '#b8cdf5')) + '"/>';
        s += '<text x="' + cx + '" y="' + (Y - 5) + '" font-size="12" text-anchor="middle" fill="' + (it.hi ? '#1f5fd1' : '#5a6878') + '" font-weight="' + (it.hi ? 700 : 400) + '">' + esc(it.lab != null ? it.lab : it.v) + '</text>';
      } else s += '<text x="' + cx + '" y="' + (Bt - 6) + '" font-size="11" text-anchor="middle" fill="#8796a8">' + esc(it.lab || '—') + '</text>';
      s += '<text x="' + cx + '" y="' + (Bt + 16) + '" font-size="14" font-weight="700" text-anchor="middle" fill="' + (it.hi ? '#1f5fd1' : '#121a24') + '">' + esc(it.l) + '</text>';
      if (it.sub) s += '<text x="' + cx + '" y="' + (Bt + 31) + '" font-size="11" text-anchor="middle" fill="#5a6878">' + esc(it.sub) + '</text>';
      s += '</g>';
    });
    s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Bt + '" y2="' + Bt + '" stroke="#9aa7b6"/></svg>';
    return s;
  }

  // ======================================================================================
  // 1. Period 3 explorer
  // ======================================================================================
  var P3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
  var CHI = { Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16, Ar: null, O: 3.44 }; // Pauling (CRC)
  var K2C = function (k) { return Math.round(k - 273); };
  // Elements. mp in K (CRC). ph = pH of the water after the element reacts (null = no reaction with water).
  var ELS = {
    Na: { f: 'Na', st: 'Giant metallic lattice', bond: 'Metallic: Na⁺ ions in a sea of delocalised electrons (one per atom)', mp: 371, cond: 'Good conductor: delocalised electrons move through the lattice', o2: ['4Na(s) + O2(g) -> 2Na2O(s)', 'Burns with a bright yellow-orange flame, leaving a white solid. (In plenty of oxygen some sodium peroxide, Na₂O₂, forms too.)'], w: [['2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)'], 'Floats, melts into a silvery ball, fizzes and darts about. The colourless solution left is strongly alkaline.'], ph: 14 },
    Mg: { f: 'Mg', st: 'Giant metallic lattice', bond: 'Metallic: Mg²⁺ ions and two delocalised electrons per atom', mp: 923, cond: 'Good conductor (better than Na: more delocalised electrons)', o2: ['2Mg(s) + O2(g) -> 2MgO(s)', 'Burns with a brilliant white flame, leaving a white powder.'], w: [['Mg(s) + 2H2O(l) -> Mg(OH)2(s) + H2(g)', 'Mg(s) + H2O(g) -> MgO(s) + H2(g)'], 'Cold water: a very slow reaction (a few bubbles after hours); the water becomes weakly alkaline because Mg(OH)₂ is only slightly soluble. Heated in steam, magnesium burns with a bright white glow, giving MgO and hydrogen.'], ph: 10 },
    Al: { f: 'Al', st: 'Giant metallic lattice', bond: 'Metallic: Al³⁺ ions and three delocalised electrons per atom', mp: 933, cond: 'Good conductor (three delocalised electrons per atom)', o2: ['4Al(s) + 3O2(g) -> 2Al2O3(s)', 'A lump hardly reacts: a thin, tough layer of Al₂O₃ protects it. Aluminium powder sprinkled into a flame burns with bright white sparks, giving a white solid.'], w: [['2Al(s) + 3H2O(g) -> Al2O3(s) + 3H2(g)'], 'No visible reaction with cold water because of the protective oxide layer. Powdered aluminium reacts slowly with steam when heated.'], ph: 7 },
    Si: { f: 'Si', st: 'Giant covalent lattice (diamond structure)', bond: 'Covalent: each Si bonded to four others in a tetrahedral network', mp: 1687, cond: 'Semiconductor: conducts a little, more when heated', o2: ['Si(s) + O2(g) -> SiO2(s)', 'Reacts only when heated strongly in oxygen; burns slowly to a white solid.'], w: [[], 'No reaction with water under normal conditions (it reacts very slowly with steam at red heat).'], ph: 7 },
    P: { f: 'P4', st: 'Simple molecular (P₄ tetrahedra)', bond: 'Covalent P–P bonds inside each molecule; weak London forces between molecules', mp: 317, mpNote: 'white phosphorus', cond: 'Non-conductor: no free electrons or ions', o2: ['P4(s) + 5O2(g) -> P4O10(s)', 'White phosphorus catches fire spontaneously in air (it is stored under water). Bright white-yellow flame and dense clouds of white smoke. In a limited supply of oxygen P₄O₆ forms instead.'], w: [[], 'No reaction: it is stored under water to keep air away.'], ph: 7 },
    S: { f: 'S8', st: 'Simple molecular (S₈ crowned rings)', bond: 'Covalent S–S bonds inside each ring; London forces between molecules', mp: 388, mpNote: 'rhombic', cond: 'Non-conductor', o2: ['S(s) + O2(g) -> SO2(g)', 'Melts, then burns with a pale blue flame, giving a colourless, choking gas. (A little SO₃ forms too.)'], w: [[], 'No reaction with water.'], ph: 7 },
    Cl: { f: 'Cl2', st: 'Simple molecular (Cl₂)', bond: 'Covalent Cl–Cl bond; London forces between molecules', mp: 172, cond: 'Non-conductor', o2: ['', 'Does not react directly with oxygen. Its oxides (Cl₂O, ClO₂, Cl₂O₇) are made indirectly and are unstable, even explosive.'], w: [['Cl2(g) + H2O(l) <=> HCl(aq) + HClO(aq)'], 'Dissolves to give pale green chlorine water, which is acidic and bleaches indicator paper (HClO, chloric(I) acid, is the bleach).'], ph: 2 },
    Ar: { f: 'Ar', st: 'Monatomic (separate atoms)', bond: 'No bonds; very weak London forces between atoms', mp: 84, cond: 'Non-conductor', o2: ['', 'No reaction: argon has a full outer shell (3s²3p⁶).'], w: [[], 'No reaction.'], ph: null }
  };
  // Oxides. ox = oxidation number of the Period 3 element; nature; water equations; acid/base equations.
  var OXS = {
    Na: { f: 'Na2O', ox: '+1', st: 'Giant ionic lattice', bond: 'Ionic (Na⁺ and O²⁻)', mp: 1405, cond: 'Conducts when molten (ions free to move); not as a solid', nat: 'basic', w: ['Na2O(s) + H2O(l) -> 2NaOH(aq)'], wo: 'Reacts exothermically and dissolves to give a strongly alkaline solution of sodium hydroxide.', ph: 14, ab: [['Na2O(s) + 2HCl(aq) -> 2NaCl(aq) + H2O(l)', 'A basic oxide: neutralises acids. (Ionic: O²⁻ + 2H⁺ → H₂O.)']] },
    Mg: { f: 'MgO', ox: '+2', st: 'Giant ionic lattice', bond: 'Ionic (Mg²⁺ and O²⁻)', mp: 3125, cond: 'Conducts when molten; not as a solid', nat: 'basic', w: ['MgO(s) + H2O(l) -> Mg(OH)2(s)'], wo: 'Reacts slightly. Mg(OH)₂ is only slightly soluble, so the solution is only weakly alkaline (milk of magnesia).', ph: 10, phT: '9–10', ab: [['MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)', 'A basic oxide: neutralises acids (used in indigestion remedies).']] },
    Al: { f: 'Al2O3', ox: '+3', st: 'Giant ionic lattice (with some covalent character)', bond: 'Ionic, but the small, highly charged Al³⁺ polarises O²⁻, giving partial covalent character', mp: 2345, cond: 'Conducts when molten (it is electrolysed dissolved in molten cryolite to make aluminium)', nat: 'amphoteric', w: [], wo: 'Insoluble: no reaction with water, so the pH stays at 7.', ph: 7, ab: [['Al2O3(s) + 6HCl(aq) -> 2AlCl3(aq) + 3H2O(l)', 'Acts as a base with acids.'], ['Al2O3(s) + 2NaOH(aq) + 3H2O(l) -> 2NaAl(OH)4(aq)', 'Acts as an acid with hot, concentrated alkali: sodium tetrahydroxoaluminate forms.'], ['Al2O3(s) + 2OH-(aq) + 3H2O(l) -> 2[Al(OH)4]-(aq)', 'The same reaction as an ionic equation.']] },
    Si: { f: 'SiO2', ox: '+4', st: 'Giant covalent lattice', bond: 'Covalent: each Si bonded to four O, each O to two Si', mp: 1983, cond: 'Does not conduct, solid or molten (no ions or free electrons)', nat: 'acidic (weakly)', w: [], wo: 'Insoluble: no reaction with water, so the pH stays at 7. It is still classed as acidic because it reacts with bases.', ph: 7, ab: [['SiO2(s) + 2NaOH(aq) -> Na2SiO3(aq) + H2O(l)', 'Reacts with hot, concentrated NaOH (or molten NaOH) to give sodium silicate. No reaction with acids (except HF).'], ['SiO2(s) + CaO(s) -> CaSiO3(l)', 'In the blast furnace, the acidic SiO₂ impurity is removed as slag by the basic CaO.']] },
    P: { f: 'P4O10', ox: '+5', st: 'Simple molecular (P₄O₁₀ molecules)', bond: 'Covalent; London forces (and dipole–dipole) between molecules', mp: 613, mpNote: 'sublimes ≈ 633 K', cond: 'Non-conductor', nat: 'acidic', w: ['P4O10(s) + 6H2O(l) -> 4H3PO4(aq)'], wo: 'Reacts violently and exothermically with water, giving phosphoric(V) acid. A powerful drying agent.', ph: 1, phT: '0–1', ab: [['P4O10(s) + 12NaOH(aq) -> 4Na3PO4(aq) + 6H2O(l)', 'Acidic: neutralised by bases to give phosphate salts.']] },
    S: { f: 'SO3', alt: 'SO2', ox: '+6 (SO₃), +4 (SO₂)', st: 'Simple molecular', bond: 'Covalent; weak intermolecular forces', mp: 290, mpNote: 'SO₂ 200 K', cond: 'Non-conductor', nat: 'acidic', w: ['SO3(l) + H2O(l) -> H2SO4(aq)', 'SO2(g) + H2O(l) <=> H2SO3(aq)'], wo: 'SO₃ reacts violently to give sulfuric acid (pH 0–1). SO₂ dissolves to give sulfurous acid, a weaker acid (pH about 2–3).', ph: 1, phT: 'SO₃ 0–1; SO₂ ≈ 3', ab: [['SO3(g) + 2NaOH(aq) -> Na2SO4(aq) + H2O(l)', 'Acidic: gives sodium sulfate.'], ['SO2(g) + 2NaOH(aq) -> Na2SO3(aq) + H2O(l)', 'Gives sodium sulfite. (SO₂ is removed from power-station flue gases by bases such as CaO.)']] },
    Cl: { f: 'Cl2O7', ox: '+7', st: 'Simple molecular', bond: 'Covalent; weak intermolecular forces', mp: 182, cond: 'Non-conductor', nat: 'acidic', w: ['Cl2O7(l) + H2O(l) -> 2HClO4(aq)'], wo: 'Gives chloric(VII) acid (perchloric acid), one of the strongest acids. Cl₂O₇ is made indirectly and is explosive.', ph: 0, phT: '≈ 0', ab: [['Cl2O7(l) + 2NaOH(aq) -> 2NaClO4(aq) + H2O(l)', 'Acidic: gives sodium chlorate(VII).']] },
    Ar: null
  };
  var CLS = {
    Na: { f: 'NaCl', ox: '+1', st: 'Giant ionic lattice', bond: 'Ionic (Na⁺ and Cl⁻)', mp: 1074, cond: 'Conducts when molten; not as a solid', make: ['2Na(s) + Cl2(g) -> 2NaCl(s)', 'Sodium burns in chlorine with a bright yellow-orange flame, giving a white solid.'], w: ['NaCl(s) -> Na+(aq) + Cl-(aq)'], wo: 'Simply dissolves. The ions are hydrated; neither reacts with water, so the solution is neutral.', ph: 7 },
    Mg: { f: 'MgCl2', ox: '+2', st: 'Giant ionic lattice', bond: 'Ionic (Mg²⁺ and Cl⁻)', mp: 987, cond: 'Conducts when molten (electrolysed to make magnesium)', make: ['Mg(s) + Cl2(g) -> MgCl2(s)', 'Burns with a bright white flame, giving a white solid.'], w: ['MgCl2(s) -> Mg2+(aq) + 2Cl-(aq)'], wo: 'Dissolves. [Mg(H₂O)₆]²⁺ is very slightly acidic, so the pH is just below 7.', ph: 6.5, phT: '≈ 6.5' },
    Al: { f: 'AlCl3', alt: 'Al2Cl6', ox: '+3', st: 'Solid: layer lattice. Liquid and vapour: Al₂Cl₆ molecules (two AlCl₄ tetrahedra sharing an edge, held by Cl→Al dative bonds)', bond: 'Mainly covalent: Al³⁺ is so small and highly charged that it polarises Cl⁻ strongly', mp: 451, mpNote: 'sublimes', cond: 'Very poor conductor when melted (under pressure): molecular', make: ['2Al(s) + 3Cl2(g) -> Al2Cl6(s)', 'Heated aluminium reacts with dry chlorine; the chloride sublimes away as a pale yellow-white solid.'], w: ['AlCl3(s) + 6H2O(l) -> [Al(H2O)6]3+(aq) + 3Cl-(aq)', '[Al(H2O)6]3+(aq) <=> [Al(H2O)5(OH)]2+(aq) + H+(aq)', 'AlCl3(s) + 3H2O(l) -> Al(OH)3(s) + 3HCl(g)'], wo: 'Reacts exothermically. In plenty of water the hydrated ion releases H⁺ (pH about 3). With only a few drops of water, steamy fumes of HCl are given off and white Al(OH)₃ is left.', ph: 3, phT: '≈ 3' },
    Si: { f: 'SiCl4', ox: '+4', st: 'Simple molecular (tetrahedral SiCl₄)', bond: 'Covalent; London forces between molecules', mp: 204, cond: 'Non-conductor', make: ['Si(s) + 2Cl2(g) -> SiCl4(l)', 'Heated silicon reacts with chlorine; a colourless liquid condenses.'], w: ['SiCl4(l) + 2H2O(l) -> SiO2(s) + 4HCl(aq)'], wo: 'Reacts violently: steamy fumes of HCl and a white solid (hydrated silica). The solution is strongly acidic.', ph: 1, phT: '≈ 1' },
    P: { f: 'PCl5', alt: 'PCl3', ox: '+5 (PCl₅), +3 (PCl₃)', st: 'Simple molecular in the vapour (trigonal bipyramidal PCl₅). The solid is actually ionic: [PCl₄]⁺[PCl₆]⁻', bond: 'Covalent molecules (P–Cl bonds)', mp: 433, mpNote: 'sublimes; PCl₃ 161 K', cond: 'Non-conductor', make: ['P4(s) + 10Cl2(g) -> 4PCl5(s)', 'With excess chlorine; with limited chlorine liquid PCl₃ forms (P4 + 6Cl2 → 4PCl3).'], w: ['PCl5(s) + 4H2O(l) -> H3PO4(aq) + 5HCl(aq)', 'PCl5(s) + H2O(l) -> POCl3(l) + 2HCl(g)', 'PCl3(l) + 3H2O(l) -> H3PO3(aq) + 3HCl(aq)'], wo: 'Reacts violently with steamy fumes of HCl. Excess water gives phosphoric(V) acid and hydrochloric acid; a little water gives POCl₃.', ph: 1, phT: '≈ 1' },
    S: { f: 'S2Cl2', ox: '+1', st: 'Simple molecular (Cl–S–S–Cl)', bond: 'Covalent; London and dipole–dipole forces', mp: 193, cond: 'Non-conductor', make: ['S8(s) + 4Cl2(g) -> 4S2Cl2(l)', 'Chlorine passed over molten sulfur gives an orange-yellow, foul-smelling liquid.'], w: ['2S2Cl2(l) + 2H2O(l) -> SO2(g) + 3S(s) + 4HCl(aq)'], wo: 'Hydrolysed slowly: yellow sulfur precipitates, and SO₂ and HCl make the solution acidic. (Optional at most levels.)', ph: 2, phT: '≈ 1–2' },
    Cl: { f: 'Cl2', ox: '0', st: 'Simple molecular (the element itself)', bond: 'Covalent Cl–Cl; London forces between molecules', mp: 172, cond: 'Non-conductor', make: ['', 'Chlorine is the element itself.'], w: ['Cl2(g) + H2O(l) <=> HCl(aq) + HClO(aq)'], wo: 'Chlorine water: acidic and bleaching.', ph: 2, phT: '≈ 2' },
    Ar: null
  };
  var P3Q = [
    ['Which Period 3 oxide is amphoteric?', ['Na₂O', 'MgO', 'Al₂O₃', 'SiO₂'], 2, 'Al₂O₃ reacts with acids (giving Al³⁺) and with hot concentrated NaOH (giving [Al(OH)₄]⁻). Na₂O and MgO are basic; SiO₂ is acidic.'],
    ['Why does silicon have the highest melting point in Period 3?', ['It has the most delocalised electrons', 'It is a giant covalent lattice', 'It has the strongest London forces', 'It is ionic'], 1, 'Melting silicon means breaking many strong Si–Si covalent bonds throughout the lattice. Na, Mg and Al are metallic; P, S, Cl and Ar are molecular or atomic, with only weak forces between particles.'],
    ['Roughly what pH do you get when SiCl₄ is added to water?', ['1', '7', '10', '14'], 0, 'SiCl₄ is hydrolysed: SiCl₄ + 2H₂O → SiO₂ + 4HCl. The HCl makes the solution strongly acidic.'],
    ['Why is the melting point of sulfur (S₈) higher than that of phosphorus (P₄)?', ['S–S bonds are stronger than P–P bonds', 'S₈ molecules are larger, with more electrons, so London forces are stronger', 'Sulfur is a giant covalent lattice', 'Sulfur has hydrogen bonding'], 1, 'Both are simple molecular. Melting breaks only the intermolecular forces, not the covalent bonds. S₈ has 128 electrons, P₄ only 60, so the London forces are stronger.'],
    ['Why does MgO melt at a much higher temperature than Na₂O?', ['Mg²⁺ is smaller and more highly charged, so the ionic attraction is stronger', 'MgO is covalent', 'MgO has more ions per formula', 'Mg is more electronegative than O'], 0, 'Mg²⁺ (2+, 72 pm) attracts O²⁻ far more strongly than Na⁺ (1+, 102 pm): the lattice enthalpy is much more exothermic.'],
    ['Which oxide reacts with hot concentrated NaOH but not with hydrochloric acid?', ['MgO', 'Al₂O₃', 'SiO₂', 'Na₂O'], 2, 'SiO₂ is acidic: SiO₂ + 2NaOH → Na₂SiO₃ + H₂O. Al₂O₃ reacts with both; MgO and Na₂O only with acids.'],
    ['Which of these conducts electricity when molten?', ['MgO', 'SiO₂', 'P₄O₁₀', 'SO₃'], 0, 'Only ionic compounds have ions that become free to move when molten. SiO₂ is giant covalent; P₄O₁₀ and SO₃ are molecular.'],
    ['What colour flame does sulfur burn with?', ['Yellow-orange', 'Brilliant white', 'Pale blue', 'Lilac'], 2, 'S + O₂ → SO₂, with a pale blue flame. Sodium gives yellow-orange; magnesium brilliant white.'],
    ['Why is aluminium chloride solution acidic?', ['Cl⁻ ions are acidic', '[Al(H₂O)₆]³⁺ is small and highly charged, so it polarises its water ligands and releases H⁺', 'AlCl₃ contains hydrogen', 'Aluminium is amphoteric'], 1, 'The Al³⁺ ion pulls electron density from the O–H bonds of its water ligands, so a water ligand can lose H⁺: [Al(H₂O)₆]³⁺ ⇌ [Al(H₂O)₅(OH)]²⁺ + H⁺.'],
    ['What is the oxidation number of phosphorus in P₄O₁₀?', ['+4', '+5', '+10', '+2.5'], 1, 'Oxygen is −2: 10 × (−2) = −20 shared between 4 P atoms, so each P is +5. The highest oxidation number equals the number of outer electrons.'],
    ['Which element reacts with cold water to give a strongly alkaline solution?', ['Na', 'Mg', 'Al', 'Si'], 0, '2Na + 2H₂O → 2NaOH + H₂ (pH 14). Mg reacts only very slowly with cold water; Al is protected by its oxide layer; Si does not react.'],
    ['Aluminium chloride vapour at about 180 °C consists mainly of…', ['AlCl₃ ions', 'Al₂Cl₆ molecules', 'Al³⁺ and Cl⁻ ions', 'AlCl₄⁻ ions'], 1, 'Two AlCl₃ units join through Cl→Al dative bonds to form Al₂Cl₆. Each Al then has a full octet. At higher temperatures it splits into AlCl₃.'],
    ['Going across Period 3, the electronegativity difference between the element and oxygen…', ['increases, so the oxides become more ionic', 'decreases, so the oxides become more covalent', 'stays the same', 'decreases, so the oxides become more ionic'], 1, 'Electronegativity rises from Na (0.93) to Cl (3.16), closer to O (3.44). A smaller difference means more covalent bonding: ionic → giant covalent → simple molecular.'],
    ['Which chloride simply dissolves in water to give a neutral solution?', ['NaCl', 'AlCl₃', 'SiCl₄', 'PCl₅'], 0, 'NaCl is ionic: the ions are hydrated and neither reacts with water (pH 7). The others are hydrolysed and give acidic solutions.'],
    ['Why does argon have the lowest melting point in Period 3?', ['It is a noble gas so it has no forces at all', 'It exists as single atoms with very weak London forces', 'It is a giant covalent structure', 'It has the most electrons'], 1, 'Argon is monatomic. The only forces between atoms are weak London forces from 18 electrons, weaker than those between Cl₂ molecules (34 electrons).']
  ];
  var P3WHY = {
    el: [
      ['Why does the melting point rise from Na to Al?', 'All three are metallic. From Na to Al the ion charge rises (1+, 2+, 3+), the ion gets smaller and there are more delocalised electrons per atom (1, 2, 3). So the attraction between the ions and the delocalised electrons gets stronger, and more energy is needed to melt the metal.'],
      ['Why does the melting point peak at silicon?', 'Silicon is a giant covalent lattice like diamond. To melt it you must break a huge number of strong Si–Si covalent bonds, which needs much more energy than overcoming metallic bonding in Al.'],
      ['Why does it then drop so sharply at phosphorus?', 'P, S, Cl and Ar are simple molecular (or atomic). Melting only overcomes the weak London forces between molecules; the strong covalent bonds inside the molecules stay intact.'],
      ['Why is the order S₈ > P₄ > Cl₂ > Ar?', 'London forces get stronger with more electrons in the particle: S₈ (128 electrons) > P₄ (60) > Cl₂ (34) > Ar (18).'],
      ['Why do Na, Mg and Al conduct but Si only weakly?', 'Metals have delocalised electrons free to move. Silicon’s electrons are held in covalent bonds; a few are freed by heating (a semiconductor). The non-metals have no mobile charge carriers.']
    ],
    ox: [
      ['Why do the structures change from ionic to molecular?', 'The electronegativity difference with oxygen falls across the period (Na 2.51 → Cl 0.28). A big difference gives ionic bonding (Na₂O, MgO, Al₂O₃); a smaller one gives covalent bonding: a giant lattice (SiO₂), then small molecules (P₄O₁₀, SO₃, Cl₂O₇).'],
      ['Why does MgO have a much higher melting point than Na₂O?', 'Mg²⁺ is smaller and more highly charged than Na⁺, so the electrostatic attraction to O²⁻ is much stronger: MgO is used to line furnaces.'],
      ['Why is Al₂O₃ lower than MgO even though Al³⁺ is more highly charged?', 'Al³⁺ is so small and highly charged that it distorts (polarises) the O²⁻ electron cloud. The bonding has some covalent character, so it is not as strong as a purely ionic model predicts.'],
      ['Why do the oxides go from basic to acidic?', 'Ionic oxides contain O²⁻, a strong base (O²⁻ + H₂O → 2OH⁻). Covalent oxides of non-metals react with water to form oxoacids that release H⁺. Al₂O₃, in the middle, can do both: it is amphoteric.'],
      ['Why is the maximum oxidation number equal to the group number?', 'Each element can use all its outer electrons in bonding with oxygen: Na +1, Mg +2, Al +3, Si +4, P +5, S +6, Cl +7.']
    ],
    cl: [
      ['Why are NaCl and MgCl₂ ionic but AlCl₃ covalent?', 'The electronegativity difference with chlorine is smaller than with oxygen (Al–Cl 1.55). Al³⁺ is small and highly charged, so it polarises the large Cl⁻ ion strongly: the bonding is mainly covalent.'],
      ['Why does SiCl₄ react with water but CCl₄ does not?', 'Silicon is larger and has empty 3d orbitals at low enough energy, so a water lone pair can attack the Si atom. Carbon is small, crowded by four Cl atoms and has no low-energy empty orbitals, so the reaction is far too slow.'],
      ['Why do the chlorides of Al to S give acidic solutions?', 'They are hydrolysed: water breaks the covalent element–chlorine bonds, releasing HCl. Ionic chlorides (NaCl, MgCl₂) just dissolve.'],
      ['Why is AlCl₃ a dimer?', 'In AlCl₃ the Al has only six outer electrons. A lone pair on a Cl of another AlCl₃ forms a dative bond to Al, giving Al₂Cl₆ in which every Al has an octet.'],
      ['Why do the melting points fall after MgCl₂?', 'NaCl and MgCl₂ are giant ionic lattices. From AlCl₃ onwards the chlorides are molecular, so only weak intermolecular forces need to be overcome.']
    ]
  };
  B.def('period3', function (root) {
    css();
    var tab = 'el', cur = 'Si', prop = 'mp', quiz = null;
    root.innerHTML = tabs([['el', 'Elements'], ['ox', 'Oxides'], ['cl', 'Chlorides'], ['qz', 'Test yourself']], tab) +
      '<div id="p3Main"><div class="i2-els" id="p3Els"></div><div class="tk-row">' + B.sel('p3P', 'Chart', [['mp', 'Melting point'], ['chi', 'Electronegativity'], ['ph', 'pH after adding to water']], prop) + '</div><div id="p3Chart"></div>' +
      '<div class="tk-split i2-two"><div id="p3Card"></div><div id="p3Rx"></div></div><h3>Explain the trends</h3><div id="p3Why"></div></div><div id="p3Quiz" hidden></div>';
    onTabs(root.querySelector('.tk-tabs'), function (t) { tab = t; $('#p3Main').hidden = t === 'qz'; $('#p3Quiz').hidden = t !== 'qz'; if (t === 'qz') startQuiz(); else draw(); });
    $('#p3Els').onclick = function (e) { var b = e.target.closest('[data-e]'); if (!b) return; cur = b.dataset.e; draw(); };
    $('#p3P').onchange = function () { prop = this.value; draw(); };
    $('#p3Chart').onclick = function (e) { var g = e.target.closest('[data-i]'); if (!g) return; cur = P3[+g.dataset.i]; draw(); };
    function data(e) { return tab === 'el' ? ELS[e] : tab === 'ox' ? OXS[e] : CLS[e]; }
    function draw() {
      $('#p3Els').innerHTML = P3.map(function (e) { var d = data(e); return '<button data-e="' + e + '"' + (e === cur ? ' class="on"' : '') + '><b>' + e + '</b><small>' + (d ? B.uni(d.f) : 'none') + '</small></button>'; }).join('');
      // chart
      var items, o;
      if (prop === 'mp') {
        items = P3.map(function (e) { var d = data(e); return { l: e, sub: d ? B.uni(d.f) : '', v: d ? d.mp : null, lab: d ? d.mp : 'none', hi: e === cur }; });
        var mx = tab === 'ox' ? 3500 : tab === 'el' ? 2000 : 1200;
        o = { max: mx, ticks: tab === 'ox' ? [0, 1000, 2000, 3000] : tab === 'el' ? [0, 500, 1000, 1500, 2000] : [0, 300, 600, 900, 1200], ylab: 'Melting point / K', title: 'Melting points across Period 3', click: 1 };
      } else if (prop === 'chi') {
        var partner = tab === 'ox' ? 'O' : tab === 'cl' ? 'Cl' : null;
        items = P3.map(function (e) { var c = CHI[e]; if (c == null) return { l: e, v: null, lab: '—', hi: e === cur }; var v = partner ? +(CHI[partner] - c).toFixed(2) : c; return { l: e, v: Math.max(v, 0.0001), lab: v.toFixed(2), hi: e === cur, sub: partner ? 'Δχ with ' + partner : 'χ' }; });
        o = { max: partner ? 3 : 3.5, ticks: [0, 1, 2, 3], ylab: partner ? 'Electronegativity difference' : 'Pauling electronegativity', title: 'Electronegativity', click: 1 };
      } else {
        items = P3.map(function (e) { var d = data(e); if (!d || d.ph == null) return { l: e, v: null, lab: 'none', hi: e === cur }; return { l: e, v: Math.max(d.ph, 0.15), lab: d.phT ? d.phT.split(';')[0].replace('≈ ', '').replace('SO₃ ', '') : String(d.ph), hi: e === cur, col: d.ph < 6.9 ? '#f4b4b4' : d.ph > 7.1 ? '#b8cdf5' : '#cfd8e3' }; });
        o = { max: 14, ticks: [0, 2, 4, 6, 7, 8, 10, 12, 14], ylab: 'pH', title: 'pH after adding to water', click: 1 };
      }
      $('#p3Chart').innerHTML = bars(items, o) + '<p class="tk-note">Tap a bar or an element to see its details.' + (prop === 'ph' ? ' Red: acidic, blue: alkaline, grey: neutral or no reaction. pH values are typical, not exact (they depend on concentration).' : '') + (prop === 'mp' && tab !== 'el' ? ' AlCl₃, PCl₅ and P₄O₁₀ sublime at 1 atm; the sublimation temperature is plotted.' : '') + '</p>';
      // card
      var d = data(cur), h;
      if (!d) { h = '<div class="tk-box"><p><b>Argon has no ' + (tab === 'ox' ? 'oxide' : 'chloride') + '.</b> Its full outer shell (3s²3p⁶) makes it unreactive.</p></div>'; B.out('p3Card', h); B.out('p3Rx', ''); }
      else {
        h = '<div class="tk-big"><b style="font-size:30px">' + chem(d.f) + '</b>' + (d.alt ? ' <span>and ' + chem(d.alt) + '</span>' : '') + '</div><table class="tk-t"><tbody>' +
          (d.ox ? '<tr><th>Oxidation number of ' + cur + '</th><td>' + d.ox + '</td></tr>' : '') +
          '<tr><th>Structure</th><td>' + d.st + '</td></tr><tr><th>Bonding</th><td>' + d.bond + '</td></tr>' +
          '<tr><th>Melting point</th><td><b>' + d.mp + ' K</b> (' + K2C(d.mp) + ' °C)' + (d.mpNote ? ', ' + d.mpNote : '') + '</td></tr>' +
          '<tr><th>Electrical conductivity</th><td>' + d.cond + '</td></tr>' +
          (CHI[cur] != null ? '<tr><th>' + (tab === 'el' ? 'Electronegativity' : 'Electronegativity difference') + '</th><td>' + (tab === 'el' ? CHI[cur].toFixed(2) : (CHI[tab === 'ox' ? 'O' : 'Cl'] - CHI[cur]).toFixed(2) + ' (χ of ' + cur + ' = ' + CHI[cur].toFixed(2) + ')') + '</td></tr>' : '') +
          (d.nat ? '<tr><th>Acid–base character</th><td><b>' + d.nat + '</b></td></tr>' : '') + '</tbody></table>';
        B.out('p3Card', h);
        var r = '';
        if (tab === 'el') {
          r += '<h3 style="margin-top:0">With oxygen</h3>' + (d.o2[0] ? eqH(d.o2[0]) : '') + '<p>' + d.o2[1] + '</p>';
          r += '<h3>With water</h3>' + d.w[0].map(function (q) { return eqH(q); }).join('') + '<p>' + d.w[1] + '</p>' + (d.ph != null ? '<p><span class="tk-tag">pH ' + (d.ph === 7 ? '7 (no reaction)' : '≈ ' + d.ph) + '</span></p>' : '');
          r += '<h3>With chlorine</h3>' + (CLS[cur] && CLS[cur].make[0] ? eqH(CLS[cur].make[0]) + '<p>' + CLS[cur].make[1] + '</p>' : '<p>' + (cur === 'Ar' ? 'No reaction.' : 'It is chlorine.') + '</p>');
        } else {
          r += '<h3 style="margin-top:0">With water</h3>' + d.w.map(function (q) { return eqH(q); }).join('') + '<p>' + d.wo + '</p><p><span class="tk-tag">pH ' + (d.phT || d.ph) + '</span></p>';
          if (tab === 'ox') r += '<h3>Acid–base behaviour: ' + d.nat + '</h3>' + d.ab.map(function (a) { return eqH(a[0]) + '<p class="tk-note">' + a[1] + '</p>'; }).join('');
          else r += '<h3>How it is made</h3>' + (d.make[0] ? eqH(d.make[0]) : '') + '<p class="tk-note">' + d.make[1] + '</p>';
        }
        B.out('p3Rx', r);
      }
      B.out('p3Why', P3WHY[tab].map(function (w, i) { return '<details' + (i === 0 ? ' open' : '') + ' style="margin:6px 0"><summary><b>' + w[0] + '</b></summary><p>' + w[1] + '</p></details>'; }).join('') +
        '<p class="tk-note">Melting points: CRC Handbook. Data books differ slightly for the high-melting oxides. pH values are typical for a reasonably concentrated solution.</p>');
    }
    function startQuiz() {
      quiz = { qs: shuffle(P3Q).slice(0, 5), i: 0, ok: 0 }; showQ();
    }
    function showQ() {
      var el = $('#p3Quiz');
      if (quiz.i >= quiz.qs.length) {
        var best = B.store('p3Best') || 0; if (quiz.ok > best) B.store('p3Best', quiz.ok);
        el.innerHTML = '<div class="tk-box"><p class="tk-big"><b>' + quiz.ok + ' / 5</b></p><p>' + (quiz.ok === 5 ? 'All correct.' : quiz.ok >= 3 ? 'Good. Look back at the explanations for the ones you missed.' : 'Worth another look at the Elements, Oxides and Chlorides tabs.') + ' <span class="tk-note">Best so far: ' + Math.max(best, quiz.ok) + ' / 5</span></p><button class="tk-btn pri" id="p3Again">Five more questions</button></div>';
        $('#p3Again').onclick = startQuiz; return;
      }
      var q = quiz.qs[quiz.i];
      el.innerHTML = '<p class="tk-note">Question ' + (quiz.i + 1) + ' of 5 · ' + quiz.ok + ' right</p><p style="font-size:18px">' + q[0] + '</p><div class="tk-opts">' + q[1].map(function (o, i) { return '<button data-i="' + i + '">' + o + '</button>'; }).join('') + '</div><div id="p3F"></div>';
      el.querySelector('.tk-opts').onclick = function (e) {
        var b = e.target.closest('[data-i]'); if (!b || b.disabled) return; var ok = +b.dataset.i === q[2]; if (ok) quiz.ok++;
        $$('.tk-opts button', el).forEach(function (x, i) { x.disabled = true; if (i === q[2]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        B.out('p3F', '<div class="' + (ok ? 'tk-box' : 'tk-mis') + '"><b class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Correct.' : 'Not quite.') + '</b> ' + q[3] + '</div><button class="tk-btn pri" id="p3N">' + (quiz.i === 4 ? 'See my score' : 'Next question') + '</button>');
        $('#p3N').onclick = function () { quiz.i++; showQ(); };
      };
    }
    draw();
  });

  // ======================================================================================
  // 2. Group 2 and Group 17 lab
  // ======================================================================================
  var G2 = ['Mg', 'Ca', 'Sr', 'Ba'];
  // r: ionic radius M2+ / pm (Shannon, CN 6). hyd, sul: solubility / mol per 100 g water at 298 K (Nuffield data book).
  // co3: approximate decomposition temperature / °C. flame colour. phw: pH of the solution after the metal reacts with water.
  var G2D = {
    Mg: { r: 72, hyd: 2.0e-5, sul: 1.83e-1, co3: 350, flame: 'no colour (but magnesium burns with a brilliant white flame)', fl: '#ffffff', phw: '≈ 10' },
    Ca: { r: 100, hyd: 1.53e-3, sul: 4.66e-3, co3: 840, flame: 'brick red', fl: '#e0522a', phw: '≈ 12' },
    Sr: { r: 118, hyd: 3.37e-3, sul: 7.11e-5, co3: 1290, flame: 'crimson red', fl: '#d0153a', phw: '≈ 13' },
    Ba: { r: 135, hyd: 1.50e-2, sul: 9.43e-7, co3: 1360, flame: 'apple green', fl: '#8fd14f', phw: '≈ 13.5' }
  };
  var G2T = {
    hyd: ['Hydroxide solubility', 'Solubility of M(OH)₂ / mol per 100 g water', 'Solubility of the hydroxides <b>increases</b> down the group. Mg(OH)₂ is almost insoluble (milk of magnesia, an antacid); Ca(OH)₂ is slightly soluble (limewater; slaked lime to neutralise acidic soil); Ba(OH)₂ dissolves well enough to give a strongly alkaline solution. Both the lattice enthalpy and the hydration enthalpy get less exothermic down the group, but the lattice enthalpy falls faster.'],
    sul: ['Sulfate solubility', 'Solubility of MSO₄ / mol per 100 g water', 'Solubility of the sulfates <b>decreases</b> down the group (the opposite trend). MgSO₄ is soluble (Epsom salts); BaSO₄ is so insoluble that it is used as a “barium meal” for X-rays, even though Ba²⁺ ions are toxic. Acidified BaCl₂(aq) is the test for sulfate: a white precipitate of BaSO₄.'],
    co3: ['Carbonate decomposition', 'Approximate decomposition temperature / °C', 'Thermal stability of the carbonates (and nitrates) <b>increases</b> down the group. Mg²⁺ is small with a high charge density, so it polarises (distorts) the large carbonate ion, weakening a C–O bond and making it easier to release CO₂. Ba²⁺ is much larger, polarises the anion less, so BaCO₃ needs a far higher temperature. Values are approximate: they depend on the CO₂ pressure and the heating rate.'],
    rad: ['Ionic radius', 'Radius of M²⁺ / pm', 'The ions get bigger down the group (an extra shell each time), so the charge density (charge ÷ size) falls. That one idea explains the thermal stability trend and why Mg²⁺ compounds have the most covalent character.']
  };
  // Lab bench
  var G2S = [];
  G2.forEach(function (m) { G2S.push([m, m, 'metal']); });
  G2.forEach(function (m) { G2S.push([m + 'O', m + 'O', 'oxide']); });
  G2.forEach(function (m) { G2S.push([m + 'CO3', m + 'CO3', 'carb']); });
  G2.forEach(function (m) { G2S.push([m + '(NO3)2', m + '(NO3)2', 'nitr']); });
  function g2Obs(id, act) {
    var m = id.slice(0, 2), D = G2D[m], s = G2S.filter(function (x) { return x[0] === id; })[0], k = s[2], i = G2.indexOf(m), r = { eq: [], txt: '', sc: {} };
    if (act === 'heat') {
      if (k === 'metal') { r.eq = ['2' + m + '(s) + O2(g) -> 2' + m + 'O(s)']; r.txt = 'It burns in air with a ' + (m === 'Mg' ? 'brilliant white' : D.flame) + ' flame, leaving a white solid, the oxide.' + (m === 'Mg' ? ' Don’t look straight at it.' : ''); r.sc = { flame: m === 'Mg' ? '#ffffff' : D.fl, burn: 1 }; }
      else if (k === 'oxide') { r.txt = 'No change: the oxide is thermally very stable. (Calcium oxide glows bright white when heated strongly: this was the “limelight” of old theatres.)'; r.sc = { glow: m === 'Ca' }; }
      else if (k === 'carb') {
        var t = ['It decomposes on gentle heating. Bubbles of gas pass into the limewater, which turns milky within seconds.', 'It needs strong heating in a roaring Bunsen flame. After a few minutes the limewater slowly turns milky.', 'No visible change: a Bunsen burner can’t get it hot enough (about ' + D.co3 + ' °C is needed). The limewater stays clear.', 'No visible change: it needs about ' + D.co3 + ' °C, far hotter than a Bunsen can heat it. The limewater stays clear.'][i];
        r.eq = i < 2 ? [m + 'CO3(s) -> ' + m + 'O(s) + CO2(g)', 'Ca(OH)2(aq) + CO2(g) -> CaCO3(s) + H2O(l)'] : [m + 'CO3(s) -> ' + m + 'O(s) + CO2(g)'];
        r.txt = t + (i < 2 ? ' The second equation is the limewater test: insoluble CaCO₃ makes it milky.' : ' The equation shows what happens at a high enough temperature.'); r.sc = { lime: i < 2 ? (i === 0 ? 1 : 0.6) : 0, tube: 1 };
      } else {
        var tn = ['It decomposes easily on gentle heating.', 'It decomposes on stronger heating.', 'It needs strong heating before brown fumes appear.', 'It needs the strongest heating of the four; brown fumes appear slowly.'][i];
        r.eq = ['2' + m + '(NO3)2(s) -> 2' + m + 'O(s) + 4NO2(g) + O2(g)'];
        r.txt = tn + ' Brown fumes of nitrogen dioxide (NO₂, toxic: use a fume cupboard) and oxygen, which relights a glowing splint, are given off. A white solid (the oxide) is left. Hydrated crystals first melt in their own water of crystallisation and give off steam.'; r.sc = { brown: 1 - i * 0.2, splint: 1 };
      }
    } else if (act === 'water') {
      if (k === 'metal') {
        if (m === 'Mg') { r.eq = ['Mg(s) + 2H2O(l) -> Mg(OH)2(s) + H2(g)']; r.txt = 'A very slow reaction: only a few bubbles of hydrogen form on the surface, even after hours. The water becomes only weakly alkaline (pH ≈ 10), because Mg(OH)₂ is almost insoluble. Try “Heat in steam”.'; r.sc = { bub: 2, cloud: 0, ph: 10 }; }
        else { r.eq = [m + '(s) + 2H2O(l) -> ' + m + '(OH)2(aq) + H2(g)']; r.txt = ['', '', 'Calcium sinks and fizzes steadily. The solution turns cloudy white because some Ca(OH)₂ comes out of solution (it is only slightly soluble). The gas pops with a lighted splint: hydrogen.', 'Strontium fizzes more vigorously than calcium. The solution is slightly cloudy and strongly alkaline.', 'Barium reacts vigorously with cold water. Ba(OH)₂ is fairly soluble, so the solution stays nearly clear and is strongly alkaline.'][i + 1] + ' pH ' + D.phw + '.'; r.sc = { bub: 4 + i * 4, cloud: [0, 0.75, 0.35, 0.12][i], ph: 12 + (i - 1) * 0.7 }; }
      } else if (k === 'oxide') {
        r.eq = [m + 'O(s) + H2O(l) -> ' + m + '(OH)2(' + (m === 'Mg' ? 's' : m === 'Ca' ? 's' : 'aq') + ')'];
        r.txt = ['MgO reacts only slightly: a suspension of Mg(OH)₂ with pH about 10.', 'Calcium oxide (quicklime) reacts exothermically: it hisses, steams and crumbles to slaked lime, Ca(OH)₂. The water is alkaline (pH ≈ 12).', 'SrO reacts exothermically to give an alkaline solution of Sr(OH)₂ (pH ≈ 13).', 'BaO reacts vigorously and exothermically to give a strongly alkaline solution of Ba(OH)₂ (pH ≈ 13.5).'][i]; r.sc = { bub: 0, cloud: [0.6, 0.6, 0.25, 0.1][i], ph: [10, 12, 13, 13.5][i], steam: i > 0 };
      } else if (k === 'carb') { r.txt = 'No visible change: the Group 2 carbonates are insoluble in water (MgCO₃ very slightly soluble).'; r.sc = { solid: 1, ph: 7 }; }
      else { r.eq = [m + '(NO3)2(s) -> ' + m + '2+(aq) + 2NO3-(aq)']; r.txt = 'Dissolves to give a colourless solution. All the Group 2 nitrates are soluble.' + (m === 'Mg' ? ' (Slightly acidic: [Mg(H₂O)₆]²⁺ is a weak acid.)' : ''); r.sc = { ph: m === 'Mg' ? 6.5 : 7 }; }
    } else { // steam
      if (k !== 'metal') { r.txt = 'Steam is only used for the metals.'; return r; }
      if (m === 'Mg') { r.eq = ['Mg(s) + H2O(g) -> MgO(s) + H2(g)']; r.txt = 'Heated magnesium burns in steam with a brilliant white glow. White magnesium oxide is left, and hydrogen can be burned at the end of the tube. With steam you get the oxide, not the hydroxide.'; r.sc = { flame: '#ffffff', burn: 1 }; }
      else { r.txt = 'No need: ' + m + ' already reacts with cold water. (In steam it would give ' + m + 'O and hydrogen.)'; r.eq = [m + '(s) + H2O(g) -> ' + m + 'O(s) + H2(g)']; }
    }
    return r;
  }
  function g2Scene(act, sc, id) {
    var s = '<svg class="tk-svg" viewBox="0 0 320 200" role="img" aria-label="Apparatus">';
    if (act === 'water' && !sc.burn) {
      var ph = sc.ph || 7, ind = ph > 9.5 ? '#c43a9a' : ph < 6.9 ? '#f2d35b' : '#e9eef5';
      s += '<path d="M70 50 L70 175 Q70 185 80 185 L240 185 Q250 185 250 175 L250 50" fill="none" stroke="#7d8a9a" stroke-width="3"/>';
      s += '<rect x="72" y="80" width="176" height="103" fill="' + ind + '" opacity="0.45"/>';
      if (sc.cloud) s += '<rect x="72" y="80" width="176" height="103" fill="#d3d8df" opacity="' + sc.cloud + '"/>';
      if (sc.solid) s += '<ellipse cx="160" cy="178" rx="40" ry="5" fill="#e8e8e8" stroke="#aab4c0"/>';
      for (var b = 0; b < (sc.bub || 0); b++) s += '<circle cx="' + (120 + (b * 37) % 80) + '" cy="' + (170 - (b * 23) % 80) + '" r="' + (3 + b % 3) + '" fill="none" stroke="#5a6878"/>';
      if (sc.steam) s += '<path d="M120 40 q10 -10 0 -20 q-10 -10 0 -20 M160 42 q10 -10 0 -20 q-10 -10 0 -20 M200 40 q10 -10 0 -20" fill="none" stroke="#b0bccb" stroke-width="3"/>';
      s += '<text x="160" y="72" font-size="12" text-anchor="middle" fill="#5a6878">water + phenolphthalein</text><text x="268" y="130" font-size="12" fill="#121a24">pH ' + (ph % 1 ? ph.toFixed(1) : ph) + '</text>';
    } else if (sc.burn || sc.glow) {
      s += '<rect x="148" y="150" width="24" height="40" fill="#6b7787"/>';
      s += '<path d="M160 150 C140 120 145 95 160 70 C175 95 180 120 160 150 Z" fill="#7aa6ff" opacity="0.7"/>';
      if (sc.burn) s += '<circle cx="160" cy="62" r="26" fill="' + sc.flame + '" opacity="0.9" stroke="#f0c040" stroke-width="3"/><circle cx="160" cy="62" r="40" fill="' + sc.flame + '" opacity="0.25"/>';
      if (sc.glow) s += '<circle cx="160" cy="60" r="12" fill="#fffbe6" stroke="#ffd54f" stroke-width="5"/>';
      s += '<line x1="40" y1="62" x2="150" y2="62" stroke="#8796a8" stroke-width="4"/><text x="40" y="54" font-size="12" fill="#5a6878">tongs</text>';
    } else {
      // heating a boiling tube; carbonates → limewater, nitrates → brown gas + splint
      s += '<rect x="78" y="168" width="24" height="26" fill="#6b7787"/><path d="M90 168 C78 150 82 140 90 128 C98 140 102 150 90 168 Z" fill="#7aa6ff" opacity="0.8"/>';
      s += '<path d="M76 20 L76 118 Q76 128 90 128 Q104 128 104 118 L104 20" fill="' + (sc.brown ? 'rgba(160,70,20,' + (0.15 + 0.5 * sc.brown) + ')' : 'none') + '" stroke="#7d8a9a" stroke-width="3"/>';
      s += '<ellipse cx="90" cy="118" rx="12" ry="6" fill="#f2f2f2" stroke="#aab4c0"/>';
      if (sc.tube) {
        s += '<path d="M90 20 L90 10 L230 10 L230 120" fill="none" stroke="#7d8a9a" stroke-width="3"/>';
        s += '<path d="M208 60 L208 168 Q208 180 230 180 Q252 180 252 168 L252 60" fill="none" stroke="#7d8a9a" stroke-width="3"/>';
        s += '<rect x="210" y="96" width="40" height="80" fill="' + (sc.lime ? 'rgba(196,201,208,' + (0.45 + 0.45 * sc.lime) + ')' : 'rgba(190,220,245,.45)') + '" stroke="none"/>';
        s += '<text x="230" y="196" font-size="12" text-anchor="middle" fill="#5a6878">limewater</text>';
        if (sc.lime) for (var q = 0; q < 5; q++) s += '<circle cx="' + (226 + (q % 2) * 6) + '" cy="' + (165 - q * 12) + '" r="3" fill="none" stroke="#5a6878"/>';
      }
      if (sc.splint) { s += '<line x1="200" y1="40" x2="104" y2="24" stroke="#a0763a" stroke-width="5"/><circle cx="102" cy="24" r="7" fill="#ffb300" opacity="0.95"/><text x="150" y="60" font-size="12" fill="#5a6878">glowing splint relights</text>'; }
      if (sc.brown) s += '<text x="112" y="96" font-size="12" fill="#a0461a">brown NO₂</text>';
    }
    return s + '</svg>';
  }
  // Group 17
  var HAL = ['Cl', 'Br', 'I'];
  var HN = { Cl: 'chlorine', Br: 'bromine', I: 'iodine' }, XN = { Cl: 'chloride', Br: 'bromide', I: 'iodide', F: 'fluoride' };
  var HCOL = { // colour in water, colour in hexane (upper layer)
    Cl: { w: '#eef6d8', wt: 'very pale green (almost colourless)', h: '#eef6d8', ht: 'very pale green (almost colourless)' },
    Br: { w: '#f0a340', wt: 'yellow-orange', h: '#d9531e', ht: 'orange-red' },
    I: { w: '#9a5a1e', wt: 'brown (yellow-brown when dilute)', h: '#8b3fa8', ht: 'violet (purple)' }
  };
  var HDATA = [ // X, state/colour, bp K, χ, covalent radius pm, X⁻ radius pm (Shannon), E° X2/X⁻ V
    ['F', 'pale yellow gas', 85, 3.98, 71, 133, 2.87], ['Cl', 'green-yellow gas', 239, 3.16, 99, 181, 1.36], ['Br', 'red-brown liquid', 332, 2.96, 114, 196, 1.09], ['I', 'grey-black solid (purple vapour)', 457, 2.66, 133, 220, 0.54]
  ];
  var H2SO4 = {
    F: { obs: ['Steamy fumes of hydrogen fluoride (extremely toxic; never done in a school lab)'], eq: ['NaF(s) + H2SO4(l) -> NaHSO4(s) + HF(g)'], ex: 'Like chloride: F⁻ is far too weak a reducing agent to reduce sulfuric acid. Only an acid–base reaction happens.' },
    Cl: { obs: ['Steamy (misty) fumes of hydrogen chloride, which turn damp blue litmus red'], eq: ['NaCl(s) + H2SO4(l) -> NaHSO4(s) + HCl(g)'], ex: 'Only an acid–base reaction. Cl⁻ is not a strong enough reducing agent to reduce sulfur from +6, so no redox happens.' },
    Br: { obs: ['Steamy fumes of HBr', 'Orange-brown fumes of bromine', 'A colourless, choking gas: sulfur dioxide'], eq: ['NaBr(s) + H2SO4(l) -> NaHSO4(s) + HBr(g)', '2HBr(g) + H2SO4(l) -> Br2(g) + SO2(g) + 2H2O(l)', '2Br-(s) + 4H+(aq) + SO42-(aq) -> Br2(g) + SO2(g) + 2H2O(l)'], ex: 'Br⁻ is a stronger reducing agent than Cl⁻. It reduces sulfur from +6 (H₂SO₄) to +4 (SO₂), and is itself oxidised from −1 to 0 (Br₂).' },
    I: { obs: ['A few steamy fumes of HI', 'Purple vapour and a black solid: iodine', 'A yellow solid: sulfur', 'A smell of bad eggs: hydrogen sulfide', 'Sulfur dioxide as well'], eq: ['NaI(s) + H2SO4(l) -> NaHSO4(s) + HI(g)', '2HI(g) + H2SO4(l) -> I2(s) + SO2(g) + 2H2O(l)', '6HI(g) + H2SO4(l) -> 3I2(s) + S(s) + 4H2O(l)', '8HI(g) + H2SO4(l) -> 4I2(s) + H2S(g) + 4H2O(l)'], ex: 'I⁻ is the strongest reducing agent of the halides. It reduces sulfur all the way from +6 to +4 (SO₂), 0 (S) and −2 (H₂S), and is oxidised to I₂.' }
  };
  var AGX = {
    F: { p: null, pt: 'no precipitate (AgF is soluble)', dil: 'nothing to dissolve', conc: 'nothing to dissolve', sun: 'nothing to see', col: null },
    Cl: { p: 'AgCl', pt: 'white precipitate', dil: 'dissolves: a colourless solution of [Ag(NH₃)₂]⁺ forms', conc: 'dissolves', sun: 'turns purple-grey quickly (silver forms)', col: '#ffffff' },
    Br: { p: 'AgBr', pt: 'cream precipitate', dil: 'does not dissolve (it may dissolve very slightly)', conc: 'dissolves', sun: 'slowly darkens (used in photographic film)', col: '#f3e8c4' },
    I: { p: 'AgI', pt: 'pale yellow precipitate', dil: 'does not dissolve', conc: 'does not dissolve', sun: 'hardly changes', col: '#f4e27a' }
  };
  function tubes(list) { // [{label, layers:[[colour, h]], ppt}]
    var w = 80, s = '<svg class="tk-svg" viewBox="0 0 ' + (list.length * 110 + 20) + ' 190" role="img" aria-label="Test tubes">';
    list.forEach(function (t, i) {
      var x = 30 + i * 110, y = 160;
      t.layers.slice().forEach(function (L) { s += '<rect x="' + (x + 2) + '" y="' + (y - L[1]) + '" width="' + (w - 34) + '" height="' + L[1] + '" fill="' + L[0] + '"/>'; y -= L[1]; });
      if (t.ppt) s += '<ellipse cx="' + (x + 25) + '" cy="152" rx="20" ry="7" fill="' + t.ppt + '" stroke="#aab4c0"/>';
      s += '<path d="M' + x + ' 20 L' + x + ' 150 Q' + x + ' 172 ' + (x + 25) + ' 172 Q' + (x + 50) + ' 172 ' + (x + 50) + ' 150 L' + (x + 50) + ' 20" fill="none" stroke="#7d8a9a" stroke-width="3"/>';
      s += '<text x="' + (x + 25) + '" y="186" font-size="11.5" text-anchor="middle" fill="#121a24">' + esc(t.label) + '</text>';
    });
    return s + '</svg>';
  }
  B.def('groups', function (root) {
    css();
    root.innerHTML = tabs([['g2', 'Group 2'], ['g17', 'Group 17']], 'g2') + '<div id="gpBody"></div>';
    onTabs(root.querySelector('.tk-tabs'), function (t) { t === 'g2' ? g2() : g17(); });
    function g2() {
      var cur = 'CaCO3', act = 'heat', trend = 'co3';
      $('#gpBody').innerHTML = '<h3>Trends down the group</h3><div class="tk-row">' + B.sel('gpT', 'Trend', Object.keys(G2T).map(function (k) { return [k, G2T[k][0]]; }), trend) + '</div><div class="tk-split i2-two"><div id="gpC"></div><div id="gpCx"></div></div>' +
        '<h3>Lab bench</h3><p class="tk-note">Pick a substance, then heat it or add it to water.</p>' +
        ['metal', 'oxide', 'carb', 'nitr'].map(function (k) { return '<div class="i2-chips">' + G2S.filter(function (s) { return s[2] === k; }).map(function (s) { return '<button data-s="' + s[0] + '">' + chem(s[1]) + '</button>'; }).join('') + '</div>'; }).join('') +
        '<div class="i2-act"><button class="tk-btn pri" data-a="heat">Heat it</button><button class="tk-btn" data-a="water">Add to water</button><button class="tk-btn" data-a="steam">Heat in steam</button></div><div class="tk-split i2-two"><div id="gpSc"></div><div id="gpOb"></div></div>';
      $('#gpT').onchange = function () { trend = this.value; chart(); };
      $$('.i2-chips', $('#gpBody')).forEach(function (c) { c.onclick = function (e) { var b = e.target.closest('[data-s]'); if (!b) return; cur = b.dataset.s; bench(); }; });
      $('#gpBody').querySelector('.i2-act').onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; act = b.dataset.a; bench(); };
      function chart() {
        var T = G2T[trend], items, o;
        if (trend === 'hyd' || trend === 'sul') { items = G2.map(function (m) { var v = G2D[m][trend]; return { l: m, sub: B.uni(trend === 'hyd' ? m + '(OH)2' : m + 'SO4'), v: v, lab: sig(v, 3) }; }); o = { log: 1, min: 1e-7, max: 1, ticks: [1e-7, 1e-5, 1e-3, 1e-1], tfmt: function (t) { return '10' + B.sup(Math.round(Math.log10(t))); }, ylab: 'mol / 100 g water (log)', title: T[0] }; }
        else if (trend === 'co3') { items = G2.map(function (m) { return { l: m, sub: B.uni(m + 'CO3'), v: G2D[m].co3, lab: '≈ ' + G2D[m].co3 }; }); o = { max: 1500, ticks: [0, 500, 1000, 1500], ylab: 'Temperature / °C', title: T[0] }; }
        else { items = G2.map(function (m) { return { l: m, sub: B.uni(m + '2+'), v: G2D[m].r, lab: G2D[m].r }; }); o = { max: 150, ticks: [0, 50, 100, 150], ylab: 'Radius / pm', title: T[0] }; }
        items.forEach(function (it) { it.hi = cur.indexOf(it.l) === 0; });
        B.out('gpC', bars(items, o)); B.out('gpCx', '<p><b>' + T[1] + '</b></p><p>' + T[2] + '</p>' + (trend === 'co3' ? '<p class="tk-note">Nitrates follow the same order: 2M(NO₃)₂ → 2MO + 4NO₂ + O₂ gets harder down the group. Group 1 is different: only LiNO₃ decomposes like this; the others give the nitrite and O₂.</p>' : ''));
      }
      function bench() {
        $$('[data-s]', $('#gpBody')).forEach(function (b) { b.classList.toggle('on', b.dataset.s === cur); });
        $$('[data-a]', $('#gpBody')).forEach(function (b) { b.classList.toggle('pri', b.dataset.a === act); });
        var r = g2Obs(cur, act), m = cur.slice(0, 2);
        B.out('gpSc', g2Scene(act, r.sc, cur));
        B.out('gpOb', '<div class="tk-big"><b style="font-size:24px">' + chem(G2S.filter(function (s) { return s[0] === cur; })[0][1]) + '</b> <span>' + { heat: 'heated', water: 'added to water', steam: 'heated in steam' }[act] + '</span></div><p>' + r.txt + '</p>' + r.eq.map(function (q) { return eqH(q); }).join('') +
          '<p class="tk-note">Flame test for ' + m + '²⁺: ' + G2D[m].flame + '.</p>');
        chart();
      }
      bench();
    }
    function g17() {
      $('#gpBody').innerHTML = tabs([['disp', 'Displacement'], ['h2so4', 'Conc. H₂SO₄'], ['ag', 'Silver nitrate'], ['game', 'Identify the halide'], ['tr', 'Trends']], 'disp', 'i2-sub') + '<div id="g17"></div>';
      onTabs($('#gpBody .i2-sub'), function (t) { ({ disp: disp, h2so4: sulf, ag: silver, game: game, tr: trendsH })[t](); });
      disp();
    }
    function disp() {
      var X = 'Cl', Y = 'Br';
      $('#g17').innerHTML = '<p>Add a few drops of halogen water to a solution of a potassium halide, then shake with hexane (an organic solvent that floats on water). Tap a box in the grid.</p><div class="i2-grid" id="gdG"></div><div class="tk-split i2-nar"><div id="gdT"></div><div id="gdO"></div></div>' +
        '<p class="tk-note">Fluorine is not used: it is so reactive that it oxidises the water itself (2F₂ + 2H₂O → 4HF + O₂). It would displace all the others.</p>';
      function grid() {
        var h = '<span></span>' + HAL.map(function (y) { return '<span>K' + y + '(aq)<br>' + XN[y] + '</span>'; }).join('');
        HAL.forEach(function (x) { h += '<span><span>' + chem(x + '2') + ' water</span></span>' + HAL.map(function (y) { var r = HAL.indexOf(x) < HAL.indexOf(y); return '<button data-x="' + x + '" data-y="' + y + '"' + (x === X && y === Y ? ' class="on"' : '') + ' style="background:' + (x === y ? '#f1f3f6' : r ? '#e8f6ee' : '#fff') + '">' + (x === y ? '—' : r ? 'reaction' : 'no reaction') + '</button>'; }).join(''); });
        $('#gdG').innerHTML = h;
      }
      $('#gdG').onclick = function (e) { var b = e.target.closest('[data-x]'); if (!b) return; X = b.dataset.x; Y = b.dataset.y; grid(); show(); };
      function show() {
        var react = HAL.indexOf(X) < HAL.indexOf(Y), P = react ? Y : X, C = HCOL[P];
        B.out('gdT', tubes([{ label: 'in water', layers: [[C.w, 80]] }, { label: 'with hexane', layers: [['#f4f7fc', 50], [C.h, 34]] }]));
        var o = '<div class="tk-big"><b style="font-size:22px">' + chem(X + '2') + '(aq) + K' + Y + '(aq)</b></div>';
        if (X === Y) o += '<p>Same halogen and halide: nothing to see. The colour is just that of ' + HN[X] + ' water.</p>';
        else if (react) o += '<p class="tk-good">Reaction: ' + HN[X] + ' displaces ' + HN[Y] + '.</p>' + eqH(X + '2(aq) + 2' + Y + '-(aq) -> 2' + X + '-(aq) + ' + Y + '2(aq)') +
          '<p>Half-equations: ' + eqH(X + '2 + 2e- -> 2' + X + '-', 1) + ' (reduction) and ' + eqH('2' + Y + '- -> ' + Y + '2 + 2e-', 1) + ' (oxidation).</p><p>The solution turns <b>' + C.wt + '</b>; the hexane layer turns <b>' + C.ht + '</b>. ' + (P === 'I' ? 'Hexane makes iodine easy to tell apart from bromine: violet, not orange.' : 'In hexane bromine is orange-red, clearly different from iodine’s violet.') + '</p>';
        else o += '<p class="tk-bad">No reaction.</p><p>' + HN[X][0].toUpperCase() + HN[X].slice(1) + ' is a weaker oxidising agent than ' + HN[Y] + ', so it can’t oxidise ' + XN[Y] + ' ions. You just see the colour of ' + HN[X] + ': <b>' + C.wt + '</b> in water, <b>' + C.ht + '</b> in hexane.</p>';
        o += '<p class="tk-note">Oxidising power: Cl₂ > Br₂ > I₂. A halogen displaces the halides below it in the group.</p>';
        B.out('gdO', o);
      }
      grid(); show();
    }
    function sulf() {
      var X = 'Br';
      $('#g17').innerHTML = '<p>Add concentrated sulfuric acid to a solid sodium halide (in a fume cupboard).</p><div class="i2-chips" id="gsC">' + ['F', 'Cl', 'Br', 'I'].map(function (x) { return '<button data-x="' + x + '">Na' + x + '</button>'; }).join('') + '</div><div id="gsO"></div>';
      $('#gsC').onclick = function (e) { var b = e.target.closest('[data-x]'); if (!b) return; X = b.dataset.x; show(); };
      function show() {
        $$('#gsC button').forEach(function (b) { b.classList.toggle('on', b.dataset.x === X); });
        var d = H2SO4[X];
        B.out('gsO', '<div class="tk-split i2-two"><div><h3 style="margin-top:0">You see</h3><ul class="tk-steps">' + d.obs.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul><p>' + d.ex + '</p></div><div><h3 style="margin-top:0">Equations</h3>' + d.eq.map(function (q) { return eqH(q); }).join('') + '</div></div>' +
          '<div class="tk-box"><b>Why the difference?</b> Reducing power of the halide ions increases down the group: F⁻ < Cl⁻ < Br⁻ < I⁻. The larger the ion, the further its outer electrons are from the nucleus and the more they are shielded, so the electron is lost more easily. I⁻ can push sulfur furthest down: +6 → +4 → 0 → −2.</div>');
      }
      show();
    }
    function silver() {
      var X = 'Cl', step = 'ag';
      $('#g17').innerHTML = '<p>Acidify with dilute nitric acid (to remove carbonate or hydroxide ions, which would also give precipitates), then add silver nitrate solution. Then test the precipitate.</p><div class="i2-chips" id="gaC">' + ['F', 'Cl', 'Br', 'I'].map(function (x) { return '<button data-x="' + x + '">' + chem(x + '-') + ' ' + XN[x] + '</button>'; }).join('') + '</div>' +
        '<div class="i2-act" id="gaA"><button class="tk-btn" data-a="ag">HNO₃ then AgNO₃</button><button class="tk-btn" data-a="dil">+ dilute NH₃</button><button class="tk-btn" data-a="conc">+ concentrated NH₃</button><button class="tk-btn" data-a="sun">Leave in sunlight</button></div><div class="tk-split i2-nar"><div id="gaT"></div><div id="gaO"></div></div>';
      $('#gaC').onclick = function (e) { var b = e.target.closest('[data-x]'); if (!b) return; X = b.dataset.x; step = 'ag'; show(); };
      $('#gaA').onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; step = b.dataset.a; show(); };
      function show() {
        $$('#gaC button').forEach(function (b) { b.classList.toggle('on', b.dataset.x === X); });
        $$('#gaA button').forEach(function (b) { b.classList.toggle('pri', b.dataset.a === step); });
        var d = AGX[X], ppt = d.col, txt, eq = '';
        if (step === 'ag') { txt = d.p ? 'A <b>' + d.pt + '</b> of ' + chem(d.p) + ' forms.' : 'No precipitate: silver fluoride is soluble.'; if (d.p) eq = eqH('Ag+(aq) + ' + X + '-(aq) -> Ag' + X + '(s)'); }
        else if (step === 'dil') { txt = d.p ? 'With dilute ammonia the precipitate <b>' + d.dil + '</b>.' : 'There is no precipitate to test.'; if (X === 'Cl') { ppt = null; eq = eqH('AgCl(s) + 2NH3(aq) -> [Ag(NH3)2]+(aq) + Cl-(aq)'); } }
        else if (step === 'conc') { txt = d.p ? 'With concentrated ammonia the precipitate <b>' + d.conc + '</b>.' : 'There is no precipitate to test.'; if (X === 'Cl' || X === 'Br') { ppt = null; eq = eqH('Ag' + X + '(s) + 2NH3(aq) -> [Ag(NH3)2]+(aq) + ' + X + '-(aq)'); } }
        else { txt = d.p ? 'In sunlight the precipitate <b>' + d.sun + '</b>.' : 'Nothing to see.'; if (d.p) { ppt = X === 'Cl' ? '#8d7f99' : X === 'Br' ? '#cbbfa0' : d.col; eq = eqH('2Ag' + X + '(s) -> 2Ag(s) + ' + X + '2' + (X === 'I' ? '(s)' : X === 'Br' ? '(l)' : '(g)')); } }
        B.out('gaT', tubes([{ label: chem(X + '-').replace(/<[^>]+>/g, '') + ' + Ag⁺', layers: [[ppt && step === 'ag' ? ppt : '#eef3f9', 90]], ppt: ppt }]));
        B.out('gaO', '<p>' + txt + '</p>' + eq + '<table class="tk-t"><thead><tr><th>Halide</th><th>Precipitate</th><th>Dilute NH₃</th><th>Conc. NH₃</th></tr></thead><tbody>' + ['Cl', 'Br', 'I'].map(function (x) { var a = AGX[x]; return '<tr' + (x === X ? ' style="background:#eef4ff"' : '') + '><td>' + chem(x + '-') + '</td><td>' + a.pt.replace(' precipitate', '') + '</td><td>' + (x === 'Cl' ? 'dissolves' : 'no') + '</td><td>' + (x === 'I' ? 'no' : 'dissolves') + '</td></tr>'; }).join('') + '</tbody></table><p class="tk-note">The colours are hard to tell apart, which is why the ammonia test matters. Silver halides become less soluble down the group (K<sub>sp</sub>: AgCl > AgBr > AgI), so only AgCl dissolves in dilute ammonia.</p>');
      }
      show();
    }
    function game() {
      var st = B.store('halideGame') || { n: 0, ok: 0 }, g = { x: pick(['Cl', 'Br', 'I']), used: [] };
      var TST = [['ag', 'HNO₃ then AgNO₃(aq)'], ['dil', 'Precipitate + dilute NH₃'], ['conc', 'Precipitate + concentrated NH₃'], ['cl2', 'Chlorine water, then shake with hexane'], ['h2so4', 'Concentrated H₂SO₄ on the solid']];
      $('#g17').innerHTML = '<p>A sodium halide: chloride, bromide or iodide. Run as few tests as you can, then name it. <span class="tk-note">Played ' + st.n + ' · correct ' + st.ok + '</span></p><div class="tk-split"><div class="tk-opts" id="ggT" style="grid-template-columns:1fr">' + TST.map(function (t) { return '<button data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div><div><ol class="tk-steps" id="ggL"></ol><div class="i2-act" id="ggA">' + ['Cl', 'Br', 'I'].map(function (x) { return '<button class="tk-btn" data-x="' + x + '">It’s ' + XN[x] + '</button>'; }).join('') + '</div><div id="ggO"></div></div></div>';
      function obs(t) {
        var x = g.x, a = AGX[x];
        if (t === 'ag') return 'A ' + a.pt + ' forms.';
        if (t === 'dil') return 'The precipitate ' + a.dil + '.';
        if (t === 'conc') return 'The precipitate ' + a.conc + '.';
        if (t === 'cl2') return x === 'Cl' ? 'No change; the hexane layer stays almost colourless.' : x === 'Br' ? 'The solution turns yellow-orange; the hexane layer turns orange-red.' : 'The solution turns brown; the hexane layer turns violet.';
        return H2SO4[x].obs.join('; ') + '.';
      }
      $('#ggT').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b || g.done) return; if (g.used.indexOf(b.dataset.t) < 0) g.used.push(b.dataset.t); b.classList.add('right'); var li = document.createElement('li'); li.innerHTML = '<b>' + b.innerHTML + ':</b> ' + obs(b.dataset.t); $('#ggL').appendChild(li); };
      $('#ggA').onclick = function (e) {
        var b = e.target.closest('[data-x]'); if (!b || g.done) return; g.done = true; var ok = b.dataset.x === g.x; st.n++; if (ok) st.ok++; B.store('halideGame', st);
        var why = { Cl: 'White AgCl that dissolves in dilute ammonia; no colour with chlorine water; only misty HCl fumes with conc. H₂SO₄.', Br: 'Cream AgBr that dissolves only in concentrated ammonia; orange-red in hexane after chlorine water; orange-brown Br₂ fumes with conc. H₂SO₄.', I: 'Yellow AgI that doesn’t dissolve in ammonia; violet in hexane after chlorine water; purple vapour, yellow sulfur and a bad-egg smell with conc. H₂SO₄.' };
        B.out('ggO', '<div class="' + (ok ? 'tk-box' : 'tk-mis') + '"><b class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Correct, in ' + g.used.length + ' test' + (g.used.length === 1 ? '' : 's') + '.' : 'No: it was ' + XN[g.x] + '.') + '</b> ' + why[g.x] + (ok ? '' : ' <br>You said ' + XN[b.dataset.x] + ': ' + why[b.dataset.x] + ' Compare that with what you saw.') + (!g.used.length ? ' <br>Next time, run a test first: guessing is a one-in-three chance.' : '') + '</div><button class="tk-btn pri" id="ggN">Another halide</button>');
        $('#ggN').onclick = game;
      };
    }
    function trendsH() {
      $('#g17').innerHTML = '<div style="overflow-x:auto"><table class="tk-t"><thead><tr><th>Halogen</th><th>At room temperature</th><th>Boiling point / K</th><th>Electro&shy;negativity</th><th>Atomic radius / pm</th><th>X⁻ radius / pm</th><th>E°(X₂/X⁻) / V</th></tr></thead><tbody>' +
        HDATA.map(function (h) { return '<tr><td><b>' + h[0] + '</b></td><td>' + h[1] + '</td><td>' + h[2] + '</td><td>' + h[3] + '</td><td>' + h[4] + '</td><td>' + h[5] + '</td><td>+' + h[6] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        [['Why does the boiling point increase down the group?', 'The molecules get bigger with more electrons, so the London forces between them get stronger. Fluorine and chlorine are gases, bromine a liquid, iodine a solid.'],
          ['Why does oxidising power decrease down the group?', 'A halogen oxidises by gaining an electron. Down the group the atoms are larger and the outer shell is more shielded, so the nucleus attracts an incoming electron less strongly. E°(X₂/X⁻) falls from +2.87 V (F₂) to +0.54 V (I₂).'],
          ['Why does electronegativity decrease down the group?', 'The bonding pair is further from the nucleus and more shielded by inner shells, so it is attracted less, even though the nuclear charge increases.'],
          ['Why does the reducing power of the halide ions increase down the group?', 'The bigger the ion, the further its outer electrons are from the nucleus and the more shielding there is. I⁻ (220 pm) loses an electron far more easily than Cl⁻ (181 pm). That is why I⁻ reduces H₂SO₄ all the way to H₂S.']
        ].map(function (w) { return '<details style="margin:6px 0" open><summary><b>' + w[0] + '</b></summary><p>' + w[1] + '</p></details>'; }).join('') + '<p class="tk-note">Data: CRC Handbook (boiling points, electronegativity, E°), Shannon ionic radii; covalent radii from Housecroft & Sharpe.</p>';
    }
    g2();
  });

  // ======================================================================================
  // 3. Redox titration simulator
  // ======================================================================================
  // Oxidants and reductants. ratio = mol reductant per mol oxidant.
  var OXI = {
    mn: { n: 'Potassium manganate(VII)', f: 'KMnO4', ion: 'MnO4-', c: 0.0200, sol: '#5a0f5c', solOp: 0.95, top: true },
    cr: { n: 'Potassium dichromate(VI)', f: 'K2Cr2O7', ion: 'Cr2O72-', c: 0.0170, sol: '#e07b1f', solOp: 0.6, top: false }
  };
  var RED = {
    fe: { n: 'Iron(II) ions (ammonium iron(II) sulfate)', ion: 'Fe2+', short: 'Fe²⁺', ox: ['mn', 'cr'], rng: [0.080, 0.105] },
    ox: { n: 'Ethanedioate (oxalate) ions, warmed to 60 °C', ion: 'C2O42-', short: 'C₂O₄²⁻', ox: ['mn'], rng: [0.040, 0.052] },
    hp: { n: 'Hydrogen peroxide (diluted)', ion: 'H2O2', short: 'H₂O₂', ox: ['mn'], rng: [0.040, 0.052] }
  };
  var RXN = {
    'mn-fe': { eq: 'MnO4-(aq) + 5Fe2+(aq) + 8H+(aq) -> Mn2+(aq) + 5Fe3+(aq) + 4H2O(l)', r: 5, rt: '1 : 5' },
    'mn-ox': { eq: '2MnO4-(aq) + 5C2O42-(aq) + 16H+(aq) -> 2Mn2+(aq) + 10CO2(g) + 8H2O(l)', r: 2.5, rt: '2 : 5' },
    'mn-hp': { eq: '2MnO4-(aq) + 5H2O2(aq) + 6H+(aq) -> 2Mn2+(aq) + 5O2(g) + 8H2O(l)', r: 2.5, rt: '2 : 5' },
    'cr-fe': { eq: 'Cr2O72-(aq) + 6Fe2+(aq) + 14H+(aq) -> 2Cr3+(aq) + 6Fe3+(aq) + 7H2O(l)', r: 6, rt: '1 : 6' }
  };
  function mix(a, b, t) { var p = function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }, A = p(a), Bc = p(b); return 'rgb(' + A.map(function (v, i) { return Math.round(v + (Bc[i] - v) * Math.max(0, Math.min(1, t))); }).join(',') + ')'; }
  var DROP = 0.05;
  B.def('redox', function (root) {
    css();
    var asg = B.asg && B.asg.tool === 'redox' ? B.asg : null, timers = [];
    B.cleanup = function () { timers.forEach(clearTimeout); timers = []; };
    var S; // state
    function setup(o, r) {
      var R = RED[r], c = R.rng[0] + Math.random() * (R.rng[1] - R.rng[0]), O = OXI[o], k = RXN[o + '-' + r];
      // true titre / cm³ = n(reductant) / ratio / c(oxidant)
      var vt = c * 25.0 / k.r / O.c;
      S = { o: o, r: r, c: c, vt: vt, runs: [], cur: null, scored: false, calc: null };
    }
    root.innerHTML = '<div class="tk-row">' + B.sel('rxO', 'In the burette', Object.keys(OXI).map(function (k) { return [k, OXI[k].n + ' (' + B.uni(OXI[k].f) + ')']; }), 'mn') + '<span id="rxRs"></span><button class="tk-btn" id="rxNew" style="min-height:42px">New unknown</button></div><div id="rxEq"></div>' +
      '<div class="tk-split i2-rx"><div><svg class="tk-svg" id="rxSvg" viewBox="0 0 360 400" role="img" aria-label="Burette, close-up of the scale, and conical flask"></svg><p class="tk-note" id="rxHint"></p></div><div id="rxCtl"></div></div>' +
      '<h3>Results</h3><div id="rxTab"></div><div id="rxCalc"></div>' +
      '<details style="margin-top:14px"><summary><b>Practical notes: why sulfuric acid?</b></summary><ul class="tk-steps">' +
      '<li><b>Not HCl:</b> MnO₄⁻ is a strong enough oxidising agent (E° = +1.51 V) to oxidise Cl⁻ to Cl₂ (E° = +1.36 V). Some manganate(VII) would be used up on the chloride, so the titre would be too big. (Dichromate, E° = +1.33 V, does not oxidise Cl⁻ significantly, so HCl can be used with it.)</li>' +
      '<li><b>Not HNO₃:</b> nitric acid is itself an oxidising agent. It would oxidise some Fe²⁺, so the titre would be too small.</li>' +
      '<li><b>Not ethanoic acid:</b> it is too weak to supply enough H⁺; brown MnO₂ forms instead of Mn²⁺. Use excess dilute H₂SO₄.</li>' +
      '<li><b>KMnO₄ is self-indicating:</b> MnO₄⁻ is purple and Mn²⁺ almost colourless, so the end point is the first permanent pale pink. Read the <i>top</i> of the meniscus, because the solution is too dark to see the bottom.</li>' +
      '<li><b>Ethanedioate</b> reacts slowly at first. Warm to about 60 °C. Once some Mn²⁺ has formed it catalyses the reaction (autocatalysis), and the colour then goes quickly.</li>' +
      '<li><b>Dichromate</b> changes from orange to green (Cr³⁺), which hides the end point, so an indicator is needed: sodium diphenylamine sulfonate (green → violet-blue). Phosphoric acid is usually added to complex the Fe³⁺ and sharpen the end point. K₂Cr₂O₇ is a primary standard; KMnO₄ is not (it must be standardised).</li></ul></details>' +
      '<p class="tk-note">Simplified model: every run’s true end point varies by a few hundredths of a cm³, and colours are approximate. The oxidant concentration is given; the reductant concentration is hidden and new each time.</p>';
    function redSel() {
      var o = $('#rxO').value, opts = Object.keys(RED).filter(function (k) { return RED[k].ox.indexOf(o) >= 0; });
      $('#rxRs').innerHTML = B.sel('rxR', 'In the flask (25.0 cm³)', opts.map(function (k) { return [k, RED[k].n]; }), opts[0]);
      $('#rxR').onchange = fresh;
    }
    $('#rxO').onchange = function () { redSel(); fresh(); };
    $('#rxNew').onclick = fresh;
    function fresh() { timers.forEach(clearTimeout); timers = []; setup($('#rxO').value, $('#rxR').value); drawEq(); newRun(); table(); B.out('rxCalc', ''); }
    function drawEq() {
      var O = OXI[S.o], k = RXN[S.o + '-' + S.r];
      B.out('rxEq', eqH(k.eq) + '<p class="tk-note">Burette: ' + O.n + ', <b>' + O.c.toFixed(4) + ' mol dm⁻³</b>. Flask: 25.0 cm³ of ' + RED[S.r].n.charAt(0).toLowerCase() + RED[S.r].n.slice(1) + ', unknown concentration, with excess dilute sulfuric acid' + (S.o === 'cr' ? ' and a few drops of sodium diphenylamine sulfonate indicator' : '') + '.</p>');
    }
    function newRun() {
      var init = Math.round(Math.random() * 30) * DROP; // 0.00–1.50
      S.cur = { n: S.runs.length + 1, init: init, d: 0, vt: S.vt + (Math.random() - 0.5) * 0.08, recI: null, done: false, flash: null };
      buildSvg(); ctl(); update();
    }
    function reading() { return S.cur.init + S.cur.d * DROP; }
    function buildSvg() {
      var O = OXI[S.o];
      $('#rxSvg').innerHTML = '<defs><clipPath id="rxClip"><rect x="16" y="16" width="190" height="368" rx="10"/></clipPath></defs>' +
        '<rect x="16" y="16" width="190" height="368" rx="10" fill="#fbfcfe" stroke="#9aa7b6"/><g clip-path="url(#rxClip)" id="rxZoom"></g><text x="111" y="398" font-size="11" text-anchor="middle" fill="#5a6878">close-up of the burette scale</text>' +
        '<rect x="270" y="10" width="16" height="240" rx="3" fill="#fff" stroke="#7d8a9a" stroke-width="2"/><rect id="rxBl" x="272" y="20" width="12" height="228" fill="' + O.sol + '" opacity="' + O.solOp + '"/>' +
        '<rect x="262" y="250" width="32" height="8" rx="2" fill="#6b7787"/><path d="M275 258 L281 258 L279 276 L277 276 Z" fill="#7d8a9a"/>' +
        '<line x1="206" y1="120" x2="270" y2="40" stroke="#c0cad6" stroke-dasharray="3 3"/><line x1="206" y1="280" x2="270" y2="60" stroke="#c0cad6" stroke-dasharray="3 3"/>' +
        '<path id="rxFl" d="M241 340 L215 383 Q213 391 221 391 L335 391 Q343 391 341 383 L315 340 Z" fill="#f6f7fb" style="transition:fill .6s"/>' +
        '<path d="M262 272 L262 305 L214 385 Q212 393 222 393 L334 393 Q344 393 342 385 L294 305 L294 272" fill="none" stroke="#7d8a9a" stroke-width="2.5"/>' +
        '<g id="rxBub"></g>';
    }
    function zoom() {
      var r = reading(), O = OXI[S.o], k = 92, yc = 200, Y = function (v) { return yc + (v - r) * k; }, s = '';
      var lo = Math.max(0, Math.ceil((r - 2.1) * 10)), hi = Math.min(500, Math.floor((r + 2.1) * 10));
      // liquid below the meniscus; meniscus depth 7 px (≈ 0.08 cm³)
      var dep = 7, yR = Y(r), yE = O.top ? yR : yR - dep;
      s += '<rect x="60" y="0" width="90" height="400" fill="#ffffff"/>';
      s += '<path d="M60 ' + yE + ' Q105 ' + (yE + 2 * dep) + ' 150 ' + yE + ' L150 400 L60 400 Z" fill="' + O.sol + '" opacity="' + O.solOp + '"/>';
      s += '<path d="M60 ' + yE + ' Q105 ' + (yE + 2 * dep) + ' 150 ' + yE + '" fill="none" stroke="' + (S.o === 'mn' ? '#2a0530' : '#a04d0a') + '" stroke-width="1.5"/>';
      for (var t = lo; t <= hi; t++) {
        var y = Y(t / 10), L = t % 10 === 0 ? 46 : t % 5 === 0 ? 32 : 20;
        s += '<line x1="60" x2="' + (60 + L) + '" y1="' + y + '" y2="' + y + '" stroke="#121a24" stroke-width="' + (t % 10 === 0 ? 1.8 : 1.1) + '" opacity="' + (S.o === 'mn' && y > yE ? 0.55 : 1) + '"/>';
        if (t % 10 === 0) s += '<text x="160" y="' + (y + 5) + '" font-size="15" font-weight="700" fill="#121a24">' + (t / 10) + '</text>';
      }
      s += '<line x1="60" x2="60" y1="0" y2="400" stroke="#7d8a9a" stroke-width="2"/><line x1="150" x2="150" y1="0" y2="400" stroke="#7d8a9a" stroke-width="2"/>';
      $('#rxZoom').innerHTML = s;
      var by = 20 + r * 4.56; $('#rxBl').setAttribute('y', by); $('#rxBl').setAttribute('height', Math.max(0, 248 - by));
    }
    function base() { // flask colour now, with no flash
      var c = S.cur, v = c.d * DROP, f = v / c.vt, over = v - c.vt;
      if (S.o === 'mn') {
        var b0 = S.r === 'fe' ? mix('#eef3df', '#f5ecc0', f) : '#f6f7fb';
        if (over < 0) return b0;
        return over < 0.12 ? '#f4c6e6' : over < 0.4 ? '#e79ad2' : over < 1.2 ? '#c95cb6' : '#9c2d8e';
      }
      if (over < 0) return mix('#e9f2dc', '#a9d3b2', f);
      return over < 0.12 ? '#6f62c9' : over < 0.5 ? '#5544b6' : '#3d2c9c';
    }
    function update(flash, ms) {
      zoom();
      var fl = $('#rxFl'), c = S.cur;
      if (flash) { fl.style.transition = 'none'; fl.style.fill = flash; fl.getBoundingClientRect(); timers.push(setTimeout(function () { fl.style.transition = 'fill ' + ms + 'ms ease-in'; fl.style.fill = base(); }, 120)); }
      else { fl.style.fill = base(); }
      var bub = ''; if (S.r === 'hp' && c.d > 0 && c.d * DROP < c.vt) for (var i = 0; i < 5; i++) bub += '<circle cx="' + (250 + i * 13) + '" cy="' + (378 - (i * 17) % 34) + '" r="2.5" fill="none" stroke="#5a6878"/>';
      if (S.r === 'ox') bub += '<text x="278" y="330" font-size="11" text-anchor="middle" fill="#c0392b">60 °C</text>';
      $('#rxBub').innerHTML = bub;
    }
    function ctl() {
      var c = S.cur, rough = c.n === 1;
      var h = '<div class="tk-box"><b>Run ' + c.n + (rough ? ' (rough)' : ' (accurate)') + '</b><p class="tk-note">' + (rough ? 'A quick run, 1 cm³ at a time, to find roughly where the end point is.' : 'Go quickly to about 1 cm³ before the rough titre, then add drop by drop, swirling.') + '</p>';
      if (c.recI == null) h += '<p>First, read the burette and record the <b>initial reading</b> (2 d.p.). ' + (S.o === 'mn' ? 'Manganate(VII) is too dark to see the bottom of the meniscus: read the <b>top</b>.' : 'Read the bottom of the meniscus at eye level.') + '</p><div class="tk-row">' + B.field('rxI', 'Initial reading', '', { unit: 'cm³', ph: '0.00' }) + '<button class="tk-btn pri" id="rxIG" style="min-height:42px">Record</button></div><div id="rxIF"></div>';
      else if (!c.done) h += '<p>Initial reading: <b>' + c.recI.toFixed(2) + ' cm³</b></p><div class="i2-act"><button class="tk-btn" data-v="20">+1.00 cm³</button><button class="tk-btn" data-v="2">+0.10 cm³</button><button class="tk-btn" data-v="1">+1 drop (0.05)</button></div><div class="i2-act"><button class="tk-btn pri" id="rxStop">End point: stop</button><button class="tk-btn" id="rxAb">Abandon this run</button></div><div id="rxMsg" class="tk-note"></div>';
      else h += '<p>Final reading: record it to 2 d.p.</p><div class="tk-row">' + B.field('rxF', 'Final reading', '', { unit: 'cm³', ph: '0.00' }) + '<button class="tk-btn pri" id="rxFG" style="min-height:42px">Record</button></div><div id="rxFF"></div>';
      h += '</div>';
      B.out('rxCtl', h);
      if (c.recI == null) { $('#rxIG').onclick = function () { rec('I'); }; $('#rxI').onkeydown = function (e) { if (e.key === 'Enter') rec('I'); }; }
      else if (!c.done) {
        root.querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { add(+b.dataset.v); }; });
        $('#rxStop').onclick = function () { if (c.d === 0) { B.out('rxMsg', 'Add some solution first.'); return; } c.done = true; ctl(); };
        $('#rxAb').onclick = function () { newRun(); };
      } else { $('#rxFG').onclick = function () { rec('F'); }; $('#rxF').onkeydown = function (e) { if (e.key === 'Enter') rec('F'); }; }
      hint();
    }
    function hint() {
      var c = S.cur, v = c.d * DROP, over = v - c.vt, t = '';
      if (c.recI == null) t = 'The close-up shows the scale around the liquid level. Each small division is 0.10 cm³; numbers increase downwards.';
      else if (over >= 0) t = S.o === 'mn' ? (over < 0.12 ? 'Pale pink that stays when swirled: the end point.' : 'Deep pink: you have overshot the end point.') : (over < 0.12 ? 'Violet-blue: the indicator has changed. End point.' : 'Deep violet: you have overshot.');
      else if (v === 0) t = 'Nothing added yet.';
      else t = S.o === 'mn' ? 'The purple colour disappears as it reacts.' + (S.r === 'ox' && v < 1.2 ? ' It fades slowly at first: Mn²⁺ is needed to catalyse the reaction.' : '') : 'The orange dichromate turns green (Cr³⁺) as it reacts.';
      $('#rxHint').textContent = t;
    }
    function add(n) {
      var c = S.cur, before = c.d * DROP; if (reading() + n * DROP > 50) { B.out('rxMsg', 'The burette would run empty. Abandon the run.'); return; }
      c.d += n; var v = c.d * DROP, left = c.vt - v;
      if (left > 0) {
        var ms = left < 0.25 ? 2200 : left < 0.8 ? 1200 : 450; if (S.r === 'ox' && v < 1.2) ms = 3500;
        update(S.o === 'mn' ? (left < 0.25 ? '#e27cc4' : '#a2358f') : '#e7a04e', ms);
      } else update();
      hint(); B.out('rxMsg', 'Delivered so far: ' + v.toFixed(2) + ' cm³' + (left <= 0 && before < c.vt ? ' — the colour is staying.' : ''));
    }
    function readErr(given, right, raw) {
      var d = given - right, m = '';
      if (!/^\d+\.\d\d$/.test(raw.trim())) m += 'Record burette readings to 2 decimal places (e.g. ' + right.toFixed(2) + ', not ' + raw.trim() + '); the second place is 0 or 5. ';
      if (Math.abs(d) < 0.001) return m;
      if (Math.abs(Math.abs(d) - 0.1) < 0.051 && S.o === 'mn') m += 'Check which part of the meniscus you read: for dark KMnO₄ read the top edge, where it meets the glass.';
      else if (Math.abs(d - Math.round(d)) < 0.001) m += 'You are a whole cm³ out: count the numbered lines again. Numbers increase downwards.';
      else if (Math.abs(d) <= 0.11) m += 'Count the small divisions carefully: each is 0.10 cm³, and halfway between two is 0.05.';
      else m += 'Find the nearest numbered line above the meniscus, then count the 0.10 cm³ divisions down from it.';
      return m;
    }
    function rec(w) {
      var c = S.cur, el = $(w === 'I' ? '#rxI' : '#rxF'), raw = el.value, g = parseFloat(raw), right = w === 'I' ? c.init : reading();
      if (!isFinite(g)) { B.out(w === 'I' ? 'rxIF' : 'rxFF', B.err('Type the reading, e.g. ' + (w === 'I' ? '0.45' : '24.30') + '.')); return; }
      var m = readErr(g, right, raw), ok = Math.abs(g - right) < 0.001, fb = ok ? (m ? '<div class="tk-mis">' + m + '</div>' : '') : '<div class="tk-mis"><b>The reading is ' + right.toFixed(2) + ' cm³.</b> ' + m + '</div>' + B.slip('Burette reading', right.toFixed(2), raw, { tool: 'redox', type: 'other' });
      if (w === 'I') {
        c.recI = right; c.iOk = ok; ctl(); if (fb) $('#rxCtl .tk-box').insertAdjacentHTML('beforeend', fb);
      } else {
        c.fin = right; c.fOk = ok; var titre = +(c.fin - c.init).toFixed(2), over = titre - c.vt;
        S.runs.push({ n: c.n, i: c.init, f: c.fin, t: titre, rough: c.n === 1, ok: c.iOk && ok, over: over });
        table();
        var note = over > 0.3 && c.n > 1 ? '<div class="tk-mis">This titre is ' + titre.toFixed(2) + ' cm³ — you went ' + (over > 0.6 ? 'well ' : '') + 'past the end point. Next time, add drop by drop when you are within 1 cm³ of the rough titre.</div>' : '';
        newRun(); if (fb || note) $('#rxCtl').insertAdjacentHTML('afterbegin', '<div class="tk-box"><b>Run ' + c.n + ' recorded: titre ' + titre.toFixed(2) + ' cm³.</b>' + fb + note + '</div>');
      }
    }
    function concordant() { // largest set of accurate titres within 0.10 cm³
      var acc = S.runs.filter(function (r) { return !r.rough; }), best = [];
      acc.forEach(function (a) { var set = acc.filter(function (b) { return b.t >= a.t - 1e-9 && b.t <= a.t + 0.10 + 1e-9; }); if (set.length > best.length || (set.length === best.length && set.length && spread(set) < spread(best))) best = set; });
      return best.length >= 2 ? best : [];
    }
    function spread(s) { var t = s.map(function (r) { return r.t; }); return Math.max.apply(0, t) - Math.min.apply(0, t); }
    function table() {
      if (!S.runs.length) { B.out('rxTab', '<p class="tk-note">No runs recorded yet. Do a rough titration first, then accurate ones until two agree within 0.10 cm³.</p>'); return; }
      var con = concordant();
      B.out('rxTab', '<div style="overflow-x:auto"><table class="tk-t i2-tab"><thead><tr><th>Run</th><th>Final / cm³</th><th>Initial / cm³</th><th>Titre / cm³</th><th title="concordant">✓</th></tr></thead><tbody>' + S.runs.map(function (r) { var cc = con.indexOf(r) >= 0; return '<tr' + (cc ? ' style="background:#e8f6ee"' : '') + '><td>' + (r.rough ? 'Rough' : r.n - 1) + '</td><td>' + r.f.toFixed(2) + '</td><td>' + r.i.toFixed(2) + '</td><td><b>' + r.t.toFixed(2) + '</b></td><td style="font-family:inherit">' + (cc ? '✓' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        (con.length ? '<p class="tk-good">You have ' + con.length + ' concordant titres (within 0.10 cm³).</p><button class="tk-btn pri" id="rxGo">Do the calculation</button>' : '<p class="tk-note">' + (S.runs.length < 3 ? 'Keep going: you need at least two accurate titres within 0.10 cm³ of each other.' : 'No two accurate titres agree within 0.10 cm³ yet. Do another run.') + '</p>'));
      if (con.length) $('#rxGo').onclick = calc;
    }
    function calc() {
      var con = concordant(), O = OXI[S.o], R = RED[S.r], k = RXN[S.o + '-' + S.r];
      var mean = con.reduce(function (a, r) { return a + r.t; }, 0) / con.length, meanR = +mean.toFixed(2);
      var nOx = O.c * meanR / 1000, nRed = nOx * k.r, cR = nRed / 0.025;
      S.calc = { mean: meanR, nOx: nOx, ratio: k.r, nRed: nRed, c: cR };
      var acc = S.runs.filter(function (r) { return !r.rough; }), rough = S.runs[0];
      var steps = [
        ['mean', 'Mean of the concordant titres', 'cm³', '2 d.p.'],
        ['nOx', 'Moles of ' + chem(O.ion) + ' used', 'mol', '3 s.f.'],
        ['ratio', 'Moles of ' + R.short + ' that react with 1 mol of ' + chem(O.ion), '', ''],
        ['nRed', 'Moles of ' + R.short + ' in 25.0 cm³', 'mol', '3 s.f.'],
        ['c', 'Concentration of ' + R.short, 'mol dm⁻³', '3 s.f.']
      ];
      B.out('rxCalc', '<h3>The calculation</h3><p>Work it out step by step. Use your mean titre in the later steps.</p><div class="i2-calc">' + steps.map(function (s) { return '<div class="tk-row">' + B.field('rxC_' + s[0], s[1], '', { unit: s[2] }) + '</div><div id="rxCF_' + s[0] + '"></div>'; }).join('') + '</div><button class="tk-btn pri" id="rxChk">Check my working</button><div id="rxRes"></div>');
      $('#rxChk').onclick = function () {
        var score = 0, html = '';
        steps.forEach(function (s) {
          var id = s[0], raw = $('#rxC_' + id).value, g = parseFloat(raw), right = S.calc[id], ok, why = '';
          if (id === 'mean') {
            ok = Math.abs(g - right) <= 0.011;
            if (!ok && isFinite(g)) {
              var all = S.runs.reduce(function (a, r) { return a + r.t; }, 0) / S.runs.length, accM = acc.reduce(function (a, r) { return a + r.t; }, 0) / acc.length;
              if (Math.abs(g - all) < 0.011 && S.runs.length > con.length) why = 'You included the rough titre. It is only a guide: leave it out of the mean.';
              else if (Math.abs(g - accM) < 0.011 && acc.length > con.length) why = 'You included a titre that isn’t concordant. Only average the titres within 0.10 cm³ of each other.';
              else if (Math.abs(g - rough.t) < 0.011) why = 'That is the rough titre. Use the mean of the concordant accurate titres.';
              else why = 'Add up the concordant titres (' + con.map(function (r) { return r.t.toFixed(2); }).join(', ') + ') and divide by ' + con.length + '.';
            }
          } else if (id === 'ratio') {
            ok = Math.abs(g - right) < 0.01;
            if (!ok && isFinite(g)) {
              if (Math.abs(g - 1) < 0.01) why = 'It isn’t 1 : 1. From the equation, ' + k.rt + ' (oxidant : ' + R.short + '), so 1 mol of oxidant reacts with ' + right + ' mol.';
              else if (Math.abs(g - 1 / right) < 0.01) why = 'The ratio is upside down. One mole of oxidant reacts with ' + right + ' mol of ' + R.short + ', not the other way round.';
              else if (right === 2.5 && (Math.abs(g - 5) < 0.01 || Math.abs(g - 2) < 0.01)) why = 'The equation has 2 MnO₄⁻ for every 5 ' + R.short + ', so per mole of MnO₄⁻ it is 5 ÷ 2 = 2.5.';
              else why = 'Read the coefficients from the balanced equation: ' + k.rt + '.';
            }
          } else {
            var tol = Math.abs(right) * 0.012;
            ok = Math.abs(g - right) <= tol;
            if (!ok && isFinite(g)) {
              var near = function (v) { return Math.abs(g - v) <= Math.abs(v) * 0.012; };
              if (id === 'nOx') { if (near(right * 1000)) why = 'Convert the titre to dm³ first: ' + meanR.toFixed(2) + ' cm³ ÷ 1000.'; else if (near(O.c * 25 / 1000)) why = 'You used 25.0 cm³ (the flask volume). The oxidant volume is the titre.'; else if (near(O.c * rough.t / 1000) && Math.abs(rough.t - meanR) > 0.02) why = 'You used the rough titre. Use the mean of the concordant titres.'; else why = 'n = c × V = ' + O.c.toFixed(4) + ' × ' + meanR.toFixed(2) + ' ÷ 1000.'; }
              if (id === 'nRed') { if (near(S.calc.nOx)) why = 'You left out the mole ratio. Multiply by ' + k.r + '.'; else if (near(S.calc.nOx / k.r)) why = 'You divided by the ratio. One mole of oxidant reacts with ' + k.r + ' mol of ' + R.short + ', so multiply.'; else why = 'n(' + R.short + ') = n(oxidant) × ' + k.r + '.'; }
              if (id === 'c') { if (near(S.calc.nRed / 25)) why = 'Divide by the volume in dm³: 25.0 cm³ = 0.0250 dm³.'; else if (near(S.calc.nRed / (meanR / 1000))) why = 'You divided by the titre. The ' + R.short + ' was in the 25.0 cm³ in the flask.'; else if (near(S.calc.nRed * 0.025)) why = 'Concentration = moles ÷ volume, not moles × volume.'; else if (near(S.calc.nOx / 0.025)) why = 'That uses the moles of oxidant. Convert to moles of ' + R.short + ' first.'; else why = 'c = n ÷ V = ' + sig(S.calc.nRed, 3) + ' ÷ 0.0250.'; }
            }
          }
          if (ok) score++;
          var rs = id === 'mean' ? right.toFixed(2) : id === 'ratio' ? String(right) : sig(right, 3);
          var fbh = !isFinite(g) ? '<div class="tk-mis">Enter a number. The answer is ' + rs + ' ' + s[2] + '.</div>' : ok ? '<p class="i2-ok">✓ ' + rs + (s[2] ? ' ' + s[2] : '') + '</p>' : '<div class="tk-mis"><b>The answer is ' + rs + (s[2] ? ' ' + s[2] : '') + '.</b> ' + why + '</div>' + B.slip(s[1], rs, raw, { tool: 'redox', type: id === 'ratio' ? 'ratio' : id === 'c' || id === 'nOx' ? 'units' : 'other' });
          B.out('rxCF_' + id, fbh);
        });
        var err = (S.calc.c - S.c) / S.c * 100;
        html = '<div class="tk-box"><p class="tk-big"><b>' + score + ' / 5</b> <span>steps right</span></p><p>The true concentration was <b>' + S.c.toFixed(4) + ' mol dm⁻³</b>. From your titres: ' + sig(S.calc.c, 4) + ' mol dm⁻³ (' + (err >= 0 ? '+' : '') + err.toFixed(1) + '%).' + (Math.abs(err) < 0.5 ? ' Excellent technique.' : Math.abs(err) < 1.5 ? ' Good: within normal experimental error.' : ' A larger error than usual: did you overshoot the end points?') + '</p><button class="tk-btn" id="rxAgain">New unknown</button></div>';
        B.out('rxRes', html); $('#rxAgain').onclick = fresh;
        if (asg && !S.scored) { S.scored = true; try { asg.done(score, 5); } catch (e) {} }
      };
      $('#rxCalc').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    redSel(); fresh();
  });

  // ======================================================================================
  // 4. Isomerism in complexes (three.js)
  // ======================================================================================
  function withThree(cb) { if (window.THREE) return cb(); var s = document.createElement('script'); s.src = '/vendor/three.min.js'; s.onload = function () { cb(); }; s.onerror = function () { cb(new Error('three')); }; document.head.appendChild(s); }
  var DIR = { x: [1, 0, 0], X: [-1, 0, 0], y: [0, 1, 0], Y: [0, -1, 0], z: [0, 0, 1], Z: [0, 0, -1] };
  var COL = { Co: 0xf090a0, Pt: 0xc8c8d0, Ni: 0x8fa8b8, Cl: 0x1fd01f, N: 0x3050f8, C: 0x707070, H: 0xffffff };
  var RAD = { Co: 0.5, Pt: 0.55, Ni: 0.5, Cl: 0.42, N: 0.3, C: 0.27, H: 0.14 };
  function sc(v, k) { return [v[0] * k, v[1] * k, v[2] * k]; }
  function add3(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function sub3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  // def: {m, cl:[dirs], nh3:[dirs], en:[[d1,d2]]}. Returns atoms [{el, p, h}] and bonds [[i,j]].
  function build(def) {
    var A = [{ el: def.m, p: [0, 0, 0] }], Bd = [], L = 2;
    (def.cl || []).forEach(function (d) { A.push({ el: 'Cl', p: sc(DIR[d], 2.3) }); Bd.push([0, A.length - 1]); });
    (def.nh3 || []).forEach(function (d) {
      var u = DIR[d], n = sc(u, L); A.push({ el: 'N', p: n }); var ni = A.length - 1; Bd.push([0, ni]);
      var ref = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], v = cross(u, ref), w = cross(u, v);
      for (var k = 0; k < 3; k++) { var a = k * 2 * Math.PI / 3 + 0.4, hd = add3(sc(u, 0.34), add3(sc(v, 0.94 * Math.cos(a)), sc(w, 0.94 * Math.sin(a)))); A.push({ el: 'H', p: add3(n, sc(hd, 0.62)), h: 1 }); Bd.push([ni, A.length - 1]); }
    });
    (def.en || []).forEach(function (e) {
      var a = DIR[e[0]], b = DIR[e[1]], i0 = A.length;
      A.push({ el: 'N', p: sc(a, L) }, { el: 'N', p: sc(b, L) });
      // planar 5-membered ring with N–C 1.48 and C–C 1.52 (scale: 1 unit ≈ 1 Å)
      A.push({ el: 'C', p: add3(sc(a, 2.476), sc(b, 1.401)) }, { el: 'C', p: add3(sc(a, 1.401), sc(b, 2.476)) });
      Bd.push([0, i0], [0, i0 + 1], [i0, i0 + 2], [i0 + 2, i0 + 3], [i0 + 3, i0 + 1]);
    });
    return { atoms: A, bonds: Bd, def: def };
  }
  function mirrorM(M) { return { atoms: M.atoms.map(function (a) { return { el: a.el, p: [-a.p[0], a.p[1], a.p[2]], h: a.h }; }), bonds: M.bonds, def: M.def }; }
  var ROT = { x: function (p) { return [p[0], -p[2], p[1]]; }, y: function (p) { return [p[2], p[1], -p[0]]; }, z: function (p) { return [-p[1], p[0], p[2]]; } };
  function rotM(M, ax) { return { atoms: M.atoms.map(function (a) { return { el: a.el, p: ROT[ax](a.p), h: a.h }; }), bonds: M.bonds, def: M.def }; }
  function mismatch(A, Bm) { // heavy atoms of A with no identical atom of B at the same place
    var hb = Bm.atoms.filter(function (a) { return !a.h; }), n = 0;
    A.atoms.forEach(function (a) { if (a.h) return; if (!hb.some(function (b) { return b.el === a.el && Math.abs(b.p[0] - a.p[0]) + Math.abs(b.p[1] - a.p[1]) + Math.abs(b.p[2] - a.p[2]) < 0.05; })) n++; });
    return n;
  }
  function allRots() { // the 24 rotations of a cube/octahedron as sequences of 90° turns
    var seen = {}, out = [], q = [[]], key = function (s) { var p = [1, 2, 3]; s.forEach(function (ax) { p = ROT[ax]([p[0], p[1], p[2]]); }); var r = [0.3, 0.7, 1.1]; s.forEach(function (ax) { r = ROT[ax](r); }); return p.join() + '|' + r.map(function (v) { return v.toFixed(2); }).join(); };
    while (q.length) { var s = q.shift(), k = key(s); if (seen[k]) continue; seen[k] = 1; out.push(s); ['x', 'y', 'z'].forEach(function (ax) { q.push(s.concat(ax)); }); }
    return out;
  }
  function findMatch(A, Bm) { var R = allRots(); for (var i = 0; i < R.length; i++) { var m = Bm; R[i].forEach(function (ax) { m = rotM(m, ax); }); if (!mismatch(A, m)) return R[i]; } return null; }
  function helicity(M) { // Δ or Λ from two chelate N–N edges (IUPAC skew-line convention): right-handed helix = Δ
    var en = M.def.en || []; if (en.length < 2) return '';
    var N = M.atoms.filter(function (a) { return a.el === 'N'; }); // en N atoms in pairs
    for (var i = 0; i < en.length; i++) for (var j = i + 1; j < en.length; j++) {
      var p1 = N[2 * i].p, d1 = sub3(N[2 * i + 1].p, p1), p2 = N[2 * j].p, d2 = sub3(N[2 * j + 1].p, p2), v = dot(sub3(p2, p1), cross(d1, d2)) * dot(d1, d2);
      if (Math.abs(v) > 1e-6) return v < 0 ? 'Δ' : 'Λ';
    }
    return '';
  }
  var ISO = [
    { id: 'coam', t: 'cis/trans-[Co(NH₃)₄Cl₂]⁺', kind: 'geo', A: { m: 'Co', cl: ['x', 'y'], nh3: ['X', 'Y', 'z', 'Z'] }, B: { m: 'Co', cl: ['z', 'Z'], nh3: ['x', 'X', 'y', 'Y'] }, la: 'cis (violet)', lb: 'trans (green)',
      x: 'Octahedral, two Cl ligands. In the <b>cis</b> isomer the Cl atoms are next to each other (Cl–Co–Cl 90°); in the <b>trans</b> isomer they are opposite (180°). They are different compounds with different colours: cis is violet, trans is green. Werner used the fact that there are exactly two isomers (not three, as a hexagonal shape would give) as evidence for octahedral complexes. Neither is chiral: each has mirror planes.' },
    { id: 'pt', t: 'cisplatin and transplatin, [PtCl₂(NH₃)₂]', kind: 'geo', A: { m: 'Pt', cl: ['x', 'y'], nh3: ['X', 'Y'] }, B: { m: 'Pt', cl: ['x', 'X'], nh3: ['y', 'Y'] }, la: 'cisplatin', lb: 'transplatin',
      x: 'Square planar Pt(II), d⁸. <b>Cisplatin</b> is an anticancer drug: inside the cell a Cl⁻ ligand is replaced by water, then Pt binds to the N7 atoms of two <i>adjacent</i> guanine bases on the same DNA strand. That kinks the DNA so it can’t be copied, and the cell dies. In <b>transplatin</b> the two leaving groups are 180° apart, so it can’t bridge two neighbouring bases in the same way, and it is inactive. Side effects (kidney damage, nausea) come from cisplatin binding to DNA in healthy cells too. Square planar complexes like these are never chiral: the molecular plane is a mirror plane.' },
    { id: 'coen3', t: '[Co(en)₃]³⁺: Δ and Λ', kind: 'mir', A: { m: 'Co', en: [['x', 'y'], ['X', 'z'], ['Y', 'Z']] }, la: '', lb: '',
      x: 'Three bidentate ethane-1,2-diamine ligands wrap round the cobalt like the blades of a propeller. The mirror image twists the other way. No rotation can make one look like the other, so they are <b>optical isomers (enantiomers)</b>, labelled Δ (right-handed) and Λ (left-handed). They rotate plane-polarised light in opposite directions. The molecule has no mirror plane (and no centre of symmetry), so it is chiral.' },
    { id: 'cisen2', t: 'cis-[Co(en)₂Cl₂]⁺: chiral', kind: 'mir', A: { m: 'Co', cl: ['x', 'y'], en: [['X', 'z'], ['Y', 'Z']] }, la: '', lb: '',
      x: 'With the two Cl atoms cis, the two en rings are arranged like a twisted propeller. There is no plane of symmetry, so the cis isomer exists as a pair of enantiomers (Δ and Λ). Try the rotate buttons: no combination of turns puts every atom on top of an identical atom. Cl–Co–Cl is 90° and the complex is polar.' },
    { id: 'transen2', t: 'trans-[Co(en)₂Cl₂]⁺: achiral', kind: 'mir', A: { m: 'Co', cl: ['z', 'Z'], en: [['x', 'y'], ['X', 'Y']] }, la: '', lb: '',
      x: 'In the trans isomer the four N atoms and the en rings lie in one plane, with a Cl above and below it. That plane is a <b>mirror plane</b>, so the molecule is identical to its mirror image: it is not chiral. A 90° turn about the Cl–Co–Cl axis superimposes the mirror image on the original. Cl–Co–Cl is 180° and the bond dipoles cancel: non-polar. (Simplified: real en rings are puckered, but the puckered forms flip quickly.)' },
    { id: 'nien3', t: '[Ni(en)₃]²⁺: Δ and Λ', kind: 'mir', A: { m: 'Ni', en: [['x', 'y'], ['X', 'z'], ['Y', 'Z']] }, la: '', lb: '',
      x: 'Violet [Ni(en)₃]²⁺ has the same propeller shape as [Co(en)₃]³⁺, so it is chiral too. In practice Ni(II) complexes are labile: the ligands come off and go back on quickly, so the two enantiomers interconvert (racemise) in solution and are hard to separate. Co(III) complexes are inert, which is why [Co(en)₃]³⁺ was resolved by Werner in 1911.' }
  ];
  var ISOQ = [
    ['[Co(en)₃]³⁺', 1, 'Three bidentate ligands form a propeller with no mirror plane: Δ and Λ enantiomers.'],
    ['cis-[Co(en)₂Cl₂]⁺', 1, 'No mirror plane: the cis bis-chelate is chiral and exists as Δ and Λ forms.'],
    ['trans-[Co(en)₂Cl₂]⁺', 0, 'The plane of the four N atoms (with Cl above and below) is a mirror plane, so it is achiral.'],
    ['cis-[Co(NH₃)₄Cl₂]⁺', 0, 'The plane containing Co and both Cl atoms (and two NH₃) is a mirror plane. Monodentate-only cis/trans isomers like this are not chiral.'],
    ['trans-[Co(NH₃)₄Cl₂]⁺', 0, 'Several mirror planes, for example any plane containing the Cl–Co–Cl axis and two NH₃ groups.'],
    ['cisplatin, cis-[PtCl₂(NH₃)₂]', 0, 'Square planar: the plane of the molecule is itself a mirror plane. Square planar complexes with simple ligands are never chiral.'],
    ['[Ni(en)₃]²⁺', 1, 'Same propeller shape as [Co(en)₃]³⁺, so chiral (though it racemises quickly because Ni(II) is labile).'],
    ['[Cr(C₂O₄)₃]³⁻', 1, 'Three bidentate ethanedioate ligands: a propeller with Δ and Λ forms, just like [Co(en)₃]³⁺.'],
    ['[Co(NH₃)₆]³⁺', 0, 'Six identical ligands: lots of symmetry, including many mirror planes.'],
    ['fac-[Co(NH₃)₃Cl₃]', 0, 'The three Cl atoms on one face: a plane through Co, one Cl and one NH₃ is a mirror plane.'],
    ['[Pt(en)Cl₂]', 0, 'Square planar with the ring in the plane: the molecular plane is a mirror plane.'],
    ['[Co(EDTA)]⁻', 1, 'Hexadentate EDTA wraps round the metal like a hand in a glove, with no mirror plane, so it has two enantiomers.'],
    ['[Zn(NH₃)₂Cl₂] (tetrahedral)', 0, 'A tetrahedral centre is chiral only if all four groups are different. Two pairs of identical groups mean there is a mirror plane.'],
    ['cis-[Co(en)₂(NH₃)Cl]²⁺', 1, 'Like cis-[Co(en)₂Cl₂]⁺: the two en rings in a cis arrangement give a twisted shape with no mirror plane.']
  ];
  B.def('isomers', function (root) {
    css();
    var ex = ISO[0], A, Bm, Bview, overlay = false, link = 'same', view = { rx: 0.45, ry: 0.5, auto: true }, quiz = null, stages = [], raf = 0, dead = false, turns = 0;
    root.innerHTML = tabs([['view', '3D viewer'], ['quiz', 'Is it chiral?']], 'view') + '<div id="isV"><div class="tk-row">' + B.sel('isE', 'Example', ISO.map(function (e, i) { return [i, e.t]; }), 0) + B.sel('isL', 'Right-hand view', [['mirror', 'Mirror of the left'], ['same', 'Same as the left']], 'same') + '</div>' +
      '<div class="i2-3d" id="isBox"><figure><canvas class="tk-3d" id="isA" aria-label="3D model, left. Drag to rotate."></canvas><figcaption id="isCa"></figcaption></figure><figure><canvas class="tk-3d" id="isB" aria-label="3D model, right. Drag to rotate."></canvas><figcaption id="isCb"></figcaption></figure></div>' +
      '<p class="tk-note">Drag either model to turn both. Co pink, Pt grey, Ni blue-grey, Cl green, N blue, C dark grey, H white (H atoms on en are left out for clarity). Yellow arrow: overall dipole.</p>' +
      '<div class="tk-box"><b>Try to superimpose the right-hand model on the left</b><div class="i2-act" id="isR"><button class="tk-btn" data-r="x">Turn 90° about x</button><button class="tk-btn" data-r="y">Turn 90° about y</button><button class="tk-btn" data-r="z">Turn 90° about z</button><button class="tk-btn" data-r="ov">Overlay on left</button><button class="tk-btn" data-r="all">Try all 24 turns</button><button class="tk-btn" data-r="reset">Reset</button></div><div id="isS"></div></div><div id="isX"></div></div><div id="isQ" hidden></div>';
    onTabs(root.querySelector('.tk-tabs'), function (t) { $('#isV').hidden = t !== 'view'; $('#isQ').hidden = t !== 'quiz'; if (t === 'quiz') startQuiz(); else if (B.onResize) B.onResize(); });
    function startQuiz() { quiz = { qs: shuffle(ISOQ).slice(0, 5), i: 0, ok: 0 }; showQ(); }
    function showQ() {
      var el = $('#isQ');
      if (quiz.i >= 5) { el.innerHTML = '<div class="tk-box"><p class="tk-big"><b>' + quiz.ok + ' / 5</b></p><p>' + (quiz.ok === 5 ? 'All correct.' : 'Look for a mirror plane: if you can find one, the complex is not chiral.') + '</p><button class="tk-btn pri" id="isQa">Five more</button></div>'; $('#isQa').onclick = startQuiz; return; }
      var q = quiz.qs[quiz.i];
      el.innerHTML = '<p class="tk-note">Question ' + (quiz.i + 1) + ' of 5 · ' + quiz.ok + ' right</p><p style="font-size:18px">Is <b>' + q[0] + '</b> chiral?</p><div class="tk-opts" style="grid-template-columns:1fr 1fr"><button data-a="1">Yes, chiral</button><button data-a="0">No, not chiral</button></div><div id="isQF"></div>';
      el.querySelector('.tk-opts').onclick = function (e) {
        var b = e.target.closest('[data-a]'); if (!b || b.disabled) return; var ok = +b.dataset.a === q[1]; if (ok) quiz.ok++;
        $$('.tk-opts button', el).forEach(function (x) { x.disabled = true; if (+x.dataset.a === q[1]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        B.out('isQF', '<div class="' + (ok ? 'tk-box' : 'tk-mis') + '"><b class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Correct.' : 'Not quite.') + '</b> ' + q[2] + (ok ? '' : (q[1] ? ' A molecule is chiral when it has no plane of symmetry (strictly, no improper rotation axis), so its mirror image can’t be superimposed on it.' : ' Having a chelate ring or being octahedral is not enough: if there is a mirror plane, the mirror image is the same molecule.')) + '</div><button class="tk-btn pri" id="isQn">' + (quiz.i === 4 ? 'See my score' : 'Next') + '</button>');
        $('#isQn').onclick = function () { quiz.i++; showQ(); };
      };
    }
    function webgl() { try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; } }
    function fail(msg) { $('#isBox').innerHTML = '<div class="tk-box" style="grid-column:1/-1">' + B.err(msg) + '<p class="tk-note">You can still read the explanations below and use the “Is it chiral?” quiz.</p></div>'; }
    function stage(canvas, flip) {
      var T = window.THREE, r = new T.WebGLRenderer({ canvas: canvas, antialias: true });
      r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      var scn = new T.Scene(); scn.background = new T.Color(0x0f1722);
      var cam = new T.PerspectiveCamera(40, 1, 0.1, 100); cam.position.set(0, 0, 13);
      scn.add(new T.AmbientLight(0xffffff, 0.55)); var dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(4, 6, 8); scn.add(dl);
      var g = new T.Group(); scn.add(g);
      var st = { r: r, scn: scn, cam: cam, g: g, canvas: canvas, flip: flip, geos: [] };
      st.size = function () { var w = canvas.clientWidth || 300, h = canvas.clientHeight || 300; r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 260 ? 16 : 13; cam.updateProjectionMatrix(); };
      st.clear = function () { while (g.children.length) { var o = g.children.pop(); o.traverse(function (c) { if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); }); } };
      st.mol = function (M, op) {
        var grp = new T.Group(), tr = op != null;
        M.atoms.forEach(function (a) { var m = new T.Mesh(new T.SphereGeometry(RAD[a.el], 28, 18), new T.MeshStandardMaterial({ color: COL[a.el], roughness: 0.45, metalness: a.el === 'Pt' ? 0.4 : 0.05, transparent: tr, opacity: tr ? op : 1 })); m.position.set(a.p[0], a.p[1], a.p[2]); grp.add(m); });
        M.bonds.forEach(function (b) { var p = M.atoms[b[0]].p, q = M.atoms[b[1]].p, A3 = new T.Vector3(p[0], p[1], p[2]), B3 = new T.Vector3(q[0], q[1], q[2]), d = B3.clone().sub(A3), L = d.length(); var m = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, L, 12), new T.MeshStandardMaterial({ color: 0x9aa7b6, roughness: 0.6, transparent: tr, opacity: tr ? op : 1 })); m.position.copy(A3.clone().add(B3).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); grp.add(m); });
        g.add(grp); return grp;
      };
      st.arrow = function (v) {
        var len = Math.hypot(v[0], v[1], v[2]); if (len < 0.1) return; var u = new T.Vector3(v[0] / len, v[1] / len, v[2] / len);
        var ar = new T.ArrowHelper(u, u.clone().multiplyScalar(-0.6), 4.4, 0xffd23f, 0.7, 0.4); g.add(ar);
      };
      var drag = null;
      canvas.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY]; view.auto = false; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} });
      canvas.addEventListener('pointermove', function (e) { if (!drag) return; var dx = (e.clientX - drag[0]) * 0.01; view.ry += st.flip() ? -dx : dx; view.rx += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY]; });
      canvas.addEventListener('pointerup', function () { drag = null; }); canvas.addEventListener('pointercancel', function () { drag = null; });
      st.render = function () { g.rotation.set(view.rx, st.flip() ? -view.ry : view.ry, 0); r.render(scn, cam); };
      st.size(); return st;
    }
    function dipole(M) { var s = [0, 0, 0]; M.atoms.forEach(function (a) { if (a.el === 'Cl') s = add3(s, a.p); }); return s; }
    function clAngle(M) { var c = M.atoms.filter(function (a) { return a.el === 'Cl'; }); if (c.length !== 2) return null; var cs = dot(c[0].p, c[1].p) / (Math.hypot.apply(0, c[0].p) * Math.hypot.apply(0, c[1].p)); return Math.round(Math.acos(Math.max(-1, Math.min(1, cs))) * 180 / Math.PI); }
    function draw() {
      if (!stages.length) return;
      stages[0].clear(); stages[1].clear();
      stages[0].mol(A); stages[1].mol(Bview);
      if (overlay) stages[0].mol(Bview, 0.35);
      if (ex.kind === 'geo') { stages[0].arrow(dipole(A)); stages[1].arrow(dipole(Bview)); }
    }
    function caption(M, lab) {
      var h = helicity(M), ang = clAngle(M);
      var p = []; if (lab) p.push('<b>' + lab + '</b>'); else if (h) p.push('<b>' + h + ' isomer</b>'); if (ang != null) p.push('Cl–' + M.def.m + '–Cl ' + ang + '°'); return p.join(' · ');
    }
    function status(msg) {
      var mm = mismatch(A, Bview), heavy = A.atoms.filter(function (a) { return !a.h; }).length;
      B.out('isS', (msg ? '<p>' + msg + '</p>' : '') + (mm === 0 ? '<p class="tk-good">Superimposed: every atom sits on an identical atom. These are the same molecule.</p>' : '<p class="tk-note">Not superimposed yet: ' + mm + ' of ' + heavy + ' heavy atoms don’t line up with an identical atom. Turns so far: ' + turns + '.</p>'));
    }
    function info() {
      var chiralA = !findMatch(A, mirrorM(A)), pol = Math.hypot.apply(0, dipole(A)) > 0.1, polB = ex.kind === 'geo' ? Math.hypot.apply(0, dipole(Bm)) > 0.1 : pol;
      var rows = ex.kind === 'geo' ?
        '<tr><th style="width:30%"></th><td><b>' + ex.la + '</b></td><td><b>' + ex.lb + '</b></td></tr><tr><th>Cl–M–Cl angle</th><td>' + clAngle(A) + '°</td><td>' + clAngle(Bm) + '°</td></tr><tr><th>Polar?</th><td>' + (pol ? 'Yes: the M–Cl dipoles don’t cancel' : 'No') + '</td><td>' + (polB ? 'Yes' : 'No: the M–Cl dipoles cancel') + '</td></tr><tr><th>Chiral?</th><td>No (has a mirror plane)</td><td>No (has mirror planes)</td></tr><tr><th>Type of isomerism</th><td colspan="2">Geometric (cis/trans) stereoisomers</td></tr>' :
        '<tr><th>Chiral?</th><td><b>' + (chiralA ? 'Yes: no rotation superimposes it on its mirror image' : 'No: its mirror image is the same molecule') + '</b></td></tr>' + (clAngle(A) != null ? '<tr><th>Cl–M–Cl angle</th><td>' + clAngle(A) + '°, ' + (pol ? 'polar' : 'non-polar') + '</td></tr>' : '') + '<tr><th>Type of isomerism</th><td>' + (chiralA ? 'Optical (enantiomers, ' + helicity(A) + ' and ' + helicity(mirrorM(A)) + ')' : 'None between these two: they are identical') + '</td></tr>';
      B.out('isX', '<table class="tk-t' + (ex.kind === 'geo' ? ' i2-geo' : '') + '"><tbody>' + rows + '</tbody></table><p>' + ex.x + '</p><p class="tk-note">Bond lengths are simplified (about 2.0–2.3 Å; 1 unit ≈ 1 Å) and the en rings are drawn flat. Δ/Λ is worked out from the twist of two chelate rings (IUPAC skew-line rule).</p>');
    }
    function setEx(i) {
      ex = ISO[i]; A = build(ex.A); Bm = ex.kind === 'geo' ? build(ex.B) : mirrorM(A); Bview = Bm; overlay = false; turns = 0;
      link = ex.kind === 'mir' ? 'mirror' : 'same'; $('#isL').value = link;
      $('#isCa').innerHTML = caption(A, ex.la); $('#isCb').innerHTML = caption(Bm, ex.lb) + (ex.kind === 'mir' ? ' (mirror image)' : '');
      var mir = $('#isBox .i2-mir'); if (ex.kind === 'mir' && !mir) $('#isBox').insertAdjacentHTML('beforeend', '<div class="i2-mir" title="mirror"></div>'); else if (ex.kind !== 'mir' && mir) mir.remove();
      draw(); status(ex.kind === 'mir' ? 'The right-hand model is the mirror image of the left (the dashed line is the mirror).' : 'The right-hand model is the other geometric isomer.'); info();
    }
    $('#isE').onchange = function () { setEx(+this.value); };
    $('#isL').onchange = function () { link = this.value; };
    $('#isR').onclick = function (e) {
      var b = e.target.closest('[data-r]'); if (!b || !A) return; var r = b.dataset.r, msg = '';
      if (r === 'x' || r === 'y' || r === 'z') { Bview = rotM(Bview, r); turns++; if (link === 'mirror') { link = 'same'; $('#isL').value = 'same'; msg = 'Both views now turn the same way, so you can compare like with like.'; } }
      else if (r === 'ov') { overlay = !overlay; b.classList.toggle('pri', overlay); if (link === 'mirror') { link = 'same'; $('#isL').value = 'same'; } msg = overlay ? 'The right-hand model is drawn faintly over the left one.' : ''; }
      else if (r === 'reset') { Bview = Bm; turns = 0; overlay = false; $$('#isR button').forEach(function (x) { x.classList.remove('pri'); }); }
      else if (r === 'all') {
        var m = findMatch(A, Bm);
        if (m) { Bview = Bm; m.forEach(function (ax) { Bview = rotM(Bview, ax); }); turns = m.length; overlay = true; link = 'same'; $('#isL').value = 'same'; msg = 'Found one: ' + (m.length ? m.map(function (a) { return '90° about ' + a; }).join(', then ') : 'no turn needed') + '. ' + (ex.kind === 'mir' ? 'So the mirror image is the same molecule: <b>not chiral</b>.' : ''); }
        else msg = 'None of the 24 rotations of the octahedron superimposes them. ' + (ex.kind === 'mir' ? 'So these are <b>non-superimposable mirror images: enantiomers</b>. The complex is chiral.' : 'They are different compounds (geometric isomers), not the same molecule turned round.');
      }
      $('#isCb').innerHTML = caption(Bview, ex.lb) + (ex.kind === 'mir' ? ' (mirror image' + (turns ? ', turned' : '') + ')' : '');
      draw(); status(msg);
    };
    function loop() {
      if (dead) return;
      if (!stages.length || !stages[0].canvas.isConnected) { cleanup(); return; }
      if (view.auto) view.ry += 0.006;
      stages.forEach(function (s) { s.render(); });
      raf = requestAnimationFrame(loop);
    }
    function cleanup() { dead = true; cancelAnimationFrame(raf); stages.forEach(function (s) { try { s.clear(); s.r.dispose(); if (s.r.forceContextLoss) s.r.forceContextLoss(); } catch (e) {} }); stages = []; }
    B.cleanup = cleanup;
    if (!webgl()) { fail('3D graphics (WebGL) are not available in this browser, so the models can’t be shown.'); A = build(ex.A); Bm = build(ex.B); Bview = Bm; info(); return; }
    withThree(function (e) {
      if (dead) return;
      if (e || !window.THREE) { fail('The 3D viewer didn’t load. Check your connection and refresh the page.'); A = build(ex.A); Bm = build(ex.B); Bview = Bm; info(); return; }
      try { stages = [stage($('#isA'), function () { return false; }), stage($('#isB'), function () { return link === 'mirror'; })]; }
      catch (x) { stages = []; fail('3D graphics couldn’t start on this device.'); A = build(ex.A); Bm = build(ex.B); Bview = Bm; info(); return; }
      B.onResize = function () { stages.forEach(function (s) { s.size(); }); };
      setEx(0); loop();
    });
  });
})();
