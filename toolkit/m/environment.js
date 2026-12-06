/* Bondline toolkit v45: environmental chemistry. Ozone depletion, acid rain and greenhouse gases. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, esc = B.esc, sig = B.sig;
  var OZ = [
    ['O₂ + UV (λ < 242 nm) → 2O•', 'High in the stratosphere, short-wave UV splits oxygen molecules into oxygen atoms (radicals).'],
    ['O• + O₂ → O₃', 'An oxygen atom joins an O₂ molecule: ozone forms.'],
    ['O₃ + UV (λ < 320 nm) → O₂ + O•', 'Ozone absorbs the harmful UV-B and UV-C that would otherwise reach the ground. It splits, then re-forms: this cycle turns UV into heat. Formation and breakdown balance, so the amount of ozone stays steady.'],
    ['CCl₂F₂ + UV → •CClF₂ + Cl•', 'CFCs are so unreactive that they last long enough to drift up to the stratosphere. There, UV breaks the weakest bond, C–Cl, homolytically, releasing chlorine radicals.'],
    ['Cl• + O₃ → ClO• + O₂', 'Propagation 1: a chlorine radical destroys an ozone molecule.'],
    ['ClO• + O• → Cl• + O₂', 'Propagation 2: the chlorine radical is given back. Overall: O₃ + O• → 2O₂, with Cl• as a catalyst. One Cl• can destroy around 100 000 ozone molecules before a termination step removes it.'],
    ['•NO + O₃ → NO₂ + O₂ ; NO₂ + O• → •NO + O₂', 'Nitrogen monoxide from aircraft and lightning catalyses the same breakdown. The Montreal Protocol (1987) phased out CFCs; HFCs, which contain no Cl, replaced them. The ozone layer is now recovering.']
  ];
  var GH = [ // [gas, formula, GWP over 100 years (IPCC AR6), lifetime, pre-industrial, about now, unit, main sources]
    ['Carbon dioxide', 'CO2', 1, 'centuries to millennia (no single lifetime)', 280, 420, 'ppm', 'burning fossil fuels, cement, deforestation'],
    ['Methane', 'CH4', 27.9, '≈ 12 years', 0.72, 1.92, 'ppm', 'cattle, rice paddies, landfill, gas leaks'],
    ['Nitrous oxide', 'N2O', 273, '≈ 110 years', 0.27, 0.336, 'ppm', 'nitrogen fertilisers, industry'],
    ['HFC-134a', 'CH2FCF3', 1530, '≈ 14 years', 0, 0.00012, 'ppm', 'fridges and car air conditioning'],
    ['Sulfur hexafluoride', 'SF6', 24300, '≈ 1000 years', 0, 0.000011, 'ppm', 'electrical switchgear'],
    ['Water vapour', 'H2O', null, 'days', null, null, '', 'evaporation; more evaporates as the air warms (a feedback)']
  ];
  B.def('environment', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-v="oz">Ozone layer</button><button data-v="acid">Acid rain</button><button data-v="gh">Greenhouse gases</button></div><div id="evB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-v]'); if (!b) return; root.querySelectorAll('.tk-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); ({ oz: oz, acid: acid, gh: gh })[b.dataset.v](); };
    oz();
    function oz() {
      var i = 0;
      $('#evB').innerHTML = '<div id="ozS"></div><div class="tk-row"><button class="tk-btn" id="ozP">← Back</button><button class="tk-btn pri" id="ozN">Next step →</button><span class="tk-note" id="ozC"></span></div>' +
        '<h3>What chlorine does to the ozone layer</h3><label class="tk-f"><span>Chlorine in the stratosphere: <b id="ozLv"></b></span><input type="range" id="ozL" min="0" max="5" step="0.1" value="0.6"></label><div id="ozO"></div>';
      function step() { B.out('ozS', '<div class="tk-eq">' + esc(OZ[i][0]) + '</div><p>' + esc(OZ[i][1]) + '</p>'); $('#ozC').textContent = (i < 3 ? 'Natural ozone cycle' : 'Catalytic destruction') + ' · step ' + (i + 1) + ' of ' + OZ.length; $('#ozP').disabled = !i; $('#ozN').disabled = i === OZ.length - 1; }
      $('#ozP').onclick = function () { i--; step(); }; $('#ozN').onclick = function () { i++; step(); }; step();
      function lvl() {
        var cl = +$('#ozL').value, du = 300 / (1 + 0.28 * cl), uv = 300 / du;
        $('#ozLv').textContent = cl.toFixed(1) + ' ppb' + (cl < 0.7 ? ' (natural)' : cl > 3 && cl < 3.8 ? ' (late 1990s peak)' : '');
        B.out('ozO', '<div class="tk-kpi"><div><small>ozone column</small><b>' + Math.round(du) + ' DU</b></div><div><small>UV-B reaching the ground</small><b>×' + uv.toFixed(2) + '</b></div></div><p class="tk-note">A simple model in which ozone falls as catalytic chlorine rises. Natural stratospheric chlorine is about 0.6 ppb; CFCs pushed it to about 3.5 ppb by the late 1990s. More UV-B means more skin cancer, cataracts and crop damage. Over Antarctica, ice clouds release chlorine all at once each spring, causing the “hole”.</p>');
      }
      $('#ozL').oninput = lvl; lvl();
    }
    function acid() {
      $('#evB').innerHTML = '<div class="tk-grid2"><div class="tk-box"><b>Sulfur dioxide</b><p style="margin:6px 0">S + O₂ → SO₂ (sulfur in coal and fuel oil)<br>2SO₂ + O₂ → 2SO₃<br>SO₃ + H₂O → H₂SO₄</p></div><div class="tk-box"><b>Nitrogen oxides</b><p style="margin:6px 0">N₂ + O₂ → 2NO (in hot engines and power stations)<br>2NO + O₂ → 2NO₂<br>4NO₂ + O₂ + 2H₂O → 4HNO₃</p></div></div>' +
        '<label class="tk-f"><span>CO₂ in the air: <b id="arCv"></b></span><input type="range" id="arC" min="280" max="1000" step="10" value="420"></label><label class="tk-f" style="margin-top:8px"><span>Sulfuric and nitric acid dissolved in the rain: <b id="arSv"></b></span><input type="range" id="arS" min="0" max="100" step="1" value="0"></label><div id="arO"></div>' +
        '<details><summary><b>How we cut acid rain</b></summary><ul class="tk-steps"><li>Flue-gas desulfurisation: CaO + SO₂ → CaSO₃ (then oxidised to gypsum, CaSO₄, used for plasterboard). CaCO₃ works too: CaCO₃ + SO₂ → CaSO₃ + CO₂.</li><li>Removing sulfur from petrol and diesel before it is burned.</li><li>Catalytic converters: 2CO + 2NO → 2CO₂ + N₂ on platinum and rhodium.</li><li>Effects: limestone and marble buildings dissolve (CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂), lakes become too acidic for fish, Al³⁺ leached from soil damages trees.</li></ul></details>';
      B.live($('#evB'), function () {
        var co2 = +$('#arC').value, s = +$('#arS').value, KH = 0.033, Ka = 4.45e-7, h = Math.sqrt(KH * co2 * 1e-6 * Ka), H = h + s * 1e-6, pH = -Math.log10(H);
        $('#arCv').textContent = co2 + ' ppm'; $('#arSv').textContent = s + ' μmol H⁺ dm⁻³';
        var col = pH < 4.5 ? '#c62828' : pH < 5.2 ? '#f0700a' : '#1f8a5b';
        B.out('arO', '<div class="tk-big"><span>rain pH</span> <b style="color:' + col + '">' + pH.toFixed(2) + '</b></div><p>' + (s === 0 ? 'Even clean rain is slightly acidic: CO₂ dissolves to form carbonic acid, CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. With ' + co2 + ' ppm CO₂ the pH is about ' + pH.toFixed(1) + '. Rain is called “acid rain” below about pH 5.6.' : 'Strong acids from SO₂ and NOₓ now supply most of the H⁺. Each fall of 1 pH unit is ten times more H⁺. Badly polluted rain reached pH 4 or lower in the 1970s.') + '</p><p class="tk-note">pH from Henry’s law (K<sub>H</sub> = 0.033 mol dm⁻³ atm⁻¹) and the first K<sub>a</sub> of carbonic acid (4.45 × 10⁻⁷), plus the strong-acid H⁺ you add.</p>');
      });
    }
    function gh() {
      $('#evB').innerHTML = '<p>A gas absorbs infrared radiation from the Earth only if its vibrations change the molecule’s dipole moment. N₂, O₂ and Ar can’t, which is why 99% of the air lets heat escape. CO₂, H₂O, CH₄ and N₂O can, and re-emit it in all directions, including back down.</p>' +
        '<table class="tk-t"><thead><tr><th>Gas</th><th>GWP (100 years)</th><th>Lifetime</th><th>Pre-industrial → now</th><th>Main sources</th></tr></thead><tbody>' + GH.map(function (g) { return '<tr><td><b>' + esc(g[0]) + '</b> ' + B.chem(g[1]) + '</td><td>' + (g[2] == null ? '—' : g[2].toLocaleString()) + '</td><td>' + esc(g[3]) + '</td><td>' + (g[4] == null ? 'varies' : g[4] === 0 ? 'none → ' + (g[5] * 1e6).toFixed(g[5] < 1e-4 ? 0 : 0) + ' ppt' : g[4] + ' → about ' + g[5] + ' ' + g[6]) + '</td><td>' + esc(g[7]) + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="tk-note">GWP compares the warming from 1 kg of a gas over 100 years with 1 kg of CO₂ (IPCC Sixth Assessment Report values). Concentrations are rounded and keep rising.</p>' +
        '<h3>Carbon footprint calculator</h3><div class="tk-row">' + B.field('ghC', 'CO₂', '1000', { unit: 'kg' }) + B.field('ghM', 'Methane', '10', { unit: 'kg' }) + B.field('ghN', 'N₂O', '1', { unit: 'kg' }) + B.field('ghF', 'HFC-134a', '0.5', { unit: 'kg' }) + '</div><div id="ghO"></div>' +
        '<h3>How much CO₂ does burning a fuel make?</h3><div class="tk-row">' + B.sel('ghFu', 'Fuel', [['C8H18', 'Octane (petrol), C₈H₁₈'], ['CH4', 'Methane (natural gas), CH₄'], ['C', 'Coal (as carbon), C'], ['C2H5OH', 'Ethanol, C₂H₅OH'], ['H2', 'Hydrogen, H₂']], 'C8H18') + B.field('ghKg', 'Mass burned', '1.00', { unit: 'kg' }) + '</div><div id="ghF2"></div>';
      B.live($('#evB'), function () {
        var c = +$('#ghC').value || 0, m = +$('#ghM').value || 0, n = +$('#ghN').value || 0, f = +$('#ghF').value || 0, tot = c + 27.9 * m + 273 * n + 1530 * f;
        B.out('ghO', '<div class="tk-big"><span>total</span> <b>' + sig(tot, 4) + ' kg CO₂e</b></div><p class="tk-note">' + [['CO₂', c], ['methane', 27.9 * m], ['N₂O', 273 * n], ['HFC-134a', 1530 * f]].map(function (x) { return x[0] + ' ' + (tot ? Math.round(100 * x[1] / tot) : 0) + '%'; }).join(' · ') + '</p>');
        var fu = $('#ghFu').value, kg = +$('#ghKg').value, pf = B.parseFormula(fu), M = B.molarMass(pf.counts), nC = pf.counts.C || 0, co2 = kg / M * nC * 44.01;
        B.out('ghF2', '<p>' + kg + ' kg ÷ ' + sig(M, 4) + ' g mol⁻¹ = ' + sig(kg * 1000 / M, 4) + ' mol of fuel. Each mole gives ' + nC + ' mol CO₂ (one per carbon atom), so <b>' + sig(co2, 3) + ' kg CO₂</b>.' + (nC === 0 ? ' Hydrogen burns to water only, but it is only low-carbon if it was made using renewable electricity.' : fu === 'C2H5OH' ? ' Bioethanol is called “carbon neutral” because the sugar cane absorbed this CO₂ as it grew, though farming and distilling add some.' : '') + '</p>');
      });
    }
  });
})();
