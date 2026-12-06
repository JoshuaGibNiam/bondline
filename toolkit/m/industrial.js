/* Bondline toolkit v45: run the plant. Haber and Contact processes (equilibrium yield from real thermodynamic data, a simple rate
   and cost model) and the chlor-alkali membrane cell (Faraday's laws). The economics are a teaching model, not real plant data. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, sig = B.sig;
  var R = 8.314;
  function bis(f, lo, hi) { for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (f(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; }
  // Haber: Kp for ½N2 + 3/2H2 → NH3 (Gillespie–Beattie fit), 1 : 3 feed. Returns equilibrium mole fraction of NH3.
  function habK(T) { return Math.pow(10, 2250.322 / T - 0.85340 - 1.51049 * Math.log10(T) - 25.8987e-5 * T + 14.8961e-8 * T * T); }
  function habY(Tc, P) { var k = habK(Tc + 273.15), x = bis(function (x) { var n = 4 - 2 * x; return (2 * x / n) / (Math.sqrt((1 - x) / n) * Math.pow((3 - 3 * x) / n, 1.5) * P) - k; }, 0, 0.99999); return 2 * x / (4 - 2 * x); }
  function habProd(Tc, P, cat) { var T = Tc + 273.15, r = (cat ? 1.2 : 0.012) * Math.exp(-120000 / R * (1 / T - 1 / 723)) * Math.pow(P / 200, 0.5); return habY(Tc, P) * (1 - Math.exp(-r)); }
  function habProfit(Tc, P, cat) { return 1000 * habProd(Tc, P, cat) - 0.2 * P - 0.0008 * P * P - 0.12 * (Tc - 25) - (cat ? 15 : 0); }
  // Contact: 2SO2 + O2 ⇌ 2SO3, ΔH = −197.8 kJ, ΔS = −188 J/K. Feed 10% SO2, 11% O2, 79% N2. Returns fractional conversion of SO2.
  function conK(T) { return Math.exp(-(-197800 + 188 * T) / (R * T)); }
  function conX(Tc, P) { var K = conK(Tc + 273.15); return bis(function (x) { var so2 = 10 * (1 - x), so3 = 10 * x, o2 = 11 - 5 * x, n = 100 - 5 * x; return (so3 * so3 * n) / (so2 * so2 * o2 * P) - K; }, 0, 0.999999); }
  function conProd(Tc, P, cat) { var T = Tc + 273.15, r = (cat ? 2.2 : 0.01) * Math.exp(-90000 / R * (1 / T - 1 / 700)) * Math.pow(P, 0.3); return conX(Tc, P) * (1 - Math.exp(-r)); }
  function conProfit(Tc, P, cat) { return 300 * conProd(Tc, P, cat) - 30 * (P - 1) - 2 * (P - 1) * (P - 1) - 0.08 * (Tc - 25) - (cat ? 10 : 0); }
  var PL = {
    haber: { t: 'Haber process: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ mol⁻¹', T: [250, 650, 10, 300], P: [10, 400, 10, 50], ind: [450, 200], cat: 'iron', prod: habProd, eq: function (t, p) { return habY(t, p); }, eqL: 'equilibrium NH₃ in the mixture', profit: habProfit, unit: 'atm',
      why: 'Fewer moles of gas on the right (4 → 2), so high pressure raises the yield, but compressors and thick-walled pipes get expensive and dangerous. The forward reaction is exothermic, so low temperature raises the yield, but then the reaction is far too slow even with the iron catalyst. Industry compromises at about 450 °C and 200 atm, gets roughly 15% per pass, and recycles the unreacted gases so nearly all of them end up as ammonia.' },
    contact: { t: 'Contact process: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −198 kJ mol⁻¹', T: [300, 700, 10, 350], P: [1, 10, 0.5, 6], ind: [450, 1.5], cat: 'vanadium(V) oxide', prod: conProd, eq: function (t, p) { return conX(t, p); }, eqL: 'equilibrium conversion of SO₂', profit: conProfit, unit: 'atm',
      why: 'The equilibrium already lies far to the right at 1–2 atm, so extra pressure gains very little and costs a lot. The reaction is exothermic: lower temperature means higher conversion but a slower rate, so plants run at about 420–450 °C over V₂O₅, cool the gas between catalyst beds, and absorb the SO₃ to reach over 99.5% overall. SO₃ goes into concentrated H₂SO₄ (making oleum), not straight into water, which would make a corrosive mist.' }
  };
  B.def('plant', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-pl="haber">Haber</button><button data-pl="contact">Contact</button><button data-pl="ca">Chlor-alkali</button></div><div id="plB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-pl]'); if (!b) return; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); b.dataset.pl === 'ca' ? ca() : run(b.dataset.pl); };
    run('haber');
    function run(k) {
      var p = PL[k], best = null;
      for (var t = p.T[0]; t <= p.T[1]; t += p.T[2] * 2) for (var pr = p.P[0]; pr <= p.P[1]; pr += p.P[2] * 2) { var v = p.profit(t, pr, true); if (!best || v > best[0]) best = [v, t, pr]; }
      $('#plB').innerHTML = '<p><b>' + p.t + '</b></p><p class="tk-note">You run the plant. Set the conditions to make the most money: yield, speed and running costs all count.</p>' +
        '<label class="tk-f"><span>Temperature: <b id="plTv"></b></span><input type="range" id="plT" min="' + p.T[0] + '" max="' + p.T[1] + '" step="' + p.T[2] + '" value="' + p.T[3] + '"></label>' +
        '<label class="tk-f" style="margin-top:8px"><span>Pressure: <b id="plPv"></b></span><input type="range" id="plP" min="' + p.P[0] + '" max="' + p.P[1] + '" step="' + p.P[2] + '" value="' + p.P[3] + '"></label>' +
        '<label style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" id="plC" checked> Use the ' + p.cat + ' catalyst</label>' +
        '<div class="tk-kpi" id="plK"></div><div class="tk-grid2"><canvas id="plH" style="width:100%;height:240px;border:1px solid var(--line);border-radius:14px"></canvas><div id="plX"></div></div><details style="margin-top:12px"><summary><b>What industry does, and why</b></summary><p>' + p.why + '</p></details>';
      var cv = $('#plH');
      function heat() {
        var dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; var x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
        var cat = $('#plC').checked, nx = 40, ny = 30, L = 44, Bt = H - 28, Rr = W - 8, T0 = 8, vals = [], lo = Infinity, hi = -Infinity;
        for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) { var t = p.T[0] + (p.T[1] - p.T[0]) * (i + .5) / nx, pr = p.P[0] + (p.P[1] - p.P[0]) * (j + .5) / ny, v = p.profit(t, pr, cat); vals.push([i, j, v]); lo = Math.min(lo, v); hi = Math.max(hi, v); }
        vals.forEach(function (c) { var f = (c[2] - lo) / (hi - lo || 1); x.fillStyle = 'hsl(' + (10 + 120 * f) + ',65%,' + (88 - 40 * f) + '%)'; x.fillRect(L + c[0] * (Rr - L) / nx, Bt - (c[1] + 1) * (Bt - T0) / ny, (Rr - L) / nx + 1, (Bt - T0) / ny + 1); });
        var t = +$('#plT').value, pr = +$('#plP').value, X = L + (t - p.T[0]) / (p.T[1] - p.T[0]) * (Rr - L), Y = Bt - (pr - p.P[0]) / (p.P[1] - p.P[0]) * (Bt - T0);
        var ix = L + (p.ind[0] - p.T[0]) / (p.T[1] - p.T[0]) * (Rr - L), iy = Bt - (p.ind[1] - p.P[0]) / (p.P[1] - p.P[0]) * (Bt - T0);
        x.strokeStyle = '#121a24'; x.lineWidth = 2; x.strokeRect(ix - 6, iy - 6, 12, 12); x.fillStyle = '#121a24'; x.beginPath(); x.arc(X, Y, 6, 0, 6.3); x.fill(); x.strokeStyle = '#fff'; x.stroke();
        x.fillStyle = '#5a6878'; x.font = '11px "Bricolage Grotesque",sans-serif'; x.textAlign = 'center'; x.fillText('temperature / °C  (' + p.T[0] + '–' + p.T[1] + ')', (L + Rr) / 2, H - 8); x.save(); x.translate(14, (T0 + Bt) / 2); x.rotate(-Math.PI / 2); x.fillText('pressure / atm', 0, 0); x.restore();
      }
      function upd() {
        var t = +$('#plT').value, pr = +$('#plP').value, cat = $('#plC').checked, eq = p.eq(t, pr), out = p.prod(t, pr, cat), pf = p.profit(t, pr, cat), score = Math.round(100 * Math.max(0, pf) / best[0]);
        $('#plTv').textContent = t + ' °C'; $('#plPv').textContent = pr + ' atm';
        $('#plK').innerHTML = '<div><small>' + p.eqL + '</small><b>' + (100 * eq).toFixed(1) + '%</b></div><div><small>reached per pass (rate-limited)</small><b>' + (100 * out).toFixed(1) + '%</b></div><div><small>profit score</small><b>' + score + '/100</b></div>';
        B.out('plX', '<p><b>●</b> your plant &nbsp; <b>□</b> typical industrial conditions (' + p.ind[0] + ' °C, ' + p.ind[1] + ' atm). Green is more profitable.</p><p>' + (!cat ? 'Without the catalyst, equilibrium is reached so slowly that hardly anything is made. A catalyst doesn’t change the yield at equilibrium; it gets you there faster.' : out < eq * 0.6 ? 'The rate is the problem: the mixture is nowhere near equilibrium by the time it leaves the reactor. A higher temperature speeds it up.' : eq < 0.15 && k === 'haber' ? 'The rate is fine but the equilibrium yield is low. Lower the temperature a little or raise the pressure.' : score > 85 ? 'Close to the best compromise. That’s about where industry runs.' : 'Running costs are eating the profit: very high temperature or pressure costs more than the extra product is worth.') + '</p><p class="tk-note">Best in this model: about ' + best[1] + ' °C and ' + best[2] + ' atm.</p>');
        heat();
      }
      $('#plB').addEventListener('input', upd); $('#plB').addEventListener('change', upd); B.onResize = heat; upd();
    }
    function ca() {
      $('#plB').innerHTML = '<p><b>Electrolysis of brine:</b> 2NaCl(aq) + 2H₂O(l) → Cl₂(g) + H₂(g) + 2NaOH(aq)</p><div class="tk-row">' + B.field('caI', 'Current', '300', { unit: 'kA' }) + B.field('caV', 'Cell voltage', '3.1', { unit: 'V' }) + B.field('caE', 'Current efficiency', '96', { unit: '%' }) + B.sel('caC', 'Cell type', [['m', 'Membrane cell (modern)'], ['d', 'Diaphragm cell'], ['h', 'Mercury cell (phased out)']], 'm') + '</div><div id="caO"></div>' +
        '<svg class="tk-svg" viewBox="0 0 520 200" role="img" aria-label="Membrane cell"><rect x="40" y="40" width="440" height="140" rx="10" fill="#eef6ff" stroke="#7d8a99" stroke-width="2"/><line x1="260" y1="40" x2="260" y2="180" stroke="#1f8a5b" stroke-width="4" stroke-dasharray="6 4"/><text x="260" y="32" text-anchor="middle" font-size="11" fill="#1f8a5b">ion-exchange membrane (only Na⁺ passes)</text>' +
        '<rect x="90" y="70" width="14" height="100" fill="#9aa7b6"/><text x="97" y="64" text-anchor="middle" font-size="12" font-weight="700">anode (+)</text><rect x="416" y="70" width="14" height="100" fill="#9aa7b6"/><text x="423" y="64" text-anchor="middle" font-size="12" font-weight="700">cathode (−)</text>' +
        '<text x="160" y="110" text-anchor="middle" font-size="12">2Cl⁻ → Cl₂ + 2e⁻</text><text x="160" y="130" text-anchor="middle" font-size="11" fill="#5a6878">brine in</text><text x="360" y="110" text-anchor="middle" font-size="12">2H₂O + 2e⁻ → H₂ + 2OH⁻</text><text x="360" y="130" text-anchor="middle" font-size="11" fill="#5a6878">NaOH(aq) out</text><text x="260" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#1f5fd1">Na⁺ →</text></svg>';
      B.live($('#plB'), function () {
        var I = +$('#caI').value * 1000, V = +$('#caV').value, eff = +$('#caE').value / 100, c = $('#caC').value;
        if (!(I > 0 && V > 0 && eff > 0 && eff <= 1)) { B.out('caO', B.err('Enter a positive current and voltage, and an efficiency up to 100%.')); return; }
        var mol = I * 3600 * eff / (2 * 96485), cl = mol * 70.90 / 1000, h2 = mol * 2.016 / 1000, naoh = 2 * mol * 40.00 / 1000, kwh = I * V / 1000, perT = kwh / (cl / 1000);
        B.out('caO', '<div class="tk-kpi"><div><small>Chlorine per hour</small><b>' + sig(cl, 3) + ' kg</b></div><div><small>Hydrogen per hour</small><b>' + sig(h2, 3) + ' kg</b></div><div><small>NaOH per hour</small><b>' + sig(naoh, 3) + ' kg</b></div><div><small>Energy per tonne of Cl₂</small><b>' + sig(perT, 3) + ' kWh</b></div></div>' +
          '<p>Moles of Cl₂ = It × efficiency ÷ 2F = ' + sig(I, 3) + ' A × 3600 s × ' + eff + ' ÷ (2 × 96 485) = ' + sig(mol, 4) + ' mol per hour.</p><p class="tk-note">' + { m: 'The membrane lets Na⁺ through but keeps Cl⁻ and OH⁻ apart, so the NaOH is pure and the chlorine doesn’t react with hydroxide.', d: 'An asbestos or polymer diaphragm separates the products less well, so the NaOH contains NaCl and must be concentrated by evaporation.', h: 'Sodium dissolves in a flowing mercury cathode. Mercury losses polluted rivers, so these cells were phased out (the Minamata Convention).' }[c] + ' All three products are sold: chlorine for PVC and water treatment, NaOH for soap, paper and aluminium, hydrogen as a fuel.</p>');
      });
    }
  });
})();
