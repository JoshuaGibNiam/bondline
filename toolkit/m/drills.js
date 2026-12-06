/* Bondline toolkit v45: practice. Calculation drills (every wrong option comes from a real, named mistake, so a wrong answer
   tells you what went wrong), the balancing game and the data booklet trainer. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig, chem = B.chem;
  function R(a, b, d) { var x = a + Math.random() * (b - a); return d == null ? x : +x.toFixed(d); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function Mr(f) { return +B.molarMass(B.parseFormula(f).counts).toFixed(1); }
  var CMP = ['NaCl', 'CaCO3', 'H2O', 'CO2', 'NaOH', 'MgO', 'H2SO4', 'CuSO4', 'KMnO4', 'C6H12O6', 'NH3', 'Na2CO3', 'Fe2O3', 'C2H5OH', 'HCl', 'KOH', 'Al2O3', 'CH4'];
  // Each generator returns {q, ans, unit, d, steps[], wrong:[[value, why]]}. d = significant figures to show.
  var GEN = {
    moles: ['Moles from mass', function () { var f = pick(CMP), M = Mr(f), m = R(1, 60, 2); return { q: 'How many moles are in ' + m + ' g of ' + chem(f) + '? (M<sub>r</sub> = ' + M + ')', ans: m / M, unit: 'mol', d: 3, steps: ['n = m ÷ M', 'n = ' + m + ' ÷ ' + M], wrong: [[m * M, 'You multiplied mass by M<sub>r</sub>. Moles = mass ÷ M<sub>r</sub>.'], [M / m, 'You divided the wrong way round: it’s mass ÷ M<sub>r</sub>, not M<sub>r</sub> ÷ mass.'], [m / M * 6.02e23, 'That’s the number of particles. The question asks for moles.']] }; }],
    mass: ['Mass from moles', function () { var f = pick(CMP), M = Mr(f), n = R(0.02, 3, 3); return { q: 'What is the mass of ' + n + ' mol of ' + chem(f) + '? (M<sub>r</sub> = ' + M + ')', ans: n * M, unit: 'g', d: 3, steps: ['m = n × M', 'm = ' + n + ' × ' + M], wrong: [[n / M, 'You divided. Mass = moles × M<sub>r</sub>.'], [M / n, 'Mass = moles × M<sub>r</sub>; you divided M<sub>r</sub> by moles.'], [n * M / 1000, 'No unit conversion is needed here: grams come straight out of n × M.']] }; }],
    conc: ['Concentration', function () { var f = pick(['NaOH', 'NaCl', 'HCl', 'CuSO4', 'KOH', 'Na2CO3']), M = Mr(f), m = R(0.5, 12, 2), V = pick([100, 200, 250, 500]); return { q: m + ' g of ' + chem(f) + ' (M<sub>r</sub> = ' + M + ') is dissolved and made up to ' + V + ' cm³. What is the concentration?', ans: m / M / (V / 1000), unit: 'mol dm⁻³', d: 3, steps: ['n = ' + m + ' ÷ ' + M + ' = ' + sig(m / M, 4) + ' mol', 'V = ' + V + ' cm³ = ' + V / 1000 + ' dm³', 'c = n ÷ V = ' + sig(m / M, 4) + ' ÷ ' + V / 1000], wrong: [[m / M / V, 'You divided by the volume in cm³. Convert to dm³ first: ÷ 1000.'], [m / (V / 1000), 'That’s the mass concentration (g dm⁻³). Turn grams into moles first.'], [m / M * (V / 1000), 'You multiplied by the volume. Concentration = moles ÷ volume.']] }; }],
    gas: ['Gas volumes', function () { var n = R(0.05, 2.5, 3), rt = Math.random() < 0.7; return { q: 'What volume does ' + n + ' mol of a gas occupy at room temperature and pressure? (molar volume 24.0 dm³ mol⁻¹)', ans: n * 24.0, unit: 'dm³', d: 3, steps: ['V = n × 24.0', 'V = ' + n + ' × 24.0'], wrong: [[n * 22.4, '22.4 dm³ mol⁻¹ is the molar volume at 0 °C (s.t.p.). At room temperature it is 24.0.'], [n / 24.0, 'You divided. Volume = moles × molar volume.'], [n * 24000 / 1000 / 1000, 'Check your units: 24.0 dm³ mol⁻¹ is already in dm³.']], _rt: rt }; }],
    titr: ['Titrations', function () {
      var acid = pick([['HCl', 1], ['H2SO4', 2]]), cb = R(0.08, 0.2, 3), Vb = 25.0, ratio = acid[1], ca = R(0.05, 0.15, 3), Va = +(cb * Vb / ratio / ca).toFixed(2);
      var nb = cb * Vb / 1000, na = nb / ratio, ansC = na / (Va / 1000);
      return { q: '25.0 cm³ of ' + cb + ' mol dm⁻³ NaOH is neutralised by ' + Va + ' cm³ of ' + chem(acid[0]) + '. What is the concentration of the ' + chem(acid[0]) + '?' + (ratio === 2 ? ' <span class="tk-note">(H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O)</span>' : ''), ans: ansC, unit: 'mol dm⁻³', d: 3,
        steps: ['n(NaOH) = ' + cb + ' × 25.0/1000 = ' + sig(nb, 4) + ' mol', 'Mole ratio acid : NaOH = 1 : ' + ratio + ', so n(acid) = ' + sig(na, 4) + ' mol', 'c = ' + sig(na, 4) + ' ÷ (' + Va + '/1000)'],
        wrong: ratio === 2 ? [[nb / (Va / 1000), 'You missed the 1 : 2 mole ratio. One H₂SO₄ neutralises two NaOH, so halve the moles.'], [nb * 2 / (Va / 1000), 'The ratio goes the other way: moles of H₂SO₄ = moles of NaOH ÷ 2.'], [na / Va, 'You divided by the titre in cm³. Convert it to dm³ (÷ 1000).']] : [[nb * 1000 / (Va / 1000), 'You didn’t convert 25.0 cm³ to dm³ when finding the moles of NaOH.'], [cb * Va / Vb, 'You set it up upside down: c(acid) = c(base) × V(base) ÷ V(acid).'], [nb / Va, 'You divided by the titre in cm³. Convert it to dm³ (÷ 1000).']] };
    }],
    yield: ['Percentage yield', function () { var th = R(5, 40, 2), act = +(th * R(0.45, 0.95)).toFixed(2); return { q: 'A reaction should make ' + th + ' g of product, but ' + act + ' g is collected. What is the percentage yield?', ans: 100 * act / th, unit: '%', d: 3, steps: ['% yield = actual ÷ theoretical × 100', '= ' + act + ' ÷ ' + th + ' × 100'], wrong: [[100 * th / act, 'Upside down: it’s actual ÷ theoretical, so the answer can’t be over 100%.'], [100 - 100 * act / th, 'That’s the percentage lost, not the yield.'], [act / th, 'You forgot to multiply by 100.']] }; }],
    atom: ['Atom economy', function () { var r = pick([['CaCO3 → CaO + CO2', 'CaO', ['CaCO3'], ['CO2']], ['C2H5OH → C2H4 + H2O', 'C2H4', ['C2H5OH'], ['H2O']], ['Fe2O3 + 3CO → 2Fe + 3CO2', 'Fe', ['Fe2O3', 'CO'], ['CO2']]]);
      var coef = { 'Fe2O3 + 3CO → 2Fe + 3CO2': { Fe2O3: 1, CO: 3, Fe: 2, CO2: 3 } }[r[0]] || {}, cf = function (s) { return coef[s] || 1; }, want = cf(r[1]) * Mr(r[1]), tot = r[2].reduce(function (t, s) { return t + cf(s) * Mr(s); }, 0);
      return { q: 'What is the atom economy for making ' + chem(r[1]) + ' by ' + r[0].replace(/([A-Z][a-z]?)(\d+)/g, '$1<sub>$2</sub>') + '?', ans: 100 * want / tot, unit: '%', d: 3, steps: ['Atom economy = M(desired product) ÷ total M(reactants) × 100', '= ' + sig(want, 4) + ' ÷ ' + sig(tot, 4) + ' × 100'], wrong: [[100 * Mr(r[1]) / tot, 'Multiply each M<sub>r</sub> by its coefficient in the balanced equation.'], [100 * (tot - want) / tot, 'That’s the percentage wasted in by-products.'], [100 * want / (tot + r[3].reduce(function (t, s) { return t + cf(s) * Mr(s); }, 0)), 'Divide by the reactants only (which equals the total products), not reactants plus products.']] }; }],
    ph: ['pH of strong acids and bases', function () {
      var t = pick(['HCl', 'H2SO4', 'NaOH']), c = pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.25]), h = t === 'H2SO4' ? 2 * c : t === 'HCl' ? c : 1e-14 / c, pH = -Math.log10(h);
      return { q: 'What is the pH of ' + c + ' mol dm⁻³ ' + chem(t) + '?' + (t === 'H2SO4' ? ' (Assume both protons are fully released.)' : ''), ans: pH, unit: '', d: 3, fixed: 2,
        steps: t === 'NaOH' ? ['[OH⁻] = ' + c, '[H⁺] = K<sub>w</sub> ÷ [OH⁻] = 1.00 × 10⁻¹⁴ ÷ ' + c, 'pH = −log[H⁺]'] : ['[H⁺] = ' + (t === 'H2SO4' ? '2 × ' : '') + c + ' = ' + sig(h, 3), 'pH = −log ' + sig(h, 3)],
        wrong: t === 'NaOH' ? [[-Math.log10(c), 'That’s the pOH. pH = 14 − pOH (at 25 °C).'], [Math.log10(c), 'You missed the minus sign in −log.'], [14 + Math.log10(c) + 1, 'Use [H⁺] = K<sub>w</sub> ÷ [OH⁻].']] : t === 'H2SO4' ? [[-Math.log10(c), 'H₂SO₄ is diprotic: [H⁺] = 2 × the acid concentration.'], [-Math.log10(c / 2), 'Double the concentration, don’t halve it.'], [Math.log10(2 * c), 'You missed the minus sign in −log.']] : [[Math.log10(c), 'You missed the minus sign in −log.'], [14 + Math.log10(c), 'That’s the pH of a base of this concentration.'], [-Math.log(c), 'Use log base 10, not ln.']] };
    }],
    weak: ['pH of weak acids', function () { var Ka = pick([1.74e-5, 1.35e-5, 6.3e-5, 1.8e-4, 6.8e-4]), c = pick([0.01, 0.05, 0.1, 0.2, 0.5]), h = Math.sqrt(Ka * c); return { q: 'Find the pH of ' + c + ' mol dm⁻³ of a weak acid with K<sub>a</sub> = ' + sig(Ka, 3) + ' mol dm⁻³.', ans: -Math.log10(h), unit: '', d: 3, fixed: 2, steps: ['[H⁺] = √(K<sub>a</sub> × c) = √(' + sig(Ka, 3) + ' × ' + c + ') = ' + sig(h, 3), 'pH = −log ' + sig(h, 3)], wrong: [[-Math.log10(Ka * c), 'You forgot the square root: [H⁺]² = K<sub>a</sub> × c.'], [-Math.log10(c), 'That treats it as a strong acid. A weak acid only partly dissociates.'], [-Math.log10(Ka), 'That’s pK<sub>a</sub>, which is the pH only when [HA] = [A⁻] (a half-neutralised buffer).']] }; }],
    calor: ['Enthalpy from calorimetry', function () { var m = pick([25, 50, 100]), dT = R(3, 15, 1), n = R(0.01, 0.06, 3), q = m * 4.18 * dT, dH = -q / n / 1000; return { q: 'A reaction of ' + n + ' mol of reactant warms ' + m + ' g of water by ' + dT + ' °C (c = 4.18 J g⁻¹ K⁻¹). What is ΔH?', ans: dH, unit: 'kJ mol⁻¹', d: 3, steps: ['q = mcΔT = ' + m + ' × 4.18 × ' + dT + ' = ' + sig(q, 4) + ' J', 'ΔH = −q ÷ n = −' + sig(q, 4) + ' ÷ ' + n + ' ÷ 1000', 'Negative because the temperature rose (exothermic).'], wrong: [[-dH, 'Sign: the water got hotter, so the reaction released heat. ΔH is negative.'], [-q / n, 'That’s in J mol⁻¹. Divide by 1000 for kJ mol⁻¹.'], [-q / 1000, 'You forgot to divide by the moles reacting.']] }; }],
    ideal: ['Ideal gas law', function () { var n = R(0.05, 0.5, 3), Tc = ri(15, 80), P = pick([100, 101, 150, 200]), V = n * 8.314 * (Tc + 273) / (P * 1000) * 1e6; return { q: 'What volume does ' + n + ' mol of gas occupy at ' + Tc + ' °C and ' + P + ' kPa? (R = 8.31 J K⁻¹ mol⁻¹) Answer in cm³.', ans: V, unit: 'cm³', d: 3, steps: ['T = ' + Tc + ' + 273 = ' + (Tc + 273) + ' K; p = ' + P + ' × 10³ Pa', 'V = nRT ÷ p = ' + n + ' × 8.31 × ' + (Tc + 273) + ' ÷ ' + P * 1000 + ' m³', 'm³ × 10⁶ = cm³'], wrong: [[n * 8.314 * Tc / (P * 1000) * 1e6, 'Temperature must be in kelvin: add 273.'], [V / 1e6, 'That’s in m³. 1 m³ = 10⁶ cm³.'], [V * 1000, 'Pressure must be in Pa, not kPa: × 1000 before dividing.']] }; }],
    half: ['Half-life', function () { var t = pick([2, 5, 8, 12, 30]), k = ri(2, 5), m0 = pick([80, 64, 120, 200, 160]); return { q: 'A radioactive sample has a half-life of ' + t + ' days. How much of a ' + m0 + ' g sample is left after ' + k * t + ' days?', ans: m0 / Math.pow(2, k), unit: 'g', d: 3, steps: [k * t + ' days ÷ ' + t + ' days = ' + k + ' half-lives', m0 + ' × (½)' + B.sup(k)], wrong: [[m0 / (2 * k), 'You divided by 2 × the number of half-lives. Halve it once per half-life: × (½)ⁿ.'], [m0 - m0 / Math.pow(2, k), 'That’s the mass that has decayed, not the mass left.'], [m0 / Math.pow(2, k + 1), 'Count the half-lives again: ' + k * t + ' ÷ ' + t + ' = ' + k + '.']] }; }],
    kc: ['Equilibrium constant Kc', function () { var a = R(0.1, 0.8, 2), b = R(0.1, 0.8, 2), c = R(0.2, 1.5, 2); return { q: 'For H₂(g) + I₂(g) ⇌ 2HI(g), the equilibrium concentrations are [H₂] = ' + a + ', [I₂] = ' + b + ' and [HI] = ' + c + ' mol dm⁻³. What is K<sub>c</sub>?', ans: c * c / (a * b), unit: '(no units)', d: 3, steps: ['K<sub>c</sub> = [HI]² ÷ ([H₂][I₂])', '= ' + c + '² ÷ (' + a + ' × ' + b + ')'], wrong: [[c / (a * b), 'Raise each concentration to the power of its coefficient: [HI]².'], [a * b / (c * c), 'Products go on top, reactants underneath.'], [2 * c / (a * b), 'The coefficient is a power, not a multiplier: [HI]², not 2[HI].']] }; }]
  };
  function fmtN(x, d, fixed) { if (fixed != null) return x.toFixed(fixed); return sig(x, d); }
  B.drillGen = GEN; B.drillFmt = fmtN; // v46: the daily calculation reuses these generators
  B.def('drills', function (root, arg) {
    var stats = B.store('drillStats') || {}, sel = arg && GEN[arg] ? [arg] : Object.keys(GEN), run = null;
    // v46: class work. The teacher chose the topics and the number of questions; the score goes back to the class.
    var A = B.asg && B.asg.tool === 'drills' ? B.asg : null, LEN = A ? Math.max(1, Math.min(50, (A.cfg && A.cfg.len) | 0 || 10)) : 10;
    if (A) { var tp = ((A.cfg && A.cfg.topics) || []).filter(function (k) { return GEN[k]; }); sel = tp.length ? tp : Object.keys(GEN); }
    function home() {
      root.innerHTML = '<p>Ten questions at a time. Every wrong option is a real mistake students make, so if you pick one you’ll see exactly what went wrong.</p><div class="tk-chips" id="drT">' + Object.keys(GEN).map(function (k) { var s = stats[k] || { n: 0, c: 0 }; return '<button data-k="' + k + '" class="' + (sel.indexOf(k) >= 0 ? 'on' : '') + '" style="' + (sel.indexOf(k) >= 0 ? 'background:#121a24;color:#fff' : '') + '">' + GEN[k][0] + (s.n ? ' · ' + Math.round(100 * s.c / s.n) + '%' : '') + '</button>'; }).join('') + '</div><p class="tk-note">Tap topics to include or leave them out. Percentages are your accuracy so far.</p><div class="tk-row"><button class="tk-btn pri" id="drGo">Start 10 questions</button><button class="tk-btn" id="drWeak">Practise my weakest topic</button></div>';
      $('#drT').onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k, i = sel.indexOf(k); if (i >= 0) { if (sel.length > 1) sel.splice(i, 1); } else sel.push(k); home(); };
      $('#drGo').onclick = function () { start(sel); };
      $('#drWeak').onclick = function () { var ks = Object.keys(GEN).sort(function (a, b) { var A = stats[a] || { n: 0, c: 0 }, Bb = stats[b] || { n: 0, c: 0 }; return (A.n ? A.c / A.n : 0.5) - (Bb.n ? Bb.c / Bb.n : 0.5); }); start([ks[0]]); };
    }
    function start(ks) { run = { ks: ks, i: 0, ok: 0, t0: Date.now(), log: [] }; next(); }
    function next() {
      if (run.i >= LEN) return done();
      var k = pick(run.ks), g = GEN[k][1](), opts = [[g.ans, null]];
      g.wrong.forEach(function (w) { if (isFinite(w[0]) && opts.every(function (o) { return Math.abs(o[0] - w[0]) > Math.abs(g.ans) * 0.02 + 1e-12; })) opts.push(w); });
      while (opts.length < 4) { var f = pick([10, 0.1, 2, 0.5]), v = g.ans * f; if (opts.every(function (o) { return Math.abs(o[0] - v) > Math.abs(g.ans) * 0.02; })) opts.push([v, f === 10 || f === 0.1 ? 'Out by a factor of 10: check your unit conversions (cm³ ↔ dm³, g ↔ kg, J ↔ kJ).' : 'Out by a factor of 2: check the mole ratio from the balanced equation.']); }
      opts = shuffle(opts);
      root.innerHTML = '<div class="tk-row" style="justify-content:space-between"><span class="tk-tag">' + GEN[k][0] + '</span><span class="tk-note">Question ' + (run.i + 1) + ' of ' + LEN + ' · ' + run.ok + ' right</span></div><p style="font-size:18px">' + g.q + '</p><div class="tk-opts">' + opts.map(function (o, i) { return '<button data-i="' + i + '">' + fmtN(o[0], g.d, g.fixed) + ' ' + g.unit + '</button>'; }).join('') + '</div><div id="drF"></div>';
      root.querySelector('.tk-opts').onclick = function (e) {
        var b = e.target.closest('[data-i]'); if (!b || b.disabled) return; var o = opts[+b.dataset.i], ok = !o[1];
        $$('.tk-opts button', root).forEach(function (x, i) { x.disabled = true; if (!opts[i][1]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        var s = stats[k] || { n: 0, c: 0 }; s.n++; if (ok) { s.c++; run.ok++; } stats[k] = s; B.store('drillStats', stats); run.log.push(ok);
        if (!ok) B.slip(g.q, fmtN(g.ans, g.d, g.fixed), fmtN(o[0], g.d, g.fixed), { tool: 'drills', msg: o[1] });
        B.out('drF', (ok ? '<p class="tk-good">Correct.</p>' : '<div class="tk-mis"><b>What went wrong:</b> ' + o[1] + '</div>') + '<p><b>Worked answer:</b></p><ol class="tk-steps">' + g.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '<li><b>' + fmtN(g.ans, g.d, g.fixed) + ' ' + g.unit + '</b></li></ol><button class="tk-btn pri" id="drN">' + (run.i === LEN - 1 ? (A ? 'Finish and send my score' : 'See my score') : 'Next question') + '</button>');
        $('#drN').onclick = function () { run.i++; next(); }; $('#drN').focus();
      };
    }
    function done() {
      var secs = Math.round((Date.now() - run.t0) / 1000), best = B.store('drillBest') || 0;
      if (A) { root.innerHTML = '<div class="tk-big"><span>score</span> <b>' + run.ok + '/' + LEN + '</b> <span>in ' + Math.floor(secs / 60) + ' min ' + secs % 60 + ' s</span></div><p>' + run.log.map(function (x) { return x ? '🟩' : '🟥'; }).join('') + '</p><p class="tk-note">Sending your score to your teacher…</p>'; A.done(run.ok, LEN, { secs: secs, qo: run.log.map(function (x) { return x ? 1 : 0; }) }); return; }
      if (run.ok > best) B.store('drillBest', run.ok);
      root.innerHTML = '<div class="tk-big"><span>score</span> <b>' + run.ok + '/10</b> <span>in ' + Math.floor(secs / 60) + ' min ' + secs % 60 + ' s' + (run.ok > best ? ' · new best!' : '') + '</span></div><p>' + run.log.map(function (x) { return x ? '🟩' : '🟥'; }).join('') + '</p><div class="tk-row"><button class="tk-btn pri" id="drA">Another 10</button><button class="tk-btn" id="drH">Choose topics</button><button class="tk-btn" id="drS">Share my score</button></div>';
      $('#drA').onclick = function () { start(run.ks); }; $('#drH').onclick = home;
      $('#drS').onclick = function () { B.share({ kicker: 'Chemistry calculation drill', title: run.ks.length === 1 ? GEN[run.ks[0]][0] : 'Mixed calculations', big: run.ok + '/10', sub: 'in ' + Math.floor(secs / 60) + ' min ' + secs % 60 + ' s', tiles: [run.log.map(function (x) { return x ? '#2fbf71' : '#ff5a5f'; })], url: 'bondline.site/drills', file: 'bondline-drill', text: 'I scored ' + run.ok + '/10 on a Bondline chemistry calculation drill. Beat me:' }); };
    }
    if (A) start(sel); else if (arg && GEN[arg]) start([arg]); else home();
  });

  // =============== Balancing game ===============
  var LV = [
    ['Simple', ['H2 + O2 = H2O', 'Na + Cl2 = NaCl', 'Mg + O2 = MgO', 'N2 + H2 = NH3', 'Fe + Cl2 = FeCl3', 'Al + O2 = Al2O3', 'K + H2O = KOH + H2', 'Li + O2 = Li2O']],
    ['Combustion', ['CH4 + O2 = CO2 + H2O', 'C3H8 + O2 = CO2 + H2O', 'C2H6 + O2 = CO2 + H2O', 'C4H10 + O2 = CO2 + H2O', 'C2H5OH + O2 = CO2 + H2O', 'C6H12O6 + O2 = CO2 + H2O', 'C8H18 + O2 = CO2 + H2O']],
    ['Acids and salts', ['Mg + HCl = MgCl2 + H2', 'Al + HCl = AlCl3 + H2', 'CaCO3 + HCl = CaCl2 + H2O + CO2', 'NaOH + H2SO4 = Na2SO4 + H2O', 'Pb(NO3)2 + KI = PbI2 + KNO3', 'AgNO3 + CaCl2 = AgCl + Ca(NO3)2', 'Fe2O3 + HCl = FeCl3 + H2O', 'Ca(OH)2 + HNO3 = Ca(NO3)2 + H2O']],
    ['Tricky', ['Fe2O3 + CO = Fe + CO2', 'NH3 + O2 = NO + H2O', 'Al + Fe2O3 = Al2O3 + Fe', 'P4 + O2 = P4O10', 'FeS2 + O2 = Fe2O3 + SO2', 'Cu + HNO3 = Cu(NO3)2 + NO + H2O', 'KMnO4 + HCl = KCl + MnCl2 + Cl2 + H2O']],
    ['Ionic equations', ['Ag+ + Cl- = AgCl', 'Fe3+ + OH- = Fe(OH)3', 'Zn + Cu2+ = Zn2+ + Cu', 'Fe2+ + Cl2 = Fe3+ + Cl-', 'Al + H+ = Al3+ + H2', 'CO3^2- + H+ = H2O + CO2', 'Cu + Ag+ = Cu2+ + Ag', 'Ba2+ + SO4^2- = BaSO4']],
    ['Redox half-equations', ['MnO4- + H+ + e- = Mn2+ + H2O', 'Cr2O7^2- + H+ + e- = Cr3+ + H2O', 'H2O2 + H+ + e- = H2O', 'Cl2 + e- = Cl-', 'SO4^2- + H+ + e- = SO2 + H2O', 'NO3- + H+ + e- = NO + H2O', 'IO3- + H+ + e- = I2 + H2O', 'MnO4- + Fe2+ + H+ = Mn2+ + Fe3+ + H2O', 'Cr2O7^2- + I- + H+ = Cr3+ + I2 + H2O']]
  ];
  var show = function (f) { return chem(f.replace('^', '')); };
  B.def('balancegame', function (root) {
    var prog = B.store('balProg') || { lv: 0, best: 0 }, g, A = B.asg && B.asg.tool === 'balancegame' ? B.asg : null;
    function home() {
      root.innerHTML = '<p>Type the coefficients. Leave a box empty for 1. You have 60 seconds per level; each level has five equations. Get four right to unlock the next.</p><div class="tk-opts">' + LV.map(function (l, i) { var lock = i > prog.lv; return '<button data-l="' + i + '"' + (lock ? ' disabled' : '') + '><b>Level ' + (i + 1) + ':</b> ' + l[0] + (lock ? ' 🔒' : '') + '</button>'; }).join('') + '</div><p class="tk-note">Best total score: ' + prog.best + '</p>';
      root.querySelector('.tk-opts').onclick = function (e) { var b = e.target.closest('[data-l]'); if (b && !b.disabled) play(+b.dataset.l); };
    }
    function play(l) {
      g = { l: l, qs: shuffle(LV[l][1]).slice(0, 5), i: 0, ok: 0, end: Date.now() + 60000, log: [] };
      root.innerHTML = '<div class="tk-row" style="justify-content:space-between"><span class="tk-tag">Level ' + (l + 1) + ': ' + LV[l][0] + '</span><b id="bgT" style="font-size:22px">60</b></div><div id="bgQ"></div><div id="bgF"></div>';
      tick(); ask();
    }
    function tick() { if (!document.getElementById('bgT')) return; var left = Math.max(0, Math.ceil((g.end - Date.now()) / 1000)); $('#bgT').textContent = left + 's'; $('#bgT').style.color = left <= 10 ? '#c62828' : ''; if (left <= 0 && !g.over) return finish(); if (!g.over) g.tm = setTimeout(tick, 250); }
    function ask() {
      if (g.i >= g.qs.length) return finish();
      var eq = g.qs[g.i], r = B.balance(eq.replace('=', '->')), sp = r.reac.concat(r.prod), nr = r.reac.length;
      g.cur = { eq: eq, r: r };
      $('#bgQ').innerHTML = '<p class="tk-note">Equation ' + (g.i + 1) + ' of ' + g.qs.length + '</p><div class="tk-eq" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">' + sp.map(function (s, i) { return (i === nr ? '<span class="ar">→</span>' : i ? '<span>+</span>' : '') + '<input class="bg-c" data-i="' + i + '" inputmode="numeric" maxlength="2" style="width:2.4em;font:inherit;font-size:20px;text-align:center;border:1px solid var(--line);border-radius:8px;padding:2px" aria-label="coefficient for ' + esc(s) + '"><span>' + show(s) + '</span>'; }).join('') + '</div><div class="tk-row"><button class="tk-btn pri" id="bgGo">Check</button><button class="tk-btn" id="bgSk">Skip</button></div>';
      $$('.bg-c')[0].focus();
      $('#bgQ').onkeydown = function (e) { if (e.key === 'Enter') check(); };
      $('#bgGo').onclick = check; $('#bgSk').onclick = function () { g.log.push(false); B.out('bgF', '<p class="tk-note">Skipped: ' + answer() + '</p>'); g.i++; ask(); };
    }
    function answer() { var r = g.cur.r, sp = r.reac.concat(r.prod), nr = r.reac.length; return sp.map(function (s, i) { return (i === nr ? ' → ' : i ? ' + ' : '') + (r.coef[i] > 1 ? r.coef[i] : '') + show(s); }).join(''); }
    function check() {
      if (g.over) return;
      var r = g.cur.r, got = $$('.bg-c').map(function (x) { return x.value.trim() === '' ? 1 : +x.value; }), ok = got.every(function (v, i) { return v === r.coef[i]; });
      var mult = !ok && got.every(function (v, i) { return v > 0 && v * r.coef[0] === r.coef[i] * got[0]; });
      if (ok) { g.ok++; g.log.push(true); B.out('bgF', '<p class="tk-good">Balanced! ' + answer() + '</p>'); g.i++; ask(); }
      else B.out('bgF', '<p class="tk-bad">' + (mult ? 'Balanced, but not in the lowest whole numbers. Divide through.' : hint(got)) + '</p>');
    }
    function hint(got) {
      var r = g.cur.r, sp = r.reac.concat(r.prod), nr = r.reac.length, tally = {}, q = 0;
      sp.forEach(function (s, i) { var p = r.parsed[i], sgn = i < nr ? 1 : -1; for (var el in p.counts) tally[el] = (tally[el] || 0) + sgn * got[i] * p.counts[el]; q += sgn * got[i] * p.charge; });
      var bad = Object.keys(tally).filter(function (e) { return tally[e] !== 0; });
      return bad.length ? 'Not balanced yet: count the ' + bad.slice(0, 2).join(' and ') + ' atoms on each side.' : q ? 'The atoms balance, but the charges don’t. Total charge must be the same on both sides.' : 'Not quite.';
    }
    function finish() {
      g.over = true; clearTimeout(g.tm); var pass = g.ok >= 4;
      if (A) { root.innerHTML = '<div class="tk-big"><span>Level ' + (g.l + 1) + '</span> <b>' + g.ok + '/5</b></div><p>' + g.log.concat(Array(5 - g.log.length).fill(null)).map(function (x) { return x ? '🟩' : x === false ? '🟥' : '⬜'; }).join('') + '</p><p class="tk-note">Sending your score to your teacher…</p>'; A.done(g.ok, 5, { secs: Math.round((Date.now() - g.end + 60000) / 1000), qo: g.log.concat(Array(5 - g.log.length).fill(false)).map(function (x) { return x ? 1 : 0; }) }); return; }
      if (pass && g.l >= prog.lv) prog.lv = Math.min(LV.length - 1, g.l + 1); prog.best = Math.max(prog.best, (g.l + 1) * 10 + g.ok); B.store('balProg', prog);
      root.innerHTML = '<div class="tk-big"><span>Level ' + (g.l + 1) + '</span> <b>' + g.ok + '/5</b></div><p>' + g.log.concat(Array(5 - g.log.length).fill(null)).map(function (x) { return x ? '🟩' : x === false ? '🟥' : '⬜'; }).join('') + '</p><p>' + (pass ? (g.l + 1 < LV.length ? 'Level ' + (g.l + 2) + ' unlocked!' : 'You’ve beaten every level, including redox half-equations.') : 'Get 4 right to unlock the next level.') + '</p><div class="tk-row"><button class="tk-btn pri" id="bgA">' + (pass && g.l + 1 < LV.length ? 'Next level' : 'Try again') + '</button><button class="tk-btn" id="bgH">All levels</button><button class="tk-btn" id="bgS">Share</button></div>';
      $('#bgA').onclick = function () { play(pass && g.l + 1 < LV.length ? g.l + 1 : g.l); }; $('#bgH').onclick = home;
      $('#bgS').onclick = function () { B.share({ kicker: 'Balancing game', title: 'Level ' + (g.l + 1) + ': ' + LV[g.l][0], big: g.ok + '/5', sub: 'in 60 seconds', tiles: [g.log.concat(Array(5 - g.log.length).fill(null)).map(function (x) { return x ? '#2fbf71' : x === false ? '#ff5a5f' : '#3a4a60'; })], url: 'bondline.site/balancegame', file: 'bondline-balance', text: 'I balanced ' + g.ok + '/5 equations in 60 s on Bondline (level ' + (g.l + 1) + '). Your turn:' }); };
    }
    B.cleanup = function () { if (g) { g.over = true; clearTimeout(g.tm); } };
    if (A) play(Math.max(0, Math.min(LV.length - 1, (A.cfg && A.cfg.level) | 0))); else home();
  });

  // =============== Data booklet trainer ===============
  // [question, answer (number) or [low, high] range, unit, where to look, tolerance as a fraction]
  var DB = [
    ['The Avogadro constant', 6.02e23, 'mol⁻¹', 'Important values and constants', 0.01], ['The molar gas constant, R', 8.31, 'J K⁻¹ mol⁻¹', 'Important values and constants', 0.01], ['The Faraday constant', 96500, 'C mol⁻¹', 'Important values and constants', 0.01],
    ['The molar volume of a gas at room conditions', 24.0, 'dm³ mol⁻¹', 'Important values and constants', 0.01], ['The ionic product of water, Kw (298 K)', 1.0e-14, 'mol² dm⁻⁶', 'Important values and constants', 0.02], ['The specific heat capacity of water', 4.18, 'J g⁻¹ K⁻¹', 'Important values and constants', 0.01],
    ['The charge on an electron (size)', 1.60e-19, 'C', 'Important values and constants', 0.01], ['The C–H bond energy', 412, 'kJ mol⁻¹', 'Bond energies (covalent bonds)', 0.03], ['The C–C bond energy', 348, 'kJ mol⁻¹', 'Bond energies', 0.03], ['The C=C bond energy', 612, 'kJ mol⁻¹', 'Bond energies', 0.03],
    ['The O–H bond energy', 462, 'kJ mol⁻¹', 'Bond energies', 0.03], ['The O=O bond energy', 497, 'kJ mol⁻¹', 'Bond energies', 0.03], ['The H–H bond energy', 436, 'kJ mol⁻¹', 'Bond energies', 0.02], ['The N≡N bond energy', 944, 'kJ mol⁻¹', 'Bond energies', 0.02], ['The Cl–Cl bond energy', 242, 'kJ mol⁻¹', 'Bond energies', 0.02], ['The C–Cl bond energy', 330, 'kJ mol⁻¹', 'Bond energies', 0.04],
    ['E° for Cu²⁺ + 2e⁻ ⇌ Cu', 0.34, 'V', 'Standard electrode potentials', 0.04], ['E° for Zn²⁺ + 2e⁻ ⇌ Zn', -0.76, 'V', 'Standard electrode potentials', 0.03], ['E° for Fe³⁺ + e⁻ ⇌ Fe²⁺', 0.77, 'V', 'Standard electrode potentials', 0.03], ['E° for Ag⁺ + e⁻ ⇌ Ag', 0.80, 'V', 'Standard electrode potentials', 0.03], ['E° for Cl₂ + 2e⁻ ⇌ 2Cl⁻', 1.36, 'V', 'Standard electrode potentials', 0.02], ['E° for MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O', 1.51, 'V', 'Standard electrode potentials', 0.02], ['E° for Mg²⁺ + 2e⁻ ⇌ Mg', -2.37, 'V', 'Standard electrode potentials', 0.02],
    ['An IR wavenumber in the O–H (alcohol) absorption range', [3200, 3650], 'cm⁻¹', 'Infrared absorption table', 0], ['An IR wavenumber in the C=O absorption range', [1640, 1750], 'cm⁻¹', 'Infrared absorption table', 0], ['An IR wavenumber in the C≡N absorption range', [2200, 2260], 'cm⁻¹', 'Infrared absorption table', 0], ['An IR wavenumber in the N–H absorption range', [3300, 3500], 'cm⁻¹', 'Infrared absorption table', 0], ['An IR wavenumber in the O–H (carboxylic acid) range', [2500, 3300], 'cm⁻¹', 'Infrared absorption table', 0],
    ['A ¹H NMR shift in the range for an aldehyde H (–CHO)', [9.0, 10.5], 'ppm', '¹H NMR chemical shifts', 0], ['A ¹H NMR shift in the range for H on a benzene ring', [6.0, 9.0], 'ppm', '¹H NMR chemical shifts', 0], ['A ¹H NMR shift in the range for a carboxylic acid H (–COOH)', [9.0, 13.0], 'ppm', '¹H NMR chemical shifts', 0], ['A ¹³C NMR shift in the range for C=O in ketones and aldehydes', [190, 220], 'ppm', '¹³C NMR chemical shifts', 0],
    ['The first ionisation energy of sodium', 496, 'kJ mol⁻¹', 'Ionisation energies of the elements', 0.02], ['The first ionisation energy of magnesium', 738, 'kJ mol⁻¹', 'Ionisation energies of the elements', 0.02], ['The relative atomic mass of chlorine', 35.5, '', 'The periodic table', 0.005], ['The relative atomic mass of copper', 63.5, '', 'The periodic table', 0.005], ['The Pauling electronegativity of fluorine', 4.0, '', 'Electronegativities (or the periodic table)', 0.03]
  ];
  B.def('booklet', function (root) {
    var best = B.store('bookletBest'), g;
    root.innerHTML = '<p>Open your exam’s data booklet (Cambridge, IB, AQA, OCR or your own) and race the clock. Values differ a little between booklets, so a small tolerance is allowed.</p><div class="tk-row"><button class="tk-btn pri" id="dbGo">Start: 10 look-ups</button>' + (best ? '<span class="tk-note">Your best: ' + best + ' s</span>' : '') + '</div><div id="dbQ"></div>';
    $('#dbGo').onclick = function () { g = { qs: shuffle(DB).slice(0, 10), i: 0, ok: 0, t0: Date.now(), pen: 0 }; ask(); };
    function ask() {
      if (g.i >= g.qs.length) return finish();
      var q = g.qs[g.i];
      B.out('dbQ', '<p style="font-size:18px"><b>' + esc(q[0]) + '</b> <span class="tk-note">(' + (g.i + 1) + '/10)</span></p><p class="tk-note">Look in: ' + esc(q[3]) + '</p><div class="tk-row">' + B.field('dbA', 'Value', '', { type: 'text', unit: q[2], ph: Array.isArray(q[1]) ? 'any value in the range' : 'e.g. 6.02e23' }) + '<span><button class="tk-btn pri" id="dbC">Enter</button></span><span><button class="tk-btn" id="dbP">Pass (+15 s)</button></span></div><div id="dbF"></div>');
      $('#dbA').focus(); $('#dbA').onkeydown = function (e) { if (e.key === 'Enter') chk(); }; $('#dbC').onclick = chk;
      $('#dbP').onclick = function () { g.pen += 15; B.out('dbF', ''); g.i++; ask(); };
      function chk() {
        var raw = $('#dbA').value.replace(/\s/g, '').replace(/×10\^?/, 'e').replace(/x10\^?/i, 'e').replace('−', '-'), a = +raw, t = q[1];
        var ok = isFinite(a) && raw !== '' && (Array.isArray(t) ? a >= t[0] && a <= t[1] : Math.abs(a - t) <= Math.abs(t) * q[4] + 1e-30);
        if (ok) { g.ok++; g.i++; ask(); } else { g.pen += 5; B.out('dbF', '<p class="tk-bad">Not that one (+5 s). Check the units and the sign.</p>'); }
      }
    }
    function finish() {
      var secs = Math.round((Date.now() - g.t0) / 1000) + g.pen; if (!best || secs < best) { best = secs; B.store('bookletBest', secs); }
      B.out('dbQ', '<div class="tk-big"><span>time</span> <b>' + secs + ' s</b> <span>' + g.ok + ' found, ' + g.pen + ' s of penalties</span></div><p class="tk-note">In the exam, knowing where everything is saves minutes. Try to get under 90 seconds.</p>');
    }
  });
})();
