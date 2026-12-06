/* Bondline v45 (v46: classify and log for typed answers and the My mistakes page): "Explain my mistake". BLMistake(prompt, rightAnswer, chosenAnswer) looks at a wrong multiple-choice answer
   and, when it can tell, names the likely slip: a unit conversion, a missed mole ratio, a sign, an inverted fraction, kelvin
   versus Celsius, a missed square root, pH versus pOH, or two swapped terms (anode/cathode, oxidation/reduction, ...).
   It returns '' when it isn't confident, so it never guesses. Loaded before app.js. */
(function () {
  'use strict';
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
  function plain(s) { return String(s == null ? '' : s).replace(/<sup>(.*?)<\/sup>/g, function (m, d) { return '^' + d; }).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/−/g, '-').trim(); }
  // first number in a string, understanding 6.02 × 10²³, 1.5 x 10^-3, 2.0e-4 and 1,200
  function num(s) {
    s = plain(s).replace(/[⁰-⁹⁻⁺¹²³]+/g, function (m) { return '^' + m.split('').map(function (c) { return SUP[c] || c; }).join(''); });
    var m = /(^|[^\w.])(-?\d[\d,]*\.?\d*)(?:\s*[×x]\s*10\s*\^?\s*\(?([-+]?\d+)\)?|e([-+]?\d+))?/.exec(s);
    if (!m) return null;
    var v = parseFloat(m[2].replace(/,(?=\d{3})/g, '')); if (m[3]) v *= Math.pow(10, +m[3]); if (m[4]) v *= Math.pow(10, +m[4]);
    return { v: v, rest: s.slice(m.index + m[0].length).trim().replace(/^[^a-zA-Zµμ°%]+/, '').split(/\s/)[0] || '' };
  }
  function near(a, b, tol) { return Math.abs(a - b) <= Math.abs(b) * (tol || 0.02) + (b === 0 ? 1e-12 : 0); }
  var PAIRS = [
    ['anode', 'cathode', 'Oxidation happens at the anode and reduction at the cathode (“An Ox, Red Cat”).'],
    ['oxidation', 'reduction', 'OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain.'],
    ['oxidised', 'reduced', 'The species that loses electrons is oxidised; the one that gains them is reduced.'],
    ['oxidizing', 'reducing', 'An oxidising agent accepts electrons (and is reduced itself).'], ['oxidising', 'reducing', 'An oxidising agent accepts electrons (and is reduced itself).'],
    ['exothermic', 'endothermic', 'Exothermic reactions release heat (ΔH negative); endothermic ones take it in (ΔH positive).'],
    ['increases', 'decreases', 'You have the right quantity but the opposite direction. Re-check which way the change pushes it.'], ['increase', 'decrease', 'You have the right quantity but the opposite direction.'],
    ['higher', 'lower', 'Right idea, opposite direction.'], ['more', 'less', 'Right idea, opposite direction.'], ['left', 'right', 'Right idea, but the equilibrium moves the other way. Ask what the change does to Q compared with K.'],
    ['nucleophile', 'electrophile', 'A nucleophile donates an electron pair; an electrophile accepts one.'], ['nucleophilic', 'electrophilic', 'Nucleophiles attack δ+ atoms (like the C in C–X); electrophiles attack electron-rich C=C bonds and rings.'],
    ['sn1', 'sn2', 'SN1: tertiary, carbocation, two steps, racemic. SN2: primary, one step, inversion.'], ['e1', 'e2', 'E2 needs a strong base and happens in one step; E1 goes through a carbocation.'],
    ['cis', 'trans', 'Cis: the groups are on the same side; trans: opposite sides.'], ['ionic', 'covalent', 'Ionic bonding is between metals and non-metals (electron transfer); covalent is shared pairs between non-metals.'],
    ['polar', 'non-polar', 'A molecule with polar bonds is non-polar overall if its shape makes the dipoles cancel.'], ['acid', 'base', 'Brønsted–Lowry: acids donate protons, bases accept them.'], ['acidic', 'basic', 'Check whether H⁺ or OH⁻ ends up in solution.'],
    ['markovnikov', 'anti-markovnikov', 'Markovnikov: H adds to the carbon with more H already (via the more stable carbocation). Peroxides reverse it for HBr.'],
    ['sp2', 'sp3', 'Count the regions of electron density: 3 is sp², 4 is sp³.'], ['sigma', 'pi', 'A single bond is one σ bond; a double bond is one σ plus one π.'],
    ['positive', 'negative', 'Right size, wrong sign.'], ['primary', 'tertiary', 'Primary means one carbon attached to the carbon with the functional group; tertiary means three.'],
    ['zero', 'first', 'Zero order: rate doesn’t change with concentration. First order: rate doubles when concentration doubles.'], ['first', 'second', 'First order: doubling concentration doubles the rate. Second order: it quadruples it.']
  ];
  function swapMsg(right, chosen) {
    var r = ' ' + plain(right).toLowerCase().replace(/[^\w\-+ ]+/g, ' ').replace(/\s+/g, ' ') + ' ', c = ' ' + plain(chosen).toLowerCase().replace(/[^\w\-+ ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
    for (var i = 0; i < PAIRS.length; i++) {
      var a = ' ' + PAIRS[i][0] + ' ', b = ' ' + PAIRS[i][1] + ' ';
      if ((c.indexOf(a) >= 0 || c.indexOf(b) >= 0) && c.split(a).join('\u0001').split(b).join(a).split('\u0001').join(b) === r) return 'You swapped <b>' + PAIRS[i][0] + '</b> and <b>' + PAIRS[i][1] + '</b>. ' + PAIRS[i][2];
    }
    return '';
  }
  function why(prompt, right, chosen) {
    try {
      var p = plain(prompt), R = num(right), C = num(chosen);
      if (R && C && R.v !== 0 && plain(right).length < 60 && plain(chosen).length < 60 && /^[-+−]?\d/.test(plain(right)) && /^[-+−]?\d/.test(plain(chosen)) && R.rest === C.rest && R.v !== C.v) {
        var r = R.v, c = C.v, q = c / r;
        if (/\bpH\b/.test(p) && near(c, 14 - r, 0.01) && !/pOH/.test(p)) return ['phpoh', 'That’s the pOH. pH = 14 − pOH at 25 °C.'];
        if (Math.abs(c - r) > 1e-9 && (near(c - r, 273, 0.005) || near(r - c, 273, 0.005))) return ['temp', 'Out by 273: one of the temperatures is in °C when it should be in kelvin (or the other way round).'];
        var lr = Math.log10(Math.abs(r)), lc = Math.log10(Math.abs(c));
        if (Math.abs(lr - Math.round(lr)) < 1e-6 && Math.abs(lc - Math.round(lc)) < 1e-6 && Math.round(lr) === -Math.round(lc) && lr !== 0) return ['sign', 'The power of ten has the wrong sign (10<sup>' + Math.round(lr) + '</sup>, not 10<sup>' + Math.round(lc) + '</sup>).'];
        if (r > 0 && c > 0 && near(c * r, 1, 0.03) && Math.abs(r - 1) > 0.1 && !near(q, 100) && !near(q, 0.01)) return ['reciprocal', 'That’s the reciprocal of the answer: the fraction is upside down (for example M ÷ m instead of m ÷ M, or K for the reverse reaction).'];
        if (near(q, -1)) return ['sign', 'Right size, wrong sign. Check whether energy is released (negative) or taken in (positive), or which way round the subtraction goes.'];
        if (near(q, 1000) || near(q, 0.001)) return ['units', 'Out by a factor of 1000: a unit conversion was probably missed (cm³ ↔ dm³, g ↔ kg, J ↔ kJ, mmol ↔ mol).'];
        if (near(q, 1e6) || near(q, 1e-6)) return ['units', 'Out by a factor of a million: check your units (m³ ↔ cm³) and powers of ten.'];
        if (near(q, 10) || near(q, 0.1) || near(q, 100) || near(q, 0.01)) return ['units', 'Out by a power of ten: check your powers of ten and the position of the decimal point.'];
        if (near(q, 2) || near(q, 0.5)) return ['ratio', 'Out by a factor of 2: check the mole ratio in the balanced equation, and whether the substance is diatomic (H₂, O₂, Cl₂) or releases two H⁺ or OH⁻.'];
        if (near(q, 3) || near(q, 1 / 3) || near(q, 4) || near(q, 0.25)) return ['ratio', 'Out by a whole-number factor: check the mole ratio in the equation, and whether you multiplied where you should have divided (or the reverse).'];
        if (r > 0 && c > 0 && (near(c, r * r, 0.03) || near(c * c, r, 0.03)) && Math.abs(r - 1) > 0.05) return ['sqrt', 'It looks like a square or square root went missing (for example [H⁺] = √(Ka × c), or a squared concentration in K).'];
        if (r > 0 && c > 0 && (near(c, 6.02e23 * r, 0.02) || near(r, 6.02e23 * c, 0.02))) return ['units', 'Moles and particles mixed up: multiply moles by the Avogadro constant (6.02 × 10²³) to get particles.'];
        if (near(c, 100 - r, 0.01) && /%/.test(plain(right))) return ['other', 'That’s the other part of the percentage (100 − the answer).'];
        return null;
      }
      var sw = swapMsg(right, chosen); return sw ? ['swap', sw] : null;
    } catch (e) { return null; }
  }
  function BLMistake(prompt, right, chosen) { var w = why(prompt, right, chosen); return w ? w[1] : ''; }
  // v46: {type, msg} for the "My mistakes" page. type is one of units, ratio, sign, reciprocal, temp, sqrt, phpoh, swap, other.
  BLMistake.classify = function (prompt, right, chosen) { var w = why(prompt, right, chosen); return w ? { type: w[0], msg: w[1] } : { type: 'other', msg: '' }; };
  BLMistake.TYPES = [['units', 'Units and powers of ten'], ['ratio', 'Mole ratio'], ['sign', 'Sign'], ['reciprocal', 'Upside-down fraction'], ['temp', 'Kelvin and Celsius'], ['sqrt', 'Square or square root'], ['phpoh', 'pH and pOH'], ['swap', 'Swapped terms'], ['other', 'Other slips']];
  // Record a wrong answer (kept on this device, last 200; synced with toolkit progress when signed in).
  BLMistake.log = function (rec) { try { var L = JSON.parse(localStorage.getItem('bondline.slips') || '[]'); L.push(Object.assign({ t: Date.now() }, rec)); localStorage.setItem('bondline.slips', JSON.stringify(L.slice(-200))); } catch (e) {} };
  window.BLMistake = BLMistake;
  window.BLMistakeHTML = function (prompt, right, chosen) { var m = BLMistake(prompt, right, chosen); return m ? '<p class="qz-mis"><b>Likely slip:</b> ' + m + '</p>' : ''; };
})();
