/* Bondline toolkit v45: physical chemistry tools. Equilibrium sandbox, cell builder, initial rates lab, energy cycles. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig, fml = B.chem;
  var R = 8.314;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // =============== Equilibrium sandbox ===============
  // Each system: species [formula, coefficient (negative = reactant), phase g/aq/l, colour], ΔH in kJ/mol, K at T0.
  // K values are chosen so the mixture sits in a visible range; ΔH values are real. Solvent water is left out of K.
  var EQ = [
    { id: 'haber', name: 'Haber process: N₂ + 3H₂ ⇌ 2NH₃', dH: -92, T0: 700, K: 0.30, sp: [['N2', -1, 'g'], ['H2', -3, 'g'], ['NH3', 2, 'g']], c0: [1, 3, 0], note: 'Ammonia. Four moles of gas become two.' },
    { id: 'n2o4', name: 'N₂O₄ ⇌ 2NO₂ (colourless ⇌ brown)', dH: 57, T0: 330, K: 0.10, sp: [['N2O4', -1, 'g'], ['NO2', 2, 'g', '#b5541b']], c0: [1, 0], colour: 1, note: 'The brown colour shows how much NO₂ there is.' },
    { id: 'hi', name: 'H₂ + I₂ ⇌ 2HI', dH: -9.4, T0: 700, K: 50, sp: [['H2', -1, 'g'], ['I2', -1, 'g', '#7a2e8c'], ['HI', 2, 'g']], c0: [1, 1, 0], colour: 1, note: 'Two moles of gas on each side, so pressure has no effect.' },
    { id: 'so3', name: 'Contact process: 2SO₂ + O₂ ⇌ 2SO₃', dH: -197, T0: 700, K: 4, sp: [['SO2', -2, 'g'], ['O2', -1, 'g'], ['SO3', 2, 'g']], c0: [2, 1, 0], note: 'Three moles of gas become two.' },
    { id: 'cocl', name: '[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O (pink ⇌ blue)', dH: 50, T0: 298, K: 0.6, sp: [['[Co(H2O)6]2+', -1, 'aq', '#e98fb0'], ['Cl-', -4, 'aq'], ['[CoCl4]2-', 1, 'aq', '#2a5bd7']], c0: [0.4, 1.2, 0], colour: 2, note: 'Water is the solvent, so it is left out of K. Heating turns it blue.' },
    { id: 'fescn', name: 'Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺ (pale yellow ⇌ blood red)', dH: -6, T0: 298, K: 8, sp: [['Fe3+', -1, 'aq', '#d9c36a'], ['SCN-', -1, 'aq'], ['[FeSCN]2+', 1, 'aq', '#9b1111']], c0: [0.5, 0.5, 0], colour: 2, note: 'The red colour shows how much complex has formed.' },
    { id: 'ester', name: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', dH: -2, T0: 298, K: 4, sp: [['CH3COOH', -1, 'l'], ['C2H5OH', -1, 'l'], ['CH3COOC2H5', 1, 'l'], ['H2O', 1, 'l']], c0: [1, 1, 0, 0], note: 'Esterification. Every species is in K, including the water.' }
  ];
  function eqSolve(S, c, K) { // find extent x so that Q = K
    var lo = -Infinity, hi = Infinity;
    S.sp.forEach(function (s, i) { var n = s[1]; if (n < 0) hi = Math.min(hi, c[i] / -n); else lo = Math.max(lo, -c[i] / n); });
    if (!isFinite(lo)) lo = 0; if (!isFinite(hi)) hi = 0;
    var lnK = Math.log(K);
    function f(x) { var q = 0; S.sp.forEach(function (s, i) { var v = Math.max(1e-14, c[i] + s[1] * x); q += s[1] * Math.log(v); }); return q - lnK; }
    var a = lo + 1e-12, b = hi - 1e-12;
    for (var k = 0; k < 200; k++) { var m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; }
    var x = (a + b) / 2;
    return S.sp.map(function (s, i) { return Math.max(0, c[i] + s[1] * x); });
  }
  function eqQ(S, c) { var q = 1; S.sp.forEach(function (s, i) { q *= Math.pow(Math.max(1e-14, c[i]), s[1]); }); return q; }
  B.def('lechatelier', function (root) {
    var st = { S: EQ[0], c: [], target: [], from: [], t0: 0, tau: 2.5, T: 0, V: 1, cat: false, hist: [], time: 0, raf: 0, log: [] };
    root.innerHTML = '<div class="tk-row">' + B.sel('lcSys', 'Reaction', EQ.map(function (e, i) { return [i, e.name]; }), 0) + '</div><p class="tk-note" id="lcNote"></p>' +
      '<div class="tk-split"><div><div class="tk-box" id="lcCtl"></div></div><div><div id="lcSw"></div><canvas class="tk-plot" id="lcPlot" style="height:260px"></canvas><div id="lcBars"></div></div></div>' +
      '<h3>What just happened</h3><div id="lcLog" class="tk-box"><p class="tk-note">Change something on the left. The graph shows the concentrations moving to the new equilibrium.</p></div>';
    function K() { var S = st.S; return S.K * Math.exp(-S.dH * 1000 / R * (1 / st.T - 1 / S.T0)); }
    function gasDn() { var d = 0; st.S.sp.forEach(function (s) { if (s[2] === 'g') d += s[1]; }); return d; }
    function setup() {
      var S = st.S = EQ[+$('#lcSys').value]; st.T = S.T0; st.V = 1; st.cat = false; st.hist = []; st.time = 0;
      st.c = eqSolve(S, S.c0.slice(), S.K); st.from = st.c.slice(); st.target = st.c.slice(); st.t0 = 0;
      $('#lcNote').textContent = S.note + ' ΔH = ' + (S.dH > 0 ? '+' : '−') + Math.abs(S.dH) + ' kJ mol⁻¹ (' + (S.dH > 0 ? 'endothermic' : 'exothermic') + ' in the forward direction).';
      var gas = S.sp.some(function (s) { return s[2] === 'g'; });
      $('#lcCtl').innerHTML = '<b>Add or remove</b><div class="tk-chips" style="margin:6px 0 12px">' + S.sp.filter(function (s) { return !(s[0] === 'H2O' && S.id === 'cocl'); }).map(function (s) { var i = S.sp.indexOf(s); return '<button data-add="' + i + '">+ ' + fml(s[0]) + '</button><button data-rem="' + i + '">− ' + fml(s[0]) + '</button>'; }).join('') + (S.id === 'cocl' ? '<button data-water="1">+ water</button>' : '') + '</div>' +
        '<label class="tk-f"><span>Temperature: <b id="lcTv">' + st.T + ' K</b></span><input type="range" id="lcT" min="' + (S.T0 - 150) + '" max="' + (S.T0 + 150) + '" step="10" value="' + st.T + '"></label>' +
        (gas ? '<label class="tk-f" style="margin-top:10px"><span>Pressure (by changing the volume): <b id="lcPv">1.0×</b></span><input type="range" id="lcP" min="0.5" max="3" step="0.25" value="1"></label>' : '') +
        '<div class="tk-chips" style="margin-top:12px"><button data-cat="1">Add a catalyst</button>' + (gas ? '<button data-inert="1">Add argon (same volume)</button>' : '') + '<button data-reset="1">Start again</button></div>';
      st.log = []; $('#lcLog').innerHTML = '<p class="tk-note">Change something on the left. The graph shows the concentrations moving to the new equilibrium.</p>';
      loop();
    }
    function move(newC, msg) {
      var now = cur(); st.from = newC.slice(); st.target = eqSolve(st.S, newC, K()); st.t0 = st.time;
      var q = eqQ(st.S, newC), k = K(), dir = Math.abs(Math.log(q / k)) < 0.01 ? 0 : q < k ? 1 : -1;
      var shift = dir === 0 ? '<b>No shift.</b> Q still equals K.' : dir > 0 ? '<b>Shifts right →</b> Q < K, so the forward reaction speeds up until Q = K again.' : '<b>Shifts left ←</b> Q > K, so the reverse reaction wins until Q = K again.';
      st.log.unshift('<p>' + msg + ' ' + shift + ' <span class="tk-note">(Q = ' + sig(q, 3) + ', K = ' + sig(k, 3) + ')</span></p>');
      st.log = st.log.slice(0, 5); $('#lcLog').innerHTML = st.log.join(''); void now;
    }
    function cur() { var f = 1 - Math.exp(-(st.time - st.t0) / (st.cat ? st.tau / 4 : st.tau) * Math.exp((st.T - st.S.T0) / 120)); return st.target.map(function (t, i) { return st.from[i] + (t - st.from[i]) * f; }); }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var c = cur(), S = st.S;
      if (b.dataset.add != null) { var i = +b.dataset.add; c[i] += Math.max(0.3, 0.5 * Math.max.apply(null, c)); move(c, 'You added ' + fml(S.sp[i][0]) + '. The system shifts to use some of it up.'); }
      else if (b.dataset.rem != null) { var j = +b.dataset.rem; c[j] *= 0.4; move(c, 'You removed most of the ' + fml(S.sp[j][0]) + '. The system shifts to make some back.'); }
      else if (b.dataset.water) { c = c.map(function (x) { return x * 0.6; }); move(c, 'You added water. Every ion is diluted, and the side with more dissolved particles (left: 1 + 4) is favoured.'); }
      else if (b.dataset.cat) { if (st.cat) return; st.cat = true; b.disabled = true; st.from = c; st.t0 = st.time; st.log.unshift('<p>You added a catalyst. <b>No shift.</b> Forward and reverse reactions speed up equally, so equilibrium is reached faster but K and the amounts stay the same.</p>'); $('#lcLog').innerHTML = st.log.join(''); }
      else if (b.dataset.inert) { st.log.unshift('<p>You added argon without changing the volume. <b>No shift.</b> The total pressure rises, but each gas’s concentration (and partial pressure) is unchanged, so Q still equals K.</p>'); $('#lcLog').innerHTML = st.log.join(''); }
      else if (b.dataset.reset) setup();
    });
    root.addEventListener('input', function (e) {
      if (e.target.id === 'lcSys') return setup();
      var c = cur(), S = st.S;
      if (e.target.id === 'lcT') { var T = +e.target.value, up = T > st.T; st.T = T; $('#lcTv').textContent = T + ' K'; clearTimeout(st.tt); st.tt = setTimeout(function () { move(cur(), 'You ' + (up ? 'raised' : 'lowered') + ' the temperature to ' + T + ' K. K itself changes: ' + (S.dH > 0 ? (up ? 'the forward reaction is endothermic, so K goes up.' : 'the forward reaction is endothermic, so K goes down.') : (up ? 'the forward reaction is exothermic, so K goes down.' : 'the forward reaction is exothermic, so K goes up.'))); }, 250); }
      if (e.target.id === 'lcP') { var P = +e.target.value, f = P / st.V; st.V = P; $('#lcPv').textContent = P.toFixed(2).replace(/0$/, '') + '×'; c = c.map(function (x, i) { return S.sp[i][2] === 'g' ? x * f : x; }); var dn = gasDn(); clearTimeout(st.pt); st.pt = setTimeout(function () { move(c, 'You ' + (f > 1 ? 'squeezed the gas (higher pressure)' : 'let the gas expand (lower pressure)') + '. ' + (dn === 0 ? 'Both sides have the same number of moles of gas.' : 'The side with fewer moles of gas is the ' + (dn < 0 ? 'right' : 'left') + '.')); }, 250); }
    });
    function loop() {
      cancelAnimationFrame(st.raf); var last = performance.now();
      (function fr(now) {
        st.time += Math.min(0.1, (now - last) / 1000); last = now;
        var c = cur(); st.hist.push([st.time, c]); while (st.hist.length && st.hist[0][0] < st.time - 30) st.hist.shift();
        if (!document.getElementById('lcPlot')) return;
        draw(c); st.raf = requestAnimationFrame(fr);
      })(last);
    }
    var COLS = ['#1f5fd1', '#d33f49', '#1f8a5b', '#b0730a'];
    function draw(c) {
      var S = st.S, cv = $('#lcPlot'); if (!cv) return;
      var ymax = Math.max(0.5, Math.max.apply(null, st.hist.map(function (h) { return Math.max.apply(null, h[1]); }))) * 1.1;
      B.plotXY(cv, S.sp.map(function (s, i) { return { col: COLS[i], pts: st.hist.map(function (h) { return [h[0], h[1][i]]; }) }; }), { x0: Math.max(0, st.time - 30), x1: Math.max(30, st.time), y0: 0, y1: ymax, xlab: 'time / s', ylab: 'concentration', legend: S.sp.map(function (s, i) { return { col: COLS[i], label: s[0].replace(/(\d)/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) }; }) });
      $('#lcBars').innerHTML = '<table class="tk-t"><tbody>' + S.sp.map(function (s, i) { return '<tr><th>' + fml(s[0]) + '</th><td><span class="tk-bar" style="--w:' + Math.min(100, 100 * c[i] / ymax) + '%"></span>' + sig(c[i], 3) + ' mol dm⁻³</td></tr>'; }).join('') + '<tr><th>K at ' + st.T + ' K</th><td>' + sig(K(), 3) + '</td></tr></tbody></table>';
      if (S.colour) { var sw = colourOf(S, c); $('#lcSw').innerHTML = '<div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><div style="width:54px;height:72px;border-radius:0 0 22px 22px;border:2px solid #9aa7b6;border-top:0;background:' + sw + '"></div><span class="tk-note">What the mixture looks like</span></div>'; } else $('#lcSw').innerHTML = '';
    }
    function colourOf(S, c) {
      if (S.id === 'cocl') { var f = c[2] / (c[0] + c[2] + 1e-9); return mix('#f2a7c3', '#2a5bd7', f); }
      var i = S.sp.findIndex(function (s) { return s[3] && s[0] !== 'Fe3+'; }), base = S.sp[i][3], a = Math.min(1, c[i] / (S.id === 'fescn' ? 0.5 : 1.2));
      return mix(S.id === 'fescn' ? '#f3ecc8' : '#f6f8fb', base, a);
    }
    function mix(a, b, f) { f = Math.max(0, Math.min(1, f)); var p = function (h) { return [1, 3, 5].map(function (k) { return parseInt(h.substr(k, 2), 16); }); }, A = p(a), Bc = p(b); return 'rgb(' + A.map(function (v, k) { return Math.round(v + (Bc[k] - v) * f); }).join(',') + ')'; }
    B.cleanup = function () { cancelAnimationFrame(st.raf); };
    setup();
  });

  // =============== Cell builder ===============
  // [label, oxidised form, reduced form, electrons, E°/V, electrode, colour of solution]
  var HC = [
    ['Mg²⁺ | Mg', 'Mg2+', 'Mg', 2, -2.37, 'Mg', '#eef2f7'], ['Al³⁺ | Al', 'Al3+', 'Al', 3, -1.66, 'Al', '#eef2f7'], ['Zn²⁺ | Zn', 'Zn2+', 'Zn', 2, -0.76, 'Zn', '#eef2f7'],
    ['Fe²⁺ | Fe', 'Fe2+', 'Fe', 2, -0.44, 'Fe', '#d9ead3'], ['Ni²⁺ | Ni', 'Ni2+', 'Ni', 2, -0.25, 'Ni', '#bfe3c6'], ['Pb²⁺ | Pb', 'Pb2+', 'Pb', 2, -0.13, 'Pb', '#eef2f7'],
    ['H⁺ | H₂ | Pt', '2H+', 'H2', 2, 0.00, 'Pt', '#eef2f7'], ['Cu²⁺ | Cu', 'Cu2+', 'Cu', 2, 0.34, 'Cu', '#9cc4f0'], ['Fe³⁺, Fe²⁺ | Pt', 'Fe3+', 'Fe2+', 1, 0.77, 'Pt', '#e6d58f'],
    ['Ag⁺ | Ag', 'Ag+', 'Ag', 1, 0.80, 'Ag', '#eef2f7'], ['Br₂, Br⁻ | Pt', 'Br2', '2Br-', 2, 1.09, 'Pt', '#e0a35a'], ['Cl₂, Cl⁻ | Pt', 'Cl2', '2Cl-', 2, 1.36, 'Pt', '#e4f0b8'],
    ['MnO₄⁻, H⁺, Mn²⁺ | Pt', 'MnO4- + 8H+', 'Mn2+ + 4H2O', 5, 1.51, 'Pt', '#9c3fa6']
  ];
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function halfTxt(h, red) { var e = h[3] + 'e⁻'; return red ? fml2(h[1]) + ' + ' + e + ' → ' + fml2(h[2]) : fml2(h[2]) + ' → ' + fml2(h[1]) + ' + ' + e; }
  function fml2(s) { return s.split(' + ').map(function (p) { var m = /^(\d*)(.*)$/.exec(p); return (m[1] || '') + fml(m[2]); }).join(' + '); }
  function times(s, n) { if (n === 1) return fml2(s); return s.split(' + ').map(function (p) { var m = /^(\d*)(.*)$/.exec(p), k = (+m[1] || 1) * n; return k + fml(m[2]); }).join(' + '); }
  B.def('cellbuilder', function (root) {
    var opts = HC.map(function (h, i) { return [i, h[0] + ' (E° ' + (h[4] >= 0 ? '+' : '−') + Math.abs(h[4]).toFixed(2) + ' V)']; });
    root.innerHTML = '<div class="tk-row">' + B.sel('cbL', 'Left half-cell', opts, 2) + B.sel('cbR', 'Right half-cell', opts, 7) + '</div>' +
      '<div class="tk-row">' + B.field('cbcL', 'Left concentration', '1.0', { unit: 'mol dm⁻³' }) + B.field('cbcR', 'Right concentration', '1.0', { unit: 'mol dm⁻³' }) +
      '<label class="tk-f" style="flex:0 0 auto"><span>Salt bridge</span><select id="cbSB"><option value="1">In place</option><option value="0">Removed</option></select></label></div>' +
      '<div id="cbSvg"></div><div id="cbOut"></div><style>@keyframes cbflow{to{stroke-dashoffset:-24}}@keyframes cbflowR{to{stroke-dashoffset:24}}.cb-e{stroke-dasharray:3 9;stroke-linecap:round}</style>';
    B.live(root, function () {
      var L = HC[+$('#cbL').value], Rr = HC[+$('#cbR').value], cL = +$('#cbcL').value, cR = +$('#cbcR').value, sb = $('#cbSB').value === '1';
      if (!(cL > 0 && cR > 0)) { B.out('cbOut', B.err('Concentrations must be positive.')); return; }
      // Nernst (simplified: activity of the ion changes, others standard; for the redox couples only the oxidised form is varied)
      function E(h, c) { var n = h[3], ox = /^\d*([A-Z])/.test(h[1]) ? c : c; var Q = 1 / ox; if (h[1] === 'Br2' || h[1] === 'Cl2') Q = c * c; return h[4] - 0.05916 / n * Math.log10(Q); }
      var EL = E(L, cL), ER = E(Rr, cR), same = L === Rr && cL === cR;
      var cath = ER >= EL ? 'R' : 'L', Ec = Math.abs(ER - EL), Kh = cath === 'R' ? Rr : L, An = cath === 'R' ? L : Rr;
      var n = An[3] * Kh[3] / gcd(An[3], Kh[3]), mA = n / An[3], mK = n / Kh[3];
      var overall = times(An[2], mA) + ' + ' + times(Kh[1], mK) + ' → ' + times(An[1], mA) + ' + ' + times(Kh[2], mK);
      var Eo = Math.abs(Rr[4] - L[4]), dG = -n * 96485 * Ec / 1000;
      // SVG
      var dir = cath === 'R' ? 1 : -1, flow = sb && !same && Ec > 0.0005;
      function beaker(x, h, lab, c, isCath) {
        return '<rect x="' + x + '" y="120" width="170" height="130" rx="10" fill="' + h[6] + '" fill-opacity=".75" stroke="#7d8a99" stroke-width="2"/>' +
          '<rect x="' + (x + 70) + '" y="70" width="30" height="150" rx="3" fill="' + (h[5] === 'Pt' ? '#cfd6de' : h[5] === 'Cu' ? '#c87533' : h[5] === 'Ag' ? '#e3e6ea' : h[5] === 'Zn' ? '#a9b4c0' : h[5] === 'Mg' ? '#d7dbe0' : '#9aa3ad') + '" stroke="#5a6878"/>' +
          '<text x="' + (x + 106) + '" y="88" font-size="14" font-weight="700">' + h[5] + '</text>' +
          '<text x="' + (x + 85) + '" y="272" text-anchor="middle" font-size="13">' + esc(lab) + ', ' + sig(c, 2) + ' M</text>' +
          (flow ? '<text x="' + (x + 85) + '" y="292" text-anchor="middle" font-size="13" font-weight="700" fill="' + (isCath ? '#1f5fd1' : '#d33f49') + '">' + (isCath ? 'Cathode (+): reduction' : 'Anode (−): oxidation') + '</text>' : '');
      }
      var svg = '<svg class="tk-svg" viewBox="0 0 560 305" role="img" aria-label="Electrochemical cell diagram">' +
        beaker(30, L, L[0], cL, cath === 'L') + beaker(360, Rr, Rr[0], cR, cath === 'R') +
        '<path d="M115 70 V30 H445 V70" fill="none" stroke="#3a4655" stroke-width="3"/>' +
        '<circle cx="280" cy="30" r="22" fill="#fff" stroke="#3a4655" stroke-width="2.5"/><text x="280" y="35" text-anchor="middle" font-size="12.5" font-weight="700">' + (sb && !same ? Ec.toFixed(2) : '0.00') + ' V</text>' +
        (flow ? '<path class="cb-e" d="' + (dir > 0 ? 'M115 66 V30 H258 M302 30 H445 V66' : 'M445 66 V30 H302 M258 30 H115 V66') + '" fill="none" stroke="#f0a500" stroke-width="5" style="animation:cbflow .6s linear infinite"/><text x="' + (dir > 0 ? 180 : 380) + '" y="22" text-anchor="middle" font-size="12" fill="#b07800" font-weight="700">e⁻ ' + (dir > 0 ? '→' : '←') + '</text>' : '') +
        (sb ? '<path d="M170 140 V100 H390 V140" fill="none" stroke="#e8dcc2" stroke-width="16" stroke-linecap="round"/><text x="280" y="96" text-anchor="middle" font-size="11.5" fill="#7a6a45">salt bridge (KNO₃)</text>' +
          (flow ? '<text x="280" y="122" text-anchor="middle" font-size="11" fill="#5a6878">K⁺ → cathode side · NO₃⁻ → anode side</text>' : '') : '<text x="280" y="110" text-anchor="middle" font-size="12" fill="#c62828">No salt bridge: the circuit is broken</text>') +
        '</svg>';
      B.out('cbSvg', svg);
      if (same) { B.out('cbOut', '<p class="tk-note">Both half-cells are identical, so there is no potential difference. Change one of them, or make the concentrations different to build a concentration cell.</p>'); return; }
      B.out('cbOut', (sb ? '' : '<p class="tk-err">With the salt bridge removed no current flows and the voltmeter reads 0 V: ions can’t move to balance the charge.</p>') +
        '<div class="tk-big"><span>E<sub>cell</sub></span> <b>' + Ec.toFixed(2) + ' V</b> <span>(E°<sub>cell</sub> = ' + Eo.toFixed(2) + ' V)</span></div>' +
        '<table class="tk-t"><tbody><tr><th>Anode (oxidation, − terminal)</th><td>' + halfTxt(An, false) + '</td></tr><tr><th>Cathode (reduction, + terminal)</th><td>' + halfTxt(Kh, true) + '</td></tr>' +
        '<tr><th>Overall (' + n + ' e⁻ transferred)</th><td>' + overall + '</td></tr><tr><th>ΔG = −nFE</th><td>' + sig(dG, 3) + ' kJ mol⁻¹ (feasible)</td></tr></tbody></table>' +
        '<p class="tk-note">The half-cell with the more positive E is reduced. Electrons leave the anode, travel through the wire to the cathode, and the salt bridge lets ions move to keep both solutions neutral. Concentrations change E through the Nernst equation, E = E° − (0.0592/n) log Q.</p>');
    });
  });

  // =============== Initial rates lab ===============
  var RL = [
    { r: '2NO + O₂ → 2NO₂', a: 'NO', b: 'O₂', o: [2, 1], k: 7.1e3 },
    { r: 'CH₃COCH₃ + I₂ → CH₃COCH₂I + HI (acid catalysed)', a: 'CH₃COCH₃', b: 'I₂', o: [1, 0], k: 2.7e-5 },
    { r: '(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻', a: '(CH₃)₃CBr', b: 'OH⁻', o: [1, 0], k: 1.0e-2 },
    { r: 'CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻', a: 'CH₃CH₂Br', b: 'OH⁻', o: [1, 1], k: 1.7e-3 },
    { r: 'H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O', a: 'H₂O₂', b: 'I⁻', o: [1, 1], k: 2.3e-2 },
    { r: '2NO + 2H₂ → N₂ + 2H₂O', a: 'NO', b: 'H₂', o: [2, 1], k: 3.8e2 },
    { r: 'BrO₃⁻ + 5Br⁻ + 6H⁺ → 3Br₂ + 3H₂O (at fixed [H⁺])', a: 'BrO₃⁻', b: 'Br⁻', o: [1, 1], k: 0.75 },
    { r: 'A + B → products (mystery)', a: 'A', b: 'B', o: [0, 2], k: 0.45 },
    { r: 'S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂', a: 'S₂O₈²⁻', b: 'I⁻', o: [1, 1], k: 1.1e-2 }
  ];
  function kUnits(n) { return n === 0 ? 'mol dm⁻³ s⁻¹' : n === 1 ? 's⁻¹' : 'dm' + B.sup(3 * (n - 1)) + ' mol' + B.sup(-(n - 1)) + ' s⁻¹'; }
  B.def('ratelab', function (root) {
    var st = {};
    function fresh() {
      st.x = pick(RL); st.runs = []; st.done = false;
      root.innerHTML = '<p><b>Reaction:</b> ' + st.x.r + '</p><p class="tk-note">The rate law is hidden. Choose starting concentrations, measure the initial rate, and work out the order with respect to each reactant. Measurements carry about ±2% random error, like a real experiment.</p>' +
        '<div class="tk-row">' + B.field('rlA', '[' + st.x.a + ']₀', '0.010', { unit: 'mol dm⁻³' }) + B.field('rlB', '[' + st.x.b + ']₀', '0.010', { unit: 'mol dm⁻³' }) + '<span><button class="tk-btn pri" id="rlRun">Measure initial rate</button></span></div>' +
        '<table class="tk-t"><thead><tr><th>Run</th><th>[' + esc(st.x.a) + '] / mol dm⁻³</th><th>[' + esc(st.x.b) + '] / mol dm⁻³</th><th>Initial rate / mol dm⁻³ s⁻¹</th></tr></thead><tbody id="rlT"><tr><td colspan="4" class="tk-note">No runs yet. Tip: change one concentration at a time.</td></tr></tbody></table>' +
        '<h3>Your answer</h3><div class="tk-row">' + B.sel('rlOa', 'Order in ' + esc(st.x.a), [[0, '0'], [1, '1'], [2, '2']], 1) + B.sel('rlOb', 'Order in ' + esc(st.x.b), [[0, '0'], [1, '1'], [2, '2']], 1) + B.field('rlK', 'Rate constant k', '', { ph: 'e.g. 0.012' }) + '<span><button class="tk-btn pri" id="rlChk">Check</button></span></div><div id="rlOut"></div><p><button class="tk-btn" id="rlNew">New reaction</button></p>';
      $('#rlRun').onclick = run; $('#rlChk').onclick = check; $('#rlNew').onclick = fresh;
    }
    function run() {
      var a = +$('#rlA').value, b = +$('#rlB').value;
      if (!(a > 0 && b > 0) || a > 5 || b > 5) { B.out('rlOut', B.err('Use concentrations between 0 and 5 mol dm⁻³.')); return; }
      if (st.runs.length >= 10) { B.out('rlOut', B.err('That’s 10 runs, the most for one reaction. Use what you have, or start a new reaction.')); return; }
      var rate = st.x.k * Math.pow(a, st.x.o[0]) * Math.pow(b, st.x.o[1]) * (1 + (Math.random() - 0.5) * 0.04);
      st.runs.push([a, b, rate]); B.out('rlOut', '');
      $('#rlT').innerHTML = st.runs.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td>' + sig(r[0], 3) + '</td><td>' + sig(r[1], 3) + '</td><td>' + sig(r[2], 3) + '</td></tr>'; }).join('');
    }
    function check() {
      var oa = +$('#rlOa').value, ob = +$('#rlOb').value, k = +$('#rlK').value, x = st.x, n = x.o[0] + x.o[1];
      var okO = oa === x.o[0] && ob === x.o[1], okK = k > 0 && Math.abs(k - x.k) / x.k < 0.1;
      var steps = '<ol class="tk-steps"><li>Find two runs where only [' + esc(x.a) + '] changes. If doubling it doubles the rate, the order is 1; if the rate goes up 4×, it is 2; if the rate doesn’t change, it is 0.</li><li>Do the same for [' + esc(x.b) + '].</li><li>Put any run into rate = k[' + esc(x.a) + ']<sup>m</sup>[' + esc(x.b) + ']<sup>n</sup> and rearrange for k. Averaging several runs reduces the error.</li></ol>';
      B.out('rlOut', '<div class="tk-box">' + (okO ? '<p class="tk-good">Orders correct.</p>' : '<p class="tk-bad">Not quite: the rate law is rate = k[' + esc(x.a) + ']' + B.sup(x.o[0]) + '[' + esc(x.b) + ']' + B.sup(x.o[1]) + '.</p>') +
        (k > 0 ? (okK ? '<p class="tk-good">k is within 10%.</p>' : '<p class="tk-bad">k should be about ' + sig(x.k, 2) + ' ' + kUnits(n) + '.</p>') : '<p class="tk-note">The true k is ' + sig(x.k, 2) + ' ' + kUnits(n) + ' (overall order ' + n + ').</p>') +
        (st.runs.length < 3 ? '<p class="tk-note">You used ' + st.runs.length + ' run' + (st.runs.length === 1 ? '' : 's') + '. You need at least three to find two orders properly.</p>' : '') + steps + '</div>');
    }
    fresh();
  });

  // =============== Energy cycles ===============
  // Born–Haber data in kJ mol⁻¹ (standard textbook values). at = atomisation, ie = ionisation energies, ea = electron affinities (per atom of non-metal), x = non-metal atoms per formula
  var BH = [
    { f: 'NaCl', m: 'Na', nm: 'Cl', x: 1, q: 1, fH: -411, atM: 107, ie: [496], atX: 122, ea: [-349], nmS: '½Cl₂(g)' },
    { f: 'KCl', m: 'K', nm: 'Cl', x: 1, q: 1, fH: -437, atM: 89, ie: [419], atX: 122, ea: [-349], nmS: '½Cl₂(g)' },
    { f: 'KBr', m: 'K', nm: 'Br', x: 1, q: 1, fH: -394, atM: 89, ie: [419], atX: 112, ea: [-325], nmS: '½Br₂(l)' },
    { f: 'NaF', m: 'Na', nm: 'F', x: 1, q: 1, fH: -574, atM: 107, ie: [496], atX: 79, ea: [-328], nmS: '½F₂(g)' },
    { f: 'LiF', m: 'Li', nm: 'F', x: 1, q: 1, fH: -616, atM: 159, ie: [520], atX: 79, ea: [-328], nmS: '½F₂(g)' },
    { f: 'MgCl2', m: 'Mg', nm: 'Cl', x: 2, q: 2, fH: -641, atM: 148, ie: [738, 1451], atX: 122, ea: [-349], nmS: 'Cl₂(g)' },
    { f: 'CaCl2', m: 'Ca', nm: 'Cl', x: 2, q: 2, fH: -796, atM: 178, ie: [590, 1145], atX: 122, ea: [-349], nmS: 'Cl₂(g)' },
    { f: 'MgO', m: 'Mg', nm: 'O', x: 1, q: 2, fH: -602, atM: 148, ie: [738, 1451], atX: 249, ea: [-141, 798], nmS: '½O₂(g)' },
    { f: 'CaO', m: 'Ca', nm: 'O', x: 1, q: 2, fH: -635, atM: 178, ie: [590, 1145], atX: 249, ea: [-141, 798], nmS: '½O₂(g)' }
  ];
  function bhSteps(d) {
    var S = [], q = d.q, ion = function (el, ch) { return el + (ch === 1 ? '⁺' : ch === -1 ? '⁻' : B.sup(Math.abs(ch)) + (ch > 0 ? '⁺' : '⁻')); };
    var xs = d.x > 1 ? d.x : '';
    S.push(['Atomisation of ' + d.m, d.atM, d.m + '(g) + ' + d.nmS]);
    d.ie.forEach(function (v, i) { S.push([['First', 'Second'][i] + ' ionisation energy of ' + d.m, v, ion(d.m, i + 1) + '(g) + ' + (i + 1) + 'e⁻ + ' + d.nmS]); });
    S.push(['Atomisation of ' + d.nm + (d.x > 1 ? ' (×' + d.x + ')' : ''), d.atX * d.x, ion(d.m, q) + '(g) + ' + q + 'e⁻ + ' + xs + d.nm + '(g)']);
    var anion = d.q / d.x;
    S.push(['First electron affinity of ' + d.nm + (d.x > 1 ? ' (×' + d.x + ')' : ''), d.ea[0] * d.x, ion(d.m, q) + '(g) + ' + (anion > 1 ? (anion - 1) + 'e⁻ + ' : '') + xs + ion(d.nm, -1) + '(g)']);
    if (anion > 1) S.push(['Second electron affinity of ' + d.nm, d.ea[1], ion(d.m, q) + '(g) + ' + ion(d.nm, -2) + '(g)']);
    return S;
  }
  // ΔfH° / kJ mol⁻¹ at 298 K (CRC / NIST values)
  var DFH = { 'CO2': -393.5, 'H2O': -285.8, 'H2O(g)': -241.8, 'CO': -110.5, 'CH4': -74.8, 'C2H6': -84.7, 'C3H8': -103.8, 'C4H10': -125.6, 'C2H4': 52.4, 'C2H2': 226.7, 'C6H6': 49.0, 'CH3OH': -238.7, 'C2H5OH': -277.7, 'C2H6O': -277.7, 'CH4O': -238.7,
    'NH3': -46.1, 'NO': 90.3, 'NO2': 33.2, 'N2O4': 9.2, 'SO2': -296.8, 'SO3': -395.7, 'H2S': -20.6, 'HCl': -92.3, 'HF': -271.1, 'NaCl': -411.2, 'NaOH': -425.6, 'CaCO3': -1206.9, 'CaO': -635.1, 'MgO': -601.7, 'Fe2O3': -824.2, 'Fe3O4': -1118.4,
    'Al2O3': -1675.7, 'H2O2': -187.8, 'C6H12O6': -1273.3, 'CH3COOH': -484.5, 'C2H4O2': -484.5, 'N2H4': 50.6, 'CuO': -157.3, 'ZnO': -350.5, 'KCl': -436.7, 'Ca(OH)2': -985.2, 'CaH2O2': -985.2, 'MgCO3': -1095.8, 'NH4Cl': -314.4, 'H4ClN': -314.4, 'NH4NO3': -365.6, 'H4N2O3': -365.6, 'PCl3': -319.7, 'PCl5': -443.5, 'C8H18': -250.1, 'C12H22O11': -2226.1, 'HNO3': -174.1, 'H2SO4': -814.0, 'KNO3': -494.6, 'Na2CO3': -1130.7, 'NaHCO3': -950.8 };
  var ELEM = { H2: 1, O2: 1, N2: 1, C: 1, Fe: 1, Al: 1, Mg: 1, Ca: 1, Na: 1, K: 1, Cl2: 1, Br2: 1, I2: 1, F2: 1, S: 1, S8: 1, Cu: 1, Zn: 1, P: 1, P4: 1 };
  B.def('cycles', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button data-cy="bh" class="on">Born–Haber cycle</button><button data-cy="hess">Hess’s law</button></div><div id="cyB"></div>';
    root.querySelector('.tk-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-cy]'); if (!b) return; $$('.tk-tabs button', root).forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.cy === 'bh' ? bh() : hess(); });
    bh();
    function bh() {
      var box = $('#cyB');
      box.innerHTML = '<div class="tk-row">' + B.sel('bhC', 'Compound', BH.map(function (d, i) { return [i, d.f.replace(/2/, '₂')]; }), 0) + B.sel('bhM', 'Mode', [['show', 'Show the whole cycle'], ['quiz', 'Quiz: find the missing value']], 'show') + '<span><button class="tk-btn" id="bhNew">New quiz</button></span></div><div id="bhSvg"></div><div id="bhOut"></div>';
      var hide = -1;
      function draw() {
        var d = BH[+$('#bhC').value], quiz = $('#bhM').value === 'quiz', S = bhSteps(d), LE = d.fH - S.reduce(function (s, x) { return s + x[1]; }, 0);
        var all = S.concat([['Lattice formation enthalpy', LE, d.f.replace(/2/, '₂') + '(s)']]);
        if (quiz && (hide < 0 || hide >= all.length)) hide = Math.floor(Math.random() * all.length);
        if (!quiz) hide = -1;
        var y = 0, levels = [[0, d.m + '(s) + ' + d.nmS]]; S.forEach(function (s) { y += s[1]; levels.push([y, s[2]]); });
        var top = Math.max.apply(null, levels.map(function (l) { return l[0]; })), bot = d.fH, H = 420, W = 640, sc = (H - 60) / (top - bot), Y = function (v) { return 30 + (top - v) * sc; };
        var svg = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Born–Haber cycle">';
        levels.forEach(function (l, i) { var x0 = 150 + (i % 2) * 30; svg += '<line x1="' + x0 + '" x2="' + (x0 + 300) + '" y1="' + Y(l[0]) + '" y2="' + Y(l[0]) + '" stroke="#121a24" stroke-width="2"/><text x="' + (x0 + 305) + '" y="' + (Y(l[0]) + 4) + '" font-size="12">' + esc(l[1]) + '</text>'; });
        svg += '<line x1="150" x2="450" y1="' + Y(d.fH) + '" y2="' + Y(d.fH) + '" stroke="#121a24" stroke-width="2"/><text x="455" y="' + (Y(d.fH) + 4) + '" font-size="12" font-weight="700">' + d.f.replace(/2/, '₂') + '(s)</text>';
        function arrow(x, a, b, lab, val, i) { var up = b > a, col = up ? '#d33f49' : '#1f5fd1', txt = i === hide ? '?' : (val > 0 ? '+' : '−') + Math.abs(Math.round(val)); return '<line x1="' + x + '" x2="' + x + '" y1="' + Y(a) + '" y2="' + (Y(b) + (up ? 6 : -6)) + '" stroke="' + col + '" stroke-width="2.4"/><path d="M' + (x - 5) + ' ' + (Y(b) + (up ? 8 : -8)) + ' L' + x + ' ' + Y(b) + ' L' + (x + 5) + ' ' + (Y(b) + (up ? 8 : -8)) + '" fill="' + col + '"/><text x="' + (x - 6) + '" y="' + ((Y(a) + Y(b)) / 2 + 4) + '" text-anchor="end" font-size="11.5" fill="' + col + '" font-weight="700">' + txt + '</text><title>' + esc(lab) + '</title>'; }
        var ya = 0; S.forEach(function (s, i) { svg += arrow(200 + i * 40, ya, ya + s[1], s[0], s[1], i); ya += s[1]; });
        svg += arrow(200 + S.length * 40 + 30, ya, d.fH, 'Lattice', LE, S.length);
        svg += '<line x1="110" x2="110" y1="' + Y(0) + '" y2="' + (Y(d.fH) - 6) + '" stroke="#1f8a5b" stroke-width="2.4"/><path d="M105 ' + (Y(d.fH) - 8) + ' L110 ' + Y(d.fH) + ' L115 ' + (Y(d.fH) - 8) + '" fill="#1f8a5b"/><text x="100" y="' + ((Y(0) + Y(d.fH)) / 2) + '" text-anchor="end" font-size="11.5" fill="#1f8a5b" font-weight="700">ΔfH</text><text x="100" y="' + ((Y(0) + Y(d.fH)) / 2 + 14) + '" text-anchor="end" font-size="11.5" fill="#1f8a5b" font-weight="700">' + d.fH + '</text></svg>';
        B.out('bhSvg', svg);
        var rows = all.map(function (s, i) { return '<tr><th>' + esc(s[0]) + '</th><td>' + (i === hide ? '<b>?</b>' : (s[1] > 0 ? '+' : '−') + Math.abs(Math.round(s[1])) + ' kJ mol⁻¹') + '</td></tr>'; }).join('') + '<tr><th>Enthalpy of formation</th><td>' + d.fH + ' kJ mol⁻¹</td></tr>';
        B.out('bhOut', '<table class="tk-t"><tbody>' + rows + '</tbody></table>' + (quiz ? '<div class="tk-row">' + B.field('bhAns', 'Missing value: ' + esc(all[hide][0]), '', { unit: 'kJ mol⁻¹' }) + '<span><button class="tk-btn pri" id="bhChk">Check</button></span></div><div id="bhFb"></div>' :
          '<p class="tk-note">Going round the cycle: ΔfH = (sum of every step from the elements to the gaseous ions) + lattice formation enthalpy, so lattice enthalpy = ' + d.fH + ' − (' + S.map(function (s) { return Math.round(s[1]); }).join(' + ').replace(/\+ -/g, '− ') + ') = <b>' + Math.round(LE) + ' kJ mol⁻¹</b>. Red arrows go up (endothermic), blue arrows go down (exothermic).</p>'));
        if (quiz) $('#bhChk').onclick = function () { var a = +$('#bhAns').value, t = all[hide][1]; B.out('bhFb', Math.abs(a - t) <= 3 ? '<p class="tk-good">Right: ' + Math.round(t) + ' kJ mol⁻¹.</p>' : '<p class="tk-bad">Not quite. It’s ' + Math.round(t) + ' kJ mol⁻¹.</p><div class="tk-mis">' + (Math.abs(a + t) <= 3 ? 'You have the size right but the sign wrong. Check whether the arrow goes up (endothermic, +) or down (exothermic, −).' : 'Add up every arrow going the long way round, and set that equal to the direct route (ΔfH). Remember to multiply by 2 where there are two atoms or two electrons.') + '</div>'); };
      }
      box.addEventListener('change', function (e) { if (e.target.id === 'bhC' || e.target.id === 'bhM') { hide = -1; draw(); } });
      $('#bhNew').onclick = function () { $('#bhM').value = 'quiz'; $('#bhC').value = Math.floor(Math.random() * BH.length); hide = -1; draw(); };
      draw();
    }
    function hess() {
      var box = $('#cyB');
      box.innerHTML = '<p class="tk-note">Type any reaction (it doesn’t need to be balanced). Bondline balances it, looks up each standard enthalpy of formation, and draws the Hess cycle through the elements. Water is taken as a liquid; write H2O(g) for steam.</p>' +
        '<div class="tk-row">' + B.field('hsEq', 'Reaction', 'C3H8 + O2 = CO2 + H2O', { type: 'text' }) + '</div><div class="tk-chips">' + ['CH4 + O2 = CO2 + H2O', 'C2H4 + H2 = C2H6', 'Fe2O3 + Al = Al2O3 + Fe', 'NH3 + O2 = NO + H2O(g)', 'CaCO3 = CaO + CO2', 'C6H12O6 + O2 = CO2 + H2O', 'N2 + H2 = NH3', 'SO2 + O2 = SO3'].map(function (q) { return '<button data-q="' + q + '">' + q + '</button>'; }).join('') + '</div><div id="hsOut"></div>';
      box.querySelector('.tk-chips').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) { $('#hsEq').value = b.dataset.q; $('#hsEq').dispatchEvent(new Event('input')); } });
      B.live(box, function () {
        var raw = $('#hsEq').value, gas = {}, txt = raw.replace(/H2O\(g\)/g, function () { gas.w = 1; return 'H2O'; }).replace(/\((s|l|aq|g)\)/g, '');
        var r; try { r = B.balance(txt); } catch (e) { B.out('hsOut', B.err(e.message)); return; }
        var sp = r.reac.concat(r.prod), miss = [], val = function (s) { var k = s.replace(/\s/g, ''); if (ELEM[k]) return 0; if (k === 'H2O' && gas.w) return DFH['H2O(g)']; var c = B.parseFormula(k), alt = Object.keys(DFH).filter(function (f) { try { var p = B.parseFormula(f.replace('(g)', '')); return JSON.stringify(sortObj(p.counts)) === JSON.stringify(sortObj(c.counts)); } catch (x) { return false; } })[0]; if (DFH[k] != null) return DFH[k]; if (alt) return DFH[alt]; if (Object.keys(c.counts).length === 1) return 0; miss.push(s); return null; };
        var vals = sp.map(val);
        if (miss.length) { B.out('hsOut', B.err('No enthalpy of formation stored for ' + miss.join(', ') + '. Try a common substance.')); return; }
        var nr = r.reac.length, sumR = 0, sumP = 0, termsR = [], termsP = [];
        sp.forEach(function (s, i) { var c = r.coef[i], t = c * vals[i]; if (i < nr) { sumR += t; termsR.push(c + ' × (' + vals[i] + ')'); } else { sumP += t; termsP.push(c + ' × (' + vals[i] + ')'); } });
        var dH = sumP - sumR, side = function (a, off) { return a.map(function (s, i) { var c = r.coef[i + off]; return (c > 1 ? c : '') + fml(s.replace(/\s/g, '')); }).join(' + '); };
        var L = side(r.reac, 0), Rr = side(r.prod, nr);
        var svg = '<svg class="tk-svg" viewBox="0 0 620 250" role="img" aria-label="Hess cycle"><text x="110" y="40" text-anchor="middle" font-size="15" font-weight="700">reactants</text><text x="510" y="40" text-anchor="middle" font-size="15" font-weight="700">products</text>' +
          '<line x1="180" y1="36" x2="430" y2="36" stroke="#121a24" stroke-width="2.4"/><path d="M424 31 L434 36 L424 41" fill="#121a24"/><text x="305" y="26" text-anchor="middle" font-size="13" font-weight="700">ΔrH = ' + (dH > 0 ? '+' : '−') + Math.abs(dH).toFixed(1) + '</text>' +
          '<text x="310" y="220" text-anchor="middle" font-size="15" font-weight="700">elements in their standard states</text>' +
          '<line x1="250" y1="200" x2="125" y2="56" stroke="#1f5fd1" stroke-width="2.2"/><path d="M127 66 L122 52 L134 59" fill="#1f5fd1"/><text x="150" y="140" text-anchor="end" font-size="12.5" fill="#1f5fd1">ΣΔfH(reactants)</text><text x="150" y="156" text-anchor="end" font-size="12.5" fill="#1f5fd1">= ' + sumR.toFixed(1) + '</text>' +
          '<line x1="370" y1="200" x2="495" y2="56" stroke="#d33f49" stroke-width="2.2"/><path d="M485 59 L498 52 L493 66" fill="#d33f49"/><text x="470" y="140" font-size="12.5" fill="#d33f49">ΣΔfH(products)</text><text x="470" y="156" font-size="12.5" fill="#d33f49">= ' + sumP.toFixed(1) + '</text></svg>';
        B.out('hsOut', '<div class="tk-eq">' + L + '<span class="ar">→</span>' + Rr + '</div>' + svg +
          '<p>ΔrH = ΣΔfH(products) − ΣΔfH(reactants) = [' + termsP.join(' + ') + '] − [' + termsR.join(' + ') + ']</p><div class="tk-big"><span>ΔrH</span> <b>' + (dH > 0 ? '+' : '−') + Math.abs(dH).toFixed(1) + ' kJ mol⁻¹</b></div>' +
          '<p class="tk-note">Elements in their standard states have ΔfH = 0. Going reactants → elements → products must give the same total as the direct route: that’s Hess’s law. Values are standard enthalpies of formation at 298 K.</p>');
      });
    }
    function sortObj(o) { var r = {}; Object.keys(o).sort().forEach(function (k) { r[k] = o[k]; }); return r; }
  });
})();
