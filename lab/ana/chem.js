/* Bondline analytical lab: chemistry core (v1.50). No DOM and no 3D: everything here can be run and tested in Node.
   A container holds totals of "components" (Cu²⁺, sulfate, ammonia…), organic compounds, metals and dry solids.
   solve() finds the pH by charge balance and, at that pH, the complexes and precipitates, using textbook constants at 25 °C.
   Simplifications: concentrations are used in place of activities, reactions reach equilibrium at once, volumes add up. */
(function (root) {
  'use strict';
  var W = { H: 1.008, He: 4.003, Li: 6.94, Be: 9.012, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Na: 22.990, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, As: 74.922, Se: 78.971, Br: 79.904, Rb: 85.468, Sr: 87.62, Zr: 91.224, Mo: 95.95, Ag: 107.868, Cd: 112.414, Sn: 118.71, Sb: 121.76, I: 126.904, Cs: 132.905, Ba: 137.327, W: 183.84, Pt: 195.084, Au: 196.967, Hg: 200.592, Pb: 207.2, Bi: 208.98, U: 238.029 };
  var Z = { H: 1, Li: 3, B: 5, C: 6, N: 7, O: 8, F: 9, Na: 11, Mg: 12, Al: 13, Si: 14, P: 15, S: 16, Cl: 17, K: 19, Ca: 20, Ti: 22, V: 23, Cr: 24, Mn: 25, Fe: 26, Co: 27, Ni: 28, Cu: 29, Zn: 30, As: 33, Se: 34, Br: 35, Rb: 37, Sr: 38, Zr: 40, Mo: 42, Ag: 47, Cd: 48, Sn: 50, Sb: 51, I: 53, Cs: 55, Ba: 56, W: 74, Pt: 78, Au: 79, Hg: 80, Pb: 82, Bi: 83, U: 92 };
  function parse(f) { // "CuSO4.5H2O" → {Cu:1,S:1,O:9,H:10}
    var out = {};
    f.split(/[.·]/).forEach(function (part) {
      var m = /^(\d+)(.*)$/.exec(part), k = 1; if (m) { k = +m[1]; part = m[2]; }
      var st = [{}], re = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g, r;
      while ((r = re.exec(part))) {
        if (r[1]) st[st.length - 1][r[1]] = (st[st.length - 1][r[1]] || 0) + (r[2] ? +r[2] : 1);
        else if (r[3]) st.push({});
        else { var g = st.pop(), n = r[5] ? +r[5] : 1; for (var e in g) st[st.length - 1][e] = (st[st.length - 1][e] || 0) + g[e] * n; }
      }
      for (var q in st[0]) out[q] = (out[q] || 0) + st[0][q] * k;
    });
    return out;
  }
  function mass(el) { var s = 0; for (var e in el) s += (W[e] || 0) * el[e]; return s; }

  // ---------- dissolved components: z = charge with every acidic H removed; pk = pKa values, first to last ----------
  var COMP = {
    Na: { z: 1, el: { Na: 1 }, n: 'Na⁺', L: 50.1 }, K: { z: 1, el: { K: 1 }, n: 'K⁺', L: 73.5 }, Li: { z: 1, el: { Li: 1 }, n: 'Li⁺', L: 38.7 }, Ag: { z: 1, el: { Ag: 1 }, n: 'Ag⁺', L: 61.9 },
    Mg: { z: 2, el: { Mg: 1 }, n: 'Mg²⁺', L: 106 }, Ca: { z: 2, el: { Ca: 1 }, n: 'Ca²⁺', L: 119 }, Sr: { z: 2, el: { Sr: 1 }, n: 'Sr²⁺', L: 119 }, Ba: { z: 2, el: { Ba: 1 }, n: 'Ba²⁺', L: 127 },
    Zn: { z: 2, el: { Zn: 1 }, n: 'Zn²⁺', L: 106 }, Cu: { z: 2, el: { Cu: 1 }, n: 'Cu²⁺', L: 107 }, Cu1: { z: 1, el: { Cu: 1 }, n: 'Cu⁺', L: 50 }, Fe2: { z: 2, el: { Fe: 1 }, n: 'Fe²⁺', L: 108 }, Fe3: { z: 3, el: { Fe: 1 }, n: 'Fe³⁺', L: 204 },
    Ni: { z: 2, el: { Ni: 1 }, n: 'Ni²⁺', L: 100 }, Co: { z: 2, el: { Co: 1 }, n: 'Co²⁺', L: 110 }, Mn: { z: 2, el: { Mn: 1 }, n: 'Mn²⁺', L: 107 }, Cr3: { z: 3, el: { Cr: 1 }, n: 'Cr³⁺', L: 201 }, Al: { z: 3, el: { Al: 1 }, n: 'Al³⁺', L: 183 },
    Pb: { z: 2, el: { Pb: 1 }, n: 'Pb²⁺', L: 142 }, Cd: { z: 2, el: { Cd: 1 }, n: 'Cd²⁺', L: 108 }, As: { z: -3, pk: [2.2, 6.9, 11.5], el: { As: 1 }, n: 'arsenate', L: 34 },
    Cl: { z: -1, el: { Cl: 1 }, n: 'Cl⁻', L: 76.3 }, Br: { z: -1, el: { Br: 1 }, n: 'Br⁻', L: 78.1 }, I: { z: -1, el: { I: 1 }, n: 'I⁻', L: 76.8 }, NO3: { z: -1, el: { N: 1 }, n: 'NO₃⁻', L: 71.5 }, NO2: { z: -1, pk: [3.3], el: { N: 1 }, n: 'NO₂⁻', L: 71.8 }, ClO4: { z: -1, el: { Cl: 1 }, n: 'ClO₄⁻', L: 67.3 },
    SO4: { z: -2, pk: [-3, 1.99], el: { S: 1 }, n: 'SO₄²⁻', L: 160 }, SO3: { z: -2, pk: [1.85, 7.2], el: { S: 1 }, n: 'SO₃²⁻', L: 144 }, S2O3: { z: -2, el: { S: 2 }, n: 'S₂O₃²⁻', L: 170 }, S4O6: { z: -2, el: { S: 4 }, n: 'S₄O₆²⁻', L: 120 },
    CO3: { z: -2, pk: [6.35, 10.33], el: { C: 1 }, n: 'CO₃²⁻', L: 139 }, PO4: { z: -3, pk: [2.15, 7.2, 12.35], el: { P: 1 }, n: 'PO₄³⁻', L: 208 }, F: { z: -1, pk: [3.17], el: { F: 1 }, n: 'F⁻', L: 55.4 },
    Ac: { z: -1, pk: [4.76], el: {}, n: 'ethanoate', L: 40.9 }, For: { z: -1, pk: [3.75], el: {}, n: 'methanoate', L: 54.6 }, Ox: { z: -2, pk: [1.25, 4.27], el: {}, n: 'ethanedioate', L: 148 }, Cit: { z: -3, pk: [3.13, 4.76, 6.4], el: {}, n: 'citrate', L: 210 }, Tar: { z: -2, pk: [3.04, 4.37], el: {}, n: 'tartrate', L: 119 }, Bz: { z: -1, pk: [4.2], el: {}, n: 'benzoate', L: 32.4 }, Sal: { z: -2, pk: [2.97, 13.4], el: {}, n: 'salicylate', L: 36 }, Asc: { z: -1, pk: [4.17], el: {}, n: 'ascorbate', L: 34 },
    BO3: { z: -1, pk: [9.24], el: { B: 1 }, n: 'borate', L: 35 }, NH3: { z: 0, pk: [9.25], el: { N: 1 }, n: 'NH₃', L: 73.5 }, Tris: { z: 0, pk: [8.07], el: {}, n: 'tris', L: 30 }, SCN: { z: -1, el: { S: 1 }, n: 'SCN⁻', L: 66 }, ClO: { z: -1, pk: [7.53], el: { Cl: 1 }, n: 'ClO⁻', L: 52 }, IO3: { z: -1, el: { I: 1 }, n: 'IO₃⁻', L: 40.5 },
    CrO4: { z: -2, pk: [6.5], el: { Cr: 1 }, n: 'CrO₄²⁻', L: 170 }, MnO4: { z: -1, el: { Mn: 1 }, n: 'MnO₄⁻', L: 61.3 }, FeCN3: { z: -3, el: { Fe: 1 }, n: '[Fe(CN)₆]³⁻', L: 303 }, FeCN4: { z: -4, el: { Fe: 1 }, n: '[Fe(CN)₆]⁴⁻', L: 442 },
    EDTA: { z: -4, pk: [2, 2.7, 6.16, 10.26], el: {}, n: 'EDTA', L: 100 }, DMG: { z: -1, pk: [10.6], el: {}, n: 'dimethylglyoxime', L: 0 }, Phen: { z: 0, pk: [4.96], el: {}, n: 'phenanthroline', L: 0 }, SiO3: { z: -2, pk: [9.8, 13.1], el: { Si: 1 }, n: 'silicate', L: 100 },
    I2: { z: 0, el: { I: 2 }, n: 'I₂' }, Br2: { z: 0, el: { Br: 2 }, n: 'Br₂' }, Cl2: { z: 0, el: { Cl: 2 }, n: 'Cl₂' }, H2O2: { z: 0, el: {}, n: 'H₂O₂' }, Starch: { z: 0, el: {}, n: 'starch' }, DHA: { z: 0, el: {}, n: 'dehydroascorbic acid' }
  };
  // ---------- complexes: [metal, ligand, n, log β] (OH⁻ ones use the pH directly) ----------
  var CX = [
    ['Cu', 'NH3', 4, 13.1], ['Cu', 'NH3', 2, 7.8], ['Ag', 'NH3', 2, 7.2], ['Ni', 'NH3', 6, 8.6], ['Ni', 'NH3', 2, 5.0], ['Zn', 'NH3', 4, 9.4], ['Co', 'NH3', 6, 4.9], ['Cd', 'NH3', 4, 7.1],
    ['Fe3', 'SCN', 1, 2.3], ['Fe3', 'F', 1, 5.2], ['Fe3', 'F', 2, 9.2], ['Al', 'F', 1, 6.1], ['Al', 'F', 3, 15.0], ['Fe3', 'Sal', 1, 16.4], ['Ag', 'S2O3', 2, 13.4], ['Fe2', 'Phen', 3, 21.3],
    ['Mg', 'EDTA', 1, 8.8], ['Ca', 'EDTA', 1, 10.7], ['Sr', 'EDTA', 1, 8.7], ['Ba', 'EDTA', 1, 7.9], ['Zn', 'EDTA', 1, 16.5], ['Cu', 'EDTA', 1, 18.8], ['Ni', 'EDTA', 1, 18.6], ['Co', 'EDTA', 1, 16.3], ['Fe2', 'EDTA', 1, 14.3], ['Fe3', 'EDTA', 1, 25.1], ['Al', 'EDTA', 1, 16.3], ['Pb', 'EDTA', 1, 18.0], ['Mn', 'EDTA', 1, 13.9], ['Cd', 'EDTA', 1, 16.5], ['Cr3', 'EDTA', 1, 23.4],
    ['Cu', 'Cit', 1, 5.9], ['Fe3', 'Cit', 1, 11.2], ['Ca', 'Cit', 1, 3.5], ['Fe3', 'Ox', 3, 18.5], ['Cu', 'Ox', 2, 8.9]
  ];
  var OHX = { Al: [[1, 9.0], [4, 33.0]], Zn: [[1, 4.4], [4, 16.5]], Pb: [[1, 6.3], [3, 13.9]], Cr3: [[1, 10.0], [4, 29.9]], Fe3: [[1, 11.8], [2, 22.3]], Fe2: [[1, 4.5]], Cu: [[1, 6.3]], Ni: [[1, 4.1]], Co: [[1, 4.3]], Cd: [[1, 3.9]], Mn: [[1, 3.4]], Mg: [[1, 2.6]], Ca: [[1, 1.3]], Ag: [[1, 2.0]] };
  // ---------- precipitates: formula → [components, OH count, Ksp, colour, name] ----------
  var KSP = {
    AgCl: [{ Ag: 1, Cl: 1 }, 0, 1.8e-10, '#f4f4f6', 'silver chloride'], AgBr: [{ Ag: 1, Br: 1 }, 0, 5.4e-13, '#f3ecc4', 'silver bromide'], AgI: [{ Ag: 1, I: 1 }, 0, 8.5e-17, '#eee08a', 'silver iodide'], Ag2CrO4: [{ Ag: 2, CrO4: 1 }, 0, 1.1e-12, '#a33a22', 'silver chromate'], Ag2CO3: [{ Ag: 2, CO3: 1 }, 0, 8.5e-12, '#efe6bd', 'silver carbonate'], Ag3PO4: [{ Ag: 3, PO4: 1 }, 0, 8.9e-17, '#ecd554', 'silver phosphate'], Ag2SO4: [{ Ag: 2, SO4: 1 }, 0, 1.2e-5, '#f2f2f2', 'silver sulfate'], Ag2O: [{ Ag: 2 }, 2, 4e-16, '#4b382d', 'silver oxide'], AgSCN: [{ Ag: 1, SCN: 1 }, 0, 1.0e-12, '#f3f3f3', 'silver thiocyanate'],
    BaSO4: [{ Ba: 1, SO4: 1 }, 0, 1.1e-10, '#fbfbfb', 'barium sulfate'], BaCO3: [{ Ba: 1, CO3: 1 }, 0, 2.6e-9, '#fafafa', 'barium carbonate'], BaCrO4: [{ Ba: 1, CrO4: 1 }, 0, 1.2e-10, '#f0d43c', 'barium chromate'], BaF2: [{ Ba: 1, F: 2 }, 0, 1.8e-7, '#f8f8f8', 'barium fluoride'], BaC2O4: [{ Ba: 1, Ox: 1 }, 0, 1.6e-7, '#f8f8f8', 'barium ethanedioate'], 'Ba3(PO4)2': [{ Ba: 3, PO4: 2 }, 0, 3.4e-23, '#f8f8f8', 'barium phosphate'],
    SrSO4: [{ Sr: 1, SO4: 1 }, 0, 3.4e-7, '#fafafa', 'strontium sulfate'], SrCO3: [{ Sr: 1, CO3: 1 }, 0, 5.6e-10, '#fafafa', 'strontium carbonate'], SrCrO4: [{ Sr: 1, CrO4: 1 }, 0, 2.2e-5, '#f0d84a', 'strontium chromate'],
    CaCO3: [{ Ca: 1, CO3: 1 }, 0, 3.4e-9, '#fbfbfb', 'calcium carbonate'], CaC2O4: [{ Ca: 1, Ox: 1 }, 0, 2.3e-9, '#fafafa', 'calcium ethanedioate'], CaSO4: [{ Ca: 1, SO4: 1 }, 0, 4.9e-5, '#fafafa', 'calcium sulfate'], 'Ca(OH)2': [{ Ca: 1 }, 2, 5.0e-6, '#fafafa', 'calcium hydroxide'], CaF2: [{ Ca: 1, F: 2 }, 0, 3.5e-11, '#f8f8f8', 'calcium fluoride'], 'Ca3(PO4)2': [{ Ca: 3, PO4: 2 }, 0, 2.1e-33, '#fafafa', 'calcium phosphate'],
    MgCO3: [{ Mg: 1, CO3: 1 }, 0, 6.8e-6, '#fafafa', 'magnesium carbonate'], 'Mg(OH)2': [{ Mg: 1 }, 2, 1.8e-11, '#f4f6f8', 'magnesium hydroxide'], MgF2: [{ Mg: 1, F: 2 }, 0, 5.2e-11, '#f8f8f8', 'magnesium fluoride'],
    PbCl2: [{ Pb: 1, Cl: 2 }, 0, 1.7e-5, '#fafafa', 'lead(II) chloride'], PbBr2: [{ Pb: 1, Br: 2 }, 0, 6.6e-6, '#faf8ee', 'lead(II) bromide'], PbI2: [{ Pb: 1, I: 2 }, 0, 9.8e-9, '#f5cf1c', 'lead(II) iodide'], PbSO4: [{ Pb: 1, SO4: 1 }, 0, 2.5e-8, '#fafafa', 'lead(II) sulfate'], PbCrO4: [{ Pb: 1, CrO4: 1 }, 0, 2.8e-13, '#f2b705', 'lead(II) chromate'], PbCO3: [{ Pb: 1, CO3: 1 }, 0, 7.4e-14, '#fafafa', 'lead(II) carbonate'], 'Pb(OH)2': [{ Pb: 1 }, 2, 1.4e-16, '#f6f6f6', 'lead(II) hydroxide'],
    'Cu(OH)2': [{ Cu: 1 }, 2, 2.2e-20, '#7db9e8', 'copper(II) hydroxide'], CuCO3: [{ Cu: 1, CO3: 1 }, 0, 1.4e-10, '#6fc2b4', 'copper(II) carbonate'], CuI: [{ Cu1: 1, I: 1 }, 0, 1.3e-12, '#efe7d6', 'copper(I) iodide'], 'Cu2Fe(CN)6': [{ Cu: 2, FeCN4: 1 }, 0, 1.3e-16, '#8a3b22', 'copper(II) hexacyanoferrate(II)'], 'Cu3(PO4)2': [{ Cu: 3, PO4: 2 }, 0, 1.4e-37, '#8cc6e0', 'copper(II) phosphate'],
    'Fe(OH)2': [{ Fe2: 1 }, 2, 4.9e-17, '#6f8f6a', 'iron(II) hydroxide'], 'Fe(OH)3': [{ Fe3: 1 }, 3, 2.8e-39, '#a8501f', 'iron(III) hydroxide'], FeCO3: [{ Fe2: 1, CO3: 1 }, 0, 3.1e-11, '#9db59a', 'iron(II) carbonate'], FePO4: [{ Fe3: 1, PO4: 1 }, 0, 1.3e-22, '#efe3c4', 'iron(III) phosphate'], 'Fe4(Fe(CN)6)3': [{ Fe3: 4, FeCN4: 3 }, 0, 3.3e-41, '#0b2f7a', 'Prussian blue'], 'Fe3(Fe(CN)6)2': [{ Fe2: 3, FeCN3: 2 }, 0, 1e-32, '#12388a', 'Prussian blue'],
    'Zn(OH)2': [{ Zn: 1 }, 2, 3e-17, '#fafafa', 'zinc hydroxide'], ZnCO3: [{ Zn: 1, CO3: 1 }, 0, 1.5e-10, '#fafafa', 'zinc carbonate'], 'Al(OH)3': [{ Al: 1 }, 3, 1.3e-33, '#f6f7f9', 'aluminium hydroxide'], AlPO4: [{ Al: 1, PO4: 1 }, 0, 9.8e-21, '#fafafa', 'aluminium phosphate'], 'Cr(OH)3': [{ Cr3: 1 }, 3, 6.3e-31, '#7f9a86', 'chromium(III) hydroxide'],
    'Mn(OH)2': [{ Mn: 1 }, 2, 1.9e-13, '#ead9cc', 'manganese(II) hydroxide'], MnCO3: [{ Mn: 1, CO3: 1 }, 0, 2.2e-11, '#f0dcd4', 'manganese(II) carbonate'], 'Ni(OH)2': [{ Ni: 1 }, 2, 5.5e-16, '#9fd3a4', 'nickel(II) hydroxide'], NiCO3: [{ Ni: 1, CO3: 1 }, 0, 1.4e-7, '#a9d8a4', 'nickel(II) carbonate'], 'Ni(C4H7N2O2)2': [{ Ni: 1, DMG: 2 }, 0, 4e-24, '#d8324a', 'nickel dimethylglyoximate'], 'Co(OH)2': [{ Co: 1 }, 2, 5.9e-15, '#7f9fd0', 'cobalt(II) hydroxide'], CoCO3: [{ Co: 1, CO3: 1 }, 0, 1e-10, '#d08ab0', 'cobalt(II) carbonate'],
    'Cd(OH)2': [{ Cd: 1 }, 2, 7.2e-15, '#fafafa', 'cadmium hydroxide'], CdCO3: [{ Cd: 1, CO3: 1 }, 0, 1e-12, '#fafafa', 'cadmium carbonate']
  };
  var PPT = Object.keys(KSP).map(function (f) { var k = KSP[f]; return { f: f, c: k[0], oh: k[1], ksp: k[2], col: k[3], n: k[4], keys: Object.keys(k[0]) }; });

  // ---------- the equilibrium solver ----------
  function prot(c, h) { var p = COMP[c].pk; if (!p) return 1; var s = 1, t = 1; for (var i = p.length - 1; i >= 0; i--) { t *= h * Math.pow(10, p[i]); s += t; } return s; }
  function protZ(c, h) { var C = COMP[c], p = C.pk; if (!p) return C.z; var s = C.z, t = 1; for (var i = p.length - 1, n = 1; i >= 0; i--, n++) { t *= h * Math.pow(10, p[i]); s += t * (C.z + n); } return s; }
  function side(m, oh) { var s = 1; (OHX[m] || []).forEach(function (x) { s += Math.pow(10, x[1]) * Math.pow(oh, x[0]); }); return s; }
  function solve(V, tot) { // V in litres, tot in mol
    var ids = Object.keys(tot).filter(function (k) { return COMP[k] && tot[k] > 1e-15; });
    var has = {}; ids.forEach(function (k) { has[k] = 1; });
    var cx = CX.filter(function (c) { return has[c[0]] && has[c[1]]; }), ligs = []; cx.forEach(function (c) { if (ligs.indexOf(c[1]) < 0) ligs.push(c[1]); });
    var mets = {}; cx.forEach(function (c) { (mets[c[0]] = mets[c[0]] || []).push(c); });
    var sol = PPT.filter(function (p) { return p.keys.every(function (k) { return has[k]; }); }), ns = sol.map(function () { return 0; });
    var free = {}, C = {}, rounds = 4;
    function freeAt(h, oh) { // free concentrations for the current dissolved totals C
      var P = {}, S = {}; ids.forEach(function (k) { P[k] = prot(k, h); S[k] = side(k, oh); });
      ids.forEach(function (k) { free[k] = Math.max(0, C[k]) / (P[k] * S[k]); });
      if (!cx.length) return;
      function den(m, L, x) { var s = S[m]; mets[m].forEach(function (c) { s += Math.pow(10, c[3]) * Math.pow(c[1] === L ? x : free[c[1]], c[2]); }); return s; }
      for (var it = 0; it < 40; it++) {
        var ch = 0;
        ligs.forEach(function (L) {
          var cL = Math.max(0, C[L]); if (!cL) { free[L] = 0; return; }
          var mine = cx.filter(function (c) { return c[1] === L; });
          var F = function (x) { var s = x * P[L]; mine.forEach(function (c) { s += c[2] * Math.pow(10, c[3]) * Math.pow(x, c[2]) * Math.max(0, C[c[0]]) / den(c[0], L, x); }); return s - cL; };
          var hi = Math.log(cL / P[L]), lo = hi - 90; for (var i = 0; i < 46; i++) { var mid = (lo + hi) / 2; if (F(Math.exp(mid)) > 0) hi = mid; else lo = mid; }
          var nx = Math.exp((lo + hi) / 2); ch = Math.max(ch, Math.abs(nx - free[L]) / (nx + 1e-300)); free[L] = nx;
        });
        if (ch < 1e-7) break; if (ligs.length === 1) break;
      }
      for (var m in mets) free[m] = Math.max(0, C[m]) / den(m, null, 0);
    }
    function setC() { ids.forEach(function (k) { C[k] = tot[k]; }); sol.forEach(function (p, i) { if (ns[i]) p.keys.forEach(function (k) { C[k] -= ns[i] * p.c[k]; }); }); ids.forEach(function (k) { C[k] = Math.max(C[k], 0) / V; }); }
    function iap(p, oh) { var s = p.oh ? p.oh * Math.log(oh) : 0; for (var i = 0; i < p.keys.length; i++) { var x = free[p.keys[i]]; if (!(x > 0)) return -1e9; s += p.c[p.keys[i]] * Math.log(x); } return s; }
    function solids(h, oh) {
      for (var r = 0; r < rounds; r++) {
        var ch = 0;
        for (var i = 0; i < sol.length; i++) {
          var p = sol[i], old = ns[i], K = Math.log(p.ksp); ns[i] = 0; setC(); freeAt(h, oh);
          if (iap(p, oh) > K) {
            var mx = Infinity; p.keys.forEach(function (k) { mx = Math.min(mx, C[k] * V / p.c[k]); });
            // log(IAP) is almost a straight line against log(amount left), so a bracketed secant closes in quickly
            var hi = Math.log(mx), lo = hi - 60, set = function (x) { ns[i] = mx - Math.exp(x); setC(); freeAt(h, oh); return iap(p, oh) - K; };
            var fh = iap(p, oh) - K, fl = set(lo), sd = 0;
            if (fl > 0) hi = lo; else for (var q = 0; q < 40 && hi - lo > 1e-7; q++) { var x = fh > 1e8 || fl < -1e8 ? (lo + hi) / 2 : hi - fh * (hi - lo) / (fh - fl); if (!(x > lo && x < hi)) x = (lo + hi) / 2; var fx = set(x); if (Math.abs(fx) < 1e-8) { lo = hi = x; break; } if (fx > 0) { hi = x; fh = fx; if (sd > 0) fl /= 2; sd = 1; } else { lo = x; fl = fx; if (sd < 0) fh /= 2; sd = -1; } }
            ns[i] = Math.max(0, mx - Math.exp((lo + hi) / 2));
          }
          ch = Math.max(ch, Math.abs(ns[i] - old) / (Math.max(ns[i], old) + 1e-12));
        }
        if (ch < 1e-4 || sol.length === 1) break;
      }
      setC(); freeAt(h, oh);
    }
    function charge(pH) {
      var h = Math.pow(10, -pH), oh = 1e-14 / h; if (sol.length) solids(h, oh); else { setC(); freeAt(h, oh); }
      var q = h - oh;
      ids.forEach(function (k) { q += free[k] * protZ(k, h); (OHX[k] || []).forEach(function (x) { q += free[k] * Math.pow(10, x[1]) * Math.pow(oh, x[0]) * (COMP[k].z - x[0]); }); });
      cx.forEach(function (c) { q += free[c[0]] * Math.pow(10, c[3]) * Math.pow(free[c[1]], c[2]) * (COMP[c[0]].z + c[2] * COMP[c[1]].z); });
      return q;
    }
    var a = -1.3, b = 15.2, m = 7; for (var i = 0; i < (sol.length ? 26 : 44); i++) { m = (a + b) / 2; if (charge(m) > 0) a = m; else b = m; }
    m = (a + b) / 2; rounds = 12; charge(m);
    var h = Math.pow(10, -m), out = { pH: m, h: h, oh: 1e-14 / h, free: free, C: C, solids: {}, cx: {} };
    sol.forEach(function (p, i) { if (ns[i] > 1e-9) out.solids[p.f] = ns[i]; });
    cx.forEach(function (c) { out.cx[c[0] + '.' + c[1] + (c[2] > 1 ? c[2] : '')] = free[c[0]] * Math.pow(10, c[3]) * Math.pow(free[c[1]], c[2]); });
    return out;
  }

  // ---------- redox: complete, stoichiometric reactions [reactants, products, condition(pH, T, c), message, gas] ----------
  var RED = [
    [{ MnO4: 1, Fe2: 5 }, { Mn: 1, Fe3: 5 }, function (p) { return p < 5; }, 'MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O'],
    [{ MnO4: 2, Ox: 5 }, { Mn: 2, CO3: 10 }, function (p, T) { return p < 4 && T >= 50; }, '2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → 2Mn²⁺ + 10CO₂ + 8H₂O'],
    [{ MnO4: 2, H2O2: 5 }, { Mn: 2 }, function (p) { return p < 5; }, '2MnO₄⁻ + 6H⁺ + 5H₂O₂ → 2Mn²⁺ + 5O₂ + 8H₂O', 'O₂:5'],
    [{ MnO4: 2, SO3: 5 }, { Mn: 2, SO4: 5 }, function (p) { return p < 5; }, '2MnO₄⁻ + 6H⁺ + 5SO₃²⁻ → 2Mn²⁺ + 5SO₄²⁻ + 3H₂O'],
    [{ MnO4: 2, I: 10 }, { Mn: 2, I2: 5 }, function (p) { return p < 5; }, '2MnO₄⁻ + 16H⁺ + 10I⁻ → 2Mn²⁺ + 5I₂ + 8H₂O'],
    [{ CrO4: 1, Fe2: 3 }, { Cr3: 1, Fe3: 3 }, function (p) { return p < 4; }, 'Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O'],
    [{ CrO4: 2, I: 6 }, { Cr3: 2, I2: 3 }, function (p) { return p < 4; }, 'Cr₂O₇²⁻ + 14H⁺ + 6I⁻ → 2Cr³⁺ + 3I₂ + 7H₂O'],
    [{ CrO4: 2, SO3: 3 }, { Cr3: 2, SO4: 3 }, function (p) { return p < 4; }, 'Cr₂O₇²⁻ + 8H⁺ + 3SO₃²⁻ → 2Cr³⁺ + 3SO₄²⁻ + 4H₂O'],
    [{ CrO4: 4, 'o:ethanol': 3 }, { Cr3: 4, Ac: 3 }, function (p, T) { return p < 2 && T >= 50; }, 'Acidified dichromate oxidises warm ethanol to ethanoic acid (orange to green)'],
    [{ I2: 1, S2O3: 2 }, { I: 2, S4O6: 1 }, function () { return true; }, 'I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻'],
    [{ I2: 1, Asc: 1 }, { I: 2, DHA: 1 }, function (p) { return p > 1; }, 'Ascorbic acid + I₂ → dehydroascorbic acid + 2I⁻ + 2H⁺'],
    [{ I2: 1, SO3: 1 }, { I: 2, SO4: 1 }, function () { return true; }, 'SO₃²⁻ + I₂ + H₂O → SO₄²⁻ + 2I⁻ + 2H⁺'],
    [{ ClO: 1, I: 2 }, { Cl: 1, I2: 1 }, function (p) { return p < 8; }, 'ClO⁻ + 2I⁻ + 2H⁺ → Cl⁻ + I₂ + H₂O'],
    [{ ClO: 1, Cl: 1 }, { Cl2: 1 }, function (p) { return p < 4; }, 'ClO⁻ + Cl⁻ + 2H⁺ → Cl₂ + H₂O', 'Cl₂:1'],
    [{ IO3: 1, I: 5 }, { I2: 3 }, function (p) { return p < 5; }, 'IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O'],
    [{ Cl2: 1, I: 2 }, { Cl: 2, I2: 1 }, function () { return true; }, 'Cl₂ + 2I⁻ → 2Cl⁻ + I₂'],
    [{ Cl2: 1, Br: 2 }, { Cl: 2, Br2: 1 }, function () { return true; }, 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂'],
    [{ Br2: 1, I: 2 }, { Br: 2, I2: 1 }, function () { return true; }, 'Br₂ + 2I⁻ → 2Br⁻ + I₂'],
    [{ Fe3: 2, I: 2 }, { Fe2: 2, I2: 1 }, function (p) { return p < 5; }, '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂'],
    [{ Cu: 2, I: 4 }, { Cu1: 2, I: 2, I2: 1 }, function (p) { return p < 7; }, '2Cu²⁺ + 4I⁻ → 2CuI + I₂'],
    [{ H2O2: 1, I: 2 }, { I2: 1 }, function (p) { return p < 4; }, 'H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O'],
    [{ H2O2: 1, Fe2: 2 }, { Fe3: 2 }, function (p) { return p < 6; }, 'H₂O₂ + 2Fe²⁺ + 2H⁺ → 2Fe³⁺ + 2H₂O'],
    [{ H2O2: 3, Cr3: 2 }, { CrO4: 2 }, function (p) { return p > 11; }, '2[Cr(OH)₄]⁻ + 3H₂O₂ + 2OH⁻ → 2CrO₄²⁻ + 8H₂O'],
    [{ S2O3: 1 }, { SO3: 1, 'm:S': 1 }, function (p) { return p < 2.5; }, 'S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O (the cloudy sulfur is the “disappearing cross”)'],
    [{ 'o:sucrose': 1 }, { 'o:glucose': 1, 'o:fructose': 1 }, function (p, T) { return p < 2.2 && T >= 60; }, 'Warm acid splits sucrose into glucose and fructose (inversion)'],
    [{ 'o:aspirin': 1 }, { Sal: 1, Ac: 1 }, function (p, T) { return (p > 10 && T >= 50) || (p < 1 && T >= 80); }, 'Aspirin is hydrolysed to salicylic acid and ethanoic acid'],
    [{ FeCN4: 2, Cl2: 1 }, { FeCN3: 2, Cl: 2 }, function () { return true; }, '2[Fe(CN)₆]⁴⁻ + Cl₂ → 2[Fe(CN)₆]³⁻ + 2Cl⁻']
  ];
  // metals, most reactive first: [symbol, ion component, charge, reacts with dilute acid]
  var MET = [['Mg', 'Mg', 2, 1], ['Al', 'Al', 3, 1], ['Zn', 'Zn', 2, 1], ['Fe', 'Fe2', 2, 1], ['Ni', 'Ni', 2, 1], ['Pb', 'Pb', 2, 0], ['Cu', 'Cu', 2, 0], ['Ag', 'Ag', 1, 0]];

  // ---------- light absorption: species → bands [λmax / nm, ε / dm³ mol⁻¹ cm⁻¹, σ / nm] ----------
  var UV = {
    Cu: [[800, 12, 95]], Cu_NH3: [[600, 55, 65]], Cu_NH32: [[680, 25, 80]], Cu_EDTA: [[735, 90, 75]], Cu_Cit: [[750, 45, 90]], Ni: [[395, 5.2, 22], [720, 2.1, 55], [660, 1.6, 30]], Ni_NH3: [[355, 7, 25], [575, 5, 45]], Ni_EDTA: [[380, 11, 25], [590, 8, 50]], Co: [[512, 4.8, 32], [470, 2, 25]], Co_NH3: [[475, 9, 40]], Co_EDTA: [[467, 14, 30], [490, 10, 30]],
    Fe3: [[240, 4000, 30], [300, 1800, 40]], Fe2: [[950, 1.6, 120]], Fe3_SCN: [[450, 4700, 52]], Fe3_Sal: [[530, 1600, 65]], Fe3_EDTA: [[255, 9000, 40]], Fe2_Phen: [[510, 11100, 33], [465, 5500, 30]], Cr3: [[407, 15.5, 28], [575, 13.2, 38]], Cr3_EDTA: [[540, 140, 38], [390, 90, 26]], Mn: [[400, 0.03, 20]],
    MnO4: [[525, 1550, 12], [545, 1500, 9], [507, 1050, 10], [488, 500, 10], [570, 260, 12], [311, 1700, 30]], CrO4y: [[372, 4830, 27], [274, 3700, 22]], CrO4o: [[350, 1550, 30], [440, 370, 42], [257, 2100, 22]], FeCN3: [[420, 1020, 26], [303, 1600, 20]], FeCN4: [[330, 330, 26]],
    I2w: [[460, 750, 45]], I3: [[353, 26000, 24], [288, 38000, 20], [440, 900, 40]], I2st: [[590, 38000, 75]], Br2: [[393, 160, 42]], Cl2: [[330, 70, 32]], NO3: [[302, 7.2, 14], [203, 9900, 8]], NO2: [[354, 23, 22], [210, 5400, 10]], SCN: [[215, 3500, 14]], I: [[226, 12600, 9], [193, 12000, 8]], Br: [[195, 10000, 7]], S2O3: [[215, 3900, 14]], H2O2: [[210, 60, 25]], ClO: [[292, 350, 17]], Sal: [[296, 3500, 14], [230, 7200, 10]], Bz: [[225, 9200, 11], [270, 700, 9]], Asc: [[265, 14500, 15]], Phen: [[265, 28000, 14]], Ox: [[200, 2500, 15]], Ac: [[205, 60, 10]], DMG: [[230, 9000, 14]]
  };
  var IND = { // indicators: forms from acid to base; each drop adds 0.15 µmol
    phph: { n: 'phenolphthalein', pk: [9.3], f: [null, [[553, 33000, 24]]] }, mo: { n: 'methyl orange', pk: [3.46], f: [[[507, 42000, 38]], [[464, 26000, 38]]] }, mr: { n: 'methyl red', pk: [5.0], f: [[[523, 38000, 34]], [[430, 20000, 38]]] }, btb: { n: 'bromothymol blue', pk: [7.1], f: [[[433, 17000, 38]], [[616, 35000, 34]]] }, tb: { n: 'thymol blue', pk: [1.65, 8.9], f: [[[544, 32000, 34]], [[430, 13000, 38]], [[596, 28000, 36]]] }, bcg: { n: 'bromocresol green', pk: [4.7], f: [[[444, 17000, 36]], [[617, 40000, 34]]] },
    ui: { n: 'universal indicator', mix: { mr: 0.35, btb: 0.6, tb: 0.7, phph: 0.35 } }, ebt: { n: 'eriochrome black T', ebt: 1 }, starch: { n: 'starch', starch: 1 }
  };
  function bands(b, l) { var s = 0; for (var i = 0; i < b.length; i++) { var d = (l - b[i][0]) / b[i][2]; if (d < 6 && d > -6) s += b[i][1] * Math.exp(-0.5 * d * d); } return s; }

  // ---------- colour: transmitted spectrum → sRGB, with Gaussian fits to the CIE 1931 functions ----------
  function g(x, m, a, b) { var t = (x - m) * (x < m ? a : b); return Math.exp(-0.5 * t * t); }
  var CMF = []; for (var l0 = 390; l0 <= 740; l0 += 10) CMF.push([l0, 0.362 * g(l0, 442, 0.0624, 0.0374) + 1.056 * g(l0, 599.8, 0.0264, 0.0323) - 0.065 * g(l0, 501.1, 0.049, 0.0382), 0.821 * g(l0, 568.8, 0.0213, 0.0247) + 0.286 * g(l0, 530.9, 0.0613, 0.0322), 1.217 * g(l0, 437, 0.0845, 0.0278) + 0.681 * g(l0, 459, 0.0385, 0.0725)]);
  var WH = CMF.reduce(function (s, c) { return [s[0] + c[1], s[1] + c[2], s[2] + c[3]]; }, [0, 0, 0]);
  function rgbOf(T) { // T(λ) transmittance 0–1
    var X = 0, Y = 0, Zz = 0; CMF.forEach(function (c) { var t = T(c[0]); X += t * c[1]; Y += t * c[2]; Zz += t * c[3]; });
    X = X / WH[0] * 0.9505; Y /= WH[1]; Zz = Zz / WH[2] * 1.089;
    return [3.2406 * X - 1.5372 * Y - 0.4986 * Zz, -0.9689 * X + 1.8758 * Y + 0.0415 * Zz, 0.0557 * X - 0.204 * Y + 1.057 * Zz].map(function (v) { v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); });
  }
  function hex(c) { return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }
  function unhex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function colName(c) {
    var r = c[0] / 255, gg = c[1] / 255, b = c[2] / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), d = mx - mn, s = mx ? d / mx : 0; if (mx < 0.16) return 'almost black'; if (s < 0.045) return mx > 0.85 ? 'colourless' : 'grey';
    var h = mx === r ? ((gg - b) / d + 6) % 6 : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4; h *= 60;
    var n = h < 14 || h >= 342 ? (mx > 0.9 && s < 0.62 ? 'pink' : 'red') : h < 40 ? (mx < 0.62 ? 'brown' : 'orange') : h < 68 ? (mx < 0.45 ? 'brown' : 'yellow') : h < 88 ? 'yellow-green' : h < 168 ? 'green' : h < 180 ? 'blue-green' : h < 256 ? 'blue' : h < 276 ? 'violet' : mx > 0.9 && s < 0.62 ? 'pink' : 'purple';
    return (s < 0.16 ? 'very pale ' : s < 0.38 ? 'pale ' : mx < 0.45 ? 'dark ' : '') + n;
  }
  root.ANA = { W: W, Z: Z, parse: parse, mass: mass, COMP: COMP, CX: CX, KSP: KSP, PPT: PPT, solve: solve, prot: prot, RED: RED, MET: MET, UV: UV, IND: IND, bands: bands, rgbOf: rgbOf, hex: hex, unhex: unhex, colName: colName };
  if (typeof module !== 'undefined') module.exports = root.ANA;
})(typeof window !== 'undefined' ? window : globalThis);
