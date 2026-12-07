/* Bondline toolkit v46: physical chemistry tools, part 2. Energy-cycle drills (Born–Haber and Hess), buffer designer,
   electrolysis predictor, entropy and ΔG explorer.
   Data sources (298 K unless stated):
   - ΔfH°, atomisation enthalpies (ΔfH of the gaseous atom) and ionisation energies: CRC Handbook of Chemistry and Physics
     (97th ed.) and the NBS tables of chemical thermodynamic properties (Wagman et al., J. Phys. Chem. Ref. Data 11, 1982),
     rounded as in UK A Level data booklets. Electron affinities: CRC Handbook (Hotop & Lineberger). The second electron
     affinity of oxygen (+798 kJ mol⁻¹) is the Born–Haber-derived value used in A Level data booklets.
   - Mean bond enthalpies: typical A Level / IB data booklet values (booklets differ by a few kJ mol⁻¹).
   - ΔcH values in the Hess drills are calculated from the ΔfH values so every question is self-consistent.
   - pKa at 25 °C: CRC Handbook, "Dissociation constants of organic acids and bases" and "... of inorganic acids and bases";
     Tris and HEPES: Good et al., Biochemistry 5, 467 (1966).
   - Standard electrode potentials: CRC Handbook ("Electrochemical series").
   - S° and ΔfH° for the ΔG explorer: NBS tables / Atkins’ Physical Chemistry data section. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig, chem = B.chem, uni = B.uni;
  var F = 96485, VM = 24.0;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function num(s) {
    s = String(s == null ? '' : s).trim().replace(/[−–—]/g, '-').replace(/\s+/g, '');
    if (/^[+\-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, ''); else s = s.replace(',', '.');
    if (!/^[+\-]?(\d+\.?\d*|\.\d+)(e[+\-]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  function f1(v) { var r = Math.round(v * 10) / 10; return Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : r.toFixed(1); }
  function sk(v) { return (v < 0 ? '−' : '+') + String(+Math.abs(v).toFixed(4)); } // ΔS in kJ: +0.1606
  function sg(v) { var s = f1(Math.abs(v)); return (v < 0 && s !== '0' ? '−' : '+') + s; } // +178.3 / −393.5
  function kf(k) { k = Math.abs(k); var w = Math.floor(k), fr = k - w; if (Math.abs(fr - 0.5) < 1e-9) return (w ? w : '') + '½'; return String(+k.toFixed(3)); }
  function wide(root) { return (root && root.clientWidth ? root.clientWidth : innerWidth) >= 560; }
  function css() {
    if (document.getElementById('tk-physical2-css')) return;
    var s = document.createElement('style'); s.id = 'tk-physical2-css';
    s.textContent = '.p2-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin:4px 0}.p2-q{font-size:17px;margin:8px 0 10px;line-height:1.5}' +
      '.p2-t td.p2-v{white-space:nowrap;font-variant-numeric:tabular-nums;text-align:right}.p2-t tr.p2-hid td,.p2-t tr.p2-hid th{background:#fff3cd}' +
      '.p2-t tbody th{width:auto}.p2-num{display:inline-block;min-width:22px;height:22px;line-height:22px;text-align:center;border-radius:99px;background:#eef1f5;font-size:12px;font-weight:700;margin-right:6px}' +
      '.p2-hid .p2-num{background:#e08a00;color:#fff}' +
      '.p2-ans{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:10px 0}.p2-ans .tk-f{max-width:320px}' +
      '.p2-ans .tk-btn,.p2-btns .tk-btn{min-height:42px}.p2-btns{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}' +
      '.p2-tiles{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}.p2-tiles i{width:22px;height:22px;border-radius:5px;background:#e3e9f3}.p2-tiles i.y{background:#2fbf71}.p2-tiles i.n{background:#ff5a5f}' +
      '.p2-g4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}.p2-g4>div{border:1px solid var(--line);border-radius:12px;padding:8px 10px;background:#fbfcfe;font-size:14px;line-height:1.4}' +
      '.p2-g4>div.on{border-color:#1f5fd1;background:#eef4ff;box-shadow:inset 0 0 0 1px #1f5fd1}.p2-g4 b{display:block;font-size:14.5px}' +
      '.p2-chips button.on{background:#121a24;color:#fff;border-color:#121a24}' +
      '.p2-pair{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:#f4f7fc;margin:10px 0}.p2-pair b.p2-pn{font-size:19px;display:block}' +
      '.p2-eqn{font-size:16px;line-height:1.7}.p2-scroll{overflow-x:auto}' +
      '@keyframes p2ion{0%{transform:translateX(0);opacity:0}12%{opacity:1}85%{opacity:1}100%{transform:translateX(var(--d));opacity:0}}' +
      '@keyframes p2bub{0%{transform:translateY(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-120px);opacity:0}}' +
      '.p2-anim .p2-i{animation:p2ion 4.5s linear infinite}.p2-anim .p2-b{animation:p2bub 2.4s ease-in infinite}' +
      '.p2-paused *{animation-play-state:paused!important}' +
      '@media (prefers-reduced-motion:reduce){.p2-anim *{animation:none!important}}' +
      '@media (max-width:560px){.p2-st th,.p2-st td{display:block;width:auto!important;border:0;padding:3px 2px}.p2-st tr{display:block;border-bottom:1px solid var(--line);padding:6px 0}.p2-q{font-size:16px}.p2-t{font-size:14px}.p2-t th,.p2-t td{padding:6px 5px}}';
    document.head.appendChild(s);
  }
  // an equation string with state symbols → HTML: '2Cl-(aq) → Cl2(g) + 2e-'
  function eqH(s) {
    return s.split(' ').map(function (t) {
      if (t === '+' || t === '→' || t === '⇌') return t;
      var m = /^(\d+|½)?(.+?)(\((?:s|l|g|aq)\))?$/.exec(t); if (!m) return esc(t);
      return (m[1] || '') + chem(m[2]) + (m[3] ? '<small>' + m[3] + '</small>' : '');
    }).join(' ');
  }

  // ================= 1. Fill the gap: energy cycles =================
  // Born–Haber data, kJ mol⁻¹. at = ΔatH (per mole of gaseous atoms formed), ie = ionisation energies, be = X–X bond enthalpy,
  // ea = electron affinities per mole of atoms/ions. st = standard state of the non-metal.
  var MET = { Li: { n: 'lithium', at: 159, ie: [520] }, Na: { n: 'sodium', at: 107, ie: [496] }, K: { n: 'potassium', at: 89, ie: [419] },
    Mg: { n: 'magnesium', at: 147, ie: [738, 1451] }, Ca: { n: 'calcium', at: 178, ie: [590, 1145] }, Sr: { n: 'strontium', at: 164, ie: [550, 1064] }, Ba: { n: 'barium', at: 180, ie: [503, 965] } };
  var NON = { F: { n: 'fluorine', at: 79, be: 158, ea: [-328], st: 'F2', ss: 'g', bond: 'F–F' }, Cl: { n: 'chlorine', at: 122, be: 243, ea: [-349], st: 'Cl2', ss: 'g', bond: 'Cl–Cl' },
    Br: { n: 'bromine', at: 112, ea: [-325], st: 'Br2', ss: 'l' }, I: { n: 'iodine', at: 107, ea: [-295], st: 'I2', ss: 's' }, O: { n: 'oxygen', at: 249, be: 498, ea: [-141, 798], st: 'O2', ss: 'g', bond: 'O=O' } };
  // [formula, metal, metal atoms, cation charge, non-metal, non-metal atoms, ΔfH°]
  var SALTS = [['NaCl', 'Na', 1, 1, 'Cl', 1, -411], ['KCl', 'K', 1, 1, 'Cl', 1, -437], ['KBr', 'K', 1, 1, 'Br', 1, -394], ['NaF', 'Na', 1, 1, 'F', 1, -577], ['LiF', 'Li', 1, 1, 'F', 1, -616],
    ['LiCl', 'Li', 1, 1, 'Cl', 1, -409], ['NaBr', 'Na', 1, 1, 'Br', 1, -361], ['KI', 'K', 1, 1, 'I', 1, -328], ['MgCl2', 'Mg', 1, 2, 'Cl', 2, -641], ['CaCl2', 'Ca', 1, 2, 'Cl', 2, -795],
    ['MgO', 'Mg', 1, 2, 'O', 1, -602], ['CaO', 'Ca', 1, 2, 'O', 1, -635], ['SrO', 'Sr', 1, 2, 'O', 1, -592], ['BaCl2', 'Ba', 1, 2, 'Cl', 2, -859], ['Na2O', 'Na', 2, 1, 'O', 1, -414], ['K2O', 'K', 2, 1, 'O', 1, -361]];
  var SUPC = { 1: '⁺', 2: '²⁺', '-1': '⁻', '-2': '²⁻' };
  var NUMW = ['', 'one', 'two', 'three', 'four'];

  function bhQ(last) {
    var s = pick(SALTS), M = MET[s[1]], X = NON[s[4]], a = s[2], q = s[3], b = s[5], an = a * q / b, bond = !!X.be && Math.random() < 0.4, fu = uni(s[0]);
    var qs = [];
    qs.push({ sym: 'ΔatH(' + s[1] + ')', name: 'enthalpy of atomisation of ' + M.n, per: 'per mole of ' + s[1] + ' atoms', v: M.at, c: a, kind: 'atM', why: 'there are ' + NUMW[a] + ' ' + s[1] + ' atoms in ' + fu });
    for (var i = 0; i < q; i++) qs.push({ sym: 'IE' + '₁₂'[i] + '(' + s[1] + ')', name: ['first', 'second'][i] + ' ionisation energy of ' + M.n, per: 'per mole of ' + s[1] + ' atoms/ions', v: M.ie[i], c: a, kind: 'ie' + (i + 1), why: 'there are ' + NUMW[a] + ' ' + s[1] + ' atoms to ionise' });
    if (bond) qs.push({ sym: 'E(' + X.bond + ')', name: X.bond + ' bond enthalpy', per: 'per mole of ' + X.st.replace('2', '₂') + ' molecules', v: X.be, c: b / 2, kind: 'bond', why: b === 1 ? 'only ½' + uni(X.st) + ' is needed to make one mole of ' + s[4] + ' atoms' : 'one ' + uni(X.st) + ' molecule gives two ' + s[4] + ' atoms' });
    else qs.push({ sym: 'ΔatH(' + s[4] + ')', name: 'enthalpy of atomisation of ' + X.n, per: 'per mole of ' + s[4] + ' atoms formed', v: X.at, c: b, kind: 'atX', why: 'there are ' + NUMW[b] + ' ' + s[4] + ' atoms in ' + fu });
    for (var j = 0; j < an; j++) qs.push({ sym: 'EA' + '₁₂'[j] + '(' + s[4] + ')', name: ['first', 'second'][j] + ' electron affinity of ' + X.n, per: 'per mole of ' + s[4] + (j ? '⁻ ions' : ' atoms'), v: X.ea[j], c: b, kind: 'ea' + (j + 1), why: 'there are ' + NUMW[b] + ' ' + s[4] + ' atoms, each gaining an electron' });
    var LE = s[6] - qs.reduce(function (t, x) { return t + x.c * x.v; }, 0);
    qs.push({ sym: 'ΔLH(' + fu + ')', name: 'lattice enthalpy (formation) of ' + fu, per: 'gaseous ions → solid', v: LE, c: 1, kind: 'lat' });
    qs.push({ sym: 'ΔfH(' + fu + ')', name: 'enthalpy of formation of ' + fu, per: 'per mole of ' + fu, v: s[6], c: -1, kind: 'fH', main: true });
    var h = hideIdx(qs, last);
    // energy levels
    var st = { m: 's', e: 0, x: 'std' };
    function lab() {
      var mp = (a > 1 ? a : '') + s[1] + (st.m === 's' ? '(s)' : st.m === 'g' ? '(g)' : SUPC[st.m] + '(g)');
      var xp = st.x === 'std' ? kf(b / 2).replace(/^1$/, '') + uni(X.st) + '(' + X.ss + ')' : (b > 1 ? b : '') + s[4] + (st.x === 'g' ? '' : SUPC[st.x]) + '(g)';
      return mp + (st.e > 0 ? ' + ' + (st.e > 1 ? st.e : '') + 'e⁻' : '') + ' + ' + xp;
    }
    var levels = [{ y: 0, t: lab() }], arrows = [], E = 0;
    qs.forEach(function (x, k) {
      if (x.kind === 'lat' || x.kind === 'fH') return;
      var y0 = E; E += x.c * x.v;
      if (x.kind === 'atM') st.m = 'g'; else if (x.kind === 'ie1') { st.m = 1; st.e += a; } else if (x.kind === 'ie2') { st.m = 2; st.e += a; }
      else if (x.kind === 'atX' || x.kind === 'bond') st.x = 'g'; else if (x.kind === 'ea1') { st.x = -1; st.e -= b; } else if (x.kind === 'ea2') { st.x = -2; st.e -= b; }
      levels.push({ y: E, t: lab() }); arrows.push({ i: k, y0: y0, y1: E });
    });
    levels.push({ y: s[6], t: fu + '(s)', bold: 1 });
    arrows.push({ i: qs.length - 2, y0: E, y1: s[6], lat: 1 });
    var hq = qs[h];
    var alts = commonAlts(qs, h);
    qs.forEach(function (x, k) {
      if (k === h) return;
      if (x.kind === 'ie2') alts.unshift(alt(qs, h, function (m) { m[k].c = 0; }, s[1] + SUPC[2] + ' needs both ionisation energies. It looks as if you used only IE₁: the second ionisation energy (' + sg(x.v) + ') must be added as well.', 'other'));
      if (x.kind === 'ea1') alts.unshift(alt(qs, h, function (m) { m[k].v = -m[k].v; }, 'It looks as if you used the first electron affinity as positive. Adding an electron to a gaseous ' + s[4] + ' atom releases energy, so EA₁ is negative (' + sg(x.v) + ').', 'sign'));
      if (x.kind === 'ea2') alts.unshift(alt(qs, h, function (m) { m[k].v = -m[k].v; }, 'It looks as if you made the second electron affinity negative. Forcing an electron onto an O⁻ ion is repelled by its negative charge, so EA₂ is endothermic (+798).', 'sign'));
      if (x.kind === 'lat') alts.unshift(alt(qs, h, function (m) { m[k].v = -m[k].v; }, 'It looks as if you used the lattice dissociation enthalpy (solid → gaseous ions, +' + f1(Math.abs(x.v)) + '). The cycle needs lattice <i>formation</i> enthalpy, gaseous ions → solid, which is exothermic: ' + sg(x.v) + '.', 'sign'));
      if (x.kind === 'fH') alts.unshift(alt(qs, h, function (m) { m[k].v = -m[k].v; }, 'Check the sign of ΔfH: it is ' + sg(x.v) + ' (forming the solid from its elements is exothermic).', 'sign'));
      if (x.kind === 'bond' && x.c === 1) alts.unshift(alt(qs, h, function (m) { m[k].c = 2; }, 'Breaking one ' + uni(X.st) + ' molecule already gives two ' + s[4] + ' atoms, so the bond enthalpy is used once (not doubled) for ' + fu + '.', 'ratio'));
    });
    var signMsg = { lat: 'Right size, wrong sign. You found the lattice <i>dissociation</i> enthalpy (solid → gaseous ions, endothermic). Lattice formation enthalpy goes from gaseous ions to the solid, so it is negative.',
      ea1: 'Right size, wrong sign. First electron affinities of non-metals are exothermic: the nucleus attracts the incoming electron, so energy is released (negative).',
      ea2: 'Right size, wrong sign. The second electron affinity is endothermic (positive): the electron is being added to an ion that is already negative, so it is repelled.',
      fH: 'Right size, wrong sign. Look at the arrows: the ionic solid sits below the elements, so ΔfH is negative.' }[hq.kind] || 'Right size, wrong sign. This step goes upwards on the diagram (energy has to be put in), so it is positive.';
    alts.push({ val: -hq.v, msg: signMsg, type: 'sign' });
    var title = 'Born–Haber cycle for <b>' + chem(s[0]) + '</b>';
    return { type: 'bh', tag: 'Born–Haber', qs: qs, h: h, alts: alts, title: title,
      prompt: title + '. Find the missing value: <b>' + esc(hq.name) + '</b>' + (hq.kind === 'lat' || hq.kind === 'fH' ? '' : ' <span class="tk-note">(' + esc(hq.per) + ')</span>') + '.',
      plain: 'Born–Haber cycle for ' + fu + ': find the ' + hq.name,
      eqLeft: 'ΔfH', note: 'Arrows going up are endothermic (red); arrows going down are exothermic (blue). The numbers match the table.' + (bond ? ' Here you are given the ' + X.bond + ' bond enthalpy instead of the atomisation enthalpy.' : ''),
      svg: function (W) { return bhSVG(levels, arrows, qs, h, W); } };
  }
  function hideIdx(qs, last) {
    var ok = qs.map(function (x, i) { return i; }).filter(function (i) { return qs[i].kind !== last && qs[i].c !== 0; });
    // lattice enthalpy and ΔfH come up a bit more often: they are the usual exam questions
    qs.forEach(function (x, i) { if ((x.kind === 'lat' || x.kind === 'fH' || x.kind === 'rH') && x.kind !== last) ok.push(i); });
    return pick(ok);
  }
  function cp(qs) { return qs.map(function (x) { return { v: x.v, c: x.c }; }); }
  function solve(qs, h) { var s = 0; qs.forEach(function (x, i) { if (i !== h) s += x.c * x.v; }); return -s / qs[h].c; }
  function alt(qs, h, fn, msg, type) { var m = cp(qs); fn(m); return { val: solve(m, h), msg: msg, type: type }; }
  function commonAlts(qs, h) {
    var L = [], hq = qs[h], ans = qs[h].v;
    qs.forEach(function (x, k) {
      if (k === h || Math.abs(x.c) === 1 || !x.c) return;
      var frac = Math.abs(x.c % 1) > 1e-9;
      if (frac) L.push(alt(qs, h, function (m) { m[k].c *= 2; }, 'Remember the ½: ' + (x.why || '') + ', so use ' + kf(x.c) + ' × ' + x.sym + ' = ' + kf(x.c) + ' × ' + f1(Math.abs(x.v)) + ' = ' + f1(Math.abs(x.c * x.v)) + ', not the whole value.', 'ratio'));
      L.push(alt(qs, h, function (m) { m[k].c = m[k].c > 0 ? 1 : -1; }, 'It looks as if you used ' + x.sym + ' only once. It counts ' + kf(x.c) + ' times here' + (x.why ? ' because ' + x.why : '') + ': ' + kf(x.c) + ' × (' + sg(x.v) + ') = ' + sg(Math.abs(x.c) * x.v) + '.', 'ratio'));
    });
    if (qs.filter(function (x, k) { return k !== h && Math.abs(x.c) !== 1 && x.c; }).length > 1) L.push(alt(qs, h, function (m) { m.forEach(function (y) { if (y.c) y.c = y.c > 0 ? 1 : -1; }); }, 'It looks as if you used every value once. Several steps have to be multiplied (by the number of atoms, electrons or moles in the equation) before adding them up.', 'ratio'));
    if (Math.abs(hq.c) !== 1) {
      L.push({ val: ans * Math.abs(hq.c), msg: 'That is the value for the whole step (' + kf(hq.c) + ' × ' + hq.sym + '). The question asks for ' + hq.sym + ' itself' + (hq.per ? ' (' + hq.per + ')' : '') + ', so divide by ' + kf(hq.c) + '.', type: 'ratio' });
      if (Math.abs(hq.c % 1) < 1e-9) L.push({ val: ans / Math.abs(hq.c), msg: 'You divided by ' + kf(hq.c) + ' once too often: the step is ' + kf(hq.c) + ' × ' + hq.sym + ', so ' + hq.sym + ' = step ÷ ' + kf(hq.c) + '.', type: 'ratio' });
    }
    return L;
  }

  // Born–Haber energy-level diagram. W is the viewBox width (narrow for phones).
  function bhSVG(levels, arrows, qs, h, W) {
    var nw = W < 500, H = nw ? 430 : 440, top = Math.max.apply(null, levels.map(function (l) { return l.y; })), bot = Math.min.apply(null, levels.map(function (l) { return l.y; }));
    var sc = (H - 50) / (top - bot), Y = function (v) { return 26 + (top - v) * sc; };
    var lx0 = nw ? 38 : 120, lx1 = nw ? 172 : 390, tx = lx1 + 4, fs = nw ? 13 : 12.5, ax0 = nw ? 50 : 140, dx = nw ? 18 : 30;
    var o = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Born–Haber energy level diagram" font-family="Bricolage Grotesque, sans-serif">';
    // labels, pushed apart so they don't overlap
    var lab = levels.map(function (l, i) { return { y: Y(l.y) + 4, t: l.t, b: l.bold, i: i }; }).sort(function (p, q) { return p.y - q.y; });
    for (var k = 1; k < lab.length; k++) if (lab[k].y < lab[k - 1].y + fs + 2) lab[k].y = lab[k - 1].y + fs + 2;
    levels.forEach(function (l) { o += '<line x1="' + lx0 + '" x2="' + lx1 + '" y1="' + Y(l.y) + '" y2="' + Y(l.y) + '" stroke="#121a24" stroke-width="' + (l.bold ? 2.6 : 1.8) + '"/>'; });
    lab.forEach(function (l) { var ly = Y(levels[l.i].y); if (Math.abs(l.y - 4 - ly) > 2) o += '<line x1="' + lx1 + '" x2="' + (tx - 1) + '" y1="' + ly + '" y2="' + (l.y - 4) + '" stroke="#9aa7b6"/>'; o += '<text x="' + (tx + 2) + '" y="' + l.y + '" font-size="' + fs + '"' + (l.b ? ' font-weight="700"' : '') + '>' + esc(l.t) + '</text>'; });
    function arrow(x, a, b, i) {
      var up = b > a, hid = i === h, col = hid ? '#e08a00' : up ? '#d33f49' : '#1f5fd1', y1 = Y(b), d = up ? 7 : -7, len = Math.abs(Y(a) - Y(b));
      var s = '<line x1="' + x + '" x2="' + x + '" y1="' + Y(a) + '" y2="' + (y1 + d) + '" stroke="' + col + '" stroke-width="' + (hid ? 3 : 2.2) + '"' + (hid ? ' stroke-dasharray="5 3"' : '') + '/>';
      if (len > 9) s += '<path d="M' + (x - 4.5) + ' ' + (y1 + d + (up ? 1 : -1)) + ' L' + x + ' ' + y1 + ' L' + (x + 4.5) + ' ' + (y1 + d + (up ? 1 : -1)) + 'Z" fill="' + col + '"/>';
      var my = (Y(a) + Y(b)) / 2;
      s += hid ? '<circle cx="' + (x + 9) + '" cy="' + my + '" r="8" fill="#e08a00"/><text x="' + (x + 9) + '" y="' + (my + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">?</text>'
        : '<text x="' + (x + 4) + '" y="' + (my + 4) + '" font-size="' + (nw ? 11 : 10.5) + '" font-weight="700" fill="' + col + '">' + (i + 1) + '</text>';
      return s;
    }
    arrows.forEach(function (ar, n) { o += arrow(ar.lat ? ax0 + (arrows.length - 1) * dx + (nw ? 4 : 8) : ax0 + n * dx, ar.y0, ar.y1, ar.i); });
    var fx = nw ? 20 : 78, fi = qs.length - 1, fcol = fi === h ? '#e08a00' : '#1f8a5b', yf = Y(qs[fi].v);
    o += '<line x1="' + fx + '" x2="' + fx + '" y1="' + Y(0) + '" y2="' + (yf - 7) + '" stroke="' + fcol + '" stroke-width="2.4"' + (fi === h ? ' stroke-dasharray="5 3"' : '') + '/><path d="M' + (fx - 4.5) + ' ' + (yf - 8) + ' L' + fx + ' ' + yf + ' L' + (fx + 4.5) + ' ' + (yf - 8) + 'Z" fill="' + fcol + '"/>';
    o += '<text x="' + (fx - 5) + '" y="' + ((Y(0) + yf) / 2) + '" font-size="' + (nw ? 11 : 11) + '" font-weight="700" fill="' + fcol + '" text-anchor="end">' + (fi === h ? '?' : fi + 1) + '</text>';
    if (!nw) o += '<text x="' + (fx - 5) + '" y="' + ((Y(0) + yf) / 2 + 14) + '" font-size="11" fill="' + fcol + '" text-anchor="end">ΔfH</text>';
    return o + '</svg>';
  }

  // ---- Hess’s law: formation from combustion data ----
  // ΔfH° / kJ mol⁻¹ (NBS / CRC). ΔcH of each compound is calculated from these so the cycle closes exactly.
  var FORM = [['CH4', 'methane', 'g', -74.8], ['C2H6', 'ethane', 'g', -84.7], ['C3H8', 'propane', 'g', -103.8], ['C4H10', 'butane', 'g', -125.6], ['C2H4', 'ethene', 'g', 52.4], ['C2H2', 'ethyne', 'g', 226.7],
    ['C6H6', 'benzene', 'l', 49.0], ['CH3OH', 'methanol', 'l', -238.7], ['C2H5OH', 'ethanol', 'l', -277.7], ['C3H7OH', 'propan-1-ol', 'l', -302.6], ['CH3COOH', 'ethanoic acid', 'l', -484.5], ['C6H12O6', 'glucose', 's', -1273.3], ['C6H14', 'hexane', 'l', -198.7]];
  var DCC = -393.5, DCH = -285.8;
  function hessA(last) {
    var d = pick(FORM), p = B.parseFormula(d[0]).counts, nC = p.C || 0, nH = (p.H || 0) / 2, nO = (p.O || 0) / 2;
    var dcX = Math.round((nC * DCC + nH * DCH - d[3]) * 10) / 10, fu = uni(d[0]) + '(' + d[2] + ')';
    var qs = [{ sym: 'ΔfH(' + d[1] + ')', name: 'standard enthalpy of formation of ' + d[1], v: d[3], c: 1, kind: 'fH', main: true },
      { sym: 'ΔcH(C)', name: 'standard enthalpy of combustion of carbon (graphite)', per: 'per mole of C', v: DCC, c: -nC, kind: 'cC', why: 'the equation needs ' + nC + ' mol of carbon' },
      { sym: 'ΔcH(H₂)', name: 'standard enthalpy of combustion of hydrogen', per: 'per mole of H₂', v: DCH, c: -nH, kind: 'cH', why: 'the equation needs ' + kf(nH) + ' mol of H₂' },
      { sym: 'ΔcH(' + d[1] + ')', name: 'standard enthalpy of combustion of ' + d[1], per: 'per mole of ' + d[1], v: dcX, c: 1, kind: 'cX' }];
    if (nC === 1) qs[1].why = ''; if (nH === 1) qs[2].why = '';
    var h = hideIdx(qs, last), alts = commonAlts(qs, h);
    alts.unshift(alt(qs, h, function (m) { if (h === 3) m[0].c = -1; else m[3].c = -1; }, 'Watch the direction of the compound’s combustion arrow. Going from the elements to the compound the long way round, you burn the elements (forwards) and then go <i>backwards</i> along the compound’s combustion arrow, so its ΔcH changes sign: ΔfH = ΣΔcH(elements) − ΔcH(compound).', 'sign'));
    alts.push({ val: -qs[h].v, msg: 'Right size, wrong sign. ΔfH = ΣΔcH(elements) − ΔcH(compound): put each value in with its sign, in brackets.', type: 'sign' });
    var el = [kf(nC).replace(/^1$/, '') + 'C(s)', kf(nH).replace(/^1$/, '') + 'H₂(g)'].concat(nO ? [kf(nO).replace(/^1$/, '') + 'O₂(g)'] : []).join(' + ');
    var pr = (nC > 1 ? nC : '') + 'CO₂(g) + ' + kf(nH).replace(/^1$/, '') + 'H₂O(l)';
    var hk = qs[h].kind;
    return { type: 'hessA', tag: 'Hess: combustion data', qs: qs, h: h, alts: alts,
      prompt: 'Use the enthalpies of combustion to find the missing value: <b>' + esc(qs[h].name) + '</b>.',
      plain: 'Hess cycle (combustion) for ' + d[1] + ': find the ' + qs[h].name,
      eqn: el + ' → ' + fu, eqLeft: 'ΔfH',
      note: 'The elements and the compound burn to the same products, so both routes to the bottom of the triangle must give the same total. Oxygen is left out of the labels: it has no enthalpy of combustion.',
      svg: function (W) { return tri(W, { L: el, R: fu, A: pr + '  (+ O₂ burnt)', down: true, top: 'ΔfH', left: 'ΣΔcH(elements)', right: 'ΔcH(' + d[1] + ')', dl: 'toA', dr: 'toA', hid: hk === 'fH' ? 'top' : hk === 'cX' ? 'right' : 'left' }); } };
  }
  // ---- Hess’s law: ΔrH from enthalpies of formation ----
  var DF = { Fe2O3: -824.2, CO: -110.5, CO2: -393.5, CaCO3: -1206.9, CaO: -635.1, NH3: -46.1, NO: 90.3, 'H2O(g)': -241.8, 'H2O(l)': -285.8, SO2: -296.8, SO3: -395.7, Al2O3: -1675.7, N2O4: 9.2, NO2: 33.2,
    HCl: -92.3, NH4Cl: -314.4, 'Ca(OH)2': -985.2, NaHCO3: -950.8, Na2CO3: -1130.7, C2H4: 52.4, C2H6: -84.7, CH4: -74.8, C3H8: -103.8, MgCO3: -1095.8, MgO: -601.7, PCl3: -319.7, PCl5: -443.5, H2O2: -187.8, C2H5OH: -277.7 };
  var RXF = [
    [[[1, 'Fe2O3', 's'], [3, 'CO', 'g']], [[2, 'Fe', 's'], [3, 'CO2', 'g']]], [[[1, 'CaCO3', 's']], [[1, 'CaO', 's'], [1, 'CO2', 'g']]],
    [[[4, 'NH3', 'g'], [5, 'O2', 'g']], [[4, 'NO', 'g'], [6, 'H2O', 'g']]], [[[2, 'SO2', 'g'], [1, 'O2', 'g']], [[2, 'SO3', 'g']]],
    [[[1, 'Fe2O3', 's'], [2, 'Al', 's']], [[1, 'Al2O3', 's'], [2, 'Fe', 's']]], [[[1, 'N2O4', 'g']], [[2, 'NO2', 'g']]],
    [[[1, 'NH3', 'g'], [1, 'HCl', 'g']], [[1, 'NH4Cl', 's']]], [[[1, 'CaO', 's'], [1, 'H2O', 'l']], [[1, 'Ca(OH)2', 's']]],
    [[[2, 'NaHCO3', 's']], [[1, 'Na2CO3', 's'], [1, 'CO2', 'g'], [1, 'H2O', 'l']]], [[[1, 'C2H4', 'g'], [1, 'H2', 'g']], [[1, 'C2H6', 'g']]],
    [[[1, 'CH4', 'g'], [2, 'O2', 'g']], [[1, 'CO2', 'g'], [2, 'H2O', 'l']]], [[[1, 'C3H8', 'g'], [5, 'O2', 'g']], [[3, 'CO2', 'g'], [4, 'H2O', 'l']]],
    [[[1, 'MgCO3', 's']], [[1, 'MgO', 's'], [1, 'CO2', 'g']]], [[[1, 'PCl3', 'l'], [1, 'Cl2', 'g']], [[1, 'PCl5', 's']]],
    [[[2, 'H2O2', 'l']], [[2, 'H2O', 'l'], [1, 'O2', 'g']]], [[[1, 'C2H5OH', 'l'], [3, 'O2', 'g']], [[2, 'CO2', 'g'], [3, 'H2O', 'l']]]];
  function dfKey(f, s) { return f === 'H2O' ? 'H2O(' + s + ')' : f; }
  function hessB(last) {
    var r = pick(RXF), qs = [{ sym: 'ΔrH', name: 'enthalpy change of the reaction, ΔrH', v: 0, c: 1, kind: 'rH', main: true }], els = [];
    function sp(x) { return (x[0] > 1 ? x[0] : '') + uni(x[1]) + '(' + x[2] + ')'; }
    [[r[1], -1], [r[0], 1]].forEach(function (side) {
      side[0].forEach(function (x) {
        var k = dfKey(x[1], x[2]);
        if (DF[k] == null) { els.push(uni(x[1]) + '(' + x[2] + ')'); return; }
        qs.push({ sym: 'ΔfH(' + uni(x[1]) + ')', name: 'standard enthalpy of formation of ' + uni(x[1]) + '(' + x[2] + ')', per: 'per mole of ' + uni(x[1]), v: DF[k], c: side[1] * x[0], kind: side[1] < 0 ? 'fP' : 'fR', why: 'the equation has ' + x[0] + ' mol of ' + uni(x[1]) });
      });
    });
    qs[0].v = Math.round(-qs.reduce(function (t, x, i) { return i ? t + x.c * x.v : t; }, 0) * 10) / 10;
    var h = hideIdx(qs, last), alts = commonAlts(qs, h);
    alts.unshift(alt(qs, h, function (m) { m.forEach(function (y, i) { if (i) y.c = -y.c; }); }, 'You seem to have done reactants − products. With enthalpies of formation it is ΔrH = ΣΔfH(products) − ΣΔfH(reactants): the route goes backwards to the elements from the reactants, then forwards to the products.', 'sign'));
    alts.push({ val: -qs[h].v, msg: 'Right size, wrong sign. ΔrH = ΣΔfH(products) − ΣΔfH(reactants); put every value in brackets with its sign.', type: 'sign' });
    var L = r[0].map(sp).join(' + '), R = r[1].map(sp).join(' + '), hk = qs[h].kind;
    return { type: 'hessB', tag: 'Hess: formation data', qs: qs, h: h, alts: alts, elems: els,
      prompt: 'Use the enthalpies of formation to find the missing value: <b>' + esc(qs[h].name) + '</b>.', plain: 'Hess cycle (formation): ' + L + ' → ' + R + ': find the ' + qs[h].name,
      eqn: L + ' → ' + R, eqLeft: 'ΔrH',
      note: 'Elements in their standard states (' + (els.length ? els.join(', ') : 'none here') + ') have ΔfH = 0. Values are standard enthalpies of formation at 298 K.',
      svg: function (W) { return tri(W, { L: L, R: R, A: 'elements in their standard states', down: true, top: 'ΔrH', left: 'ΣΔfH(reactants)', right: 'ΣΔfH(products)', dl: 'fromA', dr: 'fromA', hid: hk === 'rH' ? 'top' : hk === 'fR' ? 'left' : 'right' }); } };
  }
  // ---- Hess’s law: mean bond enthalpies (kJ mol⁻¹, data booklet values; all species gaseous) ----
  var BE = { 'H–H': 436, 'C–H': 413, 'C–C': 347, 'C=C': 612, 'O=O': 498, 'O–H': 463, 'C=O': 805, 'Cl–Cl': 243, 'H–Cl': 432, 'C–Cl': 338, 'N≡N': 945, 'N–H': 391, 'Br–Br': 193, 'C–Br': 276, 'F–F': 158, 'H–F': 568 };
  var BRX = [
    ['CH4(g) + 2O2(g) → CO2(g) + 2H2O(g)', [['C–H', 4], ['O=O', 2]], [['C=O', 2], ['O–H', 4]]],
    ['H2(g) + Cl2(g) → 2HCl(g)', [['H–H', 1], ['Cl–Cl', 1]], [['H–Cl', 2]]],
    ['N2(g) + 3H2(g) → 2NH3(g)', [['N≡N', 1], ['H–H', 3]], [['N–H', 6]]],
    ['C2H4(g) + H2(g) → C2H6(g)', [['C=C', 1], ['H–H', 1]], [['C–C', 1], ['C–H', 2]]],
    ['CH4(g) + Cl2(g) → CH3Cl(g) + HCl(g)', [['C–H', 1], ['Cl–Cl', 1]], [['C–Cl', 1], ['H–Cl', 1]]],
    ['C2H4(g) + Br2(g) → C2H4Br2(g)', [['C=C', 1], ['Br–Br', 1]], [['C–C', 1], ['C–Br', 2]]],
    ['2H2(g) + O2(g) → 2H2O(g)', [['H–H', 2], ['O=O', 1]], [['O–H', 4]]],
    ['½H2(g) + ½Cl2(g) → HCl(g)', [['H–H', 0.5], ['Cl–Cl', 0.5]], [['H–Cl', 1]]],
    ['½N2(g) + 1½H2(g) → NH3(g)', [['N≡N', 0.5], ['H–H', 1.5]], [['N–H', 3]]],
    ['H2(g) + F2(g) → 2HF(g)', [['H–H', 1], ['F–F', 1]], [['H–F', 2]]],
    ['C2H6(g) + 3½O2(g) → 2CO2(g) + 3H2O(g)', [['C–C', 1], ['C–H', 6], ['O=O', 3.5]], [['C=O', 4], ['O–H', 6]]]];
  function hessC(last) {
    var r = pick(BRX), qs = [{ sym: 'ΔrH', name: 'enthalpy change of the reaction, ΔrH', v: 0, c: 1, kind: 'rH', main: true }];
    r[1].forEach(function (x) { qs.push({ sym: 'E(' + x[0] + ')', name: 'mean bond enthalpy of ' + x[0], per: 'per mole of bonds', v: BE[x[0]], c: -x[1], kind: 'bb', why: kf(x[1]) + ' mol of ' + x[0] + ' bonds are broken' }); });
    r[2].forEach(function (x) { qs.push({ sym: 'E(' + x[0] + ')', name: 'mean bond enthalpy of ' + x[0], per: 'per mole of bonds', v: BE[x[0]], c: x[1], kind: 'bm', why: kf(x[1]) + ' mol of ' + x[0] + ' bonds are made' }); });
    qs[0].v = -qs.reduce(function (t, x, i) { return i ? t + x.c * x.v : t; }, 0);
    var h = hideIdx(qs, last), alts = commonAlts(qs, h);
    alts.unshift(alt(qs, h, function (m) { m.forEach(function (y, i) { if (i) y.c = -y.c; }); }, 'You seem to have done bonds made − bonds broken. Breaking bonds takes energy in (+) and making bonds gives it out (−), so ΔrH = Σ(bonds broken) − Σ(bonds made).', 'sign'));
    alts.push({ val: -qs[h].v, msg: 'Right size, wrong sign. ' + (qs[h].kind === 'rH' ? 'ΔrH = Σ(bonds broken) − Σ(bonds made).' : 'Bond enthalpies are always positive: it always takes energy to break a bond.'), type: 'sign' });
    var hk = qs[h].kind, parts = r[0].split(' → ');
    return { type: 'hessC', tag: 'Hess: bond enthalpies', qs: qs, h: h, alts: alts,
      prompt: 'Use mean bond enthalpies to find the missing value: <b>' + esc(qs[h].name) + '</b>.', plain: 'Bond enthalpy cycle: ' + r[0] + ': find the ' + qs[h].name,
      eqn: r[0].replace(/(\d|½)?([A-Z][A-Za-z0-9]*)\((g)\)/g, function (m, c, f, s) { return (c || '') + uni(f) + '(' + s + ')'; }), eqLeft: 'ΔrH', rawEq: r[0],
      note: 'Every species is a gas. Mean bond enthalpies are averages over many compounds, so the answer is an estimate: the true ΔrH from enthalpies of formation usually differs by a few per cent.',
      svg: function (W) { return tri(W, { L: parts[0].replace(/(\d|½)?([A-Z][A-Za-z0-9]*)\((g)\)/g, function (m, c, f, s) { return (c || '') + uni(f) + '(' + s + ')'; }), R: parts[1].replace(/(\d|½)?([A-Z][A-Za-z0-9]*)\((g)\)/g, function (m, c, f, s) { return (c || '') + uni(f) + '(' + s + ')'; }), A: 'gaseous atoms', down: false, top: 'ΔrH', left: 'bonds broken (+)', right: 'bonds made (−)', dl: 'toA', dr: 'fromA', hid: hk === 'rH' ? 'top' : hk === 'bb' ? 'left' : 'right' }); } };
  }
  // Triangle Hess diagram. o: L, R (corner texts), A (apex text), down (apex below), top/left/right arrow labels, dl/dr ('toA' | 'fromA'), hid
  function tri(W, o) {
    var nw = W < 500, H = nw ? 300 : 270, xl = nw ? 88 : 140, xr = W - xl, xa = W / 2, yc = o.down ? (nw ? 78 : 70) : H - (nw ? 78 : 70), ya = o.down ? H - (nw ? 64 : 56) : (nw ? 64 : 56);
    var fs = nw ? 12.5 : 13.5, s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Hess cycle" font-family="Bricolage Grotesque, sans-serif">';
    function lines(t, max) { var parts = t.split(' + '), L = [], cur = ''; parts.forEach(function (p) { var n = cur ? cur + ' + ' + p : p; if (n.length > max && cur) { L.push(cur + ' +'); cur = p; } else cur = n; }); if (cur) L.push(cur); return L; }
    function text(x, y, t, below, bold) { var L = lines(t, nw ? 19 : 26), y0 = below ? y + fs + 4 : y - 8 - (L.length - 1) * (fs + 2); return L.map(function (l, i) { return '<text x="' + x + '" y="' + (y0 + i * (fs + 2)) + '" text-anchor="middle" font-size="' + fs + '"' + (bold ? ' font-weight="700"' : '') + '>' + esc(l) + '</text>'; }).join(''); }
    s += text(xl, yc, o.L, !o.down, 1) + text(xr, yc, o.R, !o.down, 1) + text(xa, ya, o.A, o.down, 0);
    function arr(x1, y1, x2, y2, col, dash) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, a = 10, b = 12;
      var sx = x1 + ux * a, sy = y1 + uy * a, ex = x2 - ux * b, ey = y2 - uy * b;
      return '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" stroke="' + col + '" stroke-width="2.4"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/><path d="M' + (ex + ux * 9) + ' ' + (ey + uy * 9) + ' L' + (ex - uy * 5) + ' ' + (ey + ux * 5) + ' L' + (ex + uy * 5) + ' ' + (ey - ux * 5) + 'Z" fill="' + col + '"/>';
    }
    var cT = o.hid === 'top' ? '#e08a00' : '#121a24', cL = o.hid === 'left' ? '#e08a00' : '#1f5fd1', cR = o.hid === 'right' ? '#e08a00' : '#d33f49';
    s += arr(xl + 8, yc, xr - 8, yc, cT, o.hid === 'top');
    s += o.dl === 'toA' ? arr(xl, yc, xa, ya, cL, o.hid === 'left') : arr(xa, ya, xl, yc, cL, o.hid === 'left');
    s += o.dr === 'toA' ? arr(xr, yc, xa, ya, cR, o.hid === 'right') : arr(xa, ya, xr, yc, cR, o.hid === 'right');
    var q = function (k) { return o.hid === k ? ' ?' : ''; };
    s += '<text x="' + xa + '" y="' + (yc + (o.down ? 20 : -10)) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + cT + '">' + esc(o.top + q('top')) + '</text>';
    var mlx = (xl + xa) / 2, mrx = (xr + xa) / 2, my = (yc + ya) / 2;
    s += '<text x="' + (mlx - 10) + '" y="' + my + '" text-anchor="end" font-size="' + (fs - 1) + '" font-weight="700" fill="' + cL + '">' + esc(o.left + q('left')) + '</text>';
    s += '<text x="' + (mrx + 10) + '" y="' + my + '" font-size="' + (fs - 1) + '" font-weight="700" fill="' + cR + '">' + esc(o.right + q('right')) + '</text>';
    return s + '</svg>';
  }

  // worked steps for any cycle: the main quantity = Σ (other terms)
  function worked(Q) {
    var qs = Q.qs, h = Q.h, mi = 0; qs.forEach(function (x, i) { if (x.main) mi = i; });
    var cm = qs[mi].c, ans = qs[h].v, others = [];
    qs.forEach(function (x, i) { if (i !== mi && x.c) others.push({ i: i, k: -x.c / cm }); });
    function term(t, first, valued) {
      var x = qs[t.i], k = t.k, a = Math.abs(k), sgn = k < 0 ? '−' : '+', body = valued ? (t.i === h ? '<b>x</b>' : '(' + sg(x.v) + ')') : esc(x.sym);
      return (first ? (k < 0 ? '−' : '') : ' ' + sgn + ' ') + (a !== 1 ? kf(a) + ' × ' : '') + body;
    }
    var S = [];
    S.push('Write the cycle as an equation (Hess’s law: both routes give the same total): <br><b>' + esc(qs[mi].sym) + ' = ' + others.map(function (t, n) { return term(t, !n, false); }).join('') + '</b>');
    S.push('Put in the values, calling the missing one <b>x</b>: <br>' + (mi === h ? '<b>x</b>' : '(' + sg(qs[mi].v) + ')') + ' = ' + others.map(function (t, n) { return term(t, !n, true); }).join(''));
    if (mi === h) S.push('Add it up: x = <b>' + sg(ans) + ' kJ mol⁻¹</b>');
    else {
      var kh = others.filter(function (t) { return t.i === h; })[0].k, rest = 0;
      others.forEach(function (t) { if (t.i !== h) rest += t.k * qs[t.i].v; });
      S.push('Collect the known terms: ' + (kh < 0 ? '−' : '') + (Math.abs(kh) !== 1 ? kf(kh) + 'x' : 'x') + ' = ' + sg(qs[mi].v) + ' − (' + sg(rest) + ') = ' + sg(qs[mi].v - rest));
      S.push((Math.abs(kh) !== 1 || kh < 0 ? 'Divide by ' + (kh < 0 ? '−' : '') + kf(kh) + ': ' : '') + 'x = <b>' + sg(ans) + ' kJ mol⁻¹</b>');
    }
    return S;
  }

  B.def('bhdrill', function (root) {
    css();
    var asg = B.asg && B.asg.tool === 'bhdrill' ? B.asg : null, LEN = asg && asg.cfg && asg.cfg.len ? Math.max(1, Math.min(30, +asg.cfg.len)) : 10;
    var stats = B.store('bhStats') || { n: 0, c: 0, sets: 0, best: 0, bh: { n: 0, c: 0 }, hess: { n: 0, c: 0 } }, run = null, mode = 'mix', lastKind = '';
    if (!stats.bh) stats.bh = { n: 0, c: 0 }; if (!stats.hess) stats.hess = { n: 0, c: 0 };
    function pct(o) { return o && o.n ? Math.round(100 * o.c / o.n) + '%' : '—'; }
    function home() {
      B.onResize = null;
      root.innerHTML = '<p>Each question shows an energy cycle with one value missing, and it is a different step each time: lattice enthalpy, an electron affinity, ΔfH, a bond enthalpy, an enthalpy of combustion… Type the missing value in kJ mol⁻¹. If you get it wrong you’ll see what probably went wrong and the full working.</p>' +
        '<div class="tk-tabs" id="bdM"><button data-m="mix"' + (mode === 'mix' ? ' class="on"' : '') + '>Mixed</button><button data-m="bh"' + (mode === 'bh' ? ' class="on"' : '') + '>Born–Haber</button><button data-m="hess"' + (mode === 'hess' ? ' class="on"' : '') + '>Hess’s law</button></div>' +
        '<div class="tk-kpi"><div><small>Answered</small><b>' + stats.n + '</b></div><div><small>Born–Haber</small><b>' + pct(stats.bh) + '</b></div><div><small>Hess’s law</small><b>' + pct(stats.hess) + '</b></div><div><small>Best set</small><b>' + (stats.best || 0) + '/10</b></div></div>' +
        '<div class="p2-btns"><button class="tk-btn pri" id="bdGo">Start ' + LEN + ' questions</button></div><p class="tk-note">Answers within ±2 kJ mol⁻¹ count as right. Data are typical data-booklet values (CRC Handbook and NBS tables); calculated lattice enthalpies can differ by a few kJ mol⁻¹ from values in other tables.</p>';
      $('#bdM').onclick = function (e) { var b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; home(); };
      $('#bdGo').onclick = start;
    }
    function gen() {
      var k = mode === 'bh' ? 'bh' : mode === 'hess' ? pick(['a', 'b', 'c']) : pick(['bh', 'bh', 'a', 'b', 'c']);
      var Q = k === 'bh' ? bhQ(lastKind) : k === 'a' ? hessA(lastKind) : k === 'b' ? hessB(lastKind) : hessC(lastKind);
      lastKind = Q.qs[Q.h].kind; return Q;
    }
    function start() { run = { i: 0, ok: 0, log: [], t0: Date.now() }; next(); }
    function next() {
      if (run.i >= LEN) return done();
      var Q = run.Q = gen(), qs = Q.qs, answered = false;
      root.innerHTML = '<div class="p2-head"><span class="tk-tag">' + Q.tag + '</span><span class="tk-note">Question ' + (run.i + 1) + ' of ' + LEN + ' · ' + run.ok + ' right</span></div>' +
        '<p class="p2-q">' + Q.prompt + '</p>' + (Q.eqn ? '<div class="tk-eq p2-eqn">' + esc(Q.eqn) + '</div>' : '') + '<div id="bdSvg"></div>' +
        '<table class="tk-t p2-t"><thead><tr><th>Quantity</th><th style="text-align:right;text-transform:none;white-space:nowrap">kJ mol⁻¹</th></tr></thead><tbody>' + qs.map(function (x, i) {
          var hid = i === Q.h, mult = Math.abs(x.c) !== 1 ? ' <span class="tk-tag">× ' + kf(x.c) + ' in the cycle</span>' : '';
          return '<tr' + (hid ? ' class="p2-hid"' : '') + '><th>' + (Q.type === 'bh' ? '<span class="p2-num">' + (hid ? '?' : i + 1) + '</span>' : '') + esc(x.sym) + ' <span class="tk-note" style="font-weight:400">' + esc(x.name) + '</span>' + mult + '</th><td class="p2-v">' + (hid ? '<b>?</b>' : sg(x.v)) + '</td></tr>';
        }).join('') + (Q.elems && Q.elems.length ? '<tr><th>ΔfH of ' + Q.elems.map(esc).join(', ') + ' <span class="tk-note" style="font-weight:400">elements</span></th><td class="p2-v">0</td></tr>' : '') + '</tbody></table>' +
        '<p class="tk-note">' + Q.note + '</p>' +
        '<div class="p2-ans">' + B.field('bdA', 'Missing value: ' + esc(qs[Q.h].sym), '', { unit: 'kJ mol⁻¹', type: 'text', ph: 'e.g. −787' }) + '<button class="tk-btn pri" id="bdC">Check</button></div><div id="bdF"></div>';
      var inp = $('#bdA'); inp.setAttribute('inputmode', 'text');
      function draw() { B.out('bdSvg', Q.svg(wide(root) ? (Q.type === 'bh' ? 640 : 560) : 360)); }
      draw(); B.onResize = draw;
      function check() {
        if (answered) return;
        var g = num(inp.value); if (!isFinite(g)) { B.out('bdF', B.err('Type a number in kJ mol⁻¹, with its sign (for example −349 or +122).')); return; }
        answered = true; inp.disabled = true; $('#bdC').disabled = true;
        var ans = qs[Q.h].v, ok = Math.abs(g - ans) <= 2 + 1e-9, mis = '';
        if (!ok) {
          var hit = null;
          Q.alts.some(function (a) { if (isFinite(a.val) && Math.abs(a.val - ans) > 4 && Math.abs(g - a.val) <= Math.max(2.5, Math.abs(a.val) * 0.002)) { hit = a; return true; } return false; });
          var msg = hit ? hit.msg : 'Not a pattern I recognise, so check the arithmetic step by step below. Write the cycle as an equation first, then put every value in brackets with its sign.';
          var sl = B.slip(Q.plain + ' (kJ mol⁻¹)', f1(ans), inp.value, { tool: 'bhdrill', type: hit ? hit.type : 'other', msg: msg.replace(/<[^>]+>/g, '') });
          mis = '<div class="tk-mis"><b>' + (hit ? 'What probably went wrong:' : 'Hint:') + '</b> ' + msg + '</div>' + (hit || sl.indexOf('Hint') >= 0 || sl.indexOf(msg.replace(/<[^>]+>/g, '').slice(0, 30)) >= 0 ? '' : sl);
        }
        var cat = Q.type === 'bh' ? 'bh' : 'hess';
        stats.n++; stats[cat].n++; if (ok) { stats.c++; stats[cat].c++; run.ok++; } B.store('bhStats', stats); run.log.push(ok);
        B.out('bdF', (ok ? '<p class="tk-good">Right: ' + esc(qs[Q.h].sym) + ' = ' + sg(ans) + ' kJ mol⁻¹.</p>' : '<p class="tk-bad">Not quite. ' + esc(qs[Q.h].sym) + ' = ' + sg(ans) + ' kJ mol⁻¹.</p>' + mis) +
          '<p><b>Working</b></p><ol class="tk-steps">' + worked(Q).map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
          '<div class="p2-btns"><button class="tk-btn pri" id="bdN">' + (run.i === LEN - 1 ? 'See my score' : 'Next question') + '</button></div>');
        $('#bdN').onclick = function () { run.i++; next(); if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' }); };
        $('#bdN').focus({ preventScroll: true });
      }
      $('#bdC').onclick = check;
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    }
    function done() {
      B.onResize = null;
      var secs = Math.round((Date.now() - run.t0) / 1000), best = stats.best || 0;
      stats.sets++; if (LEN === 10 && run.ok > best) stats.best = run.ok; B.store('bhStats', stats);
      root.innerHTML = '<div class="tk-big"><span>score</span> <b>' + run.ok + '/' + LEN + '</b> <span>in ' + Math.floor(secs / 60) + ' min ' + secs % 60 + ' s' + (LEN === 10 && run.ok > best ? ' · new best' : '') + '</span></div>' +
        '<div class="p2-tiles">' + run.log.map(function (x) { return '<i class="' + (x ? 'y' : 'n') + '"></i>'; }).join('') + '</div>' +
        '<p class="tk-note">' + (run.ok === LEN ? 'Every cycle closed. ' : run.ok >= LEN * 0.7 ? 'Good work. ' : 'Keep going: the working under each question shows the method. ') + 'Overall you have ' + stats.c + ' right out of ' + stats.n + '.</p>' +
        (asg ? '' : '<div class="p2-btns"><button class="tk-btn pri" id="bdA2">Another ' + LEN + '</button><button class="tk-btn" id="bdH">Choose a type</button><button class="tk-btn" id="bdS">Share my score</button></div>');
      if (asg) { try { asg.done(run.ok, LEN, { secs: secs }); } catch (e) {} return; }
      $('#bdA2').onclick = start; $('#bdH').onclick = home;
      $('#bdS').onclick = function () { B.share({ kicker: 'Fill the gap: energy cycles', title: mode === 'bh' ? 'Born–Haber cycles' : mode === 'hess' ? 'Hess’s law cycles' : 'Born–Haber and Hess cycles', big: run.ok + '/' + LEN, sub: 'in ' + Math.floor(secs / 60) + ' min ' + secs % 60 + ' s', tiles: [run.log.map(function (x) { return x ? '#2fbf71' : '#ff5a5f'; })], url: 'bondline.site/toolkit/#bhdrill', file: 'bondline-cycles', text: 'I scored ' + run.ok + '/' + LEN + ' on Bondline’s energy-cycle drill. Can you find the missing values?', accent: '#ffb000' }); };
    }
    if (asg) start(); else home();
  });

  // ================= 2. Buffer designer =================
  // pKa at 25 °C (CRC Handbook; Tris and HEPES: Good et al. 1966). a/b = [name, formula, density g cm⁻³ if a liquid].
  // mix: which partial-neutralisation recipe makes sense ('naoh' = weak acid + NaOH, 'hcl' = base + HCl). only: weighing both isn't possible.
  var BUF = [
    { a: ['phosphoric acid', 'H3PO4'], b: ['sodium dihydrogenphosphate', 'NaH2PO4'], pKa: 2.16, mix: 'naoh', note: 'Phosphoric acid is usually bought as an 85% solution, so weigh or measure that and correct for the 85%.' },
    { a: ['chloroethanoic acid', 'ClCH2COOH'], b: ['sodium chloroethanoate', 'ClCH2COONa'], pKa: 2.87, mix: 'naoh', note: 'Chloroethanoic acid is corrosive and toxic: handle it with gloves.' },
    { a: ['citric acid', 'C6H8O7'], b: ['sodium dihydrogencitrate', 'NaC6H7O7'], pKa: 3.13, mix: 'naoh', poly: 1 },
    { a: ['methanoic acid', 'HCOOH', 1.22], b: ['sodium methanoate', 'HCOONa'], pKa: 3.75, mix: 'naoh' },
    { a: ['lactic acid', 'CH3CH(OH)COOH'], b: ['sodium lactate', 'CH3CH(OH)COONa'], pKa: 3.86, mix: 'naoh', note: 'Lactic acid is normally sold as a concentrated (about 88%) solution.' },
    { a: ['benzoic acid', 'C6H5COOH'], b: ['sodium benzoate', 'C6H5COONa'], pKa: 4.20, mix: 'naoh', sol: 0.028 },
    { a: ['ethanoic acid', 'CH3COOH', 1.049], b: ['sodium ethanoate', 'CH3COONa'], pKa: 4.76, mix: 'naoh' },
    { a: ['sodium dihydrogencitrate', 'NaC6H7O7'], b: ['disodium hydrogencitrate', 'Na2C6H6O7'], pKa: 4.76, mix: 'naoh', poly: 1 },
    { a: ['propanoic acid', 'CH3CH2COOH', 0.993], b: ['sodium propanoate', 'CH3CH2COONa'], pKa: 4.87, mix: 'naoh' },
    { a: ['carbonic acid (dissolved CO₂)', 'H2CO3'], b: ['sodium hydrogencarbonate', 'NaHCO3'], pKa: 6.35, mix: 'hcl', only: 1, note: 'Carbonic acid can’t be weighed out: it is CO₂ dissolved in water, and an open CO₂/HCO₃⁻ buffer slowly loses CO₂ to the air. This is the buffer in your blood.' },
    { a: ['disodium hydrogencitrate', 'Na2C6H6O7'], b: ['trisodium citrate', 'Na3C6H5O7'], pKa: 6.40, mix: 'hcl', poly: 1 },
    { a: ['sodium dihydrogenphosphate', 'NaH2PO4'], b: ['disodium hydrogenphosphate', 'Na2HPO4'], pKa: 7.21, mix: 'naoh', note: 'The classic “phosphate buffer” used in biology labs.' },
    { a: ['HEPES', 'C8H18N2O4S'], b: ['sodium HEPES', 'C8H17N2NaO4S'], pKa: 7.50, mix: 'naoh', note: 'A “Good’s buffer” designed for biochemistry: it barely binds metal ions.' },
    { a: ['Tris hydrochloride', 'C4H11NO3·HCl'], b: ['Tris base', 'C4H11NO3'], pKa: 8.07, mix: 'hcl', note: 'The pKa of Tris falls by about 0.03 per °C, so make it up at the temperature you will use it.' },
    { a: ['boric acid', 'H3BO3'], b: ['sodium borate (made in the flask)', null], pKa: 9.24, mix: 'naoh', only: 1, note: 'Boric acid is a Lewis acid: B(OH)₃ + H₂O ⇌ B(OH)₄⁻ + H⁺. The borate is made by adding NaOH.' },
    { a: ['ammonium chloride', 'NH4Cl'], b: ['ammonia', 'NH3', 'soln'], pKa: 9.25, mix: 'naoh', note: 'Ammonia is a gas, so use ammonia solution (1.00 mol dm⁻³ here) in a fume cupboard.' },
    { a: ['sodium hydrogencarbonate', 'NaHCO3'], b: ['sodium carbonate', 'Na2CO3'], pKa: 10.33, mix: 'naoh' },
    { a: ['disodium hydrogenphosphate', 'Na2HPO4'], b: ['trisodium phosphate', 'Na3PO4'], pKa: 12.32, mix: 'naoh', note: 'Above pH 11 the hydroxide from water itself starts to matter, so this buffer is less exact.' }];
  function mf(x) { return x.toFixed(2).replace('-', '−'); }
  function MM(f) { try { return B.molarMass(B.parseFormula(f).counts); } catch (e) { return NaN; } }
  function pairLabel(p) { return esc(p.a[0]) + ' / ' + esc(p.b[0]); }
  B.def('buffer', function (root) {
    css();
    var forced = -1;
    root.innerHTML = '<div class="tk-row"><label class="tk-f"><span>Target pH: <b id="bfPv">4.50</b></span><input type="range" id="bfR" min="2" max="12" step="0.05" value="4.5"></label>' +
      B.field('bfpH', 'or type the pH', '4.50', { step: '0.01' }) + '</div><div class="tk-row">' + B.field('bfV', 'Volume of buffer', '250', { unit: 'cm³' }) + B.field('bfC', 'Total [HA] + [A⁻]', '0.10', { unit: 'mol dm⁻³' }) +
      B.sel('bfM', 'Recipe', [['weigh', 'Weigh out the acid and its salt'], ['part', 'Partly neutralise one component']], 'weigh') + '</div>' +
      '<div id="bfPick"></div><div id="bfOut"></div><h3>Adding acid or alkali</h3><div id="bfAdd"></div><canvas class="tk-plot" id="bfPlot" style="height:280px"></canvas><p class="tk-note" id="bfPN"></p>' +
      '<h3>How good is the approximation?</h3><div id="bfApx"></div>';
    var R = $('#bfR'), P = $('#bfpH');
    R.addEventListener('input', function () { P.value = (+R.value).toFixed(2); calc(); });
    P.addEventListener('input', function () { var x = +P.value; if (x >= 2 && x <= 12) R.value = x; calc(); });
    ['bfV', 'bfC', 'bfM'].forEach(function (id) { $('#' + id).addEventListener('input', calc); $('#' + id).addEventListener('change', calc); });
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-bp]'); if (!b) return; forced = +b.dataset.bp; calc(); });
    B.onResize = calc;
    function calc() {
      var pH = +P.value, V = +$('#bfV').value, C = +$('#bfC').value, mode = $('#bfM').value;
      $('#bfPv').textContent = isFinite(pH) ? pH.toFixed(2) : '—';
      if (!(pH >= 0 && pH <= 14)) { B.out('bfOut', B.err('Choose a pH between 2 and 12 (buffers outside that range are rare).')); return; }
      if (!(V > 0 && C > 0)) { B.out('bfOut', B.err('Volume and concentration must be positive.')); return; }
      var cand = BUF.map(function (p, i) { return { p: p, i: i, d: Math.abs(pH - p.pKa) }; }).sort(function (x, y) { return x.d - y.d + (x.p.poly ? 0.05 : 0) - (y.p.poly ? 0.05 : 0) + (x.p.only ? 0.08 : 0) - (y.p.only ? 0.08 : 0); });
      var good = cand.filter(function (c) { return c.d <= 1; });
      if (forced >= 0 && !good.some(function (c) { return c.i === forced; }) && Math.abs(BUF[forced].pKa - pH) > 1.5) forced = -1;
      var ch = forced >= 0 ? cand.filter(function (c) { return c.i === forced; })[0] : (good[0] || cand[0]), p = ch.p;
      B.out('bfPick', '<p class="tk-note">Pairs with pK<sub>a</sub> within 1 of pH ' + pH.toFixed(2) + ' (tap one to use it):</p><div class="tk-chips p2-chips">' + (good.length ? good : cand.slice(0, 2)).map(function (c) { return '<button type="button" data-bp="' + c.i + '"' + (c.i === ch.i ? ' class="on"' : '') + '>' + esc(c.p.a[0].split(' (')[0]) + ' / ' + esc(c.p.b[0].split(' (')[0]) + ' · ' + c.p.pKa.toFixed(2) + '</button>'; }).join('') + '</div>' +
        (good.length ? '' : '<p class="tk-err">No pair in the table has a pKₐ within 1 of this pH, so the nearest one is shown. Its buffer capacity will be poor.</p>'));
      var Ka = Math.pow(10, -p.pKa), r = Math.pow(10, pH - p.pKa), cHA = C / (1 + r), cA = C * r / (1 + r), Vd = V / 1000, nHA = cHA * Vd, nA = cA * Vd, Ma = p.a[1] ? MM(p.a[1]) : NaN, Mb = p.b[1] ? MM(p.b[1]) : NaN;
      var recipe = mode === 'part' || p.only ? 'part' : 'weigh', how;
      function amt(c, n, M, isA) {
        var x = isA ? p.a : p.b, s = '<b>' + sig(n * 1000, 3) + ' mmol</b>';
        if (x[2] === 'soln') return s + ' → <b>' + sig(n * 1000 / 1.00, 3) + ' cm³</b> of 1.00 mol dm⁻³ ammonia solution';
        if (!isFinite(M)) return s;
        s += ' × ' + M.toFixed(2) + ' g mol⁻¹ = <b>' + sig(n * M, 3) + ' g</b>';
        if (x[2]) s += ' (≈ ' + sig(n * M / x[2], 3) + ' cm³ of the pure liquid, density ' + x[2] + ' g cm⁻³)';
        return s;
      }
      if (recipe === 'weigh') {
        how = '<table class="tk-t p2-st"><tbody><tr><th>' + esc(p.a[0]) + ' (' + chem(p.a[1]) + ', the acid HA)</th><td>' + amt(cHA, nHA, Ma, true) + '</td></tr><tr><th>' + esc(p.b[0]) + ' (' + chem(p.b[1]) + ', the conjugate base A⁻)</th><td>' + amt(cA, nA, Mb, false) + '</td></tr></tbody></table>' +
          '<p>Dissolve both in about ' + Math.round(V * 0.8) + ' cm³ of distilled water, then make up to exactly ' + sig(V, 4) + ' cm³ in a volumetric flask. Check with a calibrated pH meter and adjust with a few drops of acid or alkali.</p>';
      } else {
        var acidSide = p.mix !== 'hcl', nTot = C * Vd, nAdd = acidSide ? nA : nHA, start = acidSide ? p.a : p.b, Ms = acidSide ? Ma : Mb, reag = acidSide ? 'NaOH' : 'HCl', vAdd = nAdd * 1000 / 1.00;
        var st = start[2] === 'soln' ? sig(nTot * 1000, 3) + ' cm³ of 1.00 mol dm⁻³ ammonia solution' : isFinite(Ms) ? sig(nTot * Ms, 3) + ' g' + (start[2] ? ' (≈ ' + sig(nTot * Ms / start[2], 3) + ' cm³)' : '') : sig(nTot * 1000, 3) + ' mmol';
        how = '<ol class="tk-steps"><li>Take <b>' + sig(nTot * 1000, 3) + ' mmol</b> of ' + esc(start[0]) + (start[1] ? ' (' + chem(start[1]) + ')' : '') + ': <b>' + st + '</b>.</li>' +
          '<li>Add <b>' + sig(nAdd * 1000, 3) + ' mmol of ' + reag + '</b> = <b>' + sig(vAdd, 3) + ' cm³</b> of 1.00 mol dm⁻³ ' + reag + '. It converts that much ' + (acidSide ? 'HA into A⁻' : 'A⁻ into HA') + ': ' + (acidSide ? 'HA + OH⁻ → A⁻ + H₂O' : 'A⁻ + H⁺ → HA') + '.</li>' +
          '<li>Make up to ' + sig(V, 4) + ' cm³ with distilled water and check the pH with a meter.</li></ol>' + (vAdd > V * 0.9 ? '<p class="tk-err">That is too much 1.00 mol dm⁻³ ' + reag + ' to fit in the flask: use a more concentrated ' + reag + ' solution.</p>' : '') +
          (p.only && mode !== 'part' ? '<p class="tk-note">For this pair, weighing out both isn’t practical, so the partial-neutralisation recipe is shown.</p>' : '');
      }
      var beta = 2.303 * C * Ka * Math.pow(10, -pH) / Math.pow(Ka + Math.pow(10, -pH), 2), warn = [];
      if (p.sol && cHA > p.sol) warn.push('Benzoic acid only dissolves to about 3.4 g dm⁻³ (0.028 mol dm⁻³) at 25 °C, but this recipe needs [HA] = ' + sig(cHA, 2) + ' mol dm⁻³. Use a lower total concentration, or ethanoic acid.');
      if (p.poly) warn.push('Citric acid has three pKₐ values (3.13, 4.76, 6.40) only about 1.6 apart, so neighbouring equilibria overlap and Henderson–Hasselbalch for one pair is rough. Real citrate recipes are worked out from tables or software and checked with a pH meter.');
      if (Math.abs(pH - p.pKa) > 1) warn.push('The pH is more than 1 unit from the pKₐ, so one component is much less than 10% of the other: the buffer will resist change poorly in one direction.');
      B.out('bfOut', '<div class="p2-pair"><span class="tk-note">Best choice</span><b class="p2-pn">' + pairLabel(p) + '</b>pK<sub>a</sub> = ' + p.pKa.toFixed(2) + ' at 25 °C · |pH − pK<sub>a</sub>| = ' + Math.abs(pH - p.pKa).toFixed(2) + (p.note ? '<br><span class="tk-note">' + p.note + '</span>' : '') + '</div>' +
        '<h3>Henderson–Hasselbalch working</h3><ol class="tk-steps"><li>pH = pK<sub>a</sub> + log<sub>10</sub>([A⁻] ÷ [HA])</li><li>log<sub>10</sub>([A⁻] ÷ [HA]) = pH − pK<sub>a</sub> = ' + pH.toFixed(2) + ' − ' + p.pKa.toFixed(2) + ' = ' + mf(pH - p.pKa) + '</li>' +
        '<li>[A⁻] ÷ [HA] = 10<sup>' + mf(pH - p.pKa) + '</sup> = <b>' + sig(r, 3) + '</b></li><li>[HA] + [A⁻] = ' + sig(C, 3) + ' mol dm⁻³, so [HA] = ' + sig(C, 3) + ' ÷ (1 + ' + sig(r, 3) + ') = <b>' + sig(cHA, 3) + ' mol dm⁻³</b> and [A⁻] = ' + sig(C, 3) + ' − ' + sig(cHA, 3) + ' = <b>' + sig(cA, 3) + ' mol dm⁻³</b></li>' +
        '<li>Amounts in ' + sig(V, 4) + ' cm³ (= ' + sig(Vd, 4) + ' dm³): n = c × V gives ' + sig(nHA * 1000, 3) + ' mmol HA and ' + sig(nA * 1000, 3) + ' mmol A⁻.</li></ol>' +
        '<h3>Recipe</h3>' + how + warn.map(function (w) { return '<p class="tk-mis">' + w + '</p>'; }).join('') +
        '<h3>Buffer capacity</h3><p>β = 2.303 · C · K<sub>a</sub>[H⁺] ÷ (K<sub>a</sub> + [H⁺])² = <b>' + sig(beta, 3) + ' mol dm⁻³ per pH unit</b> (the most possible at this concentration is 0.576 × C = ' + sig(0.576 * C, 3) + ', when pH = pK<sub>a</sub>). Roughly: adding ' + sig(beta * Vd * 1000 * 0.1, 2) + ' mmol of strong acid or base to this buffer moves the pH by about 0.1.</p>' +
        '<p class="tk-note">A buffer works best when [A⁻] ≈ [HA] (ratio near 1, pH near pK<sub>a</sub>): then there is plenty of HA to react with added OH⁻ and plenty of A⁻ to react with added H⁺. A useful range is pK<sub>a</sub> ± 1.</p>');
      // adding 1 cm³ of 1.0 mol dm⁻³ HCl or NaOH
      var add = 0.001, Vt = Vd + 0.001;
      function exact(nH, nB, Vl) { return B.phOf('buf', nH / Vl, Ka, nB / Vl); }
      function after(acid) {
        var nh = acid ? nHA + add : nHA - add, nb = acid ? nA - add : nA + add, ex = exact(nh, nb, Vt);
        if (nh <= 0 || nb <= 0) return { over: true, ex: ex, txt: 'The buffer is overwhelmed: there is less ' + (acid ? 'A⁻' : 'HA') + ' (' + sig((acid ? nA : nHA) * 1000, 3) + ' mmol) than the 1.00 mmol of ' + (acid ? 'H⁺' : 'OH⁻') + ' added. Solving the equilibria fully gives pH ≈ <b>' + ex.toFixed(2) + '</b>.' };
        var hh = p.pKa + Math.log10(nb / nh);
        return { ex: ex, hh: hh, txt: (acid ? 'H⁺ + A⁻ → HA: ' : 'OH⁻ + HA → A⁻ + H₂O: ') + 'n(HA) = ' + sig(nHA * 1000, 3) + (acid ? ' + ' : ' − ') + '1.00 = ' + sig(nh * 1000, 3) + ' mmol, n(A⁻) = ' + sig(nA * 1000, 3) + (acid ? ' − ' : ' + ') + '1.00 = ' + sig(nb * 1000, 3) + ' mmol. pH = ' + p.pKa.toFixed(2) + ' + log(' + sig(nb * 1000, 3) + ' ÷ ' + sig(nh * 1000, 3) + ') = <b>' + hh.toFixed(2) + '</b> (change ' + ((hh - pH) >= 0 ? '+' : '−') + Math.abs(hh - pH).toFixed(2) + ').' };
      }
      var aA = after(true), aB = after(false), water = -Math.log10(add / Vt);
      B.out('bfAdd', '<table class="tk-t p2-st"><tbody><tr><th>Add 1.0 cm³ of 1.0 mol dm⁻³ HCl (1.00 mmol H⁺)</th><td>' + aA.txt + '</td></tr><tr><th>Add 1.0 cm³ of 1.0 mol dm⁻³ NaOH (1.00 mmol OH⁻)</th><td>' + aB.txt + '</td></tr>' +
        '<tr><th>The same into ' + sig(V, 4) + ' cm³ of pure water</th><td>pH 7.00 → ' + water.toFixed(2) + ' with HCl, or ' + (14 - water).toFixed(2) + ' with NaOH.</td></tr></tbody></table><p class="tk-note">Moles are used (not concentrations) because both species are in the same volume, so the volume cancels in the ratio.</p>');
      // plot of pH against volume of 1.0 mol dm⁻³ HCl (left) or NaOH (right) added
      var xm = Math.max(2, Math.ceil(C * V * 1.4)), pts = [];
      for (var i = 0; i <= 240; i++) { var x = -xm + 2 * xm * i / 240, nadd = x / 1000, Vl = Vd + Math.abs(x) / 1000; pts.push([x, exact(nHA - nadd, nA + nadd, Vl)]); }
      var p0 = exact(nHA, nA, Vd);
      B.plotXY($('#bfPlot'), [{ pts: pts, col: '#1f5fd1' }], { x0: -xm, x1: xm, y0: 0, y1: 14, ystep: 2, xlab: wide(root) ? '← HCl added · NaOH added → / cm³ of 1.0 mol dm⁻³' : '← HCl · NaOH → / cm³', ylab: 'pH',
        bands: [{ lo: p.pKa - 1, hi: p.pKa + 1, col: 'rgba(31,138,91,.10)', label: 'pKₐ ± 1', text: '#1f8a5b' }], vlines: [{ x: 0, label: '', col: 'rgba(18,26,36,.3)' }],
        dots: [{ x: 0, y: p0, label: 'pH ' + p0.toFixed(2), col: '#d33f49' }, { x: -1, y: aA.ex, col: '#e08a00' }, { x: 1, y: aB.ex, col: '#e08a00' }] });
      B.out('bfPN', 'The curve is flat in the green band, where the buffer works. The orange dots show ±1 cm³. Past the ends of the flat part, one component has run out and the pH changes sharply.');
      var lo = C < 0.01, ext = Math.abs(pH - p.pKa) > 1.3;
      B.out('bfApx', '<p>Henderson–Hasselbalch gives pH ' + pH.toFixed(2) + '; solving the full equilibrium (including water’s own H⁺ and OH⁻) for the same recipe gives pH <b>' + p0.toFixed(2) + '</b>' + (Math.abs(p0 - pH) < 0.02 ? ', practically the same.' : ', a difference of ' + Math.abs(p0 - pH).toFixed(2) + '.') + '</p>' +
        '<p class="tk-note">Henderson–Hasselbalch is an approximation. It assumes the acid and base hardly react with water, so [HA] and [A⁻] equal the amounts you put in; that fails below about 0.01 mol dm⁻³' + (lo ? ' (as here)' : '') + ', at extreme ratios' + (ext ? ' (as here)' : '') + ', and near pH 2 or 12. Both methods ignore activity: in real solutions ions behave as if slightly less concentrated, so a measured pH is often 0.05–0.2 lower or higher than calculated, and pKₐ shifts with temperature and ionic strength. Always finish by checking with a calibrated pH meter.</p>');
    }
    calc();
  });

  // ================= 3. Electrolysis predictor =================
  // Products, half-equations and reasoning. E° values (V, 298 K): CRC Handbook.
  var CAT = {
    Na: 'Na⁺ (E° = −2.71 V) is far harder to reduce than water (E = −0.83 V in alkali, about −0.41 V at pH 7), so water is reduced instead and hydrogen is given off. Reactive metals (K, Na, Ca, Mg, Al) are never deposited from aqueous solution.',
    K: 'K⁺ (E° = −2.93 V) is far harder to reduce than water, so water is reduced and hydrogen is given off. Potassium can only be made by electrolysing a molten compound.',
    Cu: 'Cu²⁺ (E° = +0.34 V) is easier to reduce than H⁺ or water (0.00 V or below), so copper is deposited: the cathode gets a pink-brown coating.',
    Ag: 'Ag⁺ (E° = +0.80 V) is much easier to reduce than water, so silver is deposited on the cathode.',
    Zn: 'On E° alone (Zn²⁺/Zn −0.76 V) you would expect hydrogen. In practice zinc IS deposited, because making H₂ on a zinc surface needs a large extra voltage (a high overpotential). Some hydrogen forms as well, especially in acidic or dilute solutions. Industrial zinc is made this way.',
    H: 'The acid supplies H⁺ ions (E° = 0.00 V), which are reduced to hydrogen gas.'
  };
  var ANO = {
    Clc: 'Concentrated chloride: on E° alone (Cl₂/Cl⁻ +1.36 V, O₂/H₂O +1.23 V) oxygen should form, but oxygen needs a large overpotential and there are many Cl⁻ ions at the anode, so chlorine is the main product.',
    Cld: 'Dilute chloride: there are few Cl⁻ ions, so water is oxidised instead. You get mainly oxygen, mixed with some chlorine; the more dilute the solution, the more oxygen.',
    Br: 'Bromide is oxidised more easily than water (Br₂/Br⁻ +1.09 V is less positive than O₂/H₂O +1.23 V), so bromine forms: the solution near the anode turns orange-brown.',
    I: 'Iodide is very easily oxidised (I₂/I⁻ +0.54 V), so iodine forms: the solution near the anode turns yellow-brown.',
    SO4: 'Sulfate can’t be oxidised: sulfur is already in its highest oxidation state (+6). Water is oxidised instead, giving oxygen (and H⁺, so the solution around the anode becomes acidic).',
    NO3: 'Nitrate can’t be oxidised: nitrogen is already in its highest oxidation state (+5). Water is oxidised instead, giving oxygen (and H⁺).',
    OH: 'In an alkali the anode is surrounded by OH⁻ ions, which are oxidised to oxygen (E° = +0.40 V).'
  };
  // half-equations
  var HE = {
    H2w: '2H2O(l) + 2e- → H2(g) + 2OH-(aq)', H2a: '2H+(aq) + 2e- → H2(g)', O2w: '2H2O(l) → O2(g) + 4H+(aq) + 4e-', O2oh: '4OH-(aq) → O2(g) + 2H2O(l) + 4e-',
    Cl2: '2Cl-(aq) → Cl2(g) + 2e-', Br2: '2Br-(aq) → Br2(aq) + 2e-', I2: '2I-(aq) → I2(aq) + 2e-', Cu: 'Cu2+(aq) + 2e- → Cu(s)', Ag: 'Ag+(aq) + e- → Ag(s)', Zn: 'Zn2+(aq) + 2e- → Zn(s)',
    Cuan: 'Cu(s) → Cu2+(aq) + 2e-', Agan: 'Ag(s) → Ag+(aq) + e-'
  };
  // product: [formula, electrons per formula unit, gas?, colour of bubbles/deposit, name]
  var PR = { H2: ['H2', 2, 1, '#ffffff', 'hydrogen'], O2: ['O2', 4, 1, '#ffffff', 'oxygen'], Cl2: ['Cl2', 2, 1, '#d8f0a0', 'chlorine'], Br2: ['Br2', 2, 0, '#c46a1c', 'bromine'], I2: ['I2', 2, 0, '#7a4a12', 'iodine'],
    Cu: ['Cu', 2, 0, '#c87533', 'copper'], Ag: ['Ag', 1, 0, '#cfd4da', 'silver'], Zn: ['Zn', 2, 0, '#a9b4c0', 'zinc'], Na: ['Na', 1, 0, '#d9dde2', 'sodium'], K: ['K', 1, 0, '#d9dde2', 'potassium'], Pb: ['Pb', 2, 0, '#8a929b', 'lead'], Al: ['Al', 3, 0, '#d0d6dc', 'aluminium'], Ca: ['Ca', 2, 0, '#d9dde2', 'calcium'] };
  var EL = [
    // molten (graphite electrodes)
    { id: 'm-NaCl', k: 'm', f: 'NaCl', n: 'sodium chloride', T: 'about 600–800 °C', ions: ['Na+', 'Cl-'], cat: ['Na', 'Na+(l) + e- → Na(l)', 'Only Na⁺ ions are present to be reduced: there is no water, so sodium metal forms.'], an: ['Cl2', '2Cl-(l) → Cl2(g) + 2e-', 'Only Cl⁻ ions are present to be oxidised, so chlorine gas forms.'], left: 'Sodium chloride is used up; molten sodium floats to the top. In the Downs cell CaCl₂ is added to lower the melting point from 801 °C to about 600 °C.', col: '#f2d4a8' },
    { id: 'm-PbBr2', k: 'm', f: 'PbBr2', n: 'lead(II) bromide', T: 'above 373 °C', ions: ['Pb2+', 'Br-'], cat: ['Pb', 'Pb2+(l) + 2e- → Pb(l)', 'Pb²⁺ is the only cation, so molten lead forms and collects at the bottom.'], an: ['Br2', '2Br-(l) → Br2(g) + 2e-', 'Br⁻ is the only anion, so brown bromine vapour is given off (do this in a fume cupboard).'], left: 'Lead(II) bromide is used up. The solid doesn’t conduct; it starts to conduct only once it melts, because the ions can then move.', col: '#f2d4a8' },
    { id: 'm-Al2O3', k: 'm', f: 'Al2O3', n: 'aluminium oxide in molten cryolite', T: 'about 950 °C', ions: ['Al3+', 'O2-'], cat: ['Al', 'Al3+(l) + 3e- → Al(l)', 'Al³⁺ is reduced to molten aluminium, which collects at the bottom of the cell.'], an: ['O2', '2O2-(l) → O2(g) + 4e-', 'O²⁻ is oxidised to oxygen. At 950 °C the oxygen reacts with the graphite anodes: C(s) + O₂(g) → CO₂(g), so the anodes burn away and are replaced regularly.'], left: 'Aluminium oxide is used up and topped up. Cryolite (Na₃AlF₆) dissolves the oxide and lowers the working temperature from over 2000 °C to about 950 °C, saving energy.', col: '#f2d4a8', co2: 1 },
    { id: 'm-KI', k: 'm', f: 'KI', n: 'potassium iodide', T: 'above 681 °C', ions: ['K+', 'I-'], cat: ['K', 'K+(l) + e- → K(l)', 'K⁺ is the only cation, so potassium metal forms.'], an: ['I2', '2I-(l) → I2(g) + 2e-', 'I⁻ is oxidised to iodine, given off as purple vapour at this temperature.'], left: 'Potassium iodide is used up.', col: '#f2d4a8' },
    { id: 'm-ZnCl2', k: 'm', f: 'ZnCl2', n: 'zinc chloride', T: 'above 420 °C (so the zinc is molten)', ions: ['Zn2+', 'Cl-'], cat: ['Zn', 'Zn2+(l) + 2e- → Zn(l)', 'Zn²⁺ is the only cation, so zinc forms.'], an: ['Cl2', '2Cl-(l) → Cl2(g) + 2e-', 'Cl⁻ is oxidised to chlorine gas.'], left: 'Zinc chloride is used up.', col: '#f2d4a8' },
    { id: 'm-CaCl2', k: 'm', f: 'CaCl2', n: 'calcium chloride', T: 'about 800 °C', ions: ['Ca2+', 'Cl-'], cat: ['Ca', 'Ca2+(l) + 2e- → Ca(s)', 'Ca²⁺ is the only cation, so calcium forms (at about 800 °C it collects as a solid on the cathode).'], an: ['Cl2', '2Cl-(l) → Cl2(g) + 2e-', 'Cl⁻ is oxidised to chlorine gas.'], left: 'Calcium chloride is used up. This is how calcium metal is made.', col: '#f2d4a8' },
    // aqueous
    { id: 'a-NaClc', k: 'a', f: 'NaCl', n: 'sodium chloride, concentrated (brine)', ions: ['Na+', 'Cl-'], cat: ['H2', HE.H2w, CAT.Na], an: ['Cl2', HE.Cl2, ANO.Clc], left: '<b>Sodium hydroxide</b>: Na⁺ and the OH⁻ made at the cathode stay in solution. This is the chlor-alkali process, which makes H₂, Cl₂ and NaOH.', ph: 'The pH rises (universal indicator near the cathode turns purple). Chlorine bleaches damp litmus paper; hydrogen gives a squeaky pop.', col: '#eef3f8' },
    { id: 'a-NaCld', k: 'a', f: 'NaCl', n: 'sodium chloride, dilute', ions: ['Na+', 'Cl-'], cat: ['H2', HE.H2w, CAT.Na], an: ['O2', HE.O2w, ANO.Cld], mix: 1, left: 'Mostly water is electrolysed, so the sodium chloride slowly becomes more concentrated (and more Cl₂ forms as it does).', ph: 'Near the cathode the solution turns alkaline (OH⁻), near the anode acidic (H⁺); mixed together it stays about neutral.', col: '#f4f7fb' },
    { id: 'a-CuSO4', k: 'a', f: 'CuSO4', n: 'copper(II) sulfate', ions: ['Cu2+', 'SO42-'], cat: ['Cu', HE.Cu, CAT.Cu], an: ['O2', HE.O2w, ANO.SO4], left: '<b>Sulfuric acid</b>: Cu²⁺ is removed and H⁺ is made, so CuSO₄ is gradually replaced by H₂SO₄.', ph: 'The blue colour fades as Cu²⁺ is used up, and the pH falls.', col: '#9cc4f0', act: 'Cu' },
    { id: 'a-CuCl2', k: 'a', f: 'CuCl2', n: 'copper(II) chloride, concentrated', ions: ['Cu2+', 'Cl-'], cat: ['Cu', HE.Cu, CAT.Cu], an: ['Cl2', HE.Cl2, ANO.Clc], left: 'Both ions are discharged, so the copper(II) chloride is simply used up.', ph: 'The blue-green colour fades. Chlorine bleaches damp litmus paper.', col: '#8fd0c4', act: 'Cu' },
    { id: 'a-AgNO3', k: 'a', f: 'AgNO3', n: 'silver nitrate', ions: ['Ag+', 'NO3-'], cat: ['Ag', HE.Ag, CAT.Ag], an: ['O2', HE.O2w, ANO.NO3], left: '<b>Nitric acid</b>: Ag⁺ is replaced by H⁺.', ph: 'The pH falls. Silver may grow as grey crystals on the cathode.', col: '#f4f7fb', act: 'Ag' },
    { id: 'a-ZnSO4', k: 'a', f: 'ZnSO4', n: 'zinc sulfate', ions: ['Zn2+', 'SO42-'], cat: ['Zn', HE.Zn, CAT.Zn], an: ['O2', HE.O2w, ANO.SO4], left: '<b>Sulfuric acid</b> builds up as Zn²⁺ is removed and H⁺ is made.', ph: 'The pH falls. Some hydrogen bubbles at the cathode as well as the grey zinc coating.', col: '#f4f7fb' },
    { id: 'a-H2SO4', k: 'a', f: 'H2SO4', n: 'sulfuric acid, dilute', ions: ['H+', 'SO42-'], cat: ['H2', HE.H2a, CAT.H], an: ['O2', HE.O2w, ANO.SO4], left: 'Only water is decomposed (2H₂O → 2H₂ + O₂), so the sulfuric acid becomes more concentrated. Hydrogen and oxygen form in a 2 : 1 volume ratio.', ph: 'The pH falls slightly over time as water is removed.', col: '#f4f7fb' },
    { id: 'a-HClc', k: 'a', f: 'HCl', n: 'hydrochloric acid, concentrated', ions: ['H+', 'Cl-'], cat: ['H2', HE.H2a, CAT.H], an: ['Cl2', HE.Cl2, ANO.Clc], left: 'Hydrogen chloride is used up (2HCl → H₂ + Cl₂).', ph: 'The pH rises slowly as the acid is used up. Equal volumes of H₂ and Cl₂ form (although some Cl₂ dissolves).', col: '#f4f7fb' },
    { id: 'a-HCld', k: 'a', f: 'HCl', n: 'hydrochloric acid, dilute', ions: ['H+', 'Cl-'], cat: ['H2', HE.H2a, CAT.H], an: ['O2', HE.O2w, ANO.Cld], mix: 1, left: 'Mostly water is electrolysed, with some HCl.', ph: 'The pH changes little.', col: '#f4f7fb' },
    { id: 'a-NaOH', k: 'a', f: 'NaOH', n: 'sodium hydroxide', ions: ['Na+', 'OH-'], cat: ['H2', HE.H2w, CAT.Na], an: ['O2', HE.O2oh, ANO.OH], left: 'Only water is decomposed, so the sodium hydroxide becomes more concentrated. H₂ and O₂ form in a 2 : 1 volume ratio.', ph: 'The pH rises slightly over time.', col: '#f4f7fb' },
    { id: 'a-KNO3', k: 'a', f: 'KNO3', n: 'potassium nitrate', ions: ['K+', 'NO3-'], cat: ['H2', HE.H2w, CAT.K], an: ['O2', HE.O2w, ANO.NO3], left: 'Only water is decomposed, so the potassium nitrate becomes more concentrated.', ph: 'With universal indicator: purple (OH⁻) at the cathode, red (H⁺) at the anode; it returns to green if stirred.', col: '#f4f7fb' },
    { id: 'a-Na2SO4', k: 'a', f: 'Na2SO4', n: 'sodium sulfate', ions: ['Na+', 'SO42-'], cat: ['H2', HE.H2w, CAT.Na], an: ['O2', HE.O2w, ANO.SO4], left: 'Only water is decomposed, so the sodium sulfate becomes more concentrated.', ph: 'With universal indicator: purple at the cathode, red at the anode. H₂ and O₂ form in a 2 : 1 volume ratio.', col: '#f4f7fb' },
    { id: 'a-KI', k: 'a', f: 'KI', n: 'potassium iodide', ions: ['K+', 'I-'], cat: ['H2', HE.H2w, CAT.K], an: ['I2', HE.I2, ANO.I], left: '<b>Potassium hydroxide</b> builds up: K⁺ and the OH⁻ from the cathode stay in solution.', ph: 'Brown iodine near the anode (it turns starch blue-black); the solution becomes alkaline.', col: '#f4f7fb' },
    { id: 'a-KBr', k: 'a', f: 'KBr', n: 'potassium bromide', ions: ['K+', 'Br-'], cat: ['H2', HE.H2w, CAT.K], an: ['Br2', HE.Br2, ANO.Br], left: '<b>Potassium hydroxide</b> builds up as K⁺ and OH⁻ stay in solution.', ph: 'Orange-brown bromine near the anode; the solution becomes alkaline.', col: '#f4f7fb' }];
  B.def('electrolysis', function (root) {
    css();
    root.innerHTML = '<div class="tk-row">' + B.sel('elK', 'Electrolyte', [['m', 'Molten compound'], ['a', 'Aqueous solution']], 'a') + '<label class="tk-f"><span>Compound</span><select id="elS"></select></label><label class="tk-f"><span>Electrodes</span><select id="elE"></select></label></div>' +
      '<div id="elSvg"></div><div class="p2-btns" style="margin-top:4px"><button class="tk-btn" id="elPause">Pause animation</button></div><div id="elOut"></div>' +
      '<h3>Faraday calculator</h3><div class="tk-row">' + B.field('elI', 'Current, I', '2.00', { unit: 'A' }) + B.field('elT', 'Time', '30') + B.sel('elTu', 'unit', [['1', 's'], ['60', 'min'], ['3600', 'h']], '60') + '</div><div id="elF"></div>';
    var paused = false;
    function fillS() {
      var k = $('#elK').value, cur = $('#elS').value;
      $('#elS').innerHTML = EL.filter(function (e) { return e.k === k; }).map(function (e) { return '<option value="' + e.id + '"' + (e.id === cur ? ' selected' : '') + '>' + esc(uni(e.f) + ' – ' + e.n) + '</option>'; }).join('');
      if (k === 'a' && !EL.some(function (e) { return e.id === cur; })) $('#elS').value = 'a-CuSO4';
      fillE();
    }
    function fillE() {
      var e = EL.filter(function (x) { return x.id === $('#elS').value; })[0], cur = $('#elE').value, o = [['inert', e.k === 'm' ? 'Graphite (inert)' : 'Graphite or platinum (inert)']];
      if (e.act === 'Cu') o.push(['Cu', 'Copper (active)']); if (e.act === 'Ag') o.push(['Ag', 'Silver (active)']);
      $('#elE').innerHTML = o.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === cur ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('');
    }
    $('#elK').addEventListener('change', function () { fillS(); draw(); });
    $('#elS').addEventListener('change', function () { fillE(); draw(); });
    $('#elE').addEventListener('change', draw);
    ['elI', 'elT', 'elTu'].forEach(function (id) { $('#' + id).addEventListener('input', far); $('#' + id).addEventListener('change', far); });
    $('#elPause').onclick = function () { paused = !paused; var s = $('#elSvg svg'); if (s) s.classList.toggle('p2-paused', paused); this.textContent = paused ? 'Play animation' : 'Pause animation'; };
    B.cleanup = function () { var s = document.getElementById('elSvg'); if (s) s.innerHTML = ''; };
    B.onResize = null;
    function cur() {
      var e = EL.filter(function (x) { return x.id === $('#elS').value; })[0], ed = $('#elE').value, act = ed !== 'inert';
      var an = act ? [ed, HE[ed + 'an'], 'The anode is made of ' + (ed === 'Cu' ? 'copper' : 'silver') + ', which is oxidised more easily than water or the ' + (e.ions[1] === 'Cl-' ? 'chloride' : e.ions[1] === 'NO3-' ? 'nitrate' : 'sulfate') + ' ions (' + (ed === 'Cu' ? 'Cu²⁺/Cu +0.34 V' : 'Ag⁺/Ag +0.80 V') + ' is less positive than O₂/H₂O +1.23 V' + (e.ions[1] === 'Cl-' ? ' and Cl₂/Cl⁻ +1.36 V' : '') + '). So the anode dissolves instead of any gas forming: an “active” electrode.', 1] : e.an;
      return { e: e, act: act, an: an };
    }
    function svg(c) {
      var e = c.e, cp = PR[e.cat[0]], ap = PR[c.an[0]], W = 520, Hh = 330, s = '<svg class="tk-svg' + (paused ? ' p2-paused' : '') + ' p2-anim" viewBox="50 0 430 ' + Hh + '" role="img" aria-label="Electrolysis cell" font-family="Bricolage Grotesque, sans-serif">';
      var molten = e.k === 'm', liq = molten ? '#f7c98a' : e.col, cx = 170, ax = 350;
      // power supply and wires
      s += '<path d="M' + (cx + 10) + ' 110 V40 H236 M284 40 H' + (ax + 10) + ' V110" fill="none" stroke="#3a4655" stroke-width="3"/>';
      s += '<line x1="242" y1="24" x2="242" y2="56" stroke="#3a4655" stroke-width="3"/><line x1="254" y1="30" x2="254" y2="50" stroke="#3a4655" stroke-width="6"/><line x1="266" y1="24" x2="266" y2="56" stroke="#3a4655" stroke-width="3"/><line x1="278" y1="30" x2="278" y2="50" stroke="#3a4655" stroke-width="6"/>';
      s += '<text x="260" y="78" text-anchor="middle" font-size="12" fill="#5a6878">d.c. supply</text>';
      // beaker and liquid
      s += '<rect x="60" y="120" width="400" height="180" rx="14" fill="' + liq + '" fill-opacity="' + (molten ? 0.85 : 0.75) + '" stroke="#7d8a99" stroke-width="2"/>';
      if (molten) s += '<text x="260" y="292" text-anchor="middle" font-size="12" fill="#8a4b00">molten, ' + esc(e.T) + '</text>';
      // electrodes
      var ecol = function (m) { return m === 'Cu' ? '#c87533' : m === 'Ag' ? '#d7dbe0' : '#4a4f57'; }, ed = $('#elE').value;
      s += '<rect x="' + cx + '" y="96" width="20" height="164" rx="3" fill="' + ecol(ed) + '" stroke="#2a3038"/><rect x="' + ax + '" y="96" width="20" height="' + (c.act ? 150 : 164) + '" rx="3" fill="' + ecol(ed) + '" stroke="#2a3038"/>';
      if (!cp[2]) s += '<rect x="' + (cx - 4) + '" y="160" width="28" height="100" rx="5" fill="' + cp[3] + '" stroke="#5a6878" stroke-width="1" opacity=".95"/>';
      s += '<text x="' + (cx - 8) + '" y="108" text-anchor="end" font-size="13" font-weight="700" fill="#1f5fd1">cathode (−)</text><text x="' + (ax + 28) + '" y="108" font-size="13" font-weight="700" fill="#d33f49">anode (+)</text>';
      // ions drifting to the electrodes
      var cats = [[300, 150], [420, 200], [260, 245], [390, 270], [330, 225]], ans = [[110, 165], [220, 205], [90, 250], [250, 275], [140, 215]];
      cats.forEach(function (p, i) { s += '<g class="p2-i" style="--d:' + (cx + 30 - p[0]) + 'px;animation-delay:' + (-i * 0.9) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#ffd0d6" stroke="#d33f49"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#8e1c1c">' + esc(uni(e.ions[0])) + '</text></g>'; });
      ans.forEach(function (p, i) { s += '<g class="p2-i" style="--d:' + (ax - 12 - p[0]) + 'px;animation-delay:' + (-i * 0.9 - 0.4) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#d6e4ff" stroke="#1f5fd1"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" font-size="' + (e.ions[1].length > 3 ? 7.5 : 9) + '" font-weight="700" fill="#173f8a">' + esc(uni(e.ions[1])) + '</text></g>'; });
      // bubbles or colour at each electrode
      function bubbles(x, col) { var o = ''; for (var i = 0; i < 7; i++) o += '<circle class="p2-b" cx="' + (x + (i % 3) * 9 - 4) + '" cy="' + (250 - (i % 2) * 18) + '" r="' + (3 + (i % 3)) + '" fill="' + col + '" stroke="#7d8a99" stroke-width=".8" style="animation-delay:' + (-i * 0.34) + 's"/>'; return o; }
      if (cp[2]) s += bubbles(cx + 6, cp[3]);
      if (!c.act) { if (ap[2]) s += bubbles(ax + 6, ap[3]); else s += '<ellipse cx="' + (ax + 10) + '" cy="215" rx="34" ry="44" fill="' + ap[3] + '" opacity=".35"/>'; }
      else s += '<text x="' + (ax + 10) + '" y="275" text-anchor="middle" font-size="11" fill="#5a6878">dissolving</text>';
      s += '<text x="' + (cx + 10) + '" y="318" text-anchor="middle" font-size="13" font-weight="700">' + esc(uni(cp[0])) + '</text><text x="' + (ax + 10) + '" y="318" text-anchor="middle" font-size="13" font-weight="700">' + esc(c.act ? uni(c.an[0]) + ' → ' + uni(c.an[0] === 'Cu' ? 'Cu2+' : 'Ag+') : uni(ap[0]) + (e.mix ? ' (+ some Cl₂)' : '') + (e.co2 ? ' (→ CO₂)' : '')) + '</text>';
      return s + '</svg>';
    }
    function draw() {
      var c = cur(), e = c.e, cp = PR[e.cat[0]], ap = PR[c.an[0]];
      B.out('elSvg', svg(c));
      var ions = e.k === 'm' ? 'The ions are free to move because the compound is molten: ' + chem(e.ions[0]) + ' and ' + chem(e.ions[1]) + ' only.' : 'Ions present: ' + chem(e.ions[0]) + ' and ' + chem(e.ions[1]) + ' from the compound, plus H⁺ and OH⁻ from water (H₂O ⇌ H⁺ + OH⁻). At each electrode they compete to be discharged.';
      var lines = c.act && c.an[0] === 'Cu' ? 'With copper electrodes, copper atoms leave the anode as Cu²⁺ and the same number of Cu²⁺ ions are deposited on the cathode. The concentration and the blue colour stay the same; the anode loses exactly the mass the cathode gains. This is how copper is purified (impurities fall off the anode as “anode sludge”) and how objects are copper-plated.' :
        c.act && c.an[0] === 'Ag' ? 'With silver electrodes, the silver anode dissolves as Ag⁺ while silver is deposited on the cathode: silver plating. The solution’s concentration stays the same.' : e.left;
      B.out('elOut', '<p class="tk-note">' + ions + '</p><table class="tk-t p2-st"><tbody>' +
        '<tr><th>Cathode (−): reduction<br><span class="tk-good" style="font-size:16px">' + esc(cap(cp[4])) + '</span></th><td><div class="p2-eqn">' + eqH(e.cat[1]) + '</div>' + e.cat[2] + '</td></tr>' +
        '<tr><th>Anode (+): oxidation<br><span class="tk-bad" style="font-size:16px;color:#d33f49">' + esc(c.act ? (c.an[0] === 'Cu' ? 'Copper dissolves' : 'Silver dissolves') : cap(ap[4]) + (e.mix ? ' (with some chlorine)' : '')) + '</span></th><td><div class="p2-eqn">' + eqH(c.an[1]) + (e.co2 ? '<br>' + eqH('C(s) + O2(g) → CO2(g)') : '') + '</div>' + c.an[2] + '</td></tr>' +
        '<tr><th>Left behind</th><td>' + lines + '</td></tr>' + (e.ph && !c.act ? '<tr><th>pH and colour</th><td>' + e.ph + '</td></tr>' : '') + '</tbody></table>' +
        '<p class="tk-note">Remember “PANIC” (Positive Anode, Negative Is Cathode) and “OIL RIG”. Cations move to the cathode, anions to the anode. ' + (e.k === 'a' ? 'Concentration matters most at the anode (chloride); E° values are for standard conditions, and real cells also depend on overpotential, which is why Cl₂ and Zn appear when E° alone predicts otherwise.' : 'Molten (not aqueous) electrolysis is needed for reactive metals, because in water the water would be reduced instead.') + '</p>');
      far();
    }
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function far() {
      var c = cur(), e = c.e, I = +$('#elI').value, t = +$('#elT').value * +$('#elTu').value;
      if (!(I > 0 && t > 0)) { B.out('elF', B.err('Enter a positive current and time.')); return; }
      var Q = I * t, ne = Q / F, rows = [], prods = [[e.cat[0], 'cathode', 0], [c.an[0], 'anode', c.act ? 1 : 0]];
      prods.forEach(function (p) {
        var d = PR[p[0]], n = ne / d[1], M = B.molarMass(B.parseFormula(d[0]).counts), gas = d[2] && !(e.k === 'm' && (p[0] === 'Br2' || p[0] === 'I2'));
        rows.push('<tr><th>' + chem(d[0]) + ' at the ' + p[1] + (p[2] ? ' (lost)' : '') + '</th><td>n = ' + sig(ne, 4) + ' ÷ ' + d[1] + ' = <b>' + sig(n, 3) + ' mol</b><br>mass = n × M = ' + sig(n, 3) + ' × ' + M.toFixed(2) + ' = <b>' + sig(n * M, 3) + ' g</b>' + (gas ? '<br>volume at RTP = n × 24.0 = <b>' + sig(n * VM * 1000, 3) + ' cm³</b> (' + sig(n * VM, 3) + ' dm³)' : '') + '</td></tr>');
      });
      B.out('elF', '<ol class="tk-steps"><li>Charge: Q = I × t = ' + sig(I, 4) + ' A × ' + sig(t, 5) + ' s = <b>' + sig(Q, 4) + ' C</b></li><li>Moles of electrons: n(e⁻) = Q ÷ F = ' + sig(Q, 4) + ' ÷ 96 485 = <b>' + sig(ne, 4) + ' mol</b></li><li>Divide by the electrons needed per formula unit (from each half-equation), then use the molar mass or molar volume.</li></ol>' +
        '<table class="tk-t p2-st"><tbody>' + rows.join('') + '</tbody></table><p class="tk-note">F = 96 485 C mol⁻¹. Gas volumes use 24.0 dm³ mol⁻¹ at room temperature and pressure (RTP) and assume no gas dissolves' + (e.mix ? '; the anode gas is treated as pure oxygen, although it really contains some chlorine' : '') + (e.co2 ? '; in the real cell the oxygen burns the anodes to CO₂' : '') + (e.cat[0] === 'Zn' ? '; real zinc yields are below 100% because some hydrogen forms' : '') + (e.k === 'm' ? '. For a molten cell, a gas volume is what the gas would occupy once cooled to RTP; bromine and iodine are given as masses because they are not gases at RTP' : '') + '.</p>');
    }
    fillS(); draw();
  });

  // ================= 4. Entropy and ΔG explorer =================
  // ΔH° / kJ mol⁻¹ and ΔS° / J K⁻¹ mol⁻¹ at 298 K, calculated from NBS / Atkins tables of ΔfH° and S°.
  var GX = [
    { n: 'CaCO₃(s) → CaO(s) + CO₂(g)', dH: 178.3, dS: 160.6, note: 'Thermal decomposition of limestone. Lime kilns run at about 900–1000 °C, above the crossover, so the CO₂ keeps leaving.' },
    { n: 'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)', dH: 25.7, dS: 108.7, note: 'Dissolving ammonium nitrate is endothermic (cold packs), yet it happens at room temperature because the entropy increase wins.' },
    { n: 'N₂(g) + 3H₂(g) → 2NH₃(g)', dH: -92.2, dS: -198.7, note: 'The Haber process. Feasible only below the crossover temperature, but at low temperature it is far too slow, so about 700 K is used with an iron catalyst (a compromise).' },
    { n: '2Mg(s) + O₂(g) → 2MgO(s)', dH: -1203.4, dS: -216.7, note: 'Burning magnesium. ΔS is negative (a gas is used up), but ΔH is so negative that ΔG stays negative up to very high temperatures.' },
    { n: 'H₂O(l) → H₂O(g)', dH: 44.0, dS: 118.8, note: 'Boiling. The crossover is an estimate of the boiling point. The real value is 373 K; using 298 K data gives a slightly low answer because ΔH and ΔS change with temperature.' },
    { n: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', dH: -218.7, dS: -20.9, note: 'Zinc displacing copper (the Daniell cell reaction). ΔG°(298 K) ≈ −212 kJ mol⁻¹, matching −nFE° = −2 × 96 485 × 1.10 J mol⁻¹.' },
    { n: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)', dH: -890.3, dS: -243.0, note: 'Burning methane. Feasible at room temperature, but it needs a spark to start: a high activation energy.' },
    { n: 'N₂O₄(g) → 2NO₂(g)', dH: 57.2, dS: 175.9, note: 'Colourless N₂O₄ splits into brown NO₂ on warming. Near the crossover both are present in similar amounts (K ≈ 1).' },
    { n: '2H₂O₂(l) → 2H₂O(l) + O₂(g)', dH: -196.0, dS: 125.7, note: 'Exothermic and entropy increases, so feasible at every temperature. It is still slow without a catalyst such as MnO₂: feasible doesn’t mean fast.' },
    { n: '3O₂(g) → 2O₃(g)', dH: 285.4, dS: -137.5, note: 'Endothermic and entropy decreases, so never feasible on its own. Ozone is made using energy from UV light or electric discharges.' },
    { n: 'CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)', dH: 299.3, dS: 752.8, note: 'Dehydrating blue copper sulfate to the white anhydrous solid on heating.' },
    { n: 'Fe₂O₃(s) + 3C(s) → 2Fe(s) + 3CO(g)', dH: 492.7, dS: 543.2, note: 'Reducing iron ore with carbon: only feasible at high temperature, which is why a blast furnace is so hot.' }];
  function cross(dH, dS) { return dS !== 0 ? dH * 1000 / dS : Infinity; }
  B.def('gibbs', function (root) {
    css();
    root.innerHTML = '<div class="tk-tabs" id="gbT"><button data-g="x" class="on">Explore</button><button data-g="q">Quiz</button></div><div id="gbB"></div>';
    $('#gbT').onclick = function (e) { var b = e.target.closest('[data-g]'); if (!b) return; $$('#gbT button').forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.g === 'x' ? explore() : quiz(); };
    explore();
    function explore() {
      var box = $('#gbB');
      box.innerHTML = '<div class="tk-row">' + B.sel('gbX', 'Reaction', GX.map(function (g, i) { return [i, g.n]; }).concat([['c', 'Your own values']]), 0) + '</div>' +
        '<div class="tk-row">' + B.field('gbH', 'ΔH', '178.3', { unit: 'kJ mol⁻¹' }) + B.field('gbS', 'ΔS', '160.6', { unit: 'J K⁻¹ mol⁻¹' }) + '</div>' +
        '<div class="tk-row"><label class="tk-f" style="flex:3 1 260px"><span>Temperature: <b id="gbTv"></b></span><input type="range" id="gbTr" min="0" max="2000" step="1" value="298"></label>' + B.field('gbTn', 'T', '298', { unit: 'K' }) + '</div>' +
        '<div id="gbO"></div><canvas class="tk-plot" id="gbP" style="height:300px"></canvas><div class="p2-g4" id="gb4"></div><p class="tk-note" id="gbN"></p>';
      $('#gbX').addEventListener('change', function () { var v = this.value; if (v !== 'c') { $('#gbH').value = GX[+v].dH; $('#gbS').value = GX[+v].dS; } calc(); });
      ['gbH', 'gbS'].forEach(function (id) { $('#' + id).addEventListener('input', function () { $('#gbX').value = 'c'; calc(); }); });
      $('#gbTr').addEventListener('input', function () { $('#gbTn').value = this.value; calc(); });
      $('#gbTn').addEventListener('input', function () { var t = +this.value; if (t >= 0 && t <= 2000) $('#gbTr').value = t; calc(); });
      B.onResize = calc;
      calc();
    }
    function calc() {
      var dH = num($('#gbH').value), dS = num($('#gbS').value), T = +$('#gbTn').value, xi = $('#gbX').value, ex = xi === 'c' ? null : GX[+xi];
      $('#gbTv').textContent = isFinite(T) ? T + ' K (' + Math.round(T - 273.15) + ' °C)' : '—';
      if (!isFinite(dH) || !isFinite(dS)) { B.out('gbO', B.err('Enter ΔH in kJ mol⁻¹ and ΔS in J K⁻¹ mol⁻¹.')); return; }
      if (!(T >= 0)) { B.out('gbO', B.err('Temperature must be in kelvin, 0 or more.')); return; }
      var dG = dH - T * dS / 1000, Tc = cross(dH, dS), feas = dG < 0, eq = Math.abs(dG) < 0.05;
      var tcTxt = dS === 0 ? 'ΔS = 0, so ΔG = ΔH at every temperature.' : Tc <= 0 ? (dH < 0 ? 'ΔH is negative and ΔS positive, so ΔG is negative at every temperature: always feasible.' : 'ΔH is positive and ΔS negative, so ΔG is positive at every temperature: never feasible.') :
        'ΔG = 0 when T = ΔH ÷ ΔS = ' + sg(dH) + ' × 1000 ÷ ' + sg(dS) + ' = <b>' + Math.round(Tc) + ' K</b> (' + Math.round(Tc - 273.15) + ' °C). ' + (dH > 0 ? 'Feasible <b>above</b> this temperature.' : 'Feasible <b>below</b> this temperature.') + (Tc > 2000 ? ' (off the right of the graph)' : '');
      B.out('gbO', '<div class="tk-big"><span>ΔG at ' + T + ' K</span> <b>' + sg(dG) + ' kJ mol⁻¹</b> <span>' + (eq ? 'at the crossover: ΔG = 0, equilibrium' : feas ? 'feasible (ΔG < 0)' : 'not feasible (ΔG > 0)') + '</span></div>' +
        '<ol class="tk-steps"><li>Convert ΔS to kJ: ' + sg(dS) + ' J K⁻¹ mol⁻¹ ÷ 1000 = ' + (dS / 1000 >= 0 ? '+' : '−') + Math.abs(dS / 1000).toFixed(4) + ' kJ K⁻¹ mol⁻¹</li><li>ΔG = ΔH − TΔS = ' + sg(dH) + ' − ' + T + ' × (' + (dS / 1000 >= 0 ? '+' : '−') + Math.abs(dS / 1000).toFixed(4) + ') = <b>' + sg(dG) + ' kJ mol⁻¹</b></li></ol><p>' + tcTxt + '</p>');
      // plot
      var pts = [], ys = [];
      for (var i = 0; i <= 200; i++) { var t = 2000 * i / 200, g = dH - t * dS / 1000; pts.push([t, g]); ys.push(g); }
      var y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max(0, Math.max.apply(null, ys)), pad = Math.max(10, (y1 - y0) * 0.08); y0 -= pad; y1 += pad;
      B.plotXY($('#gbP'), [{ pts: [[0, 0], [2000, 0]], col: 'rgba(18,26,36,.35)', w: 1 }, { pts: pts, col: '#121a24' }], { x0: 0, x1: 2000, y0: y0, y1: y1, xstep: wide(root) ? 200 : 500, xlab: 'T / K', ylab: 'ΔG / kJ mol⁻¹',
        bands: [{ lo: y0, hi: 0, col: 'rgba(47,191,113,.13)', label: 'feasible: ΔG < 0', text: '#1f8a5b' }],
        vlines: Tc > 0 && Tc <= 2000 ? [{ x: Tc, label: 'ΔG = 0 at ' + Math.round(Tc) + ' K', col: '#1f5fd1' }] : [],
        dots: [{ x: T, y: dG, col: feas ? '#1f8a5b' : '#d33f49', label: T + ' K' }] });
      var on = dH < 0 && dS >= 0 ? 0 : dH < 0 ? 1 : dS > 0 ? 2 : 3;
      B.out('gb4', [['ΔH −, ΔS +', 'Always feasible: both terms make ΔG negative.'], ['ΔH −, ΔS −', 'Feasible at low temperature, below T = ΔH ÷ ΔS.'], ['ΔH +, ΔS +', 'Feasible at high temperature, above T = ΔH ÷ ΔS.'], ['ΔH +, ΔS −', 'Never feasible: both terms make ΔG positive.']].map(function (c, i) { return '<div' + (i === on ? ' class="on"' : '') + '><b>' + c[0] + '</b>' + c[1] + '</div>'; }).join(''));
      B.out('gbN', (ex ? ex.note + ' ' : '') + 'Simplification: ΔH and ΔS are taken as constant (their 298 K values) at every temperature, so the line is straight; really they change a little, and a lot if anything melts or boils. ΔG < 0 means a reaction is thermodynamically feasible, not that it is fast: the rate depends on the activation energy (kinetics).');
    }
    function quiz() {
      var box = $('#gbB'), sc = { n: 0, ok: 0 }, g;
      B.onResize = null;
      function gen() {
        var kind = Math.random() < 0.55 ? 'T' : 'G', ex, dH, dS, name;
        if (Math.random() < 0.5) { ex = pick(GX.filter(function (x) { var t = cross(x.dH, x.dS); return kind === 'G' || (t > 0 && t < 4000); })); dH = ex.dH; dS = ex.dS; name = ex.n; }
        else { var sH = pick([1, -1]), sS = kind === 'T' ? sH : pick([1, -1]); dH = sH * Math.round(20 + Math.random() * 280); dS = sS * Math.round(40 + Math.random() * 360); name = 'a reaction'; }
        var q = { kind: kind, dH: dH, dS: dS, name: name };
        if (kind === 'T') { q.ans = cross(dH, dS); q.tol = Math.max(2, Math.abs(q.ans) * 0.005); q.unit = 'K'; q.dir = dH > 0 ? 'above' : 'below'; }
        else { var C = Math.random() < 0.4; q.Tk = C ? Math.round(100 + Math.random() * 900) + 273 : Math.round(250 + Math.random() * 1200); q.TC = C; q.ans = dH - q.Tk * dS / 1000; q.tol = Math.max(0.5, Math.abs(q.ans) * 0.005); q.unit = 'kJ mol⁻¹'; }
        return q;
      }
      function show() {
        g = gen(); var ans = false;
        var data = 'ΔH = ' + sg(g.dH) + ' kJ mol⁻¹, ΔS = ' + sg(g.dS) + ' J K⁻¹ mol⁻¹';
        g.prompt = g.kind === 'T' ? 'For ' + g.name + ' (' + data + '), ' + (g.dH > 0 ? 'above' : 'below') + ' what temperature is it feasible?' : 'For ' + g.name + ' (' + data + '), calculate ΔG at ' + (g.TC ? (g.Tk - 273) + ' °C' : g.Tk + ' K') + '.';
        box.innerHTML = '<div class="p2-head"><span class="tk-tag">' + (g.kind === 'T' ? 'Crossover temperature' : 'ΔG at a temperature') + '</span><span class="tk-note">' + sc.ok + ' right out of ' + sc.n + '</span></div><p class="p2-q">For <b>' + esc(g.name) + '</b>: ΔH = <b>' + sg(g.dH) + ' kJ mol⁻¹</b>, ΔS = <b>' + sg(g.dS) + ' J K⁻¹ mol⁻¹</b>.<br>' +
          (g.kind === 'T' ? 'At what temperature does it become feasible? (It is feasible ' + (g.dH > 0 ? 'above' : 'below') + ' this temperature.) Give your answer in K.' : 'Calculate ΔG at <b>' + (g.TC ? (g.Tk - 273) + ' °C' : g.Tk + ' K') + '</b>, in kJ mol⁻¹.') + '</p>' +
          '<div class="p2-ans">' + B.field('gqA', 'Your answer', '', { unit: g.unit, type: 'text', ph: g.kind === 'T' ? 'e.g. 1110' : 'e.g. −35.2' }) + '<button class="tk-btn pri" id="gqC">Check</button></div><div id="gqF"></div>';
        var inp = $('#gqA'); inp.setAttribute('inputmode', 'text');
        function check() {
          if (ans) return; var v = num(inp.value); if (!isFinite(v)) { B.out('gqF', B.err('Type a number.')); return; }
          ans = true; inp.disabled = true; $('#gqC').disabled = true; sc.n++;
          var ok = Math.abs(v - g.ans) <= g.tol, mis = '', type = 'other', near = function (a) { return isFinite(a) && Math.abs(v - a) <= Math.max(g.tol * 1.5, Math.abs(a) * 0.01) && Math.abs(a - g.ans) > g.tol * 2; };
          if (ok) sc.ok++;
          else if (g.kind === 'T') {
            if (near(g.ans / 1000)) { mis = 'Out by a factor of 1000: you divided kJ by J. Convert ΔS to kJ K⁻¹ mol⁻¹ first (÷ 1000), or ΔH to J mol⁻¹ (× 1000), so the units match.'; type = 'units'; }
            else if (near(g.ans * 1000)) { mis = 'Out by a factor of 1000 the other way: ΔH is in kJ and ΔS in J, so T = ΔH × 1000 ÷ ΔS.'; type = 'units'; }
            else if (near(g.ans - 273) || near(g.ans - 273.15)) { mis = 'That is the answer in °C. The question asks for kelvin: add 273.'; type = 'temp'; }
            else if (near(-g.ans)) { mis = 'Right size, wrong sign. Temperatures in kelvin are never negative: ΔH and ΔS have the same sign here, so T = ΔH ÷ ΔS is positive.'; type = 'sign'; }
            else if (near(g.dS / g.dH) || near(g.dS / (g.dH * 1000))) { mis = 'The fraction is upside down: at the crossover ΔH = TΔS, so T = ΔH ÷ ΔS.'; type = 'reciprocal'; }
          } else {
            var Tc = g.Tk - 273;
            if (near(g.dH - g.Tk * g.dS)) { mis = 'You forgot to convert ΔS from J to kJ: TΔS = ' + g.Tk + ' × ' + sg(g.dS) + ' J = ' + sg(g.Tk * g.dS / 1000) + ' kJ. Divide ΔS by 1000 before using it.'; type = 'units'; }
            else if (g.TC && (near(g.dH - Tc * g.dS / 1000) || near(g.dH - Tc * g.dS))) { mis = 'You used the temperature in °C. ΔG = ΔH − TΔS needs T in kelvin: ' + Tc + ' °C = ' + g.Tk + ' K.'; type = 'temp'; }
            else if (near(g.dH + g.Tk * g.dS / 1000)) { mis = 'You added TΔS instead of subtracting it: ΔG = ΔH <b>−</b> TΔS. Watch the signs when ΔS is negative.'; type = 'sign'; }
            else if (near(-g.ans)) { mis = 'Right size, wrong sign. Put ΔH and ΔS in with their signs, in brackets: ΔG = (' + sg(g.dH) + ') − ' + g.Tk + ' × (' + sk(g.dS / 1000) + ').'; type = 'sign'; }
            else if (near(g.dH * 1000 - g.Tk * g.dS)) { mis = 'You worked in J mol⁻¹ (that’s fine) but the answer is asked for in kJ mol⁻¹: divide by 1000.'; type = 'units'; }
          }
          var fmtA = g.kind === 'T' ? Math.round(g.ans) + ' K' : sg(Math.round(g.ans * 10) / 10) + ' kJ mol⁻¹', sl = '';
          if (!ok) sl = B.slip(g.prompt, g.kind === 'T' ? String(Math.round(g.ans)) + ' K' : f1(g.ans) + ' kJ mol⁻¹', inp.value + ' ' + g.unit, { tool: 'gibbs', type: type, msg: mis ? mis.replace(/<[^>]+>/g, '') : 'Use ΔG = ΔH − TΔS with T in kelvin and ΔS in kJ K⁻¹ mol⁻¹.' });
          var steps = g.kind === 'T' ? ['At the crossover ΔG = 0, so ΔH = TΔS and T = ΔH ÷ ΔS.', 'Make the units match: ΔS = ' + sg(g.dS) + ' J K⁻¹ mol⁻¹ = ' + sk(g.dS / 1000) + ' kJ K⁻¹ mol⁻¹.', 'T = ' + sg(g.dH) + ' ÷ ' + sk(g.dS / 1000) + ' = <b>' + Math.round(g.ans) + ' K</b> (' + Math.round(g.ans - 273) + ' °C). Because ΔH is ' + (g.dH > 0 ? 'positive, the reaction is feasible above' : 'negative, the reaction is feasible below') + ' this temperature.']
            : [(g.TC ? 'Convert to kelvin: ' + (g.Tk - 273) + ' + 273 = ' + g.Tk + ' K. ' : '') + 'Convert ΔS to kJ: ' + sg(g.dS) + ' ÷ 1000 = ' + sk(g.dS / 1000) + ' kJ K⁻¹ mol⁻¹.', 'ΔG = ΔH − TΔS = ' + sg(g.dH) + ' − ' + g.Tk + ' × (' + sk(g.dS / 1000) + ')', '= <b>' + fmtA + '</b>: ' + (g.ans < 0 ? 'negative, so feasible at this temperature.' : 'positive, so not feasible at this temperature.')];
          B.out('gqF', (ok ? '<p class="tk-good">Right: ' + fmtA + '.</p>' : '<p class="tk-bad">Not quite: the answer is ' + fmtA + '.</p>' + (mis ? '<div class="tk-mis"><b>What probably went wrong:</b> ' + mis + '</div>' : sl)) +
            '<ol class="tk-steps">' + steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><div class="p2-btns"><button class="tk-btn pri" id="gqN">Next question</button></div>');
          $('#gqN').onclick = show; $('#gqN').focus({ preventScroll: true });
        }
        $('#gqC').onclick = check; inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      }
      show();
    }
  });
})();
