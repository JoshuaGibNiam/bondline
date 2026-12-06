/* Bondline toolkit v46: analytical chemistry 2. Mass spectra of elements (isotopes, Ar, Cl₂/Br₂ patterns) and a chromatography game
   (TLC/paper Rf values and gas chromatography).
   Isotopic abundances: IUPAC/CIAAW "Isotopic compositions of the elements" (representative values); isotope masses: AME2016
   (Wang et al., Chinese Physics C 41, 030003); data-book Ar values: IUPAC standard atomic weights (abridged, as in A Level data books).
   Boiling points: CRC Handbook of Chemistry and Physics. Rf values and retention times are illustrative, not measured. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig, chem = B.chem;
  // Own explanation first; the shared slip box (which also logs the mistake) only when it adds something different.
  function slipBox(prompt, right, given, o) { var h = B.slip(prompt, right, given, o), plain = function (x) { return String(x || '').replace(/<[^>]+>/g, ''); }; var mine = o.msg ? '<div class="tk-mis">' + o.msg + '</div>' : ''; return mine + (h && plain(h).indexOf(plain(o.msg)) < 0 ? h : ''); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ri(a, b) { return Math.floor(rnd(a, b + 1)); }
  function near(a, b, tol) { return isFinite(a) && isFinite(b) && Math.abs(a - b) <= tol; }
  function num(s) { var m = /-?\d*\.?\d+(?:e-?\d+)?/i.exec(String(s).replace(',', '.')); return m ? parseFloat(m[0]) : NaN; }
  function css() {
    if (document.getElementById('tk-anal2-css')) return;
    var st = document.createElement('style'); st.id = 'tk-anal2-css';
    st.textContent = '.a2-score{font-size:13px;color:var(--mut)}.a2-svgw{max-width:760px}.a2-plate{max-width:460px;margin:0 auto}.a2-plate svg{touch-action:none;cursor:crosshair}' +
      '.a2-read{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:14px}.a2-t td,.a2-t th{white-space:nowrap}.a2-scroll{overflow-x:auto;max-width:100%}' +
      '.tk-opts button:disabled{color:var(--ink)}.tk-tabs{flex-wrap:wrap}.a2-q{font-size:17px;margin:8px 0}';
    document.head.appendChild(st);
  }
  function tabs(root, list, cur) { return '<div class="tk-tabs" role="tablist">' + list.map(function (t) { return '<button role="tab" data-t="' + t[0] + '"' + (t[0] === cur ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>'; }
  function wireTabs(root, fn) { root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; $$('.tk-tabs button', root).forEach(function (x) { x.classList.toggle('on', x === b); }); fn(b.dataset.t); }; }

  // ===================================== 1. Mass spectra of elements =====================================
  // symbol: [name, data-book Ar, [[mass number, % abundance, exact isotopic mass / u]]]
  var ISO = {
    Li: ['lithium', 6.94, [[6, 7.59, 6.015123], [7, 92.41, 7.016003]]],
    B: ['boron', 10.81, [[10, 19.9, 10.012937], [11, 80.1, 11.009305]]],
    Ne: ['neon', 20.18, [[20, 90.48, 19.992440], [21, 0.27, 20.993847], [22, 9.25, 21.991385]]],
    Mg: ['magnesium', 24.31, [[24, 78.99, 23.985042], [25, 10.00, 24.985837], [26, 11.01, 25.982593]]],
    Si: ['silicon', 28.09, [[28, 92.22, 27.976927], [29, 4.69, 28.976495], [30, 3.09, 29.973770]]],
    S: ['sulfur', 32.06, [[32, 94.99, 31.972071], [33, 0.75, 32.971459], [34, 4.25, 33.967867], [36, 0.01, 35.967081]]],
    Cl: ['chlorine', 35.45, [[35, 75.76, 34.968853], [37, 24.24, 36.965903]]],
    Cr: ['chromium', 52.00, [[50, 4.345, 49.946044], [52, 83.789, 51.940506], [53, 9.501, 52.940649], [54, 2.365, 53.938879]]],
    Fe: ['iron', 55.85, [[54, 5.845, 53.939609], [56, 91.754, 55.934936], [57, 2.119, 56.935393], [58, 0.282, 57.933274]]],
    Cu: ['copper', 63.55, [[63, 69.15, 62.929598], [65, 30.85, 64.927790]]],
    Ga: ['gallium', 69.72, [[69, 60.108, 68.925574], [71, 39.892, 70.924703]]],
    Br: ['bromine', 79.90, [[79, 50.69, 78.918338], [81, 49.31, 80.916291]]],
    Rb: ['rubidium', 85.47, [[85, 72.17, 84.911790], [87, 27.83, 86.909181]]],
    Zr: ['zirconium', 91.22, [[90, 51.45, 89.904698], [91, 11.22, 90.905640], [92, 17.15, 91.905035], [94, 17.38, 93.906311], [96, 2.80, 95.908271]]],
    Ag: ['silver', 107.87, [[107, 51.839, 106.905092], [109, 48.161, 108.904756]]],
    Pb: ['lead', 207.2, [[204, 1.4, 203.973044], [206, 24.1, 205.974466], [207, 22.1, 206.975897], [208, 52.4, 207.976653]]]
  };
  var ELS = Object.keys(ISO);
  // peaks [[m/z, value, label?]]; o: {ylab, ymax, title, labels:true, col}
  function spec(peaks, o) {
    o = o || {};
    var lo = Math.min.apply(null, peaks.map(function (p) { return p[0]; })), hi = Math.max.apply(null, peaks.map(function (p) { return p[0]; }));
    var span = Math.max(8, hi - lo + 4), x0 = Math.floor((lo + hi) / 2 - span / 2), x1 = x0 + span;
    var W = innerWidth < 600 ? 420 : 620, H = innerWidth < 600 ? 280 : 300, L = 58, R = W - 18, T = 26, Bt = H - 46, ym = o.ymax || 100;
    var px = function (m) { return L + (m - x0) / (x1 - x0) * (R - L); }, py = function (v) { return Bt - v / ym * (Bt - T); };
    var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.aria || 'Mass spectrum') + '">';
    var ystep = ym > 60 ? 20 : ym > 30 ? 10 : 5;
    for (var y = 0; y <= ym + 1e-9; y += ystep) s += '<line x1="' + L + '" x2="' + R + '" y1="' + py(y) + '" y2="' + py(y) + '" stroke="#e3e9f3"/><text x="' + (L - 6) + '" y="' + (py(y) + 4) + '" text-anchor="end" font-size="12" fill="#5a6878">' + y + '</text>';
    var xs = span > 24 ? 5 : span > 12 ? 2 : 1;
    for (var m = Math.ceil(x0 / xs) * xs; m <= x1; m += xs) s += '<line x1="' + px(m) + '" x2="' + px(m) + '" y1="' + Bt + '" y2="' + (Bt + 5) + '" stroke="#3a4655"/><text x="' + px(m) + '" y="' + (Bt + 19) + '" text-anchor="middle" font-size="12" fill="#3a4655">' + m + '</text>';
    s += '<line x1="' + L + '" x2="' + R + '" y1="' + Bt + '" y2="' + Bt + '" stroke="#3a4655" stroke-width="1.5"/><line x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + Bt + '" stroke="#3a4655" stroke-width="1.5"/>';
    s += '<text x="' + ((L + R) / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="13" fill="#3a4655">m/z</text>';
    s += '<text transform="translate(16 ' + ((T + Bt) / 2) + ') rotate(-90)" text-anchor="middle" font-size="12.5" fill="#3a4655">' + esc(o.ylab || 'Relative abundance / %') + '</text>';
    var bw = Math.max(5, Math.min(16, (R - L) / span * 0.35));
    peaks.forEach(function (p) {
      var X = px(p[0]), Y = py(Math.max(p[1], 0)), h = Bt - Y;
      s += '<rect x="' + (X - bw / 2) + '" y="' + (h < 1.5 ? Bt - 1.5 : Y) + '" width="' + bw + '" height="' + Math.max(h, 1.5) + '" fill="' + (o.col || '#1f5fd1') + '" rx="1.5"/>';
      if (o.labels !== false) s += '<text x="' + X + '" y="' + (Math.max(T - 4, Y) - 6) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#121a24">' + esc(p[2] != null ? p[2] : sig(p[1], 4)) + '</text>';
    });
    return s + '</svg>';
  }
  // species for molecular-ion patterns: [label, formula for chem(), whole-number mass of the rest, nCl, nBr]
  var HAL = [['Cl₂', 'Cl2', 0, 2, 0], ['Br₂', 'Br2', 0, 0, 2], ['HCl', 'HCl', 1, 1, 0], ['HBr', 'HBr', 1, 0, 1], ['CH₃Cl (chloromethane)', 'CH3Cl', 15, 1, 0], ['CH₂Cl₂ (dichloromethane)', 'CH2Cl2', 14, 2, 0],
    ['CH₃Br (bromomethane)', 'CH3Br', 15, 0, 1], ['CH₂Br₂ (dibromomethane)', 'CH2Br2', 14, 0, 2], ['CH₂BrCl (bromochloromethane)', 'CH2BrCl', 14, 1, 1], ['C₂H₅Cl (chloroethane)', 'C2H5Cl', 29, 1, 0], ['C₂H₅Br (bromoethane)', 'C2H5Br', 29, 0, 1], ['BrCl', 'BrCl', 0, 1, 1]];
  // Enumerate isotope combinations. approx: Cl 3/4 : 1/4, Br 1/2 : 1/2 (A Level); exact: CIAAW abundances.
  function pattern(sp) {
    var atoms = [], i; for (i = 0; i < sp[3]; i++) atoms.push('Cl'); for (i = 0; i < sp[4]; i++) atoms.push('Br');
    var combos = [[sp[2], 1, 1, []]]; // [mass, exactP, approxNumerator, isotopes]
    atoms.forEach(function (a) {
      var iso = a === 'Cl' ? [[35, 0.7576, 3], [37, 0.2424, 1]] : [[79, 0.5069, 1], [81, 0.4931, 1]], nx = [];
      combos.forEach(function (c) { iso.forEach(function (j) { nx.push([c[0] + j[0], c[1] * j[1], c[2] * j[2], c[3].concat([j[0] + a])]); }); });
      combos = nx;
    });
    var den = Math.pow(4, sp[3]) * Math.pow(2, sp[4]), by = {};
    combos.forEach(function (c) { var k = c[0]; by[k] = by[k] || { m: k, p: 0, n: 0, list: [] }; by[k].p += c[1]; by[k].n += c[2]; by[k].list.push(c); });
    var peaks = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return a.m - b.m; });
    var g = peaks.reduce(function (a, p) { return gcd(a, p.n); }, 0);
    peaks.forEach(function (p) { p.r = p.n / g; });
    return { peaks: peaks, den: den };
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function isoName(s) { var m = /^(\d+)([A-Z][a-z]?)$/.exec(s); return '<sup>' + m[1] + '</sup>' + m[2]; }
  function frac(n, d) { var g = gcd(n, d); return (n / g) + '/' + (d / g); }

  B.def('mselem', function (root, arg) {
    css();
    var st = { n: 0, ok: 0 }, mode = 'ar';
    root.innerHTML = tabs(root, [['ar', 'Spectrum and A<sub>r</sub>'], ['mol', 'Cl₂ and Br₂ patterns'], ['quiz', 'Quiz'], ['tof', 'How it works']], 'ar') + '<div id="msB"></div>';
    wireTabs(root, function (t) { mode = t; show(); });
    function show() { ({ ar: arTab, mol: molTab, quiz: quizTab, tof: tofTab })[mode](); }

    function arTab() {
      var el = ISO[arg] ? arg : (B.store('mselemEl') || 'Mg');
      $('#msB').innerHTML = '<div class="tk-row">' + B.sel('msEl', 'Element', ELS.map(function (k) { return [k, k + ' – ' + ISO[k][0]]; }), el) +
        B.sel('msY', 'Bar heights', [['pct', '% abundance (adds up to 100)'], ['rel', 'Relative intensity (tallest = 100)']], 'pct') + '</div><div id="msSp" class="a2-svgw"></div><div id="msCalc"></div>';
      B.live($('#msB'), draw);
      function draw() {
        var k = $('#msEl').value, E = ISO[k], rel = $('#msY').value === 'rel'; B.store('mselemEl', k);
        var mx = Math.max.apply(null, E[2].map(function (i) { return i[1]; }));
        var vals = E[2].map(function (i) { return [i[0], rel ? +(i[1] / mx * 100).toFixed(1) : i[1]]; });
        B.out('msSp', spec(vals, { ylab: rel ? 'Relative intensity (tallest = 100)' : 'Abundance / %', aria: 'Mass spectrum of ' + E[0] }));
        var sumA = vals.reduce(function (a, p) { return a + p[1]; }, 0), sumMA = vals.reduce(function (a, p) { return a + p[0] * p[1]; }, 0), Ar = sumMA / sumA;
        var exact = E[2].reduce(function (a, i) { return a + i[2] * i[1]; }, 0) / E[2].reduce(function (a, i) { return a + i[1]; }, 0);
        var rows = vals.map(function (p, i) { return '<tr><td><sup>' + p[0] + '</sup>' + k + '</td><td>' + p[0] + '</td><td>' + sig(p[1], 5) + '</td><td>' + p[0] + ' × ' + sig(p[1], 5) + ' = ' + sig(p[0] * p[1], 6) + '</td></tr>'; }).join('');
        B.out('msCalc', '<div class="a2-scroll"><table class="tk-t a2-t"><thead><tr><th>Isotope</th><th>m/z</th><th>' + (rel ? 'Intensity' : 'Abundance %') + '</th><th>m/z × abundance</th></tr></thead><tbody>' + rows +
          '<tr><th>Totals</th><td></td><td><b>' + sig(sumA, 6) + '</b></td><td><b>' + sig(sumMA, 7) + '</b></td></tr></tbody></table></div>' +
          '<div class="tk-eq" style="font-size:18px">A<sub>r</sub> = Σ(m/z × abundance) ÷ Σ(abundance) = ' + sig(sumMA, 7) + ' ÷ ' + sig(sumA, 6) + ' = <b>' + Ar.toFixed(2) + '</b></div>' +
          '<ol class="tk-steps"><li>Multiply each m/z by its abundance (or intensity).</li><li>Add these products up.</li><li>Divide by the <b>total</b> abundance' + (rel ? ' – here the intensities add up to ' + sig(sumA, 5) + ', not 100, so you must divide by ' + sig(sumA, 5) + '.' : ' (100 here, because the bars are percentages).') + '</li><li>Give the answer to the precision asked (usually 1 decimal place): <b>' + Ar.toFixed(1) + '</b>.</li></ol>' +
          '<p class="tk-note">This uses whole-number isotope masses, as A Level questions do. With exact isotopic masses (e.g. ' + E[2][0][0] + k + ' = ' + E[2][0][2] + ' u) the same sum gives ' + exact.toFixed(3) + ', which rounds to the data-book value A<sub>r</sub>(' + k + ') = ' + E[1] + '. ' +
          (Math.abs(Ar - E[1]) > 0.06 ? 'The whole-number answer is a little off because nuclear binding energy makes real isotope masses slightly less than whole numbers (the mass defect).' : '') + ' Abundances: IUPAC/CIAAW representative values.</p>');
      }
    }

    function molTab() {
      $('#msB').innerHTML = '<div class="tk-row">' + B.sel('msM', 'Molecule', HAL.map(function (h, i) { return [i, h[0]]; }), 0) + B.sel('msMd', 'Abundances', [['ap', 'A Level approximation (Cl 3 : 1, Br 1 : 1)'], ['ex', 'Real abundances (CIAAW)']], 'ap') + '</div><div id="msMs" class="a2-svgw"></div><div id="msMo"></div>';
      B.live($('#msB'), draw);
      function draw() {
        var sp = HAL[+$('#msM').value], ex = $('#msMd').value === 'ex', P = pattern(sp);
        var mxp = Math.max.apply(null, P.peaks.map(function (p) { return p.p; })), mxr = Math.max.apply(null, P.peaks.map(function (p) { return p.r; }));
        var vals = P.peaks.map(function (p) { var v = ex ? p.p / mxp * 100 : p.r / mxr * 100; return [p.m, v, ex ? v.toFixed(1) : String(p.r)]; });
        B.out('msMs', spec(vals, { ylab: 'Relative intensity', col: '#d33f49', aria: 'Molecular ion region of ' + sp[0] }));
        var M = P.peaks[0].m, lab = function (m) { return m === M ? 'M' : 'M+' + (m - M); };
        var parts = [], nCl = sp[3], nBr = sp[4];
        if (nCl) parts.push('P(³⁵Cl) = 3/4, P(³⁷Cl) = 1/4');
        if (nBr) parts.push('P(⁷⁹Br) = 1/2, P(⁸¹Br) = 1/2');
        var rows = P.peaks.map(function (p) {
          var ways = p.list.map(function (c) { return c[3].map(isoName).join(' + '); });
          return '<tr><td>' + p.m + ' (' + lab(p.m) + ')</td><td>' + ways.join('<br>') + '</td><td>' + frac(p.n, P.den) + '</td><td><b>' + p.r + '</b></td><td>' + (p.p / mxp * 100).toFixed(1) + '</td></tr>';
        }).join('');
        var expl = '';
        if (nCl + nBr === 2) {
          var a = nCl === 2 ? ['³⁵Cl', '³⁷Cl', '3/4', '1/4'] : nBr === 2 ? ['⁷⁹Br', '⁸¹Br', '1/2', '1/2'] : null;
          if (a) expl = '<p>Two atoms, each independently ' + a[0] + ' or ' + a[1] + ': expand (a + b)² = a² + 2ab + b² with a = ' + a[2] + ', b = ' + a[3] + '.</p><p class="tk-eq" style="font-size:17px">a² = ' + (nCl ? '9/16' : '1/4') + ' &nbsp; 2ab = 2 × ' + a[2] + ' × ' + a[3] + ' = ' + (nCl ? '6/16' : '2/4') + ' &nbsp; b² = ' + (nCl ? '1/16' : '1/4') + ' &nbsp;→&nbsp; <b>' + (nCl ? '9 : 6 : 1' : '1 : 2 : 1') + '</b></p><p class="tk-note">The middle peak is doubled because there are two ways to get it (' + a[0] + a[1] + ' and ' + a[1] + a[0] + ').</p>';
          else expl = '<p>One Cl and one Br: multiply (¾ ³⁵Cl + ¼ ³⁷Cl)(½ ⁷⁹Br + ½ ⁸¹Br). M = ³⁵Cl⁷⁹Br: 3/8; M+2 = ³⁷Cl⁷⁹Br + ³⁵Cl⁸¹Br: 1/8 + 3/8 = 4/8; M+4 = ³⁷Cl⁸¹Br: 1/8. Ratio <b>3 : 4 : 1</b>.</p>';
        } else expl = '<p>One ' + (nCl ? 'chlorine atom: M and M+2 in the ratio of the isotopes, <b>3 : 1</b> (75.8% : 24.2%).' : 'bromine atom: M and M+2 in the ratio <b>1 : 1</b> (50.7% : 49.3%).') + '</p>';
        B.out('msMo', '<p>' + parts.join('; ') + '. Each atom’s isotope is independent of the others, so multiply probabilities.</p>' + expl +
          '<div class="a2-scroll"><table class="tk-t a2-t"><thead><tr><th>m/z</th><th>Combinations</th><th>Probability</th><th>Ratio</th><th>Real (tallest = 100)</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
          '<table class="tk-t"><thead><tr><th>Halogens in the molecule</th><th>M : M+2 : M+4</th></tr></thead><tbody><tr><td>one Cl</td><td>3 : 1</td></tr><tr><td>two Cl</td><td>9 : 6 : 1</td></tr><tr><td>one Br</td><td>1 : 1</td></tr><tr><td>two Br</td><td>1 : 2 : 1</td></tr><tr><td>one Cl and one Br</td><td>3 : 4 : 1</td></tr></tbody></table>' +
          '<p class="tk-note">Only the molecular-ion region is drawn. A real spectrum of ' + esc(sp[0].split(' ')[0]) + ' also shows fragment peaks' + (sp[1] === 'Cl2' ? ', e.g. Cl⁺ at m/z 35 and 37 (3 : 1)' : sp[1] === 'Br2' ? ', e.g. Br⁺ at m/z 79 and 81 (1 : 1)' : '') + '. Masses use ¹H = 1 and ¹²C = 12; the small ¹³C (M+1) peaks are ignored here.</p>');
      }
    }

    function quizTab() {
      var q = null;
      $('#msB').innerHTML = '<div class="tk-row" style="justify-content:space-between"><div class="tk-chips" id="msQk"><button data-k="any">Mixed</button><button data-k="ar">Calculate A<sub>r</sub></button><button data-k="which">Which element?</button><button data-k="pat">Predict the peaks</button></div><div class="a2-score" id="msSc"></div></div><div id="msQ"></div>';
      var kind = 'any';
      $('#msQk').onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; next(); } };
      function score() { B.out('msSc', 'This session: ' + st.ok + ' / ' + st.n); }
      function next() {
        var k = kind === 'any' ? pick(['ar', 'ar', 'which', 'pat']) : kind; score();
        if (k === 'ar') {
          var el = pick(ELS.filter(function (x) { return x !== 'Pb' && x !== 'S'; })), E = ISO[el], fmt = pick(['pct', 'rel', 'raw']);
          var mx = Math.max.apply(null, E[2].map(function (i) { return i[1]; })), scale = fmt === 'raw' ? ri(12, 40) / mx : 100 / mx;
          var vals = E[2].map(function (i) { return [i[0], fmt === 'pct' ? +i[1].toFixed(1) : +(i[1] * scale).toFixed(1)]; }).filter(function (p) { return p[1] > 0; });
          var sA = vals.reduce(function (a, p) { return a + p[1]; }, 0), sMA = vals.reduce(function (a, p) { return a + p[0] * p[1]; }, 0);
          q = { k: 'ar', el: el, vals: vals, ans: sMA / sA, sA: sA, sMA: sMA, fmt: fmt };
          var ymax = fmt === 'raw' ? Math.ceil(Math.max.apply(null, vals.map(function (p) { return p[1]; })) / 10) * 10 : 100;
          $('#msQ').innerHTML = '<p class="a2-q">The mass spectrum of a sample of ' + E[0] + ' is shown' + (fmt === 'pct' ? ' (percentage abundances)' : fmt === 'rel' ? ' (relative intensities, tallest peak = 100)' : ' (peak heights in arbitrary units)') + '. Calculate the relative atomic mass to 1 decimal place.</p>' +
            '<div class="a2-svgw">' + spec(vals, { ymax: ymax, ylab: fmt === 'pct' ? 'Abundance / %' : 'Relative intensity', aria: 'Mass spectrum' }) + '</div><div class="tk-row">' + B.field('msA', 'A<sub>r</sub> (1 d.p.)', '', { ph: 'e.g. 24.3' }) + '<button class="tk-btn pri" id="msGo">Check</button><button class="tk-btn" id="msNx">New question</button></div><div id="msR"></div>';
        } else if (k === 'which') {
          var el2 = pick(ELS), opts = shuffle([el2].concat(shuffle(ELS.filter(function (x) { return x !== el2; }).sort(function (a, b) { return Math.abs(ISO[a][1] - ISO[el2][1]) - Math.abs(ISO[b][1] - ISO[el2][1]); }).slice(0, 5)).slice(0, 3)));
          q = { k: 'which', el: el2 };
          $('#msQ').innerHTML = '<p class="a2-q">Which element gives this mass spectrum?</p><div class="a2-svgw">' + spec(ISO[el2][2].map(function (i) { return [i[0], i[1]]; }), { ylab: 'Abundance / %' }) + '</div><div class="tk-opts" id="msO">' + opts.map(function (x) { return '<button data-v="' + x + '">' + x + ' – ' + ISO[x][0] + ' (A<sub>r</sub> ' + ISO[x][1] + ')</button>'; }).join('') + '</div><div id="msR"></div><div class="tk-row"><button class="tk-btn" id="msNx">New question</button></div>';
          $('#msO').onclick = function (e) {
            var b = e.target.closest('[data-v]'); if (!b || q.done) return; q.done = true; var ok = b.dataset.v === el2; st.n++; if (ok) st.ok++; score();
            $$('#msO button').forEach(function (x) { x.disabled = true; if (x.dataset.v === el2) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
            var E = ISO[el2], Ar = E[2].reduce(function (a, i) { return a + i[0] * i[1]; }, 0) / 100;
            B.out('msR', '<div class="tk-box"><p class="' + (ok ? 'tk-good">Right.' : 'tk-bad">Not quite.') + '</p><p>Weighted mean: ' + E[2].map(function (i) { return i[0] + ' × ' + i[1]; }).join(' + ') + ', ÷ 100 = <b>' + Ar.toFixed(2) + '</b>, closest to ' + E[0] + ' (' + E[1] + '). Also check the isotopes: ' + E[0] + ' has ' + E[2].length + ' stable isotope' + (E[2].length > 1 ? 's' : '') + ' at m/z ' + E[2].map(function (i) { return i[0]; }).join(', ') + '.</p>' +
              (ok ? '' : '<div class="tk-mis">Don’t just look at the tallest peak: A<sub>r</sub> is the weighted mean of all the peaks, so it lies between them, nearer the big ones. ' + ISO[b.dataset.v][0] + ' would need A<sub>r</sub> ≈ ' + ISO[b.dataset.v][1] + '.</div>') + '</div>');
          };
        } else {
          var sp = pick(HAL), P = pattern(sp), M0 = P.peaks[0].m, right = P.peaks.map(function (p) { return p.r; }).join(' : ');
          var cands = ['3 : 1', '1 : 1', '9 : 6 : 1', '1 : 2 : 1', '3 : 4 : 1', '1 : 1 : 1'];
          var ops = shuffle([right].concat(shuffle(cands.filter(function (c) { return c !== right; })).slice(0, 3)));
          q = { k: 'pat', sp: sp };
          $('#msQ').innerHTML = '<p class="a2-q">Predict the molecular-ion peaks of ' + chem(sp[1]) + '. What is the ratio of the peaks starting at m/z ' + M0 + ' (spaced 2 apart)?</p><div class="tk-opts" id="msO">' + ops.map(function (x) { return '<button data-v="' + x + '">' + x + '</button>'; }).join('') + '</div><div id="msR"></div><div class="tk-row"><button class="tk-btn" id="msNx">New question</button></div>';
          $('#msO').onclick = function (e) {
            var b = e.target.closest('[data-v]'); if (!b || q.done) return; q.done = true; var ok = b.dataset.v === right; st.n++; if (ok) st.ok++; score();
            $$('#msO button').forEach(function (x) { x.disabled = true; if (x.dataset.v === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
            var why = sp[3] === 2 ? 'Two Cl: (¾ + ¼)² → 9/16 : 6/16 : 1/16 = 9 : 6 : 1 (the middle term is 2 × ¾ × ¼).' : sp[4] === 2 ? 'Two Br: (½ + ½)² → 1/4 : 2/4 : 1/4 = 1 : 2 : 1.' : sp[3] && sp[4] ? 'One Cl and one Br: 3/8 : (1/8 + 3/8) : 1/8 = 3 : 4 : 1.' : sp[3] ? 'One Cl: ³⁵Cl : ³⁷Cl = 3 : 1.' : 'One Br: ⁷⁹Br : ⁸¹Br ≈ 1 : 1.';
            var mis = '';
            if (!ok) { var g = b.dataset.v; mis = g === '1 : 2 : 1' && sp[3] === 2 ? 'That is the Br₂ pattern. Chlorine isotopes are not 50 : 50; ³⁵Cl is three times as common as ³⁷Cl.' : g === '3 : 1' && sp[3] === 2 ? 'With two Cl atoms there are three peaks (M, M+2, M+4), not two.' : g === '1 : 1' && sp[4] === 2 ? 'With two Br atoms there are three peaks; the middle one (⁷⁹Br⁸¹Br, two ways) is twice as tall.' : g === '9 : 6 : 1' && sp[4] === 2 ? '9 : 6 : 1 uses the chlorine 3 : 1 ratio. Bromine’s isotopes are about 1 : 1.' : 'Count the halogen atoms first: one atom gives two peaks, two atoms give three. Then multiply the probabilities.'; }
            B.out('msR', '<div class="tk-box"><p class="' + (ok ? 'tk-good">Right.' : 'tk-bad">Not quite.') + '</p><p>' + why + ' Peaks at m/z ' + P.peaks.map(function (p) { return p.m; }).join(', ') + '.</p>' + (mis ? '<div class="tk-mis">' + mis + '</div>' : '') + '<div class="a2-svgw">' + spec(P.peaks.map(function (p) { return [p.m, p.r / Math.max.apply(null, P.peaks.map(function (z) { return z.r; })) * 100, String(p.r)]; }), { ylab: 'Relative intensity', col: '#d33f49' }) + '</div></div>');
          };
        }
        $('#msNx').onclick = next;
        if (q.k === 'ar') {
          $('#msGo').onclick = check; $('#msA').onkeydown = function (e) { if (e.key === 'Enter') check(); };
        }
      }
      function check() {
        var raw = $('#msA').value, g = num(raw); if (!isFinite(g)) { B.out('msR', B.err('Type a number, e.g. 24.3.')); return; }
        var a = q.ans, ok = near(g, +a.toFixed(1), 0.051), first = !q.done; q.done = true;
        if (first) { st.n++; if (ok) st.ok++; score(); }
        var steps = '<p>Σ(m/z × abundance) = ' + q.vals.map(function (p) { return p[0] + ' × ' + p[1]; }).join(' + ') + ' = ' + sig(q.sMA, 7) + '<br>Σ(abundance) = ' + sig(q.sA, 6) + '<br>A<sub>r</sub> = ' + sig(q.sMA, 7) + ' ÷ ' + sig(q.sA, 6) + ' = ' + a.toFixed(3) + ' → <b>' + a.toFixed(1) + '</b></p>';
        if (ok) { B.out('msR', '<div class="tk-box"><p class="tk-good">Right: ' + a.toFixed(1) + '.</p>' + steps + '</div>'); return; }
        var mzs = q.vals.map(function (p) { return p[0]; }), mean = mzs.reduce(function (x, y) { return x + y; }, 0) / mzs.length;
        var top = q.vals.slice().sort(function (x, y) { return y[1] - x[1]; })[0][0], msg = '', type = 'other';
        if (near(g, q.sMA, 0.6) || near(g, q.sMA / 100, 0.06) && Math.abs(q.sA - 100) > 0.5) { msg = Math.abs(q.sA - 100) < 0.5 ? 'You forgot to divide by the total abundance (100).' : 'You divided by 100, but these are relative intensities that add up to ' + sig(q.sA, 5) + ', not 100. Divide by the total of the intensities (normalise them).'; type = 'ratio'; }
        else if (near(g, mean, 0.06)) msg = 'You took a plain average of the m/z values. A<sub>r</sub> is a <b>weighted</b> mean: each m/z counts in proportion to its abundance.';
        else if (near(g, top, 0.06)) msg = 'That is just the m/z of the tallest peak. Include every isotope, weighted by its abundance.';
        else if (near(g, ISO[q.el][1], 0.06)) msg = 'That is the data-book value. The question wants the value from this spectrum’s data, using whole-number m/z.';
        else if (near(g, a, 0.25)) msg = 'Close: check your arithmetic and round only at the end (to 1 d.p.).';
        else if (g < Math.min.apply(null, mzs) || g > Math.max.apply(null, mzs)) msg = 'A<sub>r</sub> must lie between the smallest and largest m/z. Check you multiplied each m/z by its own abundance.';
        B.out('msR', '<div class="tk-box"><p class="tk-bad">Not quite: the answer is ' + a.toFixed(1) + '.</p>' + slipBox('Ar of ' + ISO[q.el][0] + ' from a mass spectrum', a.toFixed(1), raw, { tool: 'mselem', type: type, msg: msg || 'Multiply each m/z by its abundance, add, then divide by the total abundance.' }) + steps + '</div>');
      }
      next();
    }

    function tofTab() {
      $('#msB').innerHTML = '<div class="a2-scroll"><svg class="tk-svg" viewBox="0 0 640 170" role="img" aria-label="Time-of-flight mass spectrometer: ionisation, acceleration, drift region, detector" style="max-width:720px;min-width:540px">' +
        '<rect x="10" y="50" width="110" height="70" rx="8" fill="#eef4ff" stroke="#1f5fd1"/><text x="65" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1f5fd1">1 Ionisation</text><text x="65" y="98" text-anchor="middle" font-size="11" fill="#3a4655">e⁻ impact or</text><text x="65" y="112" text-anchor="middle" font-size="11" fill="#3a4655">electrospray</text>' +
        '<line x1="140" y1="40" x2="140" y2="130" stroke="#d33f49" stroke-width="4"/><line x1="165" y1="40" x2="165" y2="130" stroke="#3a4655" stroke-width="4"/><text x="152" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#d33f49">2 Acceleration</text><text x="152" y="150" text-anchor="middle" font-size="11" fill="#3a4655">electric field</text>' +
        '<rect x="180" y="62" width="360" height="46" rx="6" fill="#f4f7fc" stroke="#9aa8ba" stroke-dasharray="5 4"/><text x="360" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#3a4655">3 Drift (flight tube, no field)</text>' +
        '<circle cx="250" cy="85" r="6" fill="#1f8a5b"/><circle cx="330" cy="85" r="6" fill="#1f8a5b"/><circle cx="455" cy="85" r="9" fill="#f0a500"/><text x="390" y="132" text-anchor="middle" font-size="11" fill="#3a4655">light ions fly faster and arrive first</text>' +
        '<rect x="555" y="45" width="75" height="80" rx="8" fill="#e8f6ee" stroke="#1f8a5b"/><text x="592" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1f8a5b">4 Detector</text><text x="592" y="98" text-anchor="middle" font-size="11" fill="#3a4655">current ∝</text><text x="592" y="112" text-anchor="middle" font-size="11" fill="#3a4655">abundance</text></svg></div>' +
        '<ol class="tk-steps"><li><b>Ionisation.</b> Electron impact: high-energy electrons knock an electron out, X(g) + e⁻ → X⁺(g) + 2e⁻ (used for elements and small molecules; it often fragments molecules). Electrospray: the sample, dissolved in a volatile solvent, is sprayed through a charged needle and gains a proton, X + H⁺ → XH⁺, so the peak appears at M + 1 (gentle, used for large biomolecules).</li>' +
        '<li><b>Acceleration.</b> An electric field gives every ion the same kinetic energy, KE = ½mv², so v = √(2KE/m): lighter ions move faster.</li>' +
        '<li><b>Ion drift.</b> The ions cross a field-free flight tube of length d. The flight time is t = d/v = d√(m/2KE), so t ∝ √m.</li>' +
        '<li><b>Detection.</b> Ions hit the detector and gain electrons; the current produced is proportional to the number of ions. The computer converts flight times into m/z and abundances.</li></ol>' +
        '<p class="tk-note">Most ions are 1+, so m/z equals the mass of the ion. A 2+ ion appears at half its mass (e.g. ²⁴Mg²⁺ at m/z 12). The spectrometer is under high vacuum so ions don’t collide with air molecules.</p>';
    }
    show();
  });

  // ===================================== 2. Chromatography game =====================================
  // TLC sets. Rf values are illustrative (typical textbook-style values for the stated system), not measurements.
  var TLC = {
    amino: { name: 'Amino acids (paper, butan-1-ol / ethanoic acid / water, ninhydrin spray)', plate: '#fbf8ef', loc: 'ninhydrin: purple spots after warming', items: [['lysine', 0.14, '#7b3fa0'], ['aspartic acid', 0.24, '#7b3fa0'], ['glycine', 0.31, '#7b3fa0'], ['alanine', 0.39, '#7b3fa0'], ['tyrosine', 0.48, '#7b3fa0'], ['valine', 0.58, '#7b3fa0'], ['phenylalanine', 0.68, '#7b3fa0'], ['leucine', 0.76, '#7b3fa0']] },
    drugs: { name: 'Analgesics (silica TLC, ethyl ethanoate-based solvent, viewed under UV at 254 nm)', plate: '#d9f4d3', loc: 'UV lamp: the plate fluoresces green; spots absorb UV and look dark', items: [['caffeine', 0.22, '#4a4f6a'], ['paracetamol', 0.36, '#4a4f6a'], ['aspirin', 0.55, '#4a4f6a'], ['ibuprofen', 0.74, '#4a4f6a']] },
    dyes: { name: 'Food dyes (paper, salty water as solvent; coloured, so no locating agent)', plate: '#fbf8ef', loc: 'none needed: the dyes are coloured', items: [['Allura red (E129)', 0.28, '#d32f2f'], ['Sunset yellow (E110)', 0.45, '#f57c00'], ['Tartrazine (E102)', 0.62, '#e6c200'], ['Brilliant blue (E133)', 0.83, '#1e63c6']] }
  };
  // GC sets: [name, boiling point / °C (CRC), retention time / min (illustrative, non-polar column)]
  var GC = {
    alc: { name: 'Alcohols', items: [['methanol', 64.7, 1.6], ['ethanol', 78.4, 2.3], ['propan-1-ol', 97.2, 3.5], ['butan-1-ol', 117.7, 5.2], ['pentan-1-ol', 137.9, 7.6]] },
    alk: { name: 'Alkanes', items: [['pentane', 36.1, 1.2], ['hexane', 68.7, 2.0], ['heptane', 98.4, 3.4], ['octane', 125.6, 5.6], ['nonane', 150.8, 8.9]] }
  };
  B.def('chrom', function (root) {
    css();
    var stats = B.store('chromStats') || { tlcN: 0, tlcOk: 0, gcN: 0, gcOk: 0 }, sess = { tlcN: 0, tlcOk: 0, gcN: 0, gcOk: 0 }, mode = 'tlc';
    function save(k, ok) { stats[k + 'N']++; sess[k + 'N']++; if (ok) { stats[k + 'Ok']++; sess[k + 'Ok']++; } B.store('chromStats', stats); }
    function scoreLine(k) { return 'This session: ' + sess[k + 'Ok'] + ' / ' + sess[k + 'N'] + ' · all time: ' + stats[k + 'Ok'] + ' / ' + stats[k + 'N']; }
    root.innerHTML = tabs(root, [['tlc', 'TLC and paper'], ['gc', 'Gas chromatography'], ['notes', 'How it works']], 'tlc') + '<div id="chB"></div>';
    wireTabs(root, function (t) { mode = t; ({ tlc: tlcRound, gc: gcRound, notes: notes })[t](); });

    // ---------- TLC ----------
    function tlcRound() {
      var setK = pick(Object.keys(TLC)), S = TLC[setK], nStd = Math.min(S.items.length, 4);
      var std = shuffle(S.items).slice(0, nStd), nUnk = Math.random() < 0.45 ? 2 : 1;
      // keep two-component unknowns resolvable
      var unk = shuffle(std).slice(0, nUnk).sort(function (a, b) { return a[1] - b[1]; });
      if (nUnk === 2 && Math.abs(unk[0][1] - unk[1][1]) < 0.08) unk = unk.slice(0, 1);
      var base = ri(12, 18), front = ri(62, 78), plateH = base + front + ri(6, 10); // mm
      var spotD = function (rf) { return Math.round(rf * front); };
      var lanes = std.map(function (s) { return { lab: s[0].split(' ')[0].replace(/\(.*/, ''), spots: [s] }; }).concat([{ lab: 'unknown', spots: unk, u: true }]);
      var g = { setK: setK, base: base, front: front, plateH: plateH, unk: unk, std: std, done: false, reads: [] };
      var mm = 4, rulerW = 16, laneW = 15, PW = lanes.length * laneW + 8, W = (rulerW + PW + 6) * mm, H = (plateH + 16) * mm;
      var X0 = rulerW * mm, Y0 = (plateH + 8) * mm; // plate bottom edge y in px
      var yv = function (d) { return Y0 - d * mm; }; // d = mm from plate bottom
      var s = '<svg class="tk-svg" id="chSvg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chromatography plate with a ruler. Tap the plate to read the ruler.">';
      // ruler
      s += '<rect x="' + (2 * mm) + '" y="' + yv(plateH + 2) + '" width="' + ((rulerW - 4) * mm) + '" height="' + ((plateH + 4) * mm) + '" fill="#fff6d6" stroke="#c9a94a"/>';
      for (var t = 0; t <= plateH + 1; t++) { var L = t % 10 === 0 ? 5 : t % 5 === 0 ? 3.5 : 2; s += '<line x1="' + ((rulerW - 2) * mm - L * mm) + '" x2="' + ((rulerW - 2) * mm) + '" y1="' + yv(t) + '" y2="' + yv(t) + '" stroke="#5a4a1a" stroke-width="' + (t % 10 === 0 ? 1.4 : 0.7) + '"/>'; if (t % 10 === 0) s += '<text x="' + (3 * mm) + '" y="' + (yv(t) + 4) + '" font-size="12" fill="#5a4a1a">' + (t / 10) + '</text>'; }
      s += '<text x="' + (2.5 * mm) + '" y="' + (yv(plateH + 2) - 4) + '" font-size="11" fill="#5a4a1a">cm</text>';
      // plate
      s += '<rect x="' + X0 + '" y="' + yv(plateH) + '" width="' + (PW * mm) + '" height="' + (plateH * mm) + '" fill="' + S.plate + '" stroke="#9aa8ba"/>';
      s += '<line x1="' + X0 + '" x2="' + (X0 + PW * mm) + '" y1="' + yv(base) + '" y2="' + yv(base) + '" stroke="#6b6b6b" stroke-width="1.3"/>';
      s += '<line x1="' + X0 + '" x2="' + (X0 + PW * mm) + '" y1="' + yv(base + front) + '" y2="' + yv(base + front) + '" stroke="#6b6b6b" stroke-width="1.3" stroke-dasharray="6 4"/>';
      s += '<text x="' + (X0 + PW * mm - 4) + '" y="' + (yv(base + front) - 5) + '" text-anchor="end" font-size="11" fill="#3a4655">solvent front</text><text x="' + (X0 + PW * mm - 4) + '" y="' + (yv(base) + 14) + '" text-anchor="end" font-size="11" fill="#3a4655">baseline (pencil)</text>';
      lanes.forEach(function (ln, i) {
        var cx = X0 + (6 + i * laneW + laneW / 2 - 2) * mm;
        s += '<text x="' + cx + '" y="' + (yv(0) + 26) + '" text-anchor="middle" font-size="11" fill="' + (ln.u ? '#d33f49' : '#3a4655') + '" font-weight="' + (ln.u ? 700 : 400) + '">' + esc(ln.u ? 'U' : String(i + 1)) + '</text>';
        s += '<circle cx="' + cx + '" cy="' + yv(base) + '" r="2" fill="#6b6b6b"/>';
        ln.spots.forEach(function (sp) { s += '<ellipse cx="' + cx + '" cy="' + yv(base + spotD(sp[1])) + '" rx="' + (3.2 * mm) + '" ry="' + (2.6 * mm) + '" fill="' + sp[2] + '" opacity=".82"/>'; });
      });
      s += '<g id="chGuide" style="display:none"><line id="chGl" x1="' + (2 * mm) + '" x2="' + (X0 + PW * mm) + '" stroke="#d33f49" stroke-width="1.5"/><text id="chGt" x="' + (X0 + 3) + '" font-size="12" font-weight="700" fill="#d33f49"></text></g></svg>';
      var key = lanes.map(function (ln, i) { return ln.u ? '<b style="color:#d33f49">U</b> = unknown' : (i + 1) + ' = ' + esc(ln.spots[0][0]); }).join(' · ');
      var spotRows = unk.map(function (u, i) {
        return '<div class="tk-box"><b>Unknown spot ' + (unk.length > 1 ? (i === 0 ? 'A (lower)' : 'B (upper)') : '') + '</b><div class="tk-row">' + B.field('chD' + i, 'Distance moved by spot', '', { unit: 'mm' }) + B.field('chR' + i, 'R<sub>f</sub> (2 d.p.)', '', { type: 'text', ph: 'e.g. 0.45' }) +
          B.sel('chI' + i, 'Identity', [['', 'choose…']].concat(std.map(function (x) { return [x[0], esc(x[0])]; })), '') + '</div></div>';
      }).join('');
      $('#chB').innerHTML = '<div class="tk-row" style="justify-content:space-between"><span class="tk-tag">' + esc(S.name.split(' (')[0]) + '</span><div class="a2-score">' + scoreLine('tlc') + '</div></div>' +
        '<p class="tk-note">' + esc(S.name) + '. Locating: ' + esc(S.loc) + '. Tap or drag on the plate to read the ruler (0 is the bottom edge of the plate). Measure to the <b>centre</b> of each spot.</p>' +
        '<div class="tk-split"><div class="a2-plate">' + s + '<p class="tk-note">' + key + '</p><p class="a2-read" id="chRd">Ruler reading: –</p></div><div>' +
        '<p>Unknown U contains ' + (unk.length > 1 ? 'two components' : 'one component') + '. Find R<sub>f</sub> for each spot and identify it.</p>' +
        '<div class="tk-row">' + B.field('chF', 'Distance moved by solvent front', '', { unit: 'mm' }) + '</div>' + spotRows +
        '<div class="tk-row"><button class="tk-btn pri" id="chGo">Check</button><button class="tk-btn" id="chNx">New plate</button></div><div id="chOut"></div></div></div>';
      var svg = $('#chSvg'), guide = $('#chGuide');
      function read(e) {
        var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(svg.getScreenCTM().inverse());
        var d = Math.round((Y0 - q.y) / mm * 2) / 2; d = Math.max(0, Math.min(plateH, d));
        guide.style.display = ''; $('#chGl').setAttribute('y1', yv(d)); $('#chGl').setAttribute('y2', yv(d)); $('#chGt').setAttribute('y', yv(d) - 4); $('#chGt').textContent = d.toFixed(1) + ' mm';
        $('#chRd').textContent = 'Ruler reading: ' + d.toFixed(1) + ' mm from the bottom edge';
      }
      var down = false;
      svg.addEventListener('pointerdown', function (e) { down = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} read(e); });
      svg.addEventListener('pointermove', function (e) { if (down) read(e); });
      svg.addEventListener('pointerup', function () { down = false; });
      $('#chNx').onclick = tlcRound;
      $('#chGo').onclick = function () {
        var F = num($('#chF').value), html = '', allOk = true, msgs = [];
        if (isFinite(F) && !near(F, front, 1)) {
          if (near(F, base + front, 1)) msgs.push('Your solvent-front distance (' + F + ' mm) was measured from the bottom edge of the plate. Measure from the <b>baseline</b> (where the samples were spotted), which is at ' + base + ' mm on the ruler.');
          else msgs.push('The solvent front is ' + front + ' mm above the baseline (ruler ' + (base + front) + ' mm − baseline ' + base + ' mm).');
        }
        unk.forEach(function (u, i) {
          var dS = spotD(u[1]), rf = dS / front, raw = $('#chR' + i).value, g2 = num(raw), D = num($('#chD' + i).value), id = $('#chI' + i).value, lab = unk.length > 1 ? (i ? 'Spot B: ' : 'Spot A: ') : '';
          var okR = near(g2, rf, 0.015), okI = id === u[0], m = '';
          if (!isFinite(g2)) { allOk = false; html += '<p class="tk-bad">' + lab + 'type an R<sub>f</sub> value.</p>'; return; }
          if (/[a-z]/i.test(raw.replace(/e-?\d/i, ''))) m += 'R<sub>f</sub> has no units: it is a ratio of two distances, so the mm cancel. ';
          if (!okR) {
            if (g2 > 1 && near(1 / g2, rf, 0.02)) m += 'Your ratio is upside down: R<sub>f</sub> = distance moved by the spot ÷ distance moved by the solvent front, so it is always less than 1. ';
            else if (near(g2 / 100, rf, 0.015)) m += 'That looks like a percentage. R<sub>f</sub> is a plain ratio between 0 and 1. ';
            else if (near(g2, (dS + base) / (front + base), 0.015)) m += 'You measured both distances from the bottom edge of the plate. Both should be measured from the baseline (ruler ' + base + ' mm), because that is where the samples started. ';
            else if (near(g2, dS / (front + base), 0.015) || near(g2, (dS + base) / front, 0.015)) m += 'One of your distances includes the ' + base + ' mm below the baseline. Measure both from the baseline. ';
            else if (near(g2, (dS + 3) / front, 0.015) || near(g2, (dS - 3) / front, 0.015)) m += 'You seem to have measured to the edge of the spot. Measure to its centre (the spots are about 6 mm across). ';
            else if (g2 > 1) m += 'R<sub>f</sub> can’t be more than 1: no substance travels further than the solvent. ';
            else m += 'Spot centre at ' + (base + dS) + ' mm on the ruler, so it moved ' + (base + dS) + ' − ' + base + ' = ' + dS + ' mm; the front moved ' + front + ' mm. ';
            if (isFinite(D) && near(D, dS + base, 0.6)) m += 'Your spot distance (' + D + ' mm) is the ruler reading, not the distance from the baseline. ';
          }
          if (!okI) {
            var match = std.filter(function (x) { return near(spotD(x[1]) / front, g2, 0.03); })[0];
            m += id ? (match && match[0] === id ? '' : 'The unknown spot is level with the ' + esc(u[0]) + ' standard (same plate, same solvent, so the same R<sub>f</sub>). ') : 'Choose which standard it matches. ';
          }
          if (!okR || !okI) allOk = false;
          html += '<p class="' + (okR && okI ? 'tk-good' : 'tk-bad') + '">' + lab + (okR ? 'R<sub>f</sub> right' : 'R<sub>f</sub> = ' + dS + ' ÷ ' + front + ' = ' + rf.toFixed(2)) + (okI ? '; it is ' + esc(u[0]) + '.' : '; it is ' + esc(u[0]) + (id ? ', not ' + esc(id) : '') + '.') + '</p>' + (m && okR ? '<div class="tk-mis">' + m + '</div>' : '');
          if (!okR) html += slipBox('Rf from a chromatogram', rf.toFixed(2), raw, { tool: 'chrom', type: g2 > 1 ? 'reciprocal' : /[a-z]/i.test(raw) ? 'units' : 'ratio', msg: m || 'Rf = distance moved by spot ÷ distance moved by solvent front, both from the baseline.' });
        });
        if (!g.done) { g.done = true; save('tlc', allOk); }
        B.out('chOut', '<div class="tk-box">' + (allOk ? '<p class="tk-good">All correct.</p>' : '') + html + (msgs.length ? '<div class="tk-mis">' + msgs.join(' ') + '</div>' : '') +
          '<p class="tk-note">R<sub>f</sub> values for this plate: ' + std.map(function (x) { return esc(x[0]) + ' ' + (spotD(x[1]) / front).toFixed(2); }).join(', ') + '. These are illustrative values; real R<sub>f</sub> depends on the solvent, plate, temperature and how saturated the tank is, which is why standards are run on the same plate.</p></div>');
        $('#chB .a2-score').textContent = scoreLine('tlc');
      };
    }

    // ---------- GC ----------
    function gcRound() {
      var setK = pick(Object.keys(GC)), S = GC[setK], n = ri(3, 4);
      var comp = shuffle(S.items).slice(0, n).sort(function (a, b) { return a[2] - b[2]; });
      var tmix = 0, raw = comp.map(function () { var x = rnd(0.6, 3); tmix += x; return x; });
      var peaks = comp.map(function (c, i) {
        var t = +(c[2] + rnd(-0.05, 0.05)).toFixed(2), w = Math.round(12 + 6 * t), A = raw[i] / tmix * 2400, h = Math.max(8, Math.round(2 * A / w));
        return { c: c, t: t, w: w, h: h, A: 0.5 * w * h };
      });
      var tot = peaks.reduce(function (a, p) { return a + p.A; }, 0), tgt = ri(0, n - 1);
      var g = { peaks: peaks, tot: tot, tgt: tgt, done: false };
      var W = innerWidth < 600 ? 420 : 640, H = 260, L = 46, R = W - 14, T = 18, Bt = H - 40, tmax = Math.max(10, Math.ceil(peaks[n - 1].t + 1.5)), hmax = Math.max.apply(null, peaks.map(function (p) { return p.h; })) * 1.15;
      var px = function (t) { return L + t / tmax * (R - L); }, py = function (v) { return Bt - v / hmax * (Bt - T); };
      var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gas chromatogram">';
      for (var t = 0; t <= tmax; t += (W < 500 && tmax > 10 ? 2 : 1)) s += '<line x1="' + px(t) + '" x2="' + px(t) + '" y1="' + Bt + '" y2="' + (Bt + 5) + '" stroke="#3a4655"/><text x="' + px(t) + '" y="' + (Bt + 18) + '" text-anchor="middle" font-size="11.5" fill="#3a4655">' + t + '</text>';
      s += '<line x1="' + L + '" x2="' + R + '" y1="' + Bt + '" y2="' + Bt + '" stroke="#3a4655" stroke-width="1.5"/><line x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + Bt + '" stroke="#3a4655" stroke-width="1.5"/>';
      s += '<text x="' + ((L + R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="12.5" fill="#3a4655">retention time / min</text><text transform="translate(14 ' + ((T + Bt) / 2) + ') rotate(-90)" text-anchor="middle" font-size="12" fill="#3a4655">detector response</text>';
      var d = '';
      for (var x = 0; x <= tmax; x += tmax / 600) { var y = peaks.reduce(function (a, p) { var sg = p.w / 60 / 4; return a + p.h * Math.exp(-Math.pow(x - p.t, 2) / (2 * sg * sg)); }, 0); d += (d ? 'L' : 'M') + px(x).toFixed(1) + ' ' + py(y).toFixed(1); }
      peaks.forEach(function (p, i) {
        var hw = p.w / 60 / 2;
        s += '<path d="M' + px(p.t - hw) + ' ' + Bt + 'L' + px(p.t) + ' ' + py(p.h) + 'L' + px(p.t + hw) + ' ' + Bt + '" fill="none" stroke="#f0a500" stroke-dasharray="4 3"/>';
        s += '<text x="' + px(p.t) + '" y="' + (py(p.h) - 6) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d33f49">' + (i + 1) + '</text>';
      });
      s += '<path d="' + d + '" fill="none" stroke="#1f5fd1" stroke-width="2"/></svg>';
      var names = S.items.map(function (c) { return c[0]; });
      $('#chB').innerHTML = '<div class="tk-row" style="justify-content:space-between"><span class="tk-tag">' + S.name + '</span><div class="a2-score">' + scoreLine('gc') + '</div></div>' +
        '<p>A mixture of ' + S.name.toLowerCase() + ' was injected. Identify each peak from the standards’ retention times (same column, same temperature and carrier-gas flow), then find the percentage of one component. The dashed orange triangles approximate each peak.</p>' +
        '<div class="a2-svgw">' + s + '</div><div class="tk-grid2"><div><h3>Standards (run separately)</h3><table class="tk-t"><thead><tr><th>Compound</th><th>b.p. / °C</th><th>t<sub>R</sub> / min</th></tr></thead><tbody>' +
        S.items.map(function (c) { return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td>' + c[2].toFixed(1) + '</td></tr>'; }).join('') + '</tbody></table></div><div><h3>Peaks in the mixture</h3><div class="a2-scroll"><table class="tk-t a2-t"><thead><tr><th>Peak</th><th>t<sub>R</sub> / min</th><th>height</th><th>base width / s</th></tr></thead><tbody>' +
        peaks.map(function (p, i) { return '<tr><td>' + (i + 1) + '</td><td>' + p.t.toFixed(2) + '</td><td>' + p.h + '</td><td>' + p.w + '</td></tr>'; }).join('') + '</tbody></table></div></div></div>' +
        '<div class="tk-row">' + peaks.map(function (p, i) { return B.sel('chP' + i, 'Peak ' + (i + 1), [['', 'choose…']].concat(names.map(function (x) { return [x, x]; })), ''); }).join('') + '</div>' +
        '<div class="tk-row">' + B.field('chPc', 'Percentage of the peak-' + (tgt + 1) + ' compound in the mixture (1 d.p.)', '', { unit: '%' }) + '</div>' +
        '<div class="tk-row"><button class="tk-btn pri" id="chGo">Check</button><button class="tk-btn" id="chNx">New chromatogram</button></div><div id="chOut"></div>' +
        '<p class="tk-note">Simplification: peak area % equals the composition only if the detector responds equally to every compound. Real analyses calibrate each compound (or use an internal standard). Retention times here are illustrative.</p>';
      $('#chNx').onclick = gcRound;
      $('#chGo').onclick = function () {
        var html = '', okAll = true, wrongOrder = false;
        peaks.forEach(function (p, i) {
          var v = $('#chP' + i).value, ok = v === p.c[0];
          if (!ok) { okAll = false; wrongOrder = true; }
          html += '<li class="' + (ok ? 'tk-good' : 'tk-bad') + '">Peak ' + (i + 1) + ' (t<sub>R</sub> ' + p.t.toFixed(2) + ' min): ' + p.c[0] + (ok ? '' : v ? ' (you said ' + esc(v) + ', whose standard comes out at ' + S.items[names.indexOf(v)][2].toFixed(1) + ' min)' : ' (not chosen)') + '</li>';
        });
        var raw = $('#chPc').value, gp = num(raw), P = peaks[tgt], ans = P.A / tot * 100, okP = near(gp, +ans.toFixed(1), 0.15), m = '';
        if (!okP) {
          okAll = false;
          var sh = peaks.reduce(function (a, q) { return a + q.h; }, 0), byH = P.h / sh * 100, frac2 = P.A / tot, other = P.A / (tot - P.A) * 100, byW = P.w / peaks.reduce(function (a, q) { return a + q.w; }, 0) * 100;
          if (!isFinite(gp)) m = 'Type a percentage.';
          else if (near(gp, byH, 0.3)) m = 'You used peak heights. Later peaks are broader, so height alone under-counts them; use areas (½ × base × height for each triangle).';
          else if (near(gp, frac2, 0.005) || near(gp, +frac2.toFixed(3), 0.002)) m = 'That is the fraction; multiply by 100 to get a percentage.';
          else if (near(gp, other, 0.3)) m = 'You divided by the area of the other peaks only. Divide by the <b>total</b> area of all the peaks, including this one.';
          else if (near(gp, byW, 0.3)) m = 'You used the widths only. Area needs both: ½ × base width × height.';
          else if (peaks.some(function (q, j) { return j !== tgt && near(gp, q.A / tot * 100, 0.15); })) m = 'That is the percentage of a different peak. The question asks about peak ' + (tgt + 1) + '.';
          else m = 'Area of peak ' + (tgt + 1) + ' = ½ × ' + P.w + ' × ' + P.h + ' = ' + P.A + '; total area = ' + tot + '.';
        }
        if (!g.done) { g.done = true; save('gc', okAll); }
        B.out('chOut', '<div class="tk-box"><ul class="tk-steps" style="list-style:none;padding-left:0">' + html + '</ul>' + (wrongOrder ? '<div class="tk-mis">Match each peak to the standard with the same retention time (within a few hundredths of a minute). Remember the order: lower boiling point means more volatile: it spends more time in the gas phase and comes out first. The first peak is the lowest-boiling compound present.</div>' : '') +
          '<p class="' + (okP ? 'tk-good' : 'tk-bad') + '">' + (okP ? 'Percentage right: ' : 'Percentage: ') + ans.toFixed(1) + '%</p>' + (m && !(!okP && isFinite(gp)) ? '<div class="tk-mis">' + m + '</div>' : '') + (!okP && isFinite(gp) ? slipBox('Percentage composition from GC peak areas', ans.toFixed(1), raw, { tool: 'chrom', type: 'ratio', msg: m }) : '') +
          '<table class="tk-t"><thead><tr><th>Peak</th><th>Area = ½ × w × h</th><th>%</th></tr></thead><tbody>' + peaks.map(function (p, i) { return '<tr><td>' + (i + 1) + ' ' + p.c[0] + '</td><td>½ × ' + p.w + ' × ' + p.h + ' = ' + p.A + '</td><td>' + (p.A / tot * 100).toFixed(1) + '</td></tr>'; }).join('') + '<tr><th>Total</th><td><b>' + tot + '</b></td><td>100</td></tr></tbody></table></div>');
        $('#chB .a2-score').textContent = scoreLine('gc');
      };
    }

    function notes() {
      $('#chB').innerHTML = '<div class="tk-grid2"><div class="tk-box"><h3 style="margin-top:0">Two phases</h3><p>Every chromatography has a <b>stationary phase</b> (silica or alumina on TLC; the water held in paper fibres; a liquid coating inside a GC column) and a <b>mobile phase</b> (the solvent; in GC an unreactive carrier gas such as helium or nitrogen). Components separate because they distribute differently between the two: the more time a substance spends in the mobile phase, the further or faster it goes.</p></div>' +
        '<div class="tk-box"><h3 style="margin-top:0">Polarity on silica</h3><p>Silica is polar (surface Si–OH groups). In a fairly non-polar solvent, polar compounds hydrogen-bond or dipole-bond to the silica, adsorb strongly and move little: <b>lower R<sub>f</sub></b>. Less polar compounds stay dissolved in the solvent and travel further. A more polar solvent moves everything further.</p></div>' +
        '<div class="tk-box"><h3 style="margin-top:0">R<sub>f</sub></h3><p class="tk-eq" style="font-size:17px">R<sub>f</sub> = distance moved by spot ÷ distance moved by solvent front</p><p>Both measured from the baseline, to the centre of the spot. No units; always between 0 and 1. Compare with standards on the same plate, because R<sub>f</sub> depends on conditions.</p></div>' +
        '<div class="tk-box"><h3 style="margin-top:0">Good practice</h3><ul class="tk-steps"><li>Draw the baseline in <b>pencil</b>: graphite doesn’t dissolve and run; ink would separate into its own spots.</li><li>The baseline must be <b>above the solvent level</b>, otherwise the samples dissolve into the solvent in the tank.</li><li>Cover the tank so the air is saturated with solvent vapour and the solvent doesn’t evaporate from the plate.</li><li>Mark the solvent front as soon as the plate is removed, before it evaporates.</li><li>Small, concentrated spots give sharp separation.</li></ul></div>' +
        '<div class="tk-box"><h3 style="margin-top:0">Locating agents</h3><p>Colourless spots are made visible with <b>UV light</b> (plates contain a fluorescent dye; spots that absorb UV look dark), <b>ninhydrin</b> (sprayed then warmed: amino acids give purple spots) or <b>iodine</b> vapour (brown spots with many organic compounds).</p></div>' +
        '<div class="tk-box"><h3 style="margin-top:0">Gas chromatography</h3><p><b>Retention time</b> is the time from injection to the peak. It depends on volatility (lower boiling point → more time in the gas → shorter t<sub>R</sub>) and on how strongly the compound interacts with the stationary liquid. It also depends on the column, its temperature and the gas flow rate, so compare with standards run under the same conditions.</p><p>The <b>area</b> under each peak is proportional to the amount of that compound (for a given detector response). Approximate each peak as a triangle: area = ½ × base × height. Percentage = area ÷ total area × 100. GC is often coupled to a mass spectrometer (GC–MS) to identify each peak.</p></div></div>';
    }
    tlcRound();
  });
})();
