/* Bondline toolkit v45: biochemistry. Peptide builder and enzyme kinetics. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc, sig = B.sig;
  // [one-letter, three-letter, name, side chain (R), class, average residue mass, side-chain pKa or null, charge sign of side chain when protonated: +1 basic, 0 acidic]
  var AA = [
    ['G', 'Gly', 'glycine', 'H', 'np', 57.05], ['A', 'Ala', 'alanine', 'CH₃', 'np', 71.08], ['V', 'Val', 'valine', 'CH(CH₃)₂', 'np', 99.13], ['L', 'Leu', 'leucine', 'CH₂CH(CH₃)₂', 'np', 113.16],
    ['I', 'Ile', 'isoleucine', 'CH(CH₃)CH₂CH₃', 'np', 113.16], ['M', 'Met', 'methionine', 'CH₂CH₂SCH₃', 'np', 131.19], ['F', 'Phe', 'phenylalanine', 'CH₂C₆H₅', 'np', 147.18], ['W', 'Trp', 'tryptophan', 'CH₂-indole', 'np', 186.21],
    ['P', 'Pro', 'proline', 'ring to N', 'np', 97.12], ['S', 'Ser', 'serine', 'CH₂OH', 'p', 87.08], ['T', 'Thr', 'threonine', 'CH(OH)CH₃', 'p', 101.10], ['C', 'Cys', 'cysteine', 'CH₂SH', 'p', 103.14, 8.18, 0],
    ['Y', 'Tyr', 'tyrosine', 'CH₂C₆H₄OH', 'p', 163.18, 10.07, 0], ['N', 'Asn', 'asparagine', 'CH₂CONH₂', 'p', 114.10], ['Q', 'Gln', 'glutamine', 'CH₂CH₂CONH₂', 'p', 128.13],
    ['D', 'Asp', 'aspartic acid', 'CH₂COOH', 'a', 115.09, 3.65, 0], ['E', 'Glu', 'glutamic acid', 'CH₂CH₂COOH', 'a', 129.12, 4.25, 0],
    ['K', 'Lys', 'lysine', '(CH₂)₄NH₂', 'b', 128.17, 10.53, 1], ['R', 'Arg', 'arginine', '(CH₂)₃NHC(=NH)NH₂', 'b', 156.19, 12.48, 1], ['H', 'His', 'histidine', 'CH₂-imidazole', 'b', 137.14, 6.0, 1]
  ];
  var BY = {}; AA.forEach(function (a) { BY[a[0]] = a; });
  var CLS = { np: ['Non-polar', '#f0a500'], p: ['Polar', '#1f8a5b'], a: ['Acidic (−)', '#d33f49'], b: ['Basic (+)', '#1f5fd1'] };
  function charge(seq, pH) {
    if (!seq.length) return 0;
    var q = 1 / (1 + Math.pow(10, pH - 9.6)) - 1 / (1 + Math.pow(10, 2.34 - pH));
    seq.forEach(function (c) { var a = BY[c]; if (a[6] == null) return; q += a[7] ? 1 / (1 + Math.pow(10, pH - a[6])) : -1 / (1 + Math.pow(10, a[6] - pH)); });
    return q;
  }
  function pI(seq) { var lo = 0, hi = 14; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (charge(seq, m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
  B.def('peptide', function (root) {
    var seq = (B.store('peptide') || 'GAFK').split('').filter(function (c) { return BY[c]; }).slice(0, 12);
    root.innerHTML = '<p class="tk-note">Tap amino acids to add them to the C-terminal end (up to 12). Tap a residue in the chain to remove it.</p><div class="tk-chips" id="ppA">' + AA.map(function (a) { return '<button data-a="' + a[0] + '" style="border-color:' + CLS[a[4]][1] + '" title="' + a[2] + '">' + a[1] + '</button>'; }).join('') + '</div>' +
      '<div class="tk-chips" style="margin:6px 0 2px">' + Object.keys(CLS).map(function (k) { return '<span class="tk-tag" style="background:#fff;border:1px solid ' + CLS[k][1] + ';color:' + CLS[k][1] + '">' + CLS[k][0] + '</span>'; }).join('') + '</div>' +
      '<div id="ppSvg"></div><label class="tk-f" style="max-width:420px"><span>pH: <b id="ppPh">7.0</b></span><input type="range" id="ppS" min="0" max="14" step="0.5" value="7"></label><div id="ppOut"></div><div class="tk-row"><button class="tk-btn" id="ppHyd">Hydrolyse it</button><button class="tk-btn" id="ppClr">Clear</button><button class="tk-btn" id="ppRnd">Random peptide</button></div><div id="ppH"></div>';
    $('#ppA').onclick = function (e) { var b = e.target.closest('[data-a]'); if (b && seq.length < 12) { seq.push(b.dataset.a); draw(); } };
    $('#ppS').oninput = draw;
    $('#ppClr').onclick = function () { seq = []; draw(); };
    $('#ppRnd').onclick = function () { seq = []; for (var i = 0; i < 6; i++) seq.push(AA[Math.floor(Math.random() * 20)][0]); draw(); };
    $('#ppHyd').onclick = function () {
      if (seq.length < 2) { B.out('ppH', '<p class="tk-note">You need at least two residues to hydrolyse.</p>'); return; }
      var uniq = {}; seq.forEach(function (c) { uniq[c] = (uniq[c] || 0) + 1; });
      B.out('ppH', '<div class="tk-box"><p><b>Hydrolysis</b> (6 mol dm⁻³ HCl, reflux for 24 hours, or a protease): ' + (seq.length - 1) + ' H₂O are added back, one across each peptide bond, giving:</p><p>' + Object.keys(uniq).map(function (c) { return (uniq[c] > 1 ? uniq[c] + ' × ' : '') + BY[c][2]; }).join(', ') + '</p><p class="tk-note">You could then separate and identify them by paper or thin-layer chromatography and ninhydrin, comparing Rf values with standards. Hydrolysis tells you which amino acids are present but not their order.</p></div>');
    };
    root.addEventListener('click', function (e) { var r = e.target.closest('[data-rm]'); if (r) { seq.splice(+r.getAttribute('data-rm'), 1); draw(); } });
    function draw() {
      B.store('peptide', seq.join('')); B.out('ppH', '');
      var pH = +$('#ppS').value; $('#ppPh').textContent = pH.toFixed(1);
      var n = seq.length, W = Math.max(560, 90 + n * 112), H = 190, s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Peptide chain" style="min-width:' + Math.min(W, 900) + 'px">';
      if (!n) s += '<text x="20" y="100" font-size="14" fill="#5a6878">Add an amino acid to start the chain.</text>';
      var nPlus = pH < 9.6, cMinus = pH > 2.34;
      if (n) s += '<text x="10" y="104" font-size="13" font-weight="700" fill="#1f5fd1">' + (nPlus ? 'H₃N⁺' : 'H₂N') + '</text>';
      seq.forEach(function (c, i) {
        var a = BY[c], x = 56 + i * 112, up = i % 2 === 0, col = CLS[a[4]][1];
        // backbone: N–Cα–C(=O)
        s += '<line x1="' + (x) + '" y1="100" x2="' + (x + 30) + '" y2="' + (up ? 80 : 120) + '" stroke="#3a4655" stroke-width="2"/><line x1="' + (x + 30) + '" y1="' + (up ? 80 : 120) + '" x2="' + (x + 66) + '" y2="100" stroke="#3a4655" stroke-width="2"/>';
        s += '<line x1="' + (x + 66) + '" y1="100" x2="' + (x + 66) + '" y2="' + (up ? 132 : 68) + '" stroke="#3a4655" stroke-width="2"/><line x1="' + (x + 70) + '" y1="100" x2="' + (x + 70) + '" y2="' + (up ? 132 : 68) + '" stroke="#3a4655" stroke-width="2"/><text x="' + (x + 68) + '" y="' + (up ? 148 : 60) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#d33f49">O</text>';
        s += '<line x1="' + (x + 30) + '" y1="' + (up ? 80 : 120) + '" x2="' + (x + 30) + '" y2="' + (up ? 46 : 154) + '" stroke="' + col + '" stroke-width="2"/>';
        var R = a[3]; if (a[6] != null) { if (a[4] === 'a' && pH > a[6]) R = R.replace(/COOH$/, 'COO⁻').replace(/SH$/, 'S⁻').replace(/OH$/, 'O⁻'); if (a[4] === 'p' && pH > a[6]) R = R.replace(/SH$/, 'S⁻').replace(/OH$/, 'O⁻'); if (a[4] === 'b' && pH < a[6]) R = R.replace(/NH₂$/, 'NH₃⁺').replace('imidazole', 'imidazolium⁺') + (c === 'R' ? '⁺' : ''); }
        s += '<g data-rm="' + i + '" style="cursor:pointer"><rect x="' + (x - 14) + '" y="' + (up ? 8 : 156) + '" width="88" height="30" rx="8" fill="#fff" stroke="' + col + '"/><text x="' + (x + 30) + '" y="' + (up ? 21 : 169) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + col + '">' + esc(a[1]) + '</text><text x="' + (x + 30) + '" y="' + (up ? 33 : 181) + '" text-anchor="middle" font-size="9" fill="#3a4655">' + esc(R.length > 16 ? R.slice(0, 15) + '…' : R) + '</text></g>';
        if (i < n - 1) { s += '<line x1="' + (x + 70) + '" y1="100" x2="' + (x + 100) + '" y2="100" stroke="#d33f49" stroke-width="3"/><text x="' + (x + 86) + '" y="' + (up ? 118 : 92) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#3a4655">' + (c === 'P' || seq[i + 1] === 'P' ? 'N' : 'NH') + '</text>'; }
      });
      if (n) s += '<text x="' + (56 + (n - 1) * 112 + 74) + '" y="104" font-size="13" font-weight="700" fill="#d33f49">' + (cMinus ? 'O⁻' : 'OH') + '</text>';
      s += '</svg>';
      B.out('ppSvg', '<div style="overflow-x:auto">' + s + '</div>');
      if (!n) { B.out('ppOut', ''); return; }
      var M = seq.reduce(function (t, c) { return t + BY[c][5]; }, 18.02), q = charge(seq, pH), p = pI(seq);
      B.out('ppOut', '<table class="tk-t"><tbody><tr><th>Sequence (N → C)</th><td><b>' + seq.map(function (c) { return BY[c][1]; }).join('–') + '</b> <span class="tk-note">(' + seq.join('') + ')</span></td></tr><tr><th>Peptide bonds (red)</th><td>' + (n - 1) + ', so ' + (n - 1) + ' H₂O lost in condensation</td></tr><tr><th>Molar mass</th><td>' + sig(M, 5) + ' g mol⁻¹</td></tr><tr><th>Net charge at pH ' + pH.toFixed(1) + '</th><td>' + (q > 0 ? '+' : q < 0 ? '−' : '') + Math.abs(q).toFixed(1) + '</td></tr><tr><th>Isoelectric point (pI)</th><td>' + p.toFixed(1) + '</td></tr></tbody></table>' +
        '<p class="tk-note">At its pI the peptide has no overall charge, so in electrophoresis it doesn’t move. Below the pI it is positive and moves to the cathode; above, it is negative and moves to the anode. pKa values are typical free amino acid values, so treat the charge and pI as estimates.</p>');
    }
    draw();
  });

  // =============== Enzyme kinetics ===============
  var ENZ = [['amylase', 'Salivary amylase', 7.0, 37, 'starch → maltose'], ['pepsin', 'Pepsin (stomach)', 2.0, 37, 'proteins → peptides'], ['trypsin', 'Trypsin (small intestine)', 8.0, 37, 'proteins → peptides'], ['taq', 'Taq polymerase (hot-spring bacterium)', 8.5, 72, 'copies DNA in PCR']];
  B.def('enzyme', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-e="mm">Michaelis–Menten and inhibitors</button><button data-e="env">Temperature and pH</button></div><div id="ezB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-e]'); if (!b) return; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.e === 'mm' ? mm() : env(); };
    mm();
    function mm() {
      $('#ezB').innerHTML = '<div class="tk-row">' + B.field('ezV', 'Vmax', '100', { unit: 'μmol min⁻¹' }) + B.field('ezK', 'Km', '2.0', { unit: 'mmol dm⁻³' }) + B.sel('ezT', 'Inhibitor', [['none', 'None'], ['comp', 'Competitive'], ['non', 'Non-competitive'], ['unc', 'Uncompetitive']], 'comp') + B.field('ezI', '[I] ÷ Ki', '2') + B.sel('ezP', 'Plot', [['mm', 'Rate against [S]'], ['lb', 'Lineweaver–Burk (1/v against 1/[S])']], 'mm') + '</div><canvas class="tk-plot" id="ezC" style="height:280px"></canvas><div id="ezO"></div>';
      B.live($('#ezB'), function () {
        var V = +$('#ezV').value, K = +$('#ezK').value, t = $('#ezT').value, a = 1 + Math.max(0, +$('#ezI').value || 0), lb = $('#ezP').value === 'lb';
        if (!(V > 0 && K > 0)) { B.out('ezO', B.err('Vmax and Km must be positive.')); return; }
        var Va = t === 'non' || t === 'unc' ? V / a : V, Ka = t === 'comp' ? K * a : t === 'unc' ? K / a : K; if (t === 'none') { Va = V; Ka = K; }
        var sMax = K * 10, f = function (VV, KK) { var p = []; for (var i = 1; i <= 200; i++) { var S = sMax * i / 200; p.push(lb ? [1 / S, KK / VV / S + 1 / VV] : [S, VV * S / (KK + S)]); } return p; };
        var ser = [{ pts: f(V, K), col: '#1f5fd1' }]; if (t !== 'none') ser.push({ pts: f(Va, Ka), col: '#d33f49' });
        if (lb) { var x1 = 2 / K, ser2 = ser.map(function (s, k) { var VV = k ? Va : V, KK = k ? Ka : K, pts = []; for (var x = -1 / KK; x <= x1; x += x1 / 100) pts.push([x, KK / VV * x + 1 / VV]); return { pts: pts, col: s.col }; }); var ymax = Math.max(K / V * x1 + 1 / V, Ka / Va * x1 + 1 / Va) * 1.1; B.plotXY($('#ezC'), ser2, { x0: -1.2 / Math.min(K, Ka), x1: x1, y0: 0, y1: ymax, xlab: '1/[S]', ylab: '1/v', legend: [{ col: '#1f5fd1', label: 'no inhibitor' }].concat(t !== 'none' ? [{ col: '#d33f49', label: 'with inhibitor' }] : []) }); }
        else B.plotXY($('#ezC'), ser, { x0: 0, x1: sMax, y0: 0, y1: V * 1.08, xlab: '[S] / mmol dm⁻³', ylab: 'rate', vlines: [{ x: K, label: 'Km', col: '#1f5fd1' }].concat(t !== 'none' && Ka !== K ? [{ x: Ka, label: 'apparent Km', col: '#d33f49', row: 1 }] : []), legend: [{ col: '#1f5fd1', label: 'no inhibitor' }].concat(t !== 'none' ? [{ col: '#d33f49', label: 'with inhibitor' }] : []) });
        var txt = { none: 'Rate = Vmax[S] ÷ (Km + [S]). At low [S] the rate is roughly proportional to [S] (first order); at high [S] every active site is busy and the rate levels off at Vmax (zero order). Km is the [S] that gives half of Vmax: a small Km means the enzyme binds its substrate tightly.',
          comp: 'A competitive inhibitor looks like the substrate and binds to the active site. Enough substrate out-competes it, so Vmax is unchanged but Km goes up (×' + a.toFixed(1) + '). On a Lineweaver–Burk plot the lines meet on the y-axis. Example: methanol poisoning is treated with ethanol, which competes for alcohol dehydrogenase.',
          non: 'A non-competitive inhibitor binds somewhere else (an allosteric site) and changes the active site’s shape. Adding more substrate can’t overcome it: Vmax falls (÷' + a.toFixed(1) + ') and Km stays the same. The Lineweaver–Burk lines meet on the x-axis. Heavy metal ions such as Hg²⁺ and Pb²⁺ act like this.',
          unc: 'An uncompetitive inhibitor binds only to the enzyme–substrate complex. Vmax and Km both fall by the same factor, so the Lineweaver–Burk lines are parallel.' }[t];
        B.out('ezO', '<div class="tk-kpi"><div><small>Vmax</small><b>' + sig(Va, 3) + '</b></div><div><small>Km</small><b>' + sig(Ka, 3) + '</b></div></div><p>' + txt + '</p>');
      });
    }
    function env() {
      $('#ezB').innerHTML = '<div class="tk-row">' + B.sel('ezE', 'Enzyme', ENZ.map(function (e, i) { return [i, e[1]]; }), 0) + '</div><label class="tk-f"><span>Temperature: <b id="ezTv">37 °C</b></span><input type="range" id="ezTs" min="0" max="100" value="37"></label><label class="tk-f" style="margin-top:8px"><span>pH: <b id="ezPv">7.0</b></span><input type="range" id="ezPs" min="0" max="14" step="0.5" value="7"></label><div class="tk-grid2"><canvas class="tk-plot" id="ezC1" style="height:220px"></canvas><canvas class="tk-plot" id="ezC2" style="height:220px"></canvas></div><div id="ezO2"></div>';
      function act(e, T, pH) { var To = e[3], up = Math.exp(0.07 * (T - To)), den = 1 / (1 + Math.exp((T - To - 8) / 3)), ph = Math.exp(-Math.pow((pH - e[2]) / 1.4, 2)); return Math.min(1.2, up) * den * ph; }
      B.live($('#ezB'), function () {
        var e = ENZ[+$('#ezE').value], T = +$('#ezTs').value, pH = +$('#ezPs').value; $('#ezTv').textContent = T + ' °C'; $('#ezPv').textContent = pH.toFixed(1);
        var norm = Math.max.apply(null, Array.from({ length: 101 }, function (_, t) { return act(e, t, e[2]); })), r = act(e, T, pH) / norm;
        var p1 = [], p2 = []; for (var t = 0; t <= 100; t++) p1.push([t, act(e, t, pH) / norm]); for (var h = 0; h <= 14; h += 0.1) p2.push([h, act(e, T, h) / norm]);
        B.plotXY($('#ezC1'), [{ pts: p1, col: '#d33f49' }], { x0: 0, x1: 100, y0: 0, y1: 1.1, xlab: 'T / °C', ylab: 'rate', dots: [{ x: T, y: r }] });
        B.plotXY($('#ezC2'), [{ pts: p2, col: '#1f5fd1' }], { x0: 0, x1: 14, y0: 0, y1: 1.1, xlab: 'pH', ylab: 'rate', dots: [{ x: pH, y: r, col: '#1f5fd1' }] });
        var hot = T > e[3] + 8, ph = Math.abs(pH - e[2]) > 2.5;
        B.out('ezO2', '<div class="tk-big"><span>activity</span> <b>' + Math.round(100 * r) + '%</b> <span>of its best (' + esc(e[4]) + ')</span></div><p>' + (hot ? 'Above the optimum, vibrations break the hydrogen bonds, ionic bonds and disulfide bridges that hold the tertiary structure. The active site changes shape and the enzyme is <b>denatured</b>: this is permanent.' : T < e[3] - 15 ? 'Cold: molecules move slowly, so fewer enzyme–substrate collisions happen. The enzyme isn’t damaged and works again when warmed.' : 'Near the optimum temperature: lots of successful collisions and the active site keeps its shape.') + ' ' + (ph ? 'This pH is far from the optimum (' + e[2] + '): H⁺ or OH⁻ change the charges on R groups in the active site, breaking the ionic and hydrogen bonds that bind the substrate.' : '') + '</p>');
      });
    }
  });
})();
