/* Bondline toolkit v45: analytical chemistry. "Identify the compound" from mass spec, IR, ¹H NMR and UV-vis; UV-vis and colour.
   Spectra are drawn from tabulated key features (textbook values), not full experimental traces. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // n: name, f: formula, ms: [[m/z, %]], ir: [[cm⁻¹, depth 0..1, width, label]], nmr: [[δ, H, multiplicity, label]], uv: λmax or 0
  var C = [
    { n: 'ethanol', f: 'C2H6O', ms: [[46, 20], [45, 45], [31, 100], [29, 25], [27, 22]], ir: [[3350, .8, 180, 'O–H (alcohol), broad'], [2970, .6, 40, 'C–H'], [1050, .7, 30, 'C–O']], nmr: [[3.7, 2, 'q', 'CH₂ next to O'], [2.6, 1, 's', 'O–H (broad, disappears with D₂O)'], [1.2, 3, 't', 'CH₃ next to CH₂']], uv: 0 },
    { n: 'propan-1-ol', f: 'C3H8O', ms: [[60, 8], [59, 12], [42, 20], [31, 100], [29, 18]], ir: [[3340, .8, 180, 'O–H (alcohol), broad'], [2960, .6, 40, 'C–H'], [1060, .7, 30, 'C–O']], nmr: [[3.6, 2, 't', 'CH₂–O'], [2.2, 1, 's', 'O–H'], [1.6, 2, 'sext', 'CH₂ between CH₂ and CH₃'], [0.94, 3, 't', 'CH₃']], uv: 0 },
    { n: 'propan-2-ol', f: 'C3H8O', ms: [[60, 2], [45, 100], [43, 15], [27, 10]], ir: [[3360, .8, 180, 'O–H (alcohol), broad'], [2970, .6, 40, 'C–H'], [1130, .7, 30, 'C–O']], nmr: [[4.0, 1, 'sept', 'CH–O with six neighbours'], [2.0, 1, 's', 'O–H'], [1.2, 6, 'd', 'two equivalent CH₃']], uv: 0 },
    { n: 'propanone', f: 'C3H6O', ms: [[58, 65], [43, 100], [15, 20]], ir: [[2960, .4, 40, 'C–H'], [1715, .95, 22, 'C=O (ketone)']], nmr: [[2.17, 6, 's', 'two equivalent CH₃ next to C=O']], uv: 279 },
    { n: 'propanal', f: 'C3H6O', ms: [[58, 80], [57, 30], [29, 100], [28, 60]], ir: [[2820, .35, 20, 'C–H (aldehyde)'], [2720, .35, 20, 'C–H (aldehyde)'], [1730, .95, 22, 'C=O (aldehyde)']], nmr: [[9.8, 1, 't', 'CHO'], [2.45, 2, 'm', 'CH₂ next to C=O'], [1.1, 3, 't', 'CH₃']], uv: 290 },
    { n: 'butanone', f: 'C4H8O', ms: [[72, 25], [57, 8], [43, 100], [29, 15]], ir: [[2980, .4, 40, 'C–H'], [1715, .95, 22, 'C=O (ketone)']], nmr: [[2.45, 2, 'q', 'CH₂ next to C=O'], [2.14, 3, 's', 'CH₃ on C=O'], [1.06, 3, 't', 'CH₃ of ethyl']], uv: 277 },
    { n: 'ethanoic acid', f: 'C2H4O2', ms: [[60, 75], [45, 90], [43, 100], [15, 20]], ir: [[3000, .7, 450, 'O–H (acid), very broad'], [1710, .95, 25, 'C=O (acid)'], [1290, .6, 30, 'C–O']], nmr: [[11.5, 1, 's', 'COOH'], [2.1, 3, 's', 'CH₃ next to C=O']], uv: 0 },
    { n: 'butanoic acid', f: 'C4H8O2', ms: [[88, 5], [73, 25], [60, 100], [43, 35], [27, 20]], ir: [[3000, .7, 450, 'O–H (acid), very broad'], [1710, .95, 25, 'C=O (acid)']], nmr: [[11.8, 1, 's', 'COOH'], [2.35, 2, 't', 'CH₂ next to C=O'], [1.68, 2, 'sext', 'CH₂'], [0.98, 3, 't', 'CH₃']], uv: 0 },
    { n: 'ethyl ethanoate', f: 'C4H8O2', ms: [[88, 10], [70, 12], [61, 15], [45, 20], [43, 100], [29, 25]], ir: [[2980, .4, 40, 'C–H'], [1740, .95, 22, 'C=O (ester)'], [1240, .85, 30, 'C–O (ester)']], nmr: [[4.12, 2, 'q', 'O–CH₂'], [2.04, 3, 's', 'CH₃ on C=O'], [1.26, 3, 't', 'CH₃ of ethyl']], uv: 0 },
    { n: 'methyl propanoate', f: 'C4H8O2', ms: [[88, 20], [59, 30], [57, 100], [29, 60]], ir: [[2990, .4, 40, 'C–H'], [1740, .95, 22, 'C=O (ester)'], [1200, .85, 30, 'C–O (ester)']], nmr: [[3.67, 3, 's', 'O–CH₃'], [2.32, 2, 'q', 'CH₂ next to C=O'], [1.14, 3, 't', 'CH₃']], uv: 0 },
    { n: 'benzene', f: 'C6H6', ms: [[78, 100], [77, 18], [52, 18], [51, 20]], ir: [[3035, .4, 25, 'C–H (aromatic, above 3000)'], [1480, .6, 15, 'C=C (ring)'], [675, .9, 20, 'C–H bend (aromatic)']], nmr: [[7.34, 6, 's', 'six equivalent ring H']], uv: 255 },
    { n: 'methylbenzene', f: 'C7H8', ms: [[92, 75], [91, 100], [65, 15], [39, 10]], ir: [[3030, .4, 25, 'C–H (aromatic)'], [2920, .4, 25, 'C–H (alkyl)'], [1605, .5, 15, 'C=C (ring)'], [730, .9, 20, 'C–H bend']], nmr: [[7.2, 5, 'm', 'ring H'], [2.35, 3, 's', 'CH₃ on the ring']], uv: 262 },
    { n: 'phenylethanone', f: 'C8H8O', ms: [[120, 30], [105, 100], [77, 80], [51, 30]], ir: [[3060, .3, 25, 'C–H (aromatic)'], [1685, .95, 22, 'C=O (conjugated ketone)'], [1600, .5, 15, 'C=C (ring)']], nmr: [[7.95, 2, 'd', 'ring H next to C=O'], [7.5, 3, 'm', 'other ring H'], [2.6, 3, 's', 'CH₃ on C=O']], uv: 245 },
    { n: '1-bromopropane', f: 'C3H7Br', ms: [[122, 50], [124, 48], [43, 100], [41, 30], [27, 35]], ir: [[2965, .5, 40, 'C–H'], [560, .7, 30, 'C–Br']], nmr: [[3.4, 2, 't', 'CH₂–Br'], [1.9, 2, 'sext', 'CH₂'], [1.0, 3, 't', 'CH₃']], uv: 0 },
    { n: '2-chloropropane', f: 'C3H7Cl', ms: [[78, 30], [80, 10], [63, 12], [43, 100], [27, 30]], ir: [[2980, .5, 40, 'C–H'], [740, .7, 30, 'C–Cl']], nmr: [[4.15, 1, 'sept', 'CH–Cl'], [1.5, 6, 'd', 'two equivalent CH₃']], uv: 0 },
    { n: 'ethylamine', f: 'C2H7N', ms: [[45, 20], [44, 15], [30, 100], [28, 20]], ir: [[3370, .55, 35, 'N–H (two peaks: NH₂)'], [3290, .5, 35, ''], [2960, .5, 40, 'C–H'], [1600, .4, 30, 'N–H bend']], nmr: [[2.7, 2, 'q', 'CH₂–N'], [1.1, 3, 't', 'CH₃'], [1.0, 2, 's', 'NH₂ (broad)']], uv: 0 },
    { n: 'propanenitrile', f: 'C3H5N', ms: [[55, 10], [54, 100], [28, 60], [26, 15]], ir: [[2990, .4, 40, 'C–H'], [2250, .7, 18, 'C≡N']], nmr: [[2.36, 2, 'q', 'CH₂ next to C≡N'], [1.30, 3, 't', 'CH₃']], uv: 0 },
    { n: 'but-1-ene', f: 'C4H8', ms: [[56, 40], [41, 100], [39, 35], [29, 25]], ir: [[3080, .4, 25, 'C–H (alkene, above 3000)'], [2965, .5, 40, 'C–H (alkyl)'], [1645, .5, 15, 'C=C'], [910, .8, 20, '=CH₂ bend']], nmr: [[5.85, 1, 'm', '=CH–'], [4.95, 2, 'm', '=CH₂'], [2.05, 2, 'm', 'CH₂ next to C=C'], [1.0, 3, 't', 'CH₃']], uv: 0 },
    { n: 'buta-1,3-diene', f: 'C4H6', ms: [[54, 90], [53, 45], [39, 100], [27, 40]], ir: [[3090, .4, 25, 'C–H (alkene)'], [1600, .6, 15, 'C=C (conjugated)'], [905, .85, 20, '=CH₂ bend']], nmr: [[6.3, 2, 'm', 'inner =CH'], [5.1, 4, 'm', 'outer =CH₂']], uv: 217 }
  ];
  var CHILD = function (m, n) { var t = { s: 1, d: 2, t: 3, q: 4, quint: 5, sext: 6, sept: 7 }[m]; return t || 0; };
  function pascal(n) { var r = [1]; for (var i = 1; i < n; i++) { var nr = [1]; for (var j = 1; j < i; j++) nr.push(r[j - 1] + r[j]); nr.push(1); r = nr; } return r; }
  function msSVG(c) {
    var max = Math.max.apply(null, c.ms.map(function (p) { return p[0]; })), X1 = Math.ceil((max + 10) / 10) * 10, W = 560, H = 220, L = 40, Rr = W - 14, T = 14, Bt = H - 30, px = function (v) { return L + v / X1 * (Rr - L); }, py = function (v) { return Bt - v / 100 * (Bt - T); };
    var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Mass spectrum"><line x1="' + L + '" y1="' + Bt + '" x2="' + Rr + '" y2="' + Bt + '" stroke="#5a6878"/>';
    for (var x = 0; x <= X1; x += 10) s += '<text x="' + px(x) + '" y="' + (Bt + 16) + '" text-anchor="middle" font-size="10" fill="#5a6878">' + x + '</text>';
    s += '<text x="' + Rr + '" y="' + (H - 2) + '" text-anchor="end" font-size="11" font-weight="600">m/z</text><text x="12" y="' + T + '" font-size="11" font-weight="600" transform="rotate(-90 12 ' + (T + 40) + ')">abundance</text>';
    c.ms.forEach(function (p) { s += '<line x1="' + px(p[0]) + '" x2="' + px(p[0]) + '" y1="' + Bt + '" y2="' + py(p[1]) + '" stroke="#1f5fd1" stroke-width="3"/><text x="' + px(p[0]) + '" y="' + (py(p[1]) - 4) + '" text-anchor="middle" font-size="10.5" font-weight="700">' + p[0] + '</text>'; });
    return s + '</svg>';
  }
  function irSVG(c) {
    var W = 560, H = 220, L = 40, Rr = W - 14, T = 14, Bt = H - 30, px = function (v) { var lo = 500, hi = 4000; return L + (hi - v) / (hi - lo) * (Rr - L); }, py = function (v) { return Bt - v / 100 * (Bt - T); };
    var pts = []; for (var k = 4000; k >= 500; k -= 5) { var t = 96; c.ir.forEach(function (b) { var w = b[2] / 2; t -= 90 * b[1] / (1 + Math.pow((k - b[0]) / w, 2)); }); t -= 3 * Math.sin(k / 37) * (k < 1500 ? 1 : 0.2); pts.push(px(k).toFixed(1) + ',' + py(Math.max(2, t)).toFixed(1)); }
    var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Infrared spectrum"><rect x="' + px(1500) + '" y="' + T + '" width="' + (px(500) - px(1500)) + '" height="' + (Bt - T) + '" fill="#f1f3f7"/><text x="' + ((px(1500) + px(500)) / 2) + '" y="' + (T + 12) + '" text-anchor="middle" font-size="10" fill="#8796a8">fingerprint region</text><polyline points="' + pts.join(' ') + '" fill="none" stroke="#d33f49" stroke-width="1.8"/>';
    [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].forEach(function (v) { s += '<text x="' + px(v) + '" y="' + (Bt + 16) + '" text-anchor="middle" font-size="10" fill="#5a6878">' + v + '</text>'; });
    return s + '<text x="' + Rr + '" y="' + (H - 2) + '" text-anchor="end" font-size="11" font-weight="600">wavenumber / cm⁻¹</text><text x="12" y="' + (T + 90) + '" font-size="11" font-weight="600" transform="rotate(-90 12 ' + (T + 90) + ')">transmittance %</text></svg>';
  }
  function nmrSVG(c) {
    var W = 560, H = 220, L = 20, Rr = W - 20, T = 26, Bt = H - 30, hi = Math.max(10, Math.ceil(Math.max.apply(null, c.nmr.map(function (p) { return p[0]; })) + 0.5)), px = function (v) { return L + (hi - v) / hi * (Rr - L); };
    var maxH = Math.max.apply(null, c.nmr.map(function (p) { return p[1]; }));
    var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Proton NMR spectrum"><line x1="' + L + '" y1="' + Bt + '" x2="' + Rr + '" y2="' + Bt + '" stroke="#5a6878"/>';
    for (var x = 0; x <= hi; x++) s += '<text x="' + px(x) + '" y="' + (Bt + 16) + '" text-anchor="middle" font-size="10" fill="#5a6878">' + x + '</text>';
    c.nmr.forEach(function (p) {
      var n = CHILD(p[2]), lines = n ? pascal(n) : [1, 2, 3, 4, 3, 2, 1], sum = lines.reduce(function (a, b) { return a + b; }, 0), J = 0.055, h = 0.85 * (Bt - T) * p[1] / maxH;
      lines.forEach(function (v, i) { var d = p[0] + (i - (lines.length - 1) / 2) * J, y = Bt - h * v / Math.max.apply(null, lines); void sum; s += '<line x1="' + px(d) + '" x2="' + px(d) + '" y1="' + Bt + '" y2="' + Math.max(T, y) + '" stroke="#1f8a5b" stroke-width="1.6"/>'; });
      s += '<text x="' + px(p[0]) + '" y="' + (T - 8) + '" text-anchor="middle" font-size="10.5" font-weight="700">' + p[1] + 'H</text>';
    });
    return s + '<text x="' + Rr + '" y="' + (H - 2) + '" text-anchor="end" font-size="11" font-weight="600">δ / ppm</text></svg>';
  }
  function uvSVG(c) {
    var W = 560, H = 180, L = 40, Rr = W - 14, T = 14, Bt = H - 30, px = function (v) { return L + (v - 200) / 600 * (Rr - L); }, py = function (v) { return Bt - v * (Bt - T); };
    var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="UV-visible spectrum"><defs><linearGradient id="vis" x1="0" x2="1"><stop offset="0" stop-color="#7a3fb0"/><stop offset=".25" stop-color="#1f5fd1"/><stop offset=".45" stop-color="#1f8a5b"/><stop offset=".6" stop-color="#e8c84a"/><stop offset=".8" stop-color="#f0700a"/><stop offset="1" stop-color="#c62828"/></linearGradient></defs><rect x="' + px(400) + '" y="' + (Bt + 2) + '" width="' + (px(780) - px(400)) + '" height="5" fill="url(#vis)"/>';
    var pts = []; for (var l = 200; l <= 800; l += 2) { var a = c.uv ? Math.exp(-Math.pow((l - c.uv) / 18, 2)) : 0.9 * Math.exp(-(l - 190) / 6); pts.push(px(l).toFixed(1) + ',' + py(Math.min(1, a) * 0.9).toFixed(1)); }
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#7a3fb0" stroke-width="2"/>';
    [200, 300, 400, 500, 600, 700, 800].forEach(function (v) { s += '<text x="' + px(v) + '" y="' + (Bt + 20) + '" text-anchor="middle" font-size="10" fill="#5a6878">' + v + '</text>'; });
    return s + '<text x="' + Rr + '" y="' + (H - 2) + '" text-anchor="end" font-size="11" font-weight="600">λ / nm</text><text x="12" y="' + (T + 70) + '" font-size="11" font-weight="600" transform="rotate(-90 12 ' + (T + 70) + ')">absorbance</text></svg>';
  }
  var ORDER = [['ms', 'Mass spectrum', msSVG], ['ir', 'Infrared spectrum', irSVG], ['nmr', '¹H NMR spectrum (400 MHz, CDCl₃)', nmrSVG], ['uv', 'UV-visible spectrum', uvSVG]];
  function explain(c) {
    var M = c.ms[0][0], frag = c.ms.slice(1).sort(function (a, b) { return b[1] - a[1]; })[0];
    var iso = /Br/.test(c.f) ? ' Two molecular ion peaks 2 apart in a 1 : 1 ratio means one bromine atom (⁷⁹Br and ⁸¹Br).' : /Cl/.test(c.f) ? ' Peaks 2 apart in a 3 : 1 ratio mean one chlorine atom (³⁵Cl and ³⁷Cl).' : '';
    return '<ul class="tk-steps"><li><b>Mass spec:</b> molecular ion at m/z = ' + (/Br|Cl/.test(c.f) ? c.ms.filter(function (p) { return p[0] >= M; }).map(function (p) { return p[0]; }).sort(function (a, b) { return a - b; }).join(' and ') : M) + '. Base peak ' + frag[0] + '.' + iso + '</li><li><b>IR:</b> ' + c.ir.filter(function (b) { return b[3]; }).map(function (b) { return b[0] + ' cm⁻¹ ' + b[3]; }).join('; ') + '.</li><li><b>¹H NMR:</b> ' + c.nmr.map(function (p) { return 'δ ' + p[0] + ' (' + p[1] + 'H, ' + { s: 'singlet', d: 'doublet', t: 'triplet', q: 'quartet', sext: 'sextet', sept: 'septet', m: 'multiplet' }[p[2]] + '): ' + p[3]; }).join('; ') + '.</li><li><b>UV-vis:</b> ' + (c.uv ? 'λmax ≈ ' + c.uv + ' nm (' + (c.uv > 260 && /O/.test(c.f) && !/C6|C7|C8/.test(c.f) ? 'weak n → π* of C=O' : 'π → π* of a conjugated system') + ').' : 'no absorption above about 200 nm: no conjugation and no C=O.') + '</li></ul>';
  }
  B.def('spectra', function (root) {
    var st = B.store('specStats') || { played: 0, pts: 0, streak: 0 }, g;
    // v46: class work: a set number of compounds, score = compounds identified (within two guesses).
    var A = B.asg && B.asg.tool === 'spectra' ? B.asg : null, AN_ = A ? Math.max(1, Math.min(20, (A.cfg && A.cfg.n) | 0 || 5)) : 0, AS = { i: 0, ok: 0, t0: Date.now(), log: [] };
    function fresh() {
      var c = pick(C), others = shuffle(C.filter(function (x) { return x !== c; })).sort(function (a, b) { return (b.f === c.f) - (a.f === c.f); }).slice(0, 5);
      g = { c: c, opts: shuffle(others.concat([c])), shown: 1, done: false, wrong: 0 };
      root.innerHTML = (A ? '<p class="tk-tag">Class work · compound ' + (AS.i + 1) + ' of ' + AN_ + '</p>' : '') + '<p>Each spectrum you reveal costs points. Identify the compound with as few as you can. <span class="tk-note">Played ' + st.played + ' · total ' + st.pts + ' points · streak ' + st.streak + '</span></p><div id="spV"></div><div class="tk-row"><button class="tk-btn" id="spMore">Reveal the next spectrum</button><span class="tk-note" id="spPts"></span></div><h3>Which compound is it?</h3><div class="tk-opts" id="spO">' + g.opts.map(function (o, i) { return '<button data-i="' + i + '">' + esc(o.n) + ' <span class="tk-note">' + B.chem(o.f) + '</span></button>'; }).join('') + '</div><div id="spOut"></div>';
      $('#spMore').onclick = function () { if (g.shown < 4) { g.shown++; draw(); } };
      $('#spO').onclick = function (e) { var b = e.target.closest('[data-i]'); if (!b || g.done) return; var o = g.opts[+b.dataset.i]; if (o === g.c) { b.classList.add('right'); finish(true); } else { b.classList.add('wrong'); b.disabled = true; g.wrong++; if (g.wrong >= 2) finish(false); else B.out('spOut', '<div class="tk-mis">Not ' + esc(o.n) + '. ' + hint(o) + '</div>'); } };
      draw();
    }
    function hint(o) {
      var c = g.c;
      if (o.f === c.f) return 'Same molecular formula, so the molecular ion can’t tell them apart. Look at the fragments, the IR and the NMR splitting.';
      if (o.ms[0][0] !== c.ms[0][0]) return 'Its molecular ion would be at m/z = ' + o.ms[0][0] + ', not ' + c.ms[0][0] + '.';
      return 'Compare the functional groups the IR shows.';
    }
    function points() { return Math.max(0, [0, 100, 70, 45, 25][g.shown] - 20 * g.wrong); }
    function draw() {
      B.out('spV', ORDER.slice(0, g.shown).map(function (o) { return '<h3>' + o[1] + '</h3>' + o[2](g.c); }).join(''));
      $('#spMore').disabled = g.shown >= 4 || g.done; $('#spMore').textContent = g.shown >= 4 ? 'All spectra shown' : 'Reveal the ' + ORDER[g.shown][1].replace(/ \(.*/, '');
      $('#spPts').textContent = 'Worth ' + points() + ' points now';
    }
    function finish(ok) {
      g.done = true; var p = ok ? points() : 0; st.played++; st.pts += p; st.streak = ok ? st.streak + 1 : 0; B.store('specStats', st);
      g.shown = 4; draw();
      B.out('spOut', '<div class="tk-box"><p class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? '+' + p + ' points.' : 'Out of guesses.') + ' It’s <b>' + esc(g.c.n) + '</b>, ' + B.chem(g.c.f) + '.</p>' + explain(g.c) + '<div class="tk-row"><button class="tk-btn pri" id="spNew">Next compound</button>' + (ok ? '<button class="tk-btn" id="spSh">Share</button>' : '') + '</div></div>');
      $('#spNew').onclick = fresh;
      if (A) { AS.i++; if (ok) AS.ok++; AS.log.push(ok ? 1 : 0); var sh = $('#spSh'); if (sh) sh.remove(); if (AS.i >= AN_) { var nb = $('#spNew'); nb.textContent = 'Finish and send my score'; nb.onclick = function () { root.innerHTML = '<div class="tk-big"><span>identified</span> <b>' + AS.ok + '/' + AN_ + '</b></div><p class="tk-note">Sending your score to your teacher…</p>'; A.done(AS.ok, AN_, { secs: Math.round((Date.now() - AS.t0) / 1000), qo: AS.log }); }; } return; }
      if (ok) $('#spSh').onclick = function () { B.share({ kicker: 'Identify the compound', title: 'I identified ' + g.c.n + ' from its spectra', big: p + ' pts', sub: 'Streak: ' + st.streak, lines: ['Mass spec, IR, ¹H NMR and UV-vis', 'Fewer spectra = more points'], url: 'bondline.site/whatisit', file: 'bondline-spectra', text: 'I identified ' + g.c.n + ' from its spectra on Bondline (' + p + ' points). Can you?', accent: '#2fbf71' }); };
    }
    fresh();
  });

  // =============== UV-vis and colour ===============
  var CONJ = [[1, 171, 'ethene'], [2, 217, 'buta-1,3-diene'], [3, 258, 'hexa-1,3,5-triene'], [4, 290, 'octatetraene'], [5, 334, 'decapentaene'], [8, 400, ''], [11, 450, 'β-carotene (carrots)'], [13, 480, '']];
  function lamFor(n) { for (var i = 0; i < CONJ.length - 1; i++) { var a = CONJ[i], b = CONJ[i + 1]; if (n <= b[0]) return a[1] + (b[1] - a[1]) * (n - a[0]) / (b[0] - a[0]); } return 480; }
  var WHEEL = [[400, 435, 'violet', 'yellow-green'], [435, 480, 'blue', 'yellow'], [480, 490, 'green-blue', 'orange'], [490, 500, 'blue-green', 'red'], [500, 560, 'green', 'purple'], [560, 580, 'yellow-green', 'violet'], [580, 595, 'yellow', 'blue'], [595, 605, 'orange', 'green-blue'], [605, 750, 'red', 'blue-green']];
  function wl(nm) { var r = 0, g = 0, b = 0; if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else r = 1; return 'rgb(' + [r, g, b].map(function (v) { return Math.round(255 * Math.max(0, Math.min(1, v))); }).join(',') + ')'; }
  B.def('uvvis', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-u="conj">Conjugation and colour</button><button data-u="beer">Beer–Lambert law</button></div><div id="uvB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-u]'); if (!b) return; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.u === 'conj' ? conj() : beer(); };
    conj();
    function conj() {
      $('#uvB').innerHTML = '<label class="tk-f"><span>Conjugated C=C double bonds in a chain: <b id="uvN">2</b></span><input type="range" id="uvS" min="1" max="13" value="2"></label><div id="uvO"></div><canvas class="tk-plot" id="uvP" style="height:220px"></canvas>';
      B.live($('#uvB'), function () {
        var n = +$('#uvS').value, lam = lamFor(n), nm = CONJ.filter(function (c) { return c[0] === n && c[2]; })[0];
        $('#uvN').textContent = n;
        var vis = lam >= 400, w = WHEEL.filter(function (x) { return lam >= x[0] && lam < x[1]; })[0];
        B.out('uvO', '<div class="tk-big"><span>λmax ≈</span> <b>' + Math.round(lam) + ' nm</b> <span>' + (nm ? esc(nm[2]) : '') + '</span></div>' +
          (vis ? '<div style="display:flex;gap:12px;align-items:center"><span style="width:40px;height:40px;border-radius:10px;display:inline-block;background:' + wl(lam) + '"></span> absorbs ' + w[2] + ' light, so it looks <b>' + w[3] + '</b>.</div>' : '<p>Absorbs only ultraviolet, so it looks colourless.</p>') +
          '<p class="tk-note">More conjugation spreads the π electrons over a longer chain. The gap between the highest occupied and lowest unoccupied π orbitals (HOMO–LUMO) shrinks, so longer wavelengths are absorbed. With about eight or more conjugated double bonds the absorption reaches the visible region: that’s why β-carotene (11) is orange and the indicator phenolphthalein turns pink when its conjugation grows in alkali.</p>');
        var pts = []; for (var l = 150; l <= 700; l += 2) pts.push([l, Math.exp(-Math.pow((l - lam) / 25, 2))]);
        B.plotXY($('#uvP'), [{ pts: pts, col: '#7a3fb0' }], { x0: 150, x1: 700, y0: 0, y1: 1.1, xlab: 'λ / nm', ylab: 'absorbance', bands: [], vlines: [{ x: 400, label: 'visible →', col: '#1f8a5b' }] });
      });
    }
    function beer() {
      $('#uvB').innerHTML = '<p>A = ε c l. Fill in any three; the empty box is worked out.</p><div class="tk-row">' + B.field('blA', 'Absorbance, A', '', {}) + B.field('blE', 'Molar absorptivity, ε', '12', { unit: 'dm³ mol⁻¹ cm⁻¹' }) + B.field('blC', 'Concentration, c', '0.050', { unit: 'mol dm⁻³' }) + B.field('blL', 'Path length, l', '1.00', { unit: 'cm' }) + '</div><div id="blO"></div><canvas class="tk-plot" id="blP" style="height:220px"></canvas>';
      B.live($('#uvB'), function () {
        var ids = ['blA', 'blE', 'blC', 'blL'], vals = ids.map(function (i) { return $('#' + i).value.trim() === '' ? null : +$('#' + i).value; }), empty = vals.map(function (v, i) { return v == null ? i : -1; }).filter(function (i) { return i >= 0; });
        if (empty.length !== 1) { B.out('blO', '<p class="tk-note">Leave exactly one box empty.</p>'); return; }
        var A = vals[0], e = vals[1], c = vals[2], l = vals[3], k = empty[0], r;
        if (k === 0) r = e * c * l; else if (k === 1) r = A / (c * l); else if (k === 2) r = A / (e * l); else r = A / (e * c);
        var names = ['A', 'ε', 'c', 'l'], units = ['', ' dm³ mol⁻¹ cm⁻¹', ' mol dm⁻³', ' cm'];
        B.out('blO', '<div class="tk-big"><span>' + names[k] + ' =</span> <b>' + B.sig(r, 3) + '</b><span>' + units[k] + '</span></div>' + (k === 0 && r > 2 ? '<p class="tk-note">Above A ≈ 2 less than 1% of the light gets through, so readings stop being reliable. Dilute the sample.</p>' : '') + '<p class="tk-note">Absorbance is proportional to concentration, which is why a calibration graph of A against c for standards is a straight line through the origin.</p>');
        var ee = k === 1 ? r : e, ll = k === 3 ? r : l; if (ee > 0 && ll > 0) { var cmax = (k === 2 ? r : c) * 2 || 0.1; B.plotXY($('#blP'), [{ pts: [[0, 0], [cmax, ee * ll * cmax]], col: '#1f5fd1' }], { x0: 0, x1: cmax, y0: 0, y1: Math.max(0.1, ee * ll * cmax * 1.05), xlab: 'c / mol dm⁻³', ylab: 'A', dots: [{ x: k === 2 ? r : c, y: k === 0 ? r : A }] }); }
      });
    }
  });
})();
