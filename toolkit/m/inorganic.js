/* Bondline toolkit v45: inorganic chemistry. Unknown salt game, transition metal complexes, inorganic mechanisms. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, chem = B.chem;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // =============== Identify the unknown salt ===============
  // Cation tests: flame, NaOH (few drops / excess), NH3 (few drops / excess), warm with NaOH (gas)
  var CAT = {
    'Li+': { n: 'lithium', q: 1, sol: 'colourless', flame: 'crimson red', naoh: null, nh3: null },
    'Na+': { n: 'sodium', q: 1, sol: 'colourless', flame: 'strong yellow-orange', naoh: null, nh3: null },
    'K+': { n: 'potassium', q: 1, sol: 'colourless', flame: 'lilac (pink-violet through cobalt-blue glass)', naoh: null, nh3: null },
    'NH4+': { n: 'ammonium', q: 1, sol: 'colourless', flame: 'no characteristic colour', naoh: null, nh3: null, gas: 1 },
    'Ca2+': { n: 'calcium', q: 2, sol: 'colourless', flame: 'brick red (orange-red)', naoh: ['white precipitate', 'the white precipitate stays (it is only slightly soluble)'], nh3: null },
    'Ba2+': { n: 'barium', q: 2, sol: 'colourless', flame: 'apple green (pale green)', naoh: null, nh3: null },
    'Mg2+': { n: 'magnesium', q: 2, sol: 'colourless', flame: 'no characteristic colour', naoh: ['white precipitate', 'the white precipitate does not dissolve'], nh3: ['white precipitate', 'the white precipitate does not dissolve'] },
    'Al3+': { n: 'aluminium', q: 3, sol: 'colourless', flame: 'no characteristic colour', naoh: ['white precipitate', 'the precipitate dissolves to give a colourless solution'], nh3: ['white precipitate', 'the white precipitate does not dissolve'] },
    'Zn2+': { n: 'zinc', q: 2, sol: 'colourless', flame: 'no characteristic colour (a blue-green tinge at most)', naoh: ['white precipitate', 'the precipitate dissolves to give a colourless solution'], nh3: ['white precipitate', 'the precipitate dissolves to give a colourless solution'] },
    'Cu2+': { n: 'copper(II)', q: 2, sol: 'pale blue', flame: 'blue-green', naoh: ['pale blue precipitate', 'the blue precipitate does not dissolve'], nh3: ['pale blue precipitate', 'the precipitate dissolves to give a deep blue solution'] },
    'Fe2+': { n: 'iron(II)', q: 2, sol: 'pale green', flame: 'no characteristic colour (orange sparks at most)', naoh: ['green precipitate that slowly turns orange-brown at the surface', 'the green precipitate does not dissolve'], nh3: ['green precipitate', 'the green precipitate does not dissolve'] },
    'Fe3+': { n: 'iron(III)', q: 3, sol: 'yellow-brown', flame: 'no characteristic colour (orange sparks at most)', naoh: ['red-brown precipitate', 'the red-brown precipitate does not dissolve'], nh3: ['red-brown precipitate', 'the red-brown precipitate does not dissolve'] }
  };
  var AN = {
    'Cl-': { n: 'chloride', q: 1, ag: 'white precipitate', agnh3: 'the precipitate dissolves in dilute ammonia' },
    'Br-': { n: 'bromide', q: 1, ag: 'cream precipitate', agnh3: 'the precipitate does not dissolve in dilute ammonia, but dissolves in concentrated ammonia' },
    'I-': { n: 'iodide', q: 1, ag: 'yellow precipitate', agnh3: 'the precipitate does not dissolve in dilute or concentrated ammonia' },
    'SO42-': { n: 'sulfate', q: 2, ba: 1 },
    'CO32-': { n: 'carbonate', q: 2, co2: 1 },
    'NO3-': { n: 'nitrate', q: 1, no3: 1 }
  };
  function soluble(c, a) {
    if (a === 'CO32-') return ['Li+', 'Na+', 'K+', 'NH4+'].indexOf(c) >= 0;
    if (a === 'SO42-') return c !== 'Ba2+' && c !== 'Ca2+';
    if (a === 'I-' && (c === 'Fe3+' || c === 'Cu2+')) return false; // they oxidise iodide
    return true;
  }
  function saltName(c, a) {
    var C = CAT[c], A = AN[a], l = lcm(C.q, A.q), nc = l / C.q, na = l / A.q;
    var body = function (x) { return { 'NH4+': 'NH4', 'SO42-': 'SO4', 'CO32-': 'CO3', 'NO3-': 'NO3' }[x] || x.replace(/\d?[+\-]$/, ''); }, cf = body(c), af = body(a);
    var poly = function (f, n) { return n === 1 ? f : (/[A-Z].*[A-Z]/.test(f) ? '(' + f + ')' + n : f + n); };
    return { name: C.n + ' ' + A.n, f: poly(cf, nc) + poly(af, na) };
  }
  function lcm(a, b) { var g = function (x, y) { return y ? g(y, x % y) : x; }; return a * b / g(a, b); }
  var TESTS = [
    ['look', 'Look at the solution'], ['flame', 'Flame test'], ['naoh1', 'NaOH(aq): a few drops'], ['naoh2', 'NaOH(aq): in excess'], ['nh31', 'NH₃(aq): a few drops'], ['nh32', 'NH₃(aq): in excess'],
    ['warm', 'NaOH(aq), warm, damp red litmus at the mouth'], ['ag', 'Dilute HNO₃, then AgNO₃(aq)'], ['agnh3', 'Ammonia on the silver halide precipitate'], ['ba', 'Dilute HNO₃ (or HCl), then BaCl₂(aq)'], ['acid', 'Dilute HCl, bubble any gas through limewater'], ['devarda', 'NaOH(aq) and aluminium foil, warm, damp red litmus']
  ];
  function observe(t, c, a) {
    var C = CAT[c], A = AN[a];
    switch (t) {
      case 'look': return 'The solution is ' + C.sol + '.';
      case 'flame': return 'Flame colour: ' + C.flame + '.';
      case 'naoh1': return C.naoh ? 'A ' + C.naoh[0] + ' forms.' : 'No precipitate.';
      case 'naoh2': return C.naoh ? 'In excess, ' + C.naoh[1] + '.' : 'Still no precipitate.';
      case 'nh31': return C.nh3 ? 'A ' + C.nh3[0] + ' forms.' : (c === 'Ca2+' ? 'No precipitate (or a very faint one).' : 'No precipitate.');
      case 'nh32': return C.nh3 ? 'In excess, ' + C.nh3[1] + '.' : 'Still no precipitate.';
      case 'warm': return C.gas ? 'A gas with a sharp smell is given off. It turns damp red litmus blue: ammonia.' : 'No gas is given off. The litmus stays red.';
      case 'ag': return A.ag ? 'A ' + A.ag + ' forms.' : 'No precipitate.';
      case 'agnh3': return A.ag ? A.agnh3[0].toUpperCase() + A.agnh3.slice(1) + '.' : 'There is no precipitate to test.';
      case 'ba': return A.ba ? 'A white precipitate forms.' : 'No precipitate.';
      case 'acid': return A.co2 ? 'It fizzes. The gas turns limewater milky: carbon dioxide.' : 'No fizzing.';
      case 'devarda': return A.no3 || C.gas ? 'Ammonia is given off: damp red litmus turns blue.' + (C.gas && !A.no3 ? ' (Careful: an ammonium salt gives ammonia with NaOH even without the foil.)' : '') : 'No gas. The litmus stays red.';
    }
  }
  var WHY = {
    'Li+': 'Crimson flame.', 'Na+': 'Strong yellow-orange flame.', 'K+': 'Lilac flame.', 'NH4+': 'Ammonia given off when warmed with NaOH.', 'Ca2+': 'Brick-red flame and a white precipitate with NaOH but not with NH₃.', 'Ba2+': 'Apple-green flame and no precipitate with NaOH.',
    'Mg2+': 'White precipitate with NaOH and NH₃ that doesn’t dissolve in excess of either.', 'Al3+': 'White precipitate that dissolves in excess NaOH but not in excess NH₃.', 'Zn2+': 'White precipitate that dissolves in excess of both NaOH and NH₃.',
    'Cu2+': 'Blue precipitate; excess NH₃ gives a deep blue solution of [Cu(NH₃)₄(H₂O)₂]²⁺.', 'Fe2+': 'Green Fe(OH)₂ precipitate that darkens as air oxidises it.', 'Fe3+': 'Red-brown Fe(OH)₃ precipitate.',
    'Cl-': 'White AgCl, soluble in dilute NH₃.', 'Br-': 'Cream AgBr, soluble only in concentrated NH₃.', 'I-': 'Yellow AgI, insoluble in NH₃.', 'SO42-': 'White BaSO₄ with acidified BaCl₂.', 'CO32-': 'Fizzes with acid; CO₂ turns limewater milky.', 'NO3-': 'Ammonia from NaOH and aluminium (reduces nitrate to NH₃).'
  };
  B.def('salt', function (root) {
    var st = B.store('saltStats') || { played: 0, won: 0, streak: 0, best: 0 }, g;
    // v46: class work: a set number of salts, score = salts identified correctly (cation and anion).
    var A = B.asg && B.asg.tool === 'salt' ? B.asg : null, AN_ = A ? Math.max(1, Math.min(20, (A.cfg && A.cfg.n) | 0 || 3)) : 0, AS = { i: 0, ok: 0, t0: Date.now(), log: [] };
    function fresh() {
      var c, a; do { c = pick(Object.keys(CAT)); a = pick(Object.keys(AN)); } while (!soluble(c, a));
      g = { c: c, a: a, used: [], done: false };
      var catOpts = [['', 'Choose…']].concat(Object.keys(CAT).map(function (k) { return [k, B.uni(k) + ' ' + CAT[k].n]; }));
      var anOpts = [['', 'Choose…']].concat(Object.keys(AN).map(function (k) { return [k, B.uni(k) + ' ' + AN[k].n]; }));
      root.innerHTML = (A ? '<p class="tk-tag">Class work · salt ' + (AS.i + 1) + ' of ' + AN_ + '</p>' : '') + '<p>You have a solution of an unknown salt. Run as few tests as you can, then name the cation and the anion. <span class="tk-note">Played ' + st.played + ' · solved ' + st.won + ' · streak ' + st.streak + ' · best streak ' + st.best + '</span></p>' +
        '<div class="tk-split"><div><div class="tk-opts" id="saT" style="grid-template-columns:1fr">' + TESTS.map(function (t) { return '<button data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div></div>' +
        '<div><h3 style="margin-top:0">Lab notebook</h3><ol class="tk-steps" id="saLog"><li class="tk-note" style="list-style:none;margin-left:-20px">Pick a test to start.</li></ol>' +
        '<h3>Your answer</h3><div class="tk-row">' + B.sel('saC', 'Cation', catOpts, '') + B.sel('saA', 'Anion', anOpts, '') + '</div><button class="tk-btn pri" id="saGo">Check my answer</button><div id="saOut"></div></div></div>';
      $('#saT').addEventListener('click', function (e) {
        var b = e.target.closest('[data-t]'); if (!b || g.done) return; var t = b.dataset.t;
        if (g.used.indexOf(t) < 0) g.used.push(t);
        b.classList.add('right');
        var li = document.createElement('li'); li.innerHTML = '<b>' + esc(TESTS.filter(function (x) { return x[0] === t; })[0][1]) + ':</b> ' + esc(observe(t, g.c, g.a));
        var log = $('#saLog'); if (log.querySelector('.tk-note')) log.innerHTML = ''; log.appendChild(li);
      });
      $('#saGo').onclick = check;
    }
    function check() {
      var c = $('#saC').value, a = $('#saA').value; if (!c || !a) { B.out('saOut', B.err('Choose a cation and an anion.')); return; }
      g.done = true; var ok = c === g.c && a === g.a, s = saltName(g.c, g.a), n = g.used.length;
      st.played++; if (ok) { st.won++; st.streak++; st.best = Math.max(st.best, st.streak); } else st.streak = 0; B.store('saltStats', st);
      if (A) { AS.i++; if (ok) AS.ok++; AS.log.push(ok ? 1 : 0); }
      var stars = ok ? (n <= 4 ? 3 : n <= 6 ? 2 : 1) : 0;
      B.out('saOut', '<div class="tk-box"><p class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Solved in ' + n + ' test' + (n === 1 ? '' : 's') + '! ' + '★'.repeat(stars) + '☆'.repeat(3 - stars) : 'Not quite.') + ' It was <b>' + esc(s.name) + '</b>, ' + chem(s.f) + '.</p>' +
        '<ul class="tk-steps"><li><b>' + chem(g.c) + ':</b> ' + esc(WHY[g.c]) + (c !== g.c ? ' <span class="tk-mis" style="display:block">You chose ' + chem(c) + '. ' + esc(WHY[c]) + ' Check whether your results really showed that.</span>' : '') + '</li><li><b>' + chem(g.a) + ':</b> ' + esc(WHY[g.a]) + (a !== g.a ? ' <span class="tk-mis" style="display:block">You chose ' + chem(a) + '. ' + esc(WHY[a]) + '</span>' : '') + '</li></ul>' +
        '<div class="tk-row"><button class="tk-btn pri" id="saNew">Next salt</button>' + (ok ? '<button class="tk-btn" id="saShare">Share my result</button>' : '') + '</div></div>');
      $('#saNew').onclick = fresh;
      if (A) { var nb = $('#saNew'), shb = $('#saShare'); if (shb) shb.remove(); if (AS.i >= AN_) { nb.textContent = 'Finish and send my score'; nb.onclick = function () { root.innerHTML = '<div class="tk-big"><span>salts identified</span> <b>' + AS.ok + '/' + AN_ + '</b></div><p class="tk-note">Sending your score to your teacher…</p>'; A.done(AS.ok, AN_, { secs: Math.round((Date.now() - AS.t0) / 1000), qo: AS.log }); }; } return; }
      if (ok) $('#saShare').onclick = function () { B.share({ kicker: 'Identify the unknown salt', title: 'I identified ' + s.name + ' in ' + n + ' test' + (n === 1 ? '' : 's'), big: '★'.repeat(stars) + '☆'.repeat(3 - stars), sub: 'Streak: ' + st.streak + ' salt' + (st.streak === 1 ? '' : 's') + ' in a row', lines: g.used.map(function (t) { return observe(t, g.c, g.a); }).slice(0, 4), url: 'bondline.site/salt', file: 'bondline-salt', text: 'I identified an unknown salt in ' + n + ' tests on Bondline. Your turn:', accent: '#ffb000' }); };
    }
    fresh();
  });

  // =============== Transition metal complexes ===============
  // Ligand field: Δo ≈ f(ligand) × g(metal) in 1000 cm⁻¹ (Jørgensen). Observed colours are what you see in the lab.
  var F = { 'H2O': 1.0, 'NH3': 1.25, 'Cl-': 0.78, 'CN-': 1.7, 'en': 1.28, 'OH-': 0.94, 'SCN-': 0.73, 'EDTA4-': 1.2 };
  var G = { 'Sc3+': 0, 'Ti3+': 20.3, 'V3+': 18.6, 'Cr3+': 17.4, 'Mn2+': 8.0, 'Fe2+': 10.0, 'Fe3+': 14.0, 'Co2+': 9.3, 'Co3+': 18.2, 'Ni2+': 8.7, 'Cu2+': 12.5, 'Cu+': 0, 'Zn2+': 0, 'Pt2+': 36 };
  var DN = { 'Sc3+': 0, 'Ti3+': 1, 'V3+': 2, 'Cr3+': 3, 'Mn2+': 5, 'Fe2+': 6, 'Fe3+': 5, 'Co2+': 7, 'Co3+': 6, 'Ni2+': 8, 'Cu2+': 9, 'Cu+': 10, 'Zn2+': 10, 'Pt2+': 8 };
  var CX = [
    { f: '[Ti(H2O)6]3+', m: 'Ti3+', L: 'H2O', geo: 'oct', col: '#9b59b6', c: 'purple' },
    { f: '[V(H2O)6]3+', m: 'V3+', L: 'H2O', geo: 'oct', col: '#4f9a5b', c: 'green' },
    { f: '[Cr(H2O)6]3+', m: 'Cr3+', L: 'H2O', geo: 'oct', col: '#7b5ea7', c: 'violet (often looks green, because some water is replaced by other ligands)' },
    { f: '[Cr(NH3)6]3+', m: 'Cr3+', L: 'NH3', geo: 'oct', col: '#a86bb8', c: 'purple', n: 'Made with excess concentrated ammonia.' },
    { f: '[Mn(H2O)6]2+', m: 'Mn2+', L: 'H2O', geo: 'oct', col: '#f4dde4', c: 'very pale pink', n: 'High-spin d⁵: every d–d transition would need an electron to flip its spin, which is “forbidden”, so the colour is very faint.' },
    { f: '[Fe(H2O)6]2+', m: 'Fe2+', L: 'H2O', geo: 'oct', col: '#b9dcb0', c: 'pale green' },
    { f: '[Fe(H2O)6]3+', m: 'Fe3+', L: 'H2O', geo: 'oct', col: '#d8b45a', c: 'yellow-brown (the pure ion is pale violet; the colour you see comes from [Fe(H2O)5(OH)]2+)' },
    { f: '[Fe(SCN)(H2O)5]2+', m: 'Fe3+', L: 'SCN-', geo: 'oct', col: '#9b1111', c: 'blood red', n: 'The test for Fe³⁺. The intense colour is charge transfer, not d–d.' },
    { f: '[Fe(CN)6]4-', m: 'Fe2+', L: 'CN-', geo: 'oct', col: '#f3e7a2', c: 'pale yellow', n: 'Cyanide is a strong-field ligand, so the complex is low spin with no unpaired electrons.' },
    { f: '[Fe(CN)6]3-', m: 'Fe3+', L: 'CN-', geo: 'oct', col: '#e5a13a', c: 'orange-yellow' },
    { f: '[Co(H2O)6]2+', m: 'Co2+', L: 'H2O', geo: 'oct', col: '#e98fb0', c: 'pink' },
    { f: '[CoCl4]2-', m: 'Co2+', L: 'Cl-', geo: 'tet', col: '#2a5bd7', c: 'blue', n: 'Made by adding concentrated HCl. Cl⁻ is larger than water, so only four fit: tetrahedral.' },
    { f: '[Co(NH3)6]3+', m: 'Co3+', L: 'NH3', geo: 'oct', col: '#d58a2c', c: 'yellow-orange', n: 'Co²⁺ with ammonia is oxidised by air to this Co³⁺ complex.' },
    { f: '[Ni(H2O)6]2+', m: 'Ni2+', L: 'H2O', geo: 'oct', col: '#59b36b', c: 'green' },
    { f: '[Ni(NH3)6]2+', m: 'Ni2+', L: 'NH3', geo: 'oct', col: '#6a6fd1', c: 'blue-violet' },
    { f: '[Ni(en)3]2+', m: 'Ni2+', L: 'en', geo: 'oct', col: '#9d5fc9', c: 'violet', n: 'Ethane-1,2-diamine is bidentate. Three of them replace six waters: the chelate effect.' },
    { f: '[Ni(CN)4]2-', m: 'Ni2+', L: 'CN-', geo: 'sq', col: '#e8c84a', c: 'yellow', n: 'Strong-field d⁸ ions are square planar.' },
    { f: '[Cu(H2O)6]2+', m: 'Cu2+', L: 'H2O', geo: 'oct', col: '#7ab6e8', c: 'pale blue', n: 'Jahn–Teller distorted: the two axial bonds are longer.' },
    { f: '[Cu(NH3)4(H2O)2]2+', m: 'Cu2+', L: 'NH3', geo: 'oct', col: '#1e3fae', c: 'deep blue', n: 'Only four waters are replaced: the two axial ones stay.' },
    { f: '[CuCl4]2-', m: 'Cu2+', L: 'Cl-', geo: 'tet', col: '#b9c94a', c: 'yellow-green (yellow; looks green mixed with the blue)' },
    { f: '[Ag(NH3)2]+', m: 'Cu+', L: 'NH3', geo: 'lin', col: '#f7f9fc', c: 'colourless (Tollens’ reagent)', n: 'Ag⁺ is d¹⁰ like Cu⁺: a full d sub-shell, so no d–d transitions. Linear, 180°.', metal: 'Ag+' },
    { f: '[Zn(H2O)6]2+', m: 'Zn2+', L: 'H2O', geo: 'oct', col: '#f7f9fc', c: 'colourless', n: 'Zinc is d¹⁰, so it is not a transition element: no partly filled d sub-shell in any of its ions.' },
    { f: '[Sc(H2O)6]3+', m: 'Sc3+', L: 'H2O', geo: 'oct', col: '#f7f9fc', c: 'colourless', n: 'Sc³⁺ is d⁰: no d electrons to promote.' },
    { f: 'cis-[Pt(NH3)2Cl2]', m: 'Pt2+', L: 'NH3', geo: 'sq', col: '#f2e38a', c: 'pale yellow (cisplatin)', n: 'The cis isomer is the anticancer drug: it binds to two neighbouring guanines in DNA. The trans isomer doesn’t work.' }
  ];
  var WL = function (nm) { // wavelength (nm) → rgb
    var r = 0, g = 0, b = 0; if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else r = 1;
    return 'rgb(' + [r, g, b].map(function (v) { return Math.round(255 * Math.max(0, Math.min(1, v))); }).join(',') + ')';
  };
  B.def('complexes', function (root) {
    root.innerHTML = '<div class="tk-row">' + B.sel('cxS', 'Complex ion', CX.map(function (c, i) { return [i, B.uni(c.f)]; }), 17) + '</div><div class="tk-split"><div id="cxL"></div><div id="cxR"></div></div><div id="cxN"></div>';
    B.live(root, function () {
      var c = CX[+$('#cxS').value], d = DN[c.m], dO = (F[c.L] || 1) * (G[c.m] || 0);
      var low = c.geo === 'sq' || (c.geo === 'oct' && (c.L === 'CN-' || (c.m === 'Co3+' && (c.L === 'NH3' || c.L === 'en'))));
      var levels, fill;
      if (c.geo === 'oct') { levels = [['t₂g', 3, 0], ['e_g', 2, 1]]; }
      else if (c.geo === 'tet') { levels = [['e', 2, 0], ['t₂', 3, 1]]; }
      else if (c.geo === 'sq') { levels = [['d_xz, d_yz', 2, 0], ['d_z²', 1, 0.3], ['d_xy', 1, 0.55], ['d_x²−y²', 1, 1]]; }
      else levels = [['d (all five)', 5, 0]];
      // fill electrons: aufbau with Hund; high spin fills singly across all levels first
      var orbs = []; levels.forEach(function (L, li) { for (var k = 0; k < L[1]; k++) orbs.push({ li: li, e: 0 }); });
      var left = d;
      if (low || c.geo === 'lin') { // pair up within each level before moving up
        levels.forEach(function (L, li) { var os = orbs.filter(function (o) { return o.li === li; }); os.forEach(function (o) { if (left > 0) { o.e = 1; left--; } }); os.forEach(function (o) { if (left > 0) { o.e = 2; left--; } }); });
      } else { orbs.forEach(function (o) { if (left > 0) { o.e = 1; left--; } }); orbs.forEach(function (o) { if (left > 0) { o.e = 2; left--; } }); }
      var unp = orbs.filter(function (o) { return o.e === 1; }).length, mu = Math.sqrt(unp * (unp + 2));
      var W = 340, H = 260, svg = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="d-orbital splitting">';
      svg += '<text x="12" y="20" font-size="12" fill="#5a6878">energy ↑</text>';
      levels.forEach(function (L, li) {
        var y = 220 - L[2] * 150, os = orbs.filter(function (o) { return o.li === li; }), w = 44, tot = os.length * (w + 10) - 10, x0 = (W - tot) / 2 + 20;
        os.forEach(function (o, k) { var x = x0 + k * (w + 10); svg += '<line x1="' + x + '" x2="' + (x + w) + '" y1="' + y + '" y2="' + y + '" stroke="#121a24" stroke-width="2.4"/>'; if (o.e >= 1) svg += '<text x="' + (x + (o.e === 2 ? 14 : 22)) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="22" fill="#d33f49">↑</text>'; if (o.e === 2) svg += '<text x="' + (x + 30) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="22" fill="#1f5fd1">↓</text>'; });
        svg += '<text x="' + (x0 - 10) + '" y="' + (y + 4) + '" text-anchor="end" font-size="13" font-style="italic">' + L[0].replace('_g', '<tspan font-size="10" dy="3">g</tspan>') + '</text>';
      });
      if (levels.length > 1 && c.geo !== 'sq') svg += '<line x1="300" x2="300" y1="214" y2="76" stroke="#1f8a5b" stroke-width="1.6" stroke-dasharray="4 3"/><text x="306" y="150" font-size="13" fill="#1f8a5b" font-weight="700">' + (c.geo === 'tet' ? 'Δt' : 'Δo') + '</text>';
      svg += '</svg>';
      var dE = c.geo === 'tet' ? dO * 4 / 9 : dO, lam = dE ? 1e7 / (dE * 1000) : 0;
      var geoName = { oct: 'octahedral (90°), coordination number 6', tet: 'tetrahedral (109.5°), coordination number 4', sq: 'square planar (90°), coordination number 4', lin: 'linear (180°), coordination number 2' }[c.geo];
      B.out('cxL', svg + '<p class="tk-note">' + (c.geo === 'sq' ? 'Square planar splitting (schematic).' : c.geo === 'lin' ? 'A full d¹⁰ sub-shell.' : 'Δ estimated as f(ligand) × g(metal): ' + (dE ? Math.round(dE * 1000).toLocaleString() + ' cm⁻¹, so light of about ' + Math.round(lam) + ' nm is absorbed.' : 'no d–d transition possible.')) + '</p>');
      var sw = '<div style="display:flex;gap:14px;align-items:center;margin:4px 0 10px"><div style="width:64px;height:86px;border-radius:0 0 24px 24px;border:2px solid #9aa7b6;border-top:0;background:' + c.col + '"></div><div><div class="tk-big" style="margin:0"><b style="font-size:26px">' + chem(c.f) + '</b></div><span class="tk-note">Colour seen: ' + esc(c.c) + '</span>' + (lam > 380 && lam < 780 ? '<div style="display:flex;gap:6px;align-items:center;margin-top:6px;font-size:13px"><span style="width:16px;height:16px;border-radius:4px;background:' + WL(lam) + ';display:inline-block"></span>absorbs ≈ ' + Math.round(lam) + ' nm</div>' : '') + '</div></div>';
      var metal = c.metal || c.m, ox = +(/(\d)[+\-]$/.exec(c.m) || [0, 1])[1];
      B.out('cxR', sw + '<table class="tk-t"><tbody><tr><th>Metal ion</th><td>' + chem(metal) + ', d' + B.sup(d) + '</td></tr><tr><th>Oxidation state</th><td>+' + ox + '</td></tr><tr><th>Ligand</th><td>' + chem(c.L === 'en' ? 'en' : c.L) + (c.L === 'en' ? ' (bidentate)' : ' (monodentate)') + '</td></tr><tr><th>Shape</th><td>' + geoName + '</td></tr><tr><th>Spin</th><td>' + (c.geo === 'oct' && [4, 5, 6, 7].indexOf(d) >= 0 ? (low ? 'low spin' : 'high spin') : '—') + '</td></tr><tr><th>Unpaired electrons</th><td>' + unp + (unp ? ' (paramagnetic, μ ≈ ' + mu.toFixed(2) + ' μB)' : ' (diamagnetic)') + '</td></tr></tbody></table>');
      B.out('cxN', (c.n ? '<p>' + esc(c.n) + '</p>' : '') + '<p class="tk-note">Why there’s colour: ligands split the d orbitals. An electron absorbs visible light to jump the gap Δ, and you see the complementary colour. Stronger-field ligands (CN⁻ > en > NH₃ > H₂O > Cl⁻) give a bigger Δ, so the absorbed light moves towards blue. A different ligand, coordination number or oxidation state changes Δ, which is why the colour changes in ligand exchange. <a href="#inorgarrows">See ligand exchange step by step →</a></p>');
    });
  });

  // =============== Inorganic mechanisms ===============
  // Each step: atoms [label, x, y, colour], bonds [i, j, dashed], arrows [[x1,y1],[x2,y2], bend, colour], text.
  function oct(lig, cols) { var P = [[200, 60], [200, 240], [110, 150], [290, 150], [140, 105], [260, 195]]; return P.map(function (p, i) { return [lig[i], p[0], p[1], cols ? cols[i] : '#1f5fd1']; }); }
  var MECH = [
    { t: '[Cu(H₂O)₆]²⁺ + 4Cl⁻ → [CuCl₄]²⁻ + 6H₂O', sub: 'Ligand substitution with a change of shape', steps: [
      { a: [['Cu²⁺', 200, 150, '#b87333']].concat(oct(['OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂'])).concat([['Cl⁻', 360, 60, '#1f8a5b']]), b: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]], ar: [[[340, 66], [214, 150], -40, '#1f8a5b']], sol: '#7ab6e8', x: 'Pale blue [Cu(H₂O)₆]²⁺. Add concentrated HCl. A chloride ion uses a lone pair to form a dative bond to Cu²⁺ as a water ligand leaves.' },
      { a: [['Cu²⁺', 200, 150, '#b87333']].concat(oct(['Cl', 'OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂'], ['#1f8a5b', '#1f5fd1', '#1f5fd1', '#1f5fd1', '#1f5fd1', '#1f5fd1'])).concat([['H₂O', 360, 40, '#8796a8']]), b: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]], ar: [], sol: '#7fb7c7', x: 'One water has been replaced. The equilibrium continues: each step swaps one H₂O for one Cl⁻.' },
      { a: [['Cu²⁺', 200, 150, '#b87333'], ['Cl', 200, 55, '#1f8a5b'], ['Cl', 120, 200, '#1f8a5b'], ['Cl', 280, 200, '#1f8a5b'], ['Cl', 200, 225, '#1f8a5b']], b: [[0, 1], [0, 2], [0, 3], [0, 4]], ar: [], sol: '#c3c94a', x: 'Cl⁻ ions are bigger than water molecules, so only four fit around Cu²⁺: the shape changes from octahedral to tetrahedral and the coordination number from 6 to 4. Yellow [CuCl₄]²⁻ mixed with remaining blue looks green. Adding water reverses it (Le Chatelier).' }
    ] },
    { t: '[Cu(H₂O)₆]²⁺ + 4NH₃ → [Cu(NH₃)₄(H₂O)₂]²⁺ + 4H₂O', sub: 'Ligand substitution with no change of shape', steps: [
      { a: [['Cu²⁺', 200, 150, '#b87333']].concat(oct(['OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂'])).concat([['NH₃', 360, 160, '#7a3fb0']]), b: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]], ar: [[[344, 150], [302, 150], -20, '#7a3fb0']], sol: '#7ab6e8', x: 'A few drops of ammonia first act as a base (giving blue Cu(OH)₂(H₂O)₄). In excess, NH₃ molecules swap in as ligands: the N lone pair forms a dative bond to Cu²⁺.' },
      { a: [['Cu²⁺', 200, 150, '#b87333']].concat(oct(['OH₂', 'OH₂', 'NH₃', 'NH₃', 'NH₃', 'NH₃'], ['#1f5fd1', '#1f5fd1', '#7a3fb0', '#7a3fb0', '#7a3fb0', '#7a3fb0'])), b: [[0, 1, 1], [0, 2, 1], [0, 3], [0, 4], [0, 5], [0, 6]], ar: [], sol: '#1e3fae', x: 'NH₃ and H₂O are similar in size and both neutral, so the shape stays octahedral (coordination number 6). Only the four equatorial waters are replaced; the two axial ones (longer, Jahn–Teller distorted bonds, dashed) stay. Deep blue.' }
    ] },
    { t: '[Ni(H₂O)₆]²⁺ + 3en → [Ni(en)₃]²⁺ + 6H₂O', sub: 'The chelate effect', steps: [
      { a: [['Ni²⁺', 200, 150, '#5aa36b']].concat(oct(['OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂', 'OH₂'])).concat([['H₂N', 345, 110, '#b0730a'], ['NH₂', 345, 190, '#b0730a']]), b: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [7, 8]], ar: [[[333, 116], [296, 146], -20, '#b0730a'], [[333, 184], [266, 196], 20, '#b0730a']], sol: '#59b36b', x: 'Ethane-1,2-diamine (en) has two N lone pairs, so one molecule bonds twice: it is bidentate.' },
      { a: [['Ni²⁺', 200, 150, '#5aa36b']].concat(oct(['N', 'N', 'N', 'N', 'N', 'N'], ['#b0730a', '#b0730a', '#b0730a', '#b0730a', '#b0730a', '#b0730a'])), b: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 5, 1], [2, 4, 1], [3, 6, 1]], ar: [], sol: '#9d5fc9', x: 'Three en replace six waters: 4 particles on the left become 7 on the right. ΔH is small (similar Ni–N bonds are made and broken), but ΔS is large and positive, so ΔG is negative. That is the chelate effect. EDTA⁴⁻ (hexadentate) is even more stable.' }
    ] },
    { t: '[Fe(H₂O)₆]³⁺ + H₂O ⇌ [Fe(H₂O)₅(OH)]²⁺ + H₃O⁺', sub: 'Why Fe³⁺ solutions are acidic', steps: [
      { a: [['Fe³⁺', 200, 150, '#a0522d'], ['O', 290, 150, '#d33f49'], ['H', 330, 125, '#5a6878'], ['H', 330, 178, '#5a6878'], ['H₂O', 380, 230, '#1f5fd1']].concat(oct(['OH₂', 'OH₂', 'OH₂', null, 'OH₂', 'OH₂']).filter(function (a) { return a[0]; })), b: [[0, 1], [1, 2], [1, 3], [0, 5], [0, 6], [0, 7], [0, 8], [0, 9]], ar: [[[372, 220], [334, 184], 20, '#1f5fd1'], [[328, 186], [298, 162], -15, '#d33f49']], sol: '#d8b45a', x: 'The small, highly charged Fe³⁺ pulls electron density from its water ligands, weakening the O–H bonds. A solvent water molecule takes a proton (curly arrow from its lone pair to H), and the O–H bonding pair moves onto the oxygen.' },
      { a: [['Fe³⁺', 200, 150, '#a0522d'], ['OH', 290, 150, '#d33f49'], ['H₃O⁺', 380, 230, '#1f5fd1']].concat(oct(['OH₂', 'OH₂', 'OH₂', null, 'OH₂', 'OH₂']).filter(function (a) { return a[0]; })), b: [[0, 1], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]], ar: [], sol: '#d8b45a', x: 'H₃O⁺ is released, so the solution is acidic (pH about 2 at 0.1 mol dm⁻³). Fe²⁺ (charge 2+, bigger) polarises water less, so its solutions are much less acidic. With more base, Fe(OH)₃(H₂O)₃ precipitates.' }
    ] },
    { t: '[Co(NH₃)₅Cl]²⁺ + [Cr(H₂O)₆]²⁺ → [Co(NH₃)₅(H₂O)]²⁺ + [Cr(H₂O)₅Cl]²⁺', sub: 'Inner-sphere electron transfer (Taube)', steps: [
      { a: [['Co³⁺', 120, 150, '#d58a2c'], ['Cl', 200, 150, '#1f8a5b'], ['Cr²⁺', 290, 150, '#5b6fb5'], ['H₂O', 360, 150, '#8796a8']], b: [[0, 1]], ar: [[[352, 146], [300, 146], -12, '#8796a8'], [[208, 140], [280, 140], -30, '#1f8a5b']], sol: '#eef2f7', x: 'Cr²⁺ is labile: it loses a water ligand easily. The Cl on cobalt uses a lone pair to bond to Cr²⁺, forming a bridge.' },
      { a: [['Co³⁺', 120, 150, '#d58a2c'], ['Cl', 200, 150, '#1f8a5b'], ['Cr²⁺', 280, 150, '#5b6fb5'], ['e⁻', 240, 110, '#f0a500']], b: [[0, 1], [1, 2]], ar: [[[270, 118], [130, 118], 30, '#f0a500']], sol: '#eef2f7', x: 'Co–Cl–Cr bridge. An electron passes from Cr²⁺ through the chloride bridge to Co³⁺: Cr is oxidised (+2 → +3), Co is reduced (+3 → +2).' },
      { a: [['Co²⁺', 90, 150, '#e98fb0'], ['Cl', 220, 150, '#1f8a5b'], ['Cr³⁺', 290, 150, '#5b6fb5']], b: [[1, 2]], ar: [], sol: '#eef2f7', x: 'The bridge breaks. Chloride stays on chromium, because Cr³⁺ is inert and Co²⁺ is labile. Finding every Cl on Cr in the product proved the electron went through the bridge (Nobel Prize, 1983).' }
    ] },
    { t: 'S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂, catalysed by Fe²⁺', sub: 'Homogeneous catalysis by electron transfer', steps: [
      { a: [['S₂O₈²⁻', 110, 110, '#b0730a'], ['2I⁻', 110, 200, '#7a2e8c'], ['Fe²⁺', 290, 110, '#7bb26a']], b: [], ar: [], sol: '#f7f9fc', x: 'Uncatalysed, two negative ions must collide: they repel, so the activation energy is high and the reaction is slow.' },
      { a: [['S₂O₈²⁻', 110, 110, '#b0730a'], ['2Fe²⁺', 290, 110, '#7bb26a'], ['e⁻', 200, 80, '#f0a500']], b: [], ar: [[[270, 96], [140, 96], 30, '#f0a500']], sol: '#e6d58f', x: 'Step 1: S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺. Oppositely charged ions attract, so this is fast.' },
      { a: [['2I⁻', 110, 200, '#7a2e8c'], ['2Fe³⁺', 290, 200, '#d8b45a'], ['e⁻', 200, 170, '#f0a500']], b: [], ar: [[[140, 186], [270, 186], -30, '#f0a500']], sol: '#b06b2c', x: 'Step 2: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂. Also fast, and Fe²⁺ is regenerated. Iron can do this because it switches easily between +2 and +3, and E° for Fe³⁺/Fe²⁺ (+0.77 V) lies between the two other couples.' }
    ] }
  ];
  B.def('inorgarrows', function (root, arg) {
    var mi = Math.max(0, Math.min(MECH.length - 1, +arg || 0)), si = 0;
    root.innerHTML = '<div class="tk-row">' + B.sel('imS', 'Mechanism', MECH.map(function (m, i) { return [i, m.sub + ': ' + m.t]; }), mi) + '</div><div id="imV"></div><div class="tk-row"><button class="tk-btn" id="imP">← Back</button><button class="tk-btn pri" id="imN">Next step →</button><span class="tk-note" id="imC"></span></div><div id="imX" class="tk-box"></div>';
    function draw() {
      var m = MECH[mi], s = m.steps[si], A = s.a;
      var svg = '<svg class="tk-svg" viewBox="0 0 400 300" role="img" aria-label="' + esc(m.t) + ' step ' + (si + 1) + '"><defs><marker id="imh" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="context-stroke"/></marker></defs>' +
        '<rect x="0" y="0" width="400" height="300" fill="' + s.sol + '" opacity=".35"/>';
      s.b.forEach(function (b) { var p = A[b[0]], q = A[b[1]]; svg += '<line x1="' + p[1] + '" y1="' + p[2] + '" x2="' + q[1] + '" y2="' + q[2] + '" stroke="#3a4655" stroke-width="2.4"' + (b[2] ? ' stroke-dasharray="5 4"' : '') + '/>'; });
      A.forEach(function (a, i) { var big = i === 0 && /[²³]⁺/.test(a[0]); svg += '<circle cx="' + a[1] + '" cy="' + a[2] + '" r="' + (big ? 24 : 17) + '" fill="#fff" stroke="' + a[3] + '" stroke-width="2.4"/><text x="' + a[1] + '" y="' + (a[2] + 4.5) + '" text-anchor="middle" font-size="' + (big ? 13 : 11.5) + '" font-weight="700" fill="' + a[3] + '">' + esc(a[0]) + '</text>'; });
      s.ar.forEach(function (r) { var p = r[0], q = r[1], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, cx = mx - dy / L * r[2], cy = my + dx / L * r[2]; svg += '<path d="M' + p[0] + ' ' + p[1] + ' Q' + cx + ' ' + cy + ' ' + q[0] + ' ' + q[1] + '" fill="none" stroke="' + r[3] + '" stroke-width="2.6" marker-end="url(#imh)"/>'; });
      svg += '</svg>';
      B.out('imV', svg); B.out('imX', '<p style="margin:0">' + esc(s.x) + '</p>');
      $('#imC').textContent = 'Step ' + (si + 1) + ' of ' + m.steps.length; $('#imP').disabled = si === 0; $('#imN').disabled = si === m.steps.length - 1;
    }
    $('#imS').onchange = function () { mi = +this.value; si = 0; draw(); };
    $('#imP').onclick = function () { if (si > 0) { si--; draw(); } };
    $('#imN').onclick = function () { if (si < MECH[mi].steps.length - 1) { si++; draw(); } };
    draw();
  });
})();
