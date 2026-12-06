/* Bondline toolkit v45: nuclear chemistry. Decay equations, a half-life simulator with dating, and the uranium-238 decay chain. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc, sig = B.sig;
  var SYM = {}; B.E.forEach(function (e) { SYM[e.z] = e.s; });
  function nuc(A, Z, html) { var s = SYM[Z] || '?'; return html === false ? s + '-' + A : '<span class="tk-sp" style="display:inline-flex;align-items:center;gap:1px"><span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:right"><span>' + A + '</span><span>' + Z + '</span></span><b>' + s + '</b></span>'; }
  function part(t) { return { a: nuc(4, 2).replace('<b>He</b>', '<b>He</b>'), bm: '<span class="tk-sp" style="display:inline-flex;align-items:center;gap:1px"><span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:right"><span>0</span><span>−1</span></span><b>e</b></span>', bp: '<span class="tk-sp" style="display:inline-flex;align-items:center;gap:1px"><span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:right"><span>0</span><span>+1</span></span><b>e</b></span>', g: '<b>γ</b>' }[t]; }
  var DK = { a: [-4, -2, 'Alpha (α)', 'A helium-4 nucleus leaves: mass number −4, atomic number −2. Heavy nuclei with too many nucleons do this.'], bm: [0, 1, 'Beta-minus (β⁻)', 'A neutron turns into a proton and an electron, which is ejected: mass number unchanged, atomic number +1. Nuclei with too many neutrons do this.'], bp: [0, -1, 'Beta-plus (β⁺, positron)', 'A proton turns into a neutron and a positron: atomic number −1. Nuclei with too few neutrons do this.'], ec: [0, -1, 'Electron capture', 'The nucleus captures an inner electron; a proton becomes a neutron: atomic number −1.'], g: [0, 0, 'Gamma (γ)', 'An excited nucleus gives out a high-energy photon. A and Z don’t change.'] };
  var ISO = [['C', 14, 6, 'bm', 5730, 'y', 'Carbon dating'], ['U', 238, 92, 'a', 4.47e9, 'y', 'Dating rocks'], ['U', 235, 92, 'a', 7.04e8, 'y', 'Nuclear fuel'], ['Ra', 226, 88, 'a', 1600, 'y', ''], ['Rn', 222, 86, 'a', 3.82, 'd', 'Radon gas in homes'], ['Am', 241, 95, 'a', 432, 'y', 'Smoke detectors'], ['Po', 210, 84, 'a', 138, 'd', ''],
    ['I', 131, 53, 'bm', 8.02, 'd', 'Treating thyroid cancer'], ['Co', 60, 27, 'bm', 5.27, 'y', 'Radiotherapy, sterilising food'], ['Sr', 90, 38, 'bm', 28.8, 'y', 'Fission product'], ['H', 3, 1, 'bm', 12.3, 'y', 'Tritium, glow signs'], ['P', 32, 15, 'bm', 14.3, 'd', 'Tracer in biology'], ['Cs', 137, 55, 'bm', 30.2, 'y', ''],
    ['F', 18, 9, 'bp', 110, 'min', 'PET scans'], ['Na', 22, 11, 'bp', 2.6, 'y', ''], ['K', 40, 19, 'bm', 1.25e9, 'y', 'K–Ar dating'], ['Tc', 99, 43, 'g', 6.01, 'h', 'Tc-99m: medical imaging']];
  var UNIT = { s: 1, min: 60, h: 3600, d: 86400, y: 3.156e7 };
  B.def('nuclear', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-n="eq">Decay equations</button><button data-n="half">Half-life and dating</button><button data-n="chain">U-238 decay chain</button></div><div id="nuB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-n]'); if (!b) return; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); ({ eq: eqs, half: half, chain: chain })[b.dataset.n](); };
    eqs();
    function eqs() {
      $('#nuB').innerHTML = '<div class="tk-row">' + B.sel('nuI', 'Nuclide', ISO.map(function (x, i) { return [i, x[0] + '-' + x[1] + (x[6] ? ' (' + x[6] + ')' : '')]; }), 0) + B.sel('nuD', 'Decay', Object.keys(DK).map(function (k) { return [k, DK[k][2]]; }), 'bm') + '</div><div id="nuO"></div><h3>Practice</h3><div id="nuQ"></div>';
      $('#nuI').onchange = function () { $('#nuD').value = ISO[+this.value][3]; draw(); }; $('#nuD').onchange = draw;
      function draw() {
        var x = ISO[+$('#nuI').value], d = DK[$('#nuD').value], k = $('#nuD').value, A2 = x[1] + d[0], Z2 = x[2] + d[1];
        var lhs = nuc(x[1], x[2]) + (k === 'ec' ? ' + ' + part('bm') : ''), rhs = (k === 'g' ? nuc(x[1], x[2]) + ' + ' + part('g') : nuc(A2, Z2) + (k === 'a' ? ' + ' + part('a') : k === 'bm' ? ' + ' + part('bm') + ' + ν̄' : k === 'bp' ? ' + ' + part('bp') + ' + ν' : ' + ν'));
        B.out('nuO', '<div class="tk-eq">' + lhs + '<span class="ar">→</span>' + rhs + '</div><p>' + d[3] + '</p><p class="tk-note">Check: mass numbers ' + x[1] + ' = ' + A2 + (k === 'a' ? ' + 4' : '') + '; atomic numbers ' + x[2] + (k === 'ec' ? ' − 1' : '') + ' = ' + Z2 + (k === 'a' ? ' + 2' : k === 'bm' ? ' − 1' : k === 'bp' ? ' + 1' : '') + '. ' + (k !== x[3] ? 'In reality ' + x[0] + '-' + x[1] + ' decays by ' + DK[x[3]][2].toLowerCase() + '.' : 'Half-life: ' + x[4] + ' ' + x[5] + '.') + '</p>');
      }
      draw(); quiz();
      function quiz() {
        var x = ISO[Math.floor(Math.random() * ISO.length)], k = x[3] === 'g' ? 'a' : x[3], d = DK[k], A2 = x[1] + d[0], Z2 = x[2] + d[1];
        $('#nuQ').innerHTML = '<p>' + x[0] + '-' + x[1] + ' (Z = ' + x[2] + ') undergoes ' + d[2].toLowerCase() + ' decay. What is the product?</p><div class="tk-row">' + B.field('nqA', 'Mass number', '') + B.field('nqZ', 'Atomic number', '') + B.field('nqS', 'Symbol', '', { type: 'text' }) + '<span><button class="tk-btn pri" id="nqG">Check</button></span></div><div id="nqF"></div>';
        $('#nqG').onclick = function () { var a = +$('#nqA').value, z = +$('#nqZ').value, s = $('#nqS').value.trim(), ok = a === A2 && z === Z2 && s.toLowerCase() === SYM[Z2].toLowerCase(); var mis = !ok && a === A2 && z === x[2] - d[1] && d[1] ? 'You moved the atomic number the wrong way. β⁻ adds a proton (Z + 1); α and β⁺ take them away.' : !ok && k === 'a' && a === x[1] - 2 ? 'An α particle has mass number 4, not 2.' : !ok && z === Z2 && s.toLowerCase() !== SYM[Z2].toLowerCase() ? 'Right numbers. The symbol comes from the new atomic number: Z = ' + Z2 + ' is ' + SYM[Z2] + '.' : '';
          B.out('nqF', '<p class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Correct: ' : 'The product is ') + nuc(A2, Z2) + ' (' + SYM[Z2] + '-' + A2 + ').</p>' + (mis ? '<div class="tk-mis">' + mis + '</div>' : '') + '<button class="tk-btn" id="nqN">Another</button>'); $('#nqN').onclick = quiz; };
      }
    }
    function half() {
      $('#nuB').innerHTML = '<div class="tk-row">' + B.sel('nhI', 'Isotope', ISO.map(function (x, i) { return [i, x[0] + '-' + x[1] + ' (t½ = ' + x[4] + ' ' + x[5] + ')']; }), 0) + '<span><button class="tk-btn pri" id="nhGo">Run the simulation</button></span></div>' +
        '<div class="tk-grid2"><canvas id="nhDots" style="width:100%;height:260px;border:1px solid var(--line);border-radius:14px;background:#fbfcfe"></canvas><canvas class="tk-plot" id="nhP" style="height:260px;margin:0"></canvas></div><p class="tk-note" id="nhT">400 nuclei. Each one has a 50% chance of decaying in every half-life, but you can’t predict which.</p>' +
        '<h3>Dating calculator</h3><div class="tk-row">' + B.field('nhF', 'Fraction of the original isotope left', '0.25') + '</div><div id="nhO"></div>';
      var raf = 0;
      function sim() {
        cancelAnimationFrame(raf); var x = ISO[+$('#nhI').value], N0 = 400, alive = new Array(N0).fill(true), t = 0, hist = [[0, N0]], cv = $('#nhDots'), ctx = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
        cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var W = cv.clientWidth, H = cv.clientHeight, cols = 20, step = Math.min(W, H) / (cols + 1), last = performance.now();
        (function fr(now) {
          if (!document.getElementById('nhDots')) return;
          var dt = Math.min(0.05, (now - last) / 1000) * 0.6; last = now; t += dt; // t in half-lives
          var p = 1 - Math.pow(0.5, dt); for (var i = 0; i < N0; i++) if (alive[i] && Math.random() < p) alive[i] = false;
          var n = alive.filter(Boolean).length; hist.push([t, n]);
          ctx.clearRect(0, 0, W, H); for (var j = 0; j < N0; j++) { ctx.fillStyle = alive[j] ? '#d33f49' : '#cfd8e3'; ctx.beginPath(); ctx.arc((W - cols * step) / 2 + (j % cols + .5) * step, (H - cols * step) / 2 + (Math.floor(j / cols) + .5) * step, step * .36, 0, 6.3); ctx.fill(); }
          var th = []; for (var k = 0; k <= 60; k++) th.push([k / 10, N0 * Math.pow(.5, k / 10)]);
          B.plotXY($('#nhP'), [{ pts: th, col: '#9aa7b6', w: 1.5 }, { pts: hist, col: '#d33f49' }], { x0: 0, x1: 6, y0: 0, y1: N0, xlab: 'time / half-lives (1 = ' + x[4] + ' ' + x[5] + ')', ylab: 'undecayed nuclei', vlines: [1, 2, 3].map(function (m) { return { x: m, label: '', col: 'rgba(31,95,209,.35)' }; }) });
          $('#nhT').textContent = 'After ' + t.toFixed(1) + ' half-lives (' + sig(t * x[4], 3) + ' ' + x[5] + '): ' + n + ' of 400 left. Theory says ' + Math.round(N0 * Math.pow(.5, t)) + '. Random decay makes the real curve wobble around the smooth one.';
          if (t < 6 && n > 0) raf = requestAnimationFrame(fr);
        })(last);
      }
      B.cleanup = function () { cancelAnimationFrame(raf); };
      $('#nhGo').onclick = sim;
      function dating() {
        var x = ISO[+$('#nhI').value], f = +$('#nhF').value;
        if (!(f > 0 && f < 1)) { B.out('nhO', B.err('Enter a fraction between 0 and 1, for example 0.25.')); return; }
        var nh = Math.log(f) / Math.log(0.5), age = nh * x[4];
        B.out('nhO', '<p>N = N₀ (½)<sup>t / t½</sup>, so t = t½ × log(N/N₀) ÷ log(½) = ' + x[4] + ' × ' + sig(nh, 3) + '</p><div class="tk-big"><span>age</span> <b>' + sig(age, 3) + ' ' + x[5] + '</b> <span>(' + sig(nh, 3) + ' half-lives)</span></div>' + (x[0] === 'C' ? '<p class="tk-note">Carbon dating works for things that were once alive, up to about 50,000 years (roughly nine half-lives). After that too little ¹⁴C is left to measure.</p>' : ''));
      }
      $('#nhI').onchange = dating; $('#nhF').oninput = dating; dating();
    }
    function chain() {
      // [A, Z, decay to next, half-life text]
      var CH = [[238, 92, 'a', '4.47 × 10⁹ y'], [234, 90, 'bm', '24.1 d'], [234, 91, 'bm', '1.17 min'], [234, 92, 'a', '2.45 × 10⁵ y'], [230, 90, 'a', '7.54 × 10⁴ y'], [226, 88, 'a', '1600 y'], [222, 86, 'a', '3.82 d'], [218, 84, 'a', '3.10 min'], [214, 82, 'bm', '26.8 min'], [214, 83, 'bm', '19.9 min'], [214, 84, 'a', '164 μs'], [210, 82, 'bm', '22.2 y'], [210, 83, 'bm', '5.01 d'], [210, 84, 'a', '138 d'], [206, 82, null, 'stable']];
      var W = 640, H = 420, L = 60, Bt = H - 40, z0 = 80, z1 = 93, n0 = 122, n1 = 148, px = function (z) { return L + (z - z0) / (z1 - z0) * (W - L - 20); }, py = function (n) { return Bt - (n - n0) / (n1 - n0) * (Bt - 20); };
      var s = '<svg class="tk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Uranium-238 decay chain on a chart of neutrons against protons">';
      for (var z = z0; z <= z1; z++) s += '<text x="' + px(z) + '" y="' + (Bt + 18) + '" text-anchor="middle" font-size="10" fill="#5a6878">' + z + '</text>';
      for (var n = n0; n <= n1; n += 2) s += '<line x1="' + L + '" x2="' + (W - 20) + '" y1="' + py(n) + '" y2="' + py(n) + '" stroke="#eef1f5"/><text x="' + (L - 8) + '" y="' + (py(n) + 4) + '" text-anchor="end" font-size="10" fill="#5a6878">' + n + '</text>';
      s += '<text x="' + (W - 20) + '" y="' + (H - 4) + '" text-anchor="end" font-size="11" font-weight="600">protons, Z</text><text x="14" y="200" font-size="11" font-weight="600" transform="rotate(-90 14 200)">neutrons, N</text>';
      CH.forEach(function (c, i) { if (!c[2]) return; var d = CH[i + 1], x1 = px(c[1]), y1 = py(c[0] - c[1]), x2 = px(d[1]), y2 = py(d[0] - d[1]), col = c[2] === 'a' ? '#d33f49' : '#1f5fd1'; s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="2.2" marker-end="url(#nar' + c[2] + ')"/>'; });
      s = s.replace('<svg class="tk-svg"', '<svg class="tk-svg"') + '<defs><marker id="nara" viewBox="0 0 10 10" refX="16" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d33f49"/></marker><marker id="narbm" viewBox="0 0 10 10" refX="16" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1f5fd1"/></marker></defs>';
      CH.forEach(function (c, i) { var x = px(c[1]), y = py(c[0] - c[1]); s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + (i === CH.length - 1 ? '#1f8a5b' : '#fff') + '" stroke="#3a4655" stroke-width="1.5"><title>' + SYM[c[1]] + '-' + c[0] + ', t½ ' + c[3] + '</title></circle><text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="' + (i === CH.length - 1 ? '#fff' : '#121a24') + '">' + SYM[c[1]] + c[0] + '</text>'; });
      s += '</svg>';
      $('#nuB').innerHTML = s + '<p><span class="tk-good" style="color:#d33f49">Red: α</span> (two protons and two neutrons lost, moving diagonally down-left). <span style="color:#1f5fd1;font-weight:700">Blue: β⁻</span> (a neutron becomes a proton, moving up-right). Uranium-238 reaches stable lead-206 after 8 α and 6 β⁻ decays.</p>' +
        '<table class="tk-t"><thead><tr><th>Nuclide</th><th>Decay</th><th>Half-life</th></tr></thead><tbody>' + CH.map(function (c) { return '<tr><td>' + nuc(c[0], c[1]) + ' ' + SYM[c[1]] + '-' + c[0] + '</td><td>' + (c[2] ? DK[c[2]][2] : 'stable') + '</td><td>' + c[3] + '</td></tr>'; }).join('') + '</tbody></table><p class="tk-note">Radon-222 is a gas, so it escapes from rocks into houses. Breathing it in puts α emitters (its decay products) inside the lungs.</p>';
    }
  });
})();
