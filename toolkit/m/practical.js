/* Bondline toolkit v45: practical skills. Uncertainties and significant figures, lab safety and hazard symbols,
   an experiment planner and a data analysis tool. */
(function () {
  'use strict';
  var B = window.BLTK, $ = B.$, $$ = B.$$, esc = B.esc, sig = B.sig;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // =============== Uncertainties and significant figures ===============
  var APP = [ // [name, uncertainty, unit, readings, default value]
    ['Burette (each reading ±0.05)', 0.05, 'cm³', 2, 23.40], ['Pipette, 25.0 cm³', 0.06, 'cm³', 1, 25.0], ['Volumetric flask, 250 cm³', 0.3, 'cm³', 1, 250], ['Measuring cylinder, 100 cm³', 0.5, 'cm³', 1, 50],
    ['Measuring cylinder, 10 cm³', 0.1, 'cm³', 1, 8.0], ['Balance, 2 d.p. (each reading ±0.005)', 0.005, 'g', 2, 1.25], ['Balance, 3 d.p. (each reading ±0.0005)', 0.0005, 'g', 2, 1.250], ['Thermometer, 1 °C divisions (each reading ±0.5)', 0.5, '°C', 2, 6.5], ['Stopwatch (reaction time)', 0.5, 's', 1, 45], ['Gas syringe, 100 cm³', 0.5, 'cm³', 1, 64]
  ];
  var GW = [
    ['Measure exactly 25.00 cm³ of a solution to titrate', 'Volumetric pipette', 'A pipette delivers one fixed volume very precisely (±0.06 cm³).'],
    ['Make exactly 250 cm³ of a standard solution', 'Volumetric flask', 'Fill to the line with the bottom of the meniscus on it, then invert to mix.'],
    ['Add about 20 cm³ of excess dilute acid', 'Measuring cylinder', 'The volume isn’t critical, so a quicker, less precise measure is fine.'],
    ['Add acid gradually and read the volume added to ±0.05 cm³', 'Burette', 'A burette delivers any volume, read before and after.'],
    ['Weigh about 1.5 g of a solid accurately', 'Balance (2 or 3 d.p.)', 'Weigh by difference: the container before and after tipping the solid out.'],
    ['Collect and measure the volume of hydrogen given off', 'Gas syringe', 'Or an upturned measuring cylinder over water, if the gas isn’t very soluble.'],
    ['Measure the temperature rise of a neutralisation', 'Thermometer in a polystyrene cup', 'Polystyrene insulates, cutting heat loss to the surroundings.'],
    ['Find the melting point of a solid to check its purity', 'Melting point apparatus with a capillary tube', 'Pure solids melt sharply at the data-book value; impurities lower and widen the range.']
  ];
  B.def('uncertainty', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-u="calc">Percentage uncertainty</button><button data-u="sf">Significant figures</button><button data-u="gw">Which apparatus?</button></div><div id="unB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-u]'); if (!b) return; $$('.tk-tabs button', root).forEach(function (x) { x.classList.toggle('on', x === b); }); ({ calc: calc, sf: sf, gw: gw })[b.dataset.u](); };
    calc();
    function calc() {
      $('#unB').innerHTML = '<p class="tk-note">Add the measurements from an experiment. Percentage uncertainties add up when you multiply or divide.</p><div id="unRows"></div><div class="tk-row"><button class="tk-btn" id="unAdd">Add another measurement</button><button class="tk-btn" id="unTit">Load a titration example</button></div><div id="unO"></div>';
      var rows = [[0, 23.40], [1, 25.0]];
      function render() {
        $('#unRows').innerHTML = rows.map(function (r, i) { return '<div class="tk-row">' + B.sel('unA' + i, 'Apparatus', APP.map(function (a, k) { return [k, a[0]]; }), r[0]) + B.field('unV' + i, 'Value measured', r[1], { unit: APP[r[0]][2] }) + '<span><button class="tk-btn" data-del="' + i + '">Remove</button></span></div>'; }).join('');
        upd();
      }
      function upd() {
        var tot = 0, lines = rows.map(function (r, i) {
          var a = APP[+$('#unA' + i).value], v = +$('#unV' + i).value; r[0] = +$('#unA' + i).value; r[1] = $('#unV' + i).value;
          if (!(v > 0)) return '<tr><td colspan="3">' + B.err('Enter a positive value') + '</td></tr>';
          var u = a[1] * a[3], p = 100 * u / v; tot += p;
          return '<tr><td>' + esc(a[0]) + '</td><td>' + (a[3] > 1 ? a[3] + ' × ' + a[1] + ' = ±' + sig(u, 2) : '±' + a[1]) + ' ' + a[2] + '</td><td>' + sig(u, 2) + ' ÷ ' + v + ' × 100 = <b>' + p.toFixed(2) + '%</b></td></tr>';
        });
        B.out('unO', '<table class="tk-t"><thead><tr><th>Measurement</th><th>Absolute uncertainty</th><th>Percentage</th></tr></thead><tbody>' + lines.join('') + '</tbody></table><div class="tk-big"><span>total</span> <b>±' + tot.toFixed(2) + '%</b></div><p class="tk-note">Two readings (start and end of a burette, a balance used by difference, two thermometer readings) each carry the uncertainty, so it doubles. To reduce the percentage uncertainty, measure a bigger quantity: a larger titre, a bigger mass or a bigger temperature change.</p>');
      }
      $('#unB').addEventListener('input', upd); $('#unB').addEventListener('change', function (e) { if (/^unA/.test(e.target.id)) { var i = +e.target.id.slice(3); rows[i][0] = +e.target.value; render(); } });
      $('#unB').addEventListener('click', function (e) { var d = e.target.closest('[data-del]'); if (d) { rows.splice(+d.dataset.del, 1); render(); } });
      $('#unAdd').onclick = function () { rows.push([5, 1.25]); render(); };
      $('#unTit').onclick = function () { rows = [[0, 23.40], [1, 25.0], [2, 250], [5, 1.25]]; render(); };
      render();
    }
    function sf() {
      var score = 0, n = 0;
      function count(s) { s = s.replace(/^[-+]/, ''); var m = s.split(/e/i)[0], hasDot = m.indexOf('.') >= 0, d = m.replace('.', '').replace(/^0+/, ''); if (!hasDot) d = d.replace(/0+$/, '') || '0'; return Math.max(1, d.length); }
      function q() {
        var kind = Math.random() < 0.5 ? 'count' : 'round', s, ans, prompt;
        if (kind === 'count') { s = pick(['0.00450', '25.00', '1200', '3.040', '0.0700', '6.02 × 10²³', '100.0', '0.5', '20.10', '4500.0', '0.000123', '7']); ans = s.indexOf('×') > 0 ? s.split(' ')[0].replace('.', '').length : count(s); prompt = 'How many significant figures are in <b>' + s + '</b>?'; }
        else { var x = (Math.random() * Math.pow(10, Math.floor(Math.random() * 6) - 3)) * (1 + Math.random() * 8), k = 2 + Math.floor(Math.random() * 3); s = String(+x.toPrecision(6)); ans = x.toPrecision(k); if (/e/.test(ans)) ans = String(+ans); prompt = 'Round <b>' + s + '</b> to ' + k + ' significant figures.'; }
        $('#unB').innerHTML = '<p>' + prompt + ' <span class="tk-note">Score ' + score + '/' + n + '</span></p><div class="tk-row">' + B.field('sfA', 'Your answer', '', { type: 'text' }) + '<span><button class="tk-btn pri" id="sfG">Check</button></span></div><div id="sfF"></div>';
        $('#sfA').focus();
        function check() {
          var a = $('#sfA').value.trim().replace(/\s/g, ''), ok = kind === 'count' ? +a === ans : a !== '' && Math.abs(+a - +ans) <= 1e-12 * Math.max(1, Math.abs(+ans));
          n++; if (ok) score++;
          var why = kind === 'count' ? 'Leading zeros never count. Zeros between digits always count. Trailing zeros count only if there is a decimal point (so 1200 has 2, but 1200. or 1.200 × 10³ has 4).' : 'Find the last significant digit you keep, then look at the next one: 5 or more rounds up. Keep zeros as place holders (0.0045, not 45).';
          B.out('sfF', '<p class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'Correct.' : 'The answer is ' + ans + '.') + '</p><p class="tk-note">' + why + '</p><button class="tk-btn" id="sfN">Next</button>'); $('#sfN').onclick = q; $('#sfN').focus();
        }
        $('#sfG').onclick = check; $('#sfA').onkeydown = function (e) { if (e.key === 'Enter') check(); };
      }
      q();
    }
    function gw() {
      var order = shuffle(GW), i = 0, score = 0;
      function q() {
        if (i >= order.length) { $('#unB').innerHTML = '<div class="tk-big"><b>' + score + '/' + order.length + '</b></div><button class="tk-btn pri" id="gwR">Again</button>'; $('#gwR').onclick = gw; return; }
        var it = order[i], opts = shuffle([it].concat(shuffle(GW.filter(function (x) { return x !== it; })).slice(0, 3)));
        $('#unB').innerHTML = '<p><b>' + esc(it[0]) + '.</b> Which apparatus? <span class="tk-note">' + (i + 1) + ' of ' + order.length + '</span></p><div class="tk-opts">' + opts.map(function (o, k) { return '<button data-k="' + k + '">' + esc(o[1]) + '</button>'; }).join('') + '</div><div id="gwF"></div>';
        $('#unB').querySelector('.tk-opts').onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b || b.disabled) return; var ok = opts[+b.dataset.k] === it; if (ok) score++; $$('.tk-opts button', $('#unB')).forEach(function (x, k) { x.disabled = true; if (opts[k] === it) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); B.out('gwF', '<p>' + esc(it[2]) + '</p><button class="tk-btn pri" id="gwN">Next</button>'); $('#gwN').onclick = function () { i++; q(); }; };
      }
      q();
    }
  });

  // =============== Lab safety and hazard symbols ===============
  function ghs(k, s) {
    s = s || 64; var inner = {
      explosive: '<circle cx="50" cy="58" r="13" fill="#000"/><path d="M50 30 l4 14 l12 -8 l-6 13 l14 2 l-13 6 M50 30 l-4 14 l-12 -8 l6 13 l-14 2 l13 6" stroke="#000" stroke-width="3" fill="none"/>',
      flammable: '<path d="M50 28 C62 42 66 50 60 64 C58 54 54 52 52 46 C50 56 44 58 46 66 C38 60 36 48 50 28 Z" fill="#000"/><rect x="34" y="68" width="32" height="4" fill="#000"/>',
      oxidising: '<circle cx="50" cy="60" r="11" fill="none" stroke="#000" stroke-width="4"/><path d="M50 26 C58 36 60 42 56 50 C54 44 52 43 50 40 C49 46 45 47 46 52 C40 46 40 38 50 26 Z" fill="#000"/><rect x="34" y="73" width="32" height="4" fill="#000"/>',
      gas: '<rect x="30" y="44" width="40" height="16" rx="8" fill="#000" transform="rotate(-25 50 52)"/><rect x="64" y="36" width="8" height="8" fill="#000" transform="rotate(-25 50 52)"/>',
      corrosive: '<path d="M32 34 h12 l-2 10 h-8 z M56 34 h12 l-2 10 h-8 z" fill="#000"/><path d="M38 46 l2 6 M62 46 l2 6" stroke="#000" stroke-width="2"/><rect x="30" y="56" width="16" height="6" fill="#000"/><path d="M54 58 h20 v10 h-20 z" fill="#000"/><path d="M60 52 q4 -2 8 2" stroke="#000" stroke-width="2" fill="none"/>',
      toxic: '<ellipse cx="50" cy="44" rx="12" ry="11" fill="#000"/><rect x="44" y="52" width="12" height="7" fill="#000"/><circle cx="45" cy="43" r="3" fill="#fff"/><circle cx="55" cy="43" r="3" fill="#fff"/><path d="M34 62 L66 74 M66 62 L34 74" stroke="#000" stroke-width="5" stroke-linecap="round"/>',
      harmful: '<rect x="46" y="28" width="8" height="30" rx="3" fill="#000"/><circle cx="50" cy="68" r="5" fill="#000"/>',
      health: '<circle cx="50" cy="32" r="6" fill="#000"/><path d="M40 72 L42 44 Q50 38 58 44 L60 72 Z" fill="#000"/><path d="M50 50 l-5 5 l5 5 l5 -5 z M45 58 h10" stroke="#fff" stroke-width="2" fill="none"/>',
      env: '<path d="M30 48 L42 36 M36 42 L36 66 M36 50 L28 44 M36 56 L44 50" stroke="#000" stroke-width="3" fill="none"/><path d="M48 68 Q60 58 72 68 Q60 76 48 68 Z" fill="#000"/><path d="M72 68 l6 -5 v10 z" fill="#000"/><path d="M28 70 h20" stroke="#000" stroke-width="3"/>'
    }[k];
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="#fff" stroke="#d01c1f" stroke-width="7"/>' + inner + '</svg>';
  }
  var PICTO = { explosive: 'Explosive', flammable: 'Flammable', oxidising: 'Oxidising', gas: 'Gas under pressure', corrosive: 'Corrosive', toxic: 'Acute toxicity (can kill)', harmful: 'Harmful or irritant', health: 'Serious health hazard', env: 'Hazardous to the environment' };
  var PDESC = { explosive: 'May explode from fire, heat, shock or friction.', flammable: 'Catches fire easily. Keep away from flames and sparks.', oxidising: 'Gives out oxygen, so makes other things burn more fiercely.', gas: 'Gas in a cylinder may explode if heated; very cold gases cause cryogenic burns.', corrosive: 'Destroys skin and eyes on contact, and corrodes metals.', toxic: 'Can kill in small amounts if swallowed, breathed in or absorbed through the skin.', harmful: 'Irritates skin or eyes, causes drowsiness, or is harmful in larger amounts.', health: 'May cause cancer, damage DNA or fertility, or harm the lungs if inhaled (long-term effects).', env: 'Toxic to fish and aquatic life. Don’t pour down the sink.' };
  var SUBS = [['Concentrated sulfuric acid', ['corrosive'], 'Add acid to water, never water to acid. Goggles and gloves.'], ['Sodium hydroxide solution (2 mol dm⁻³)', ['corrosive'], 'Alkalis damage eyes even faster than acids: wear goggles.'], ['Ethanol', ['flammable', 'harmful'], 'Heat with a water bath or electric heater, never a Bunsen flame.'], ['Hydrogen peroxide (30%)', ['oxidising', 'corrosive', 'harmful'], 'Keep away from combustible material.'],
    ['Potassium dichromate(VI)', ['oxidising', 'toxic', 'health', 'corrosive', 'env'], 'Carcinogen: use the smallest amount, gloves, and dispose of as heavy-metal waste.'], ['Copper(II) sulfate (solid)', ['harmful', 'env'], 'Don’t pour solutions down the sink.'], ['Magnesium ribbon', ['flammable'], 'Burns with a very bright flame: don’t look straight at it.'], ['Hydrogen (gas cylinder)', ['flammable', 'gas'], 'Explosive mixtures with air. Test with a lit splint only in small amounts.'],
    ['Silver nitrate solution', ['corrosive', 'env'], 'Stains skin black; wear gloves.'], ['Cyclohexane', ['flammable', 'harmful', 'health', 'env'], 'Use in a fume cupboard, no flames nearby.'], ['Bromine water (dilute)', ['harmful'], 'Pure bromine is very toxic and corrosive; use the dilute solution in a fume cupboard.'], ['Ammonium nitrate', ['oxidising'], 'Can explode if heated strongly or contaminated.'], ['Lead(II) nitrate', ['oxidising', 'toxic', 'health', 'env'], 'May damage fertility and the unborn child.'], ['Liquid nitrogen', ['gas'], 'Causes frostbite; use insulated gloves and ventilation.']];
  B.def('hazards', function (root) {
    root.innerHTML = '<div class="tk-tabs"><button class="on" data-h="learn">The nine symbols</button><button data-h="sym">Quiz: symbols</button><button data-h="sub">Quiz: substances</button></div><div id="hzB"></div>';
    root.querySelector('.tk-tabs').onclick = function (e) { var b = e.target.closest('[data-h]'); if (!b) return; $$('.tk-tabs button', root).forEach(function (x) { x.classList.toggle('on', x === b); }); ({ learn: learn, sym: symQ, sub: subQ })[b.dataset.h](); };
    learn();
    function learn() { $('#hzB').innerHTML = '<p class="tk-note">The GHS hazard pictograms used on chemical labels worldwide.</p><div class="tk-grid2">' + Object.keys(PICTO).map(function (k) { return '<div class="tk-box" style="display:flex;gap:12px;align-items:center">' + ghs(k, 72) + '<div><b>' + PICTO[k] + '</b><br><span class="tk-note">' + PDESC[k] + '</span></div></div>'; }).join('') + '</div>'; }
    function symQ() {
      var ks = shuffle(Object.keys(PICTO)), i = 0, score = 0;
      function q() {
        if (i >= ks.length) { $('#hzB').innerHTML = '<div class="tk-big"><b>' + score + '/' + ks.length + '</b></div><button class="tk-btn pri" id="hzR">Again</button>'; $('#hzR').onclick = symQ; return; }
        var k = ks[i], opts = shuffle([k].concat(shuffle(Object.keys(PICTO).filter(function (x) { return x !== k; })).slice(0, 3)));
        $('#hzB').innerHTML = '<div style="display:flex;justify-content:center">' + ghs(k, 140) + '</div><p style="text-align:center">What does this symbol mean? <span class="tk-note">' + (i + 1) + ' of ' + ks.length + '</span></p><div class="tk-opts">' + opts.map(function (o, j) { return '<button data-j="' + j + '">' + PICTO[o] + '</button>'; }).join('') + '</div><div id="hzF"></div>';
        $('#hzB').querySelector('.tk-opts').onclick = function (e) { var b = e.target.closest('[data-j]'); if (!b || b.disabled) return; if (opts[+b.dataset.j] === k) score++; $$('.tk-opts button', $('#hzB')).forEach(function (x, j) { x.disabled = true; if (opts[j] === k) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); B.out('hzF', '<p>' + PDESC[k] + '</p><button class="tk-btn pri" id="hzN">Next</button>'); $('#hzN').onclick = function () { i++; q(); }; };
      }
      q();
    }
    function subQ() {
      var order = shuffle(SUBS).slice(0, 8), i = 0, score = 0;
      function q() {
        if (i >= order.length) { $('#hzB').innerHTML = '<div class="tk-big"><b>' + score + '/' + order.length + '</b> <span>labels fully correct</span></div><button class="tk-btn pri" id="hzR">Again</button>'; $('#hzR').onclick = subQ; return; }
        var s = order[i];
        $('#hzB').innerHTML = '<p>Tick every pictogram that belongs on the label of <b>' + esc(s[0]) + '</b>. <span class="tk-note">' + (i + 1) + ' of ' + order.length + '</span></p><div class="tk-grid2">' + Object.keys(PICTO).map(function (k) { return '<label class="tk-box" style="display:flex;gap:10px;align-items:center;cursor:pointer;margin:0"><input type="checkbox" value="' + k + '">' + ghs(k, 44) + '<span>' + PICTO[k] + '</span></label>'; }).join('') + '</div><button class="tk-btn pri" id="hzG" style="margin-top:10px">Check</button><div id="hzF"></div>';
        $('#hzG').onclick = function () {
          var got = $$('#hzB input:checked').map(function (x) { return x.value; }), miss = s[1].filter(function (k) { return got.indexOf(k) < 0; }), extra = got.filter(function (k) { return s[1].indexOf(k) < 0; }), ok = !miss.length && !extra.length;
          if (ok) score++; $('#hzG').disabled = true;
          B.out('hzF', '<div class="tk-box"><p class="' + (ok ? 'tk-good' : 'tk-bad') + '">' + (ok ? 'All correct.' : 'Not quite.') + ' The label shows: ' + s[1].map(function (k) { return PICTO[k]; }).join(', ') + '.</p>' + (miss.length ? '<p>You missed: ' + miss.map(function (k) { return PICTO[k]; }).join(', ') + '.</p>' : '') + (extra.length ? '<p>Not on this label: ' + extra.map(function (k) { return PICTO[k]; }).join(', ') + '.</p>' : '') + '<p><b>Precaution:</b> ' + esc(s[2]) + '</p><button class="tk-btn pri" id="hzN">Next</button></div>');
          $('#hzN').onclick = function () { i++; q(); };
        };
      }
      q();
    }
  });

  // =============== Experiment planner ===============
  var PLANS = [
    { t: 'How does temperature affect the rate of reaction between sodium thiosulfate and hydrochloric acid?', iv: ['Temperature of the thiosulfate solution', 'Concentration of HCl', 'Time for the cross to disappear', 'Volume of water added'], ivA: 0,
      dv: ['Time for the cross to disappear (rate ∝ 1/time)', 'Temperature', 'Mass of sulfur', 'Colour of the solution'], dvA: 0,
      cv: [['Volume and concentration of thiosulfate', 1], ['Volume and concentration of HCl', 1], ['The same cross and the same observer', 1], ['Total volume in the flask (so the depth of solution is the same)', 1], ['The temperature', 0], ['The time of day', 0]],
      steps: ['Measure 50 cm³ of sodium thiosulfate solution into a conical flask with a measuring cylinder.', 'Warm the flask in a water bath to the chosen temperature and record the actual temperature.', 'Put the flask on a paper marked with a cross.', 'Add 10 cm³ of HCl, swirl and start the stopwatch at the same time.', 'Stop the clock when the cross can no longer be seen from above; record the final temperature.', 'Repeat at four other temperatures, then repeat each one and calculate a mean.'],
      risk: 'Sulfur dioxide is produced: work in a well-ventilated room and avoid breathing it in (take care if you have asthma). Pour the mixture into a fume cupboard sink or a lidded waste bottle promptly.' },
    { t: 'What is the enthalpy change of neutralisation of hydrochloric acid with sodium hydroxide?', iv: ['None: a single quantity is measured', 'Volume of NaOH', 'Temperature rise', 'Mass of the cup'], ivA: 0,
      dv: ['Maximum temperature change, ΔT', 'Volume of acid', 'Colour change', 'pH'], dvA: 0,
      cv: [['Volumes and concentrations of both solutions', 1], ['Insulated (polystyrene) cup with a lid', 1], ['Starting temperatures of both solutions equal', 1], ['Stirring the same way', 1], ['The maximum temperature', 0], ['The mass of the thermometer', 0]],
      steps: ['Measure 25.0 cm³ of 1.0 mol dm⁻³ HCl into a polystyrene cup supported in a beaker.', 'Record its temperature every 30 s for 2 minutes.', 'At 2.5 min add 25.0 cm³ of 1.0 mol dm⁻³ NaOH at the same temperature and stir.', 'Record the temperature every 30 s for a further 5 minutes.', 'Plot temperature against time and extrapolate back to the time of mixing to find ΔT.', 'Calculate q = mcΔT (50 g, 4.18 J g⁻¹ K⁻¹) and ΔH = −q ÷ moles of water formed.'],
      risk: 'Both solutions are irritant at 1 mol dm⁻³ (corrosive if more concentrated): wear eye protection and wash splashes off at once.' },
    { t: 'How does the concentration of hydrochloric acid affect the rate of its reaction with magnesium?', iv: ['Concentration of HCl', 'Length of magnesium ribbon', 'Volume of gas', 'Temperature'], ivA: 0,
      dv: ['Volume of hydrogen collected over time (or time to collect 50 cm³)', 'Concentration of HCl', 'Mass of the flask', 'pH at the end'], dvA: 0,
      cv: [['Mass or length of magnesium (and its surface area)', 1], ['Volume of acid', 1], ['Temperature', 1], ['Clean magnesium (no oxide coating)', 1], ['The concentration of acid', 0], ['The colour of the gas syringe', 0]],
      steps: ['Set up a conical flask with a bung connected to a gas syringe.', 'Measure 50 cm³ of HCl of the first concentration into the flask.', 'Clean a 3 cm strip of magnesium ribbon with emery paper.', 'Drop in the magnesium, replace the bung immediately and start the stopwatch.', 'Record the gas volume every 10 s until it stops increasing.', 'Repeat with four other concentrations; plot volume against time and compare initial gradients.'],
      risk: 'Hydrogen is flammable: no flames nearby. HCl is an irritant: eye protection.' },
    { t: 'What is the concentration of a sodium hydroxide solution? (titration with 0.100 mol dm⁻³ HCl)', iv: ['None: a single quantity is measured', 'Volume of NaOH', 'Indicator', 'Temperature'], ivA: 0,
      dv: ['Titre: the volume of HCl needed to neutralise 25.0 cm³ of NaOH', 'Mass of NaOH', 'Colour of indicator', 'Temperature rise'], dvA: 0,
      cv: [['Volume of NaOH (25.0 cm³ by pipette)', 1], ['Same indicator, same number of drops', 1], ['Same end-point colour each time', 1], ['Burette and pipette rinsed with the solution they will hold', 1], ['The titre', 0], ['The colour of the tile', 0]],
      steps: ['Rinse the burette with HCl, fill it, remove the funnel and run some through to clear the air bubble from the jet.', 'Rinse a pipette with the NaOH and pipette 25.0 cm³ into a conical flask.', 'Add 2–3 drops of phenolphthalein (or methyl orange) and stand the flask on a white tile.', 'Run in acid quickly for a rough titration, then repeat, adding acid dropwise near the end point while swirling.', 'Read the burette at eye level to ±0.05 cm³ at the bottom of the meniscus.', 'Repeat until two titres agree within 0.10 cm³ (concordant) and use their mean to calculate the concentration.'],
      risk: 'NaOH is corrosive to eyes: goggles. Fill the burette below eye level.' }
  ];
  B.def('planner', function (root) {
    var p, order, A = B.asg && B.asg.tool === 'planner' ? B.asg : null, t0 = Date.now();
    function start(i) {
      p = PLANS[i]; order = shuffle(p.steps.map(function (s, k) { return k; }));
      root.innerHTML = '<div class="tk-row">' + B.sel('plS', 'Investigation', PLANS.map(function (x, k) { return [k, x.t]; }), i) + '</div>' +
        '<h3>1. Variables</h3><div class="tk-row">' + B.sel('plIV', 'Independent variable (what you change)', [[-1, 'Choose…']].concat(p.iv.map(function (x, k) { return [k, x]; })), -1) + B.sel('plDV', 'Dependent variable (what you measure)', [[-1, 'Choose…']].concat(p.dv.map(function (x, k) { return [k, x]; })), -1) + '</div>' +
        '<p>Control variables (tick every one you must keep the same):</p><div class="tk-grid2">' + shuffle(p.cv.map(function (c, k) { return k; })).map(function (k) { return '<label style="display:flex;gap:8px"><input type="checkbox" data-cv="' + k + '">' + esc(p.cv[k][0]) + '</label>'; }).join('') + '</div>' +
        '<h3>2. Method: put the steps in order</h3><ol class="tk-steps" id="plM"></ol><h3>3. Risk assessment</h3><textarea class="tk-ta" id="plR" placeholder="What is the main hazard, and how will you reduce the risk?" style="min-height:70px"></textarea><p><button class="tk-btn pri" id="plGo">Check my plan</button></p><div id="plO"></div>';
      $('#plS').onchange = function () { start(+this.value); };
      if (A) $('#plS').disabled = true;
      drawM(); $('#plGo').onclick = check;
    }
    function drawM() {
      $('#plM').innerHTML = order.map(function (k, i) { return '<li style="display:flex;gap:8px;align-items:flex-start"><span style="flex:1">' + esc(p.steps[k]) + '</span><button class="tk-btn" style="padding:2px 9px" data-up="' + i + '" aria-label="Move up"' + (i ? '' : ' disabled') + '>↑</button><button class="tk-btn" style="padding:2px 9px" data-dn="' + i + '" aria-label="Move down"' + (i < order.length - 1 ? '' : ' disabled') + '>↓</button></li>'; }).join('');
      $('#plM').onclick = function (e) { var u = e.target.closest('[data-up]'), d = e.target.closest('[data-dn]'); if (u) { var i = +u.dataset.up, t = order[i]; order[i] = order[i - 1]; order[i - 1] = t; drawM(); } if (d) { var j = +d.dataset.dn, s = order[j]; order[j] = order[j + 1]; order[j + 1] = s; drawM(); } };
    }
    function check() {
      var sc = 0, out = [], iv = +$('#plIV').value, dv = +$('#plDV').value;
      if (iv === p.ivA) { sc += 2; out.push('<li class="tk-good">Independent variable correct.</li>'); } else out.push('<li class="tk-bad">Independent variable: ' + esc(p.iv[p.ivA]) + '.</li>');
      if (dv === p.dvA) { sc += 2; out.push('<li class="tk-good">Dependent variable correct.</li>'); } else out.push('<li class="tk-bad">Dependent variable: ' + esc(p.dv[p.dvA]) + '.</li>');
      var got = $$('[data-cv]', root).filter(function (x) { return x.checked; }).map(function (x) { return +x.dataset.cv; }), cvOk = p.cv.every(function (c, k) { return (got.indexOf(k) >= 0) === !!c[1]; });
      if (cvOk) { sc += 2; out.push('<li class="tk-good">Control variables correct.</li>'); } else out.push('<li class="tk-bad">Control variables: ' + p.cv.filter(function (c) { return c[1]; }).map(function (c) { return esc(c[0]); }).join('; ') + '. ' + (got.some(function (k) { return !p.cv[k][1]; }) ? 'You can’t control what you are changing or measuring.' : '') + '</li>');
      var inPlace = order.filter(function (k, i) { return k === i; }).length; sc += Math.round(3 * inPlace / order.length);
      out.push(inPlace === order.length ? '<li class="tk-good">Method in the right order.</li>' : '<li class="tk-bad">' + inPlace + ' of ' + order.length + ' steps in the right place. The order is:<ol>' + p.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></li>');
      var r = $('#plR').value.trim(); if (r.length > 25) { sc += 1; out.push('<li>Your risk assessment is noted. Compare: ' + esc(p.risk) + '</li>'); } else out.push('<li class="tk-bad">Add a risk assessment. For example: ' + esc(p.risk) + '</li>');
      B.out('plO', '<div class="tk-box"><div class="tk-big"><span>plan score</span> <b>' + sc + '/10</b></div><ul class="tk-steps">' + out.join('') + '</ul>' + (A ? '<p class="tk-note">Your score has been sent to your teacher.</p>' : '') + '</div>');
      if (A) { $('#plGo').disabled = true; A.done(sc, 10, { secs: Math.round((Date.now() - t0) / 1000) }); }
    }
    start(A ? Math.max(0, Math.min(PLANS.length - 1, (A.cfg && A.cfg.plan) | 0)) : 0);
  });

  // =============== Data analysis ===============
  var TF = { y: ['y', function (v) { return v; }], lny: ['ln y', Math.log], logy: ['log₁₀ y', Math.log10], invy: ['1/y', function (v) { return 1 / v; }], x: ['x', function (v) { return v; }], invx: ['1/x', function (v) { return 1 / v; }], lnx: ['ln x', Math.log], x2: ['x²', function (v) { return v * v; }] };
  var EX = { arr: ['300 0.0021\n310 0.0049\n320 0.0110\n330 0.0230\n340 0.0470\n350 0.0900', 'T / K', 'k / s⁻¹', 'lny', 'invx', 'Arrhenius: plot ln k against 1/T. Gradient = −Ea/R.'], beer: ['0.010 0.12\n0.020 0.25\n0.030 0.35\n0.040 0.49\n0.050 0.61\n0.060 0.70', 'c / mol dm⁻³', 'absorbance', 'y', 'x', 'Calibration line: A against c. Gradient = εl.'], first: ['0 1.00\n20 0.74\n40 0.55\n60 0.41\n80 0.30\n100 0.22\n120 0.17', 't / s', '[A] / mol dm⁻³', 'lny', 'x', 'First order: ln[A] against t is a straight line. Gradient = −k.'], second: ['0 0.50\n50 0.33\n100 0.25\n150 0.20\n200 0.17\n250 0.14', 't / s', '[A] / mol dm⁻³', 'invy', 'x', 'Second order: 1/[A] against t is straight. Gradient = k.'] };
  B.def('data', function (root) {
    root.innerHTML = '<p class="tk-note">Paste two columns of numbers (x then y, separated by spaces, commas or tabs). Nothing leaves your device.</p><div class="tk-chips">' + Object.keys(EX).map(function (k) { return '<button data-ex="' + k + '">' + { arr: 'Arrhenius', beer: 'Calibration line', first: 'First-order decay', second: 'Second-order decay' }[k] + '</button>'; }).join('') + '</div>' +
      '<div class="tk-split"><div><textarea class="tk-ta" id="daT" spellcheck="false"></textarea><div class="tk-row">' + B.field('daX', 'x label', 'x', { type: 'text' }) + B.field('daY', 'y label', 'y', { type: 'text' }) + '</div><div class="tk-row">' + B.sel('daTY', 'Plot on the y-axis', Object.keys(TF).filter(function (k) { return /y/.test(k); }).map(function (k) { return [k, TF[k][0]]; }), 'y') + B.sel('daTX', 'Plot on the x-axis', ['x', 'invx', 'lnx', 'x2'].map(function (k) { return [k, TF[k][0]]; }), 'x') + '</div></div><div><canvas class="tk-plot" id="daP" style="height:300px;margin:0"></canvas><div id="daO"></div></div></div>';
    root.querySelector('.tk-chips').onclick = function (e) { var b = e.target.closest('[data-ex]'); if (!b) return; var x = EX[b.dataset.ex]; $('#daT').value = x[0]; $('#daX').value = x[1]; $('#daY').value = x[2]; $('#daTY').value = x[3]; $('#daTX').value = x[4]; $('#daT').dataset.note = x[5]; upd(); };
    $('#daT').value = EX.beer[0]; $('#daX').value = EX.beer[1]; $('#daY').value = EX.beer[2]; $('#daT').dataset.note = EX.beer[5];
    function upd() {
      var raw = $('#daT').value.trim().split(/\n+/).map(function (l) { return l.trim().split(/[\s,;]+/).map(Number); }).filter(function (r) { return r.length >= 2 && isFinite(r[0]) && isFinite(r[1]); });
      var fy = TF[$('#daTY').value], fx = TF[$('#daTX').value], P = raw.map(function (r) { return [fx[1](r[0]), fy[1](r[1])]; }).filter(function (p) { return isFinite(p[0]) && isFinite(p[1]); });
      if (P.length < 2) { B.out('daO', '<p class="tk-note">Paste at least two rows of numbers.</p>'); return; }
      var n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0; P.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
      var m = (n * sxy - sx * sy) / (n * sxx - sx * sx), c = (sy - m * sx) / n, my = sy / n, ssr = 0, sst = 0; P.forEach(function (p) { ssr += Math.pow(p[1] - (m * p[0] + c), 2); sst += Math.pow(p[1] - my, 2); });
      var r2 = sst ? 1 - ssr / sst : 1, sd = Math.sqrt(ssr / Math.max(1, n - 2)), out = P.filter(function (p) { return Math.abs(p[1] - (m * p[0] + c)) > 2.2 * sd && n > 4; });
      var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), px = (x1 - x0) * 0.08 || 1, py = (y1 - y0) * 0.12 || 1;
      var xl = fx[0].replace('x', $('#daX').value.split(' / ')[0]), yl = fy[0].replace('y', $('#daY').value.split(' / ')[0]);
      B.plotXY($('#daP'), [{ pts: [[x0 - px, m * (x0 - px) + c], [x1 + px, m * (x1 + px) + c]], col: '#d33f49', w: 1.8 }], { x0: x0 - px, x1: x1 + px, y0: y0 - py, y1: y1 + py, xlab: xl, ylab: yl, dots: P.map(function (p) { return { x: p[0], y: p[1], col: out.indexOf(p) >= 0 ? '#f0a500' : '#1f5fd1' }; }) });
      B.out('daO', '<table class="tk-t"><tbody><tr><th>Gradient</th><td><b>' + sig(m, 4) + '</b></td></tr><tr><th>y-intercept</th><td>' + sig(c, 4) + '</td></tr><tr><th>R²</th><td>' + r2.toFixed(4) + (r2 > 0.99 ? ' (excellent straight line)' : r2 > 0.95 ? ' (good)' : ' (not very linear: try a different plot)') + '</td></tr></tbody></table>' + (out.length ? '<p class="tk-mis">Possible anomalous point' + (out.length > 1 ? 's' : '') + ' (orange): ' + out.map(function (p) { return '(' + sig(p[0], 3) + ', ' + sig(p[1], 3) + ')'; }).join(', ') + '. Check it, and if you can’t explain it, leave it out of the line of best fit.</p>' : '') + ($('#daT').dataset.note ? '<p class="tk-note">' + esc($('#daT').dataset.note) + ($('#daTY').value === 'lny' && $('#daTX').value === 'invx' ? ' Here Ea ≈ ' + sig(-m * 8.314 / 1000, 3) + ' kJ mol⁻¹.' : '') + '</p>' : ''));
    }
    root.addEventListener('input', function (e) { if (e.target.id === 'daT') e.target.dataset.note = ''; upd(); }); root.addEventListener('change', upd);
    B.onResize = upd; upd();
  });
})();
