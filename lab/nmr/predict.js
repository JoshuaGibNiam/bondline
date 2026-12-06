/* Bondline NMR predictor (v41). Turns a molecule from BondlineChem.graph() (chem-core.js) into a sample for the
   virtual NMR lab: ¹H environments with point shifts, integrals and first-order splitting, ¹³C shifts with H counts
   (for DEPT), and a structure drawing with each environment coloured.
   Shifts use standard additive increment schemes (alkyl CH: base + α/β substituent increments; alkenes:
   Pascual–Meier–Simon; benzene rings: ortho/meta/para increments; ¹³C: Grant–Paul plus substituent increments).
   They are good to a few tenths of a ppm for ¹H and a few ppm for ¹³C on simple molecules: fine for learning,
   not a replacement for a real spectrum. */
(function () {
  'use strict';
  var COLS = ['#d33f49', '#1f5fd1', '#1f8a5b', '#c27a12', '#7b4fc9', '#0e9fb3', '#e26d1b', '#b83280', '#3f8f2f', '#6c7a91', '#a14d2a', '#2c6e8f'];
  var SUBH = { 2: '₂', 3: '₃' };

  function P(g) {
    var A = g.atoms, adj = g.adj, arom = g.arom;
    function nb(i) { return adj[i]; }
    function el(i) { return A[i].el; }
    function dbl(i, e) { return nb(i).some(function (x) { return x.o === 2 && el(x.to) === e; }); }
    function trip(i, e) { return nb(i).some(function (x) { return x.o === 3 && (!e || el(x.to) === e); }); }
    function isCO(i) { return el(i) === 'C' && dbl(i, 'O'); }
    function coType(i) { // carbonyl carbon type
      var s = nb(i).filter(function (x) { return x.o === 1; });
      if (s.some(function (x) { return el(x.to) === 'Cl'; })) return 'acyl';
      if (s.some(function (x) { return el(x.to) === 'N'; })) return 'amide';
      var o = s.filter(function (x) { return el(x.to) === 'O'; })[0];
      if (o) { if (A[o.to].h) return 'acid'; if (nb(o.to).some(function (y) { return y.to !== i && isCO(y.to); })) return 'anh'; return 'ester'; }
      return A[i].h ? 'ald' : 'ket';
    }
    function conj(i) { return nb(i).some(function (x) { return x.o === 1 && el(x.to) === 'C' && (arom[x.to] || dbl(x.to, 'C')); }); }
    function nitro(n) { return el(n) === 'N' && nb(n).filter(function (x) { return el(x.to) === 'O'; }).length >= 2; }
    // what neighbour j looks like from atom i
    function sub(i, j) {
      var e = el(j);
      if (e === 'O') { if (A[j].h) return 'OH'; var k = nb(j).filter(function (x) { return x.to !== i; })[0]; if (!k) return 'OR'; if (isCO(k.to)) return 'OCOR'; if (arom[k.to]) return 'OAr'; return 'OR'; }
      if (e === 'N') { if (nitro(j)) return 'NO2'; if (trip(j)) return 'NC'; if (nb(j).some(function (x) { return x.to !== i && isCO(x.to); })) return 'NCO'; return 'N'; }
      if (e === 'S') return 'S';
      if (e === 'F' || e === 'Cl' || e === 'Br' || e === 'I') return e;
      if (e === 'C') {
        if (isCO(j)) { var t = coType(j); return t === 'ald' ? 'CHO' : t === 'ket' ? 'CO' : t === 'amide' ? 'CON' : t === 'acyl' ? 'COCl' : 'COOR'; }
        if (arom[j]) return 'Ar';
        if (trip(j, 'N')) return 'CN';
        if (trip(j)) return 'CC';
        if (dbl(j, 'C')) return 'C=C';
        if (dbl(j, 'N')) return 'C=N';
        return 'alkyl';
      }
      return 'other';
    }
    var WORD = { OH: 'an OH', OR: 'an ether O', OCOR: 'the O of an ester', OAr: 'an O on a benzene ring', N: 'N', NCO: 'the N of an amide', NO2: 'NO₂', NC: 'N', S: 'S', F: 'F', Cl: 'Cl', Br: 'Br', I: 'I',
      CHO: 'C=O', CO: 'C=O', CON: 'C=O', COCl: 'C=O', COOR: 'C=O', Ar: 'a benzene ring', CN: 'C≡N', CC: 'C≡C', 'C=C': 'C=C', 'C=N': 'C=N', other: 'a heteroatom' };

    // ---------- ¹H ----------
    var A1 = { CO: 1.2, CHO: 1.15, COOR: 1.05, CON: 0.95, COCl: 1.5, Ar: 1.4, 'C=C': 0.75, CC: 0.85, CN: 1.1, 'C=N': 1.0, OH: 2.5, OR: 2.3, OCOR: 2.85, OAr: 2.8, N: 1.45, NCO: 2.0, NO2: 3.4, NC: 2.0, S: 1.4, F: 3.3, Cl: 2.15, Br: 2.05, I: 1.95, other: 1.5 };
    var B1 = { CO: 0.2, CHO: 0.2, COOR: 0.2, CON: 0.15, COCl: 0.3, Ar: 0.35, 'C=C': 0.15, CC: 0.15, CN: 0.35, 'C=N': 0.2, OH: 0.25, OR: 0.25, OCOR: 0.35, OAr: 0.35, N: 0.15, NCO: 0.2, NO2: 0.6, NC: 0.2, S: 0.3, F: 0.4, Cl: 0.45, Br: 0.5, I: 0.5, other: 0.2 };
    function sp3H(i) {
      var base = A[i].h === 3 ? 0.9 : A[i].h === 2 ? 1.3 : 1.5, inc = [], why = [];
      nb(i).forEach(function (x) { var s = sub(i, x.to); if (s !== 'alkyl') { inc.push(A1[s] || 1.2); why.push(WORD[s] || s); } });
      inc.sort(function (a, b) { return b - a; });
      var d = base; inc.forEach(function (v, k) { d += v * (k === 0 ? 1 : k === 1 ? 0.7 : 0.45); });
      var beta = 0, bw = [];
      nb(i).forEach(function (x) { var j = x.to; if (el(j) !== 'C' || sub(i, j) !== 'alkyl') return; nb(j).forEach(function (y) { if (y.to === i) return; var s = sub(j, y.to); if (s !== 'alkyl') { beta += B1[s] || 0.2; bw.push(WORD[s] || s); } }); });
      d += Math.min(beta, 0.9);
      var lab = A[i].h === 3 ? 'CH₃' : A[i].h === 2 ? 'CH₂' : 'CH';
      var t = why.length ? lab + ' next to ' + uniq(why).join(' and ') + (inc[0] >= 2 ? '. The electronegative atom pulls electron density away (deshields), so it is far downfield.' : '. Deshielded a little by the neighbouring group.')
        : bw.length ? lab + ' one carbon away from ' + uniq(bw).join(' and ') + ', so only slightly deshielded.' : lab + ' in an alkyl chain, well shielded (upfield).';
      return [d, t];
    }
    var PMS = { alkyl: [0.45, -0.22, -0.28], Ar: [1.38, 0.36, -0.07], COOR: [0.80, 1.18, 0.55], CON: [1.37, 0.98, 0.46], CHO: [1.02, 0.95, 1.17], CO: [1.10, 1.12, 0.87], COCl: [1.11, 1.46, 1.01],
      OR: [1.22, -1.07, -1.21], OH: [1.22, -1.07, -1.21], OAr: [1.22, -1.07, -1.21], OCOR: [2.11, -0.35, -0.64], Cl: [1.08, 0.18, 0.13], Br: [1.07, 0.45, 0.55], I: [1.14, 0.81, 0.88], F: [1.54, -0.40, -1.02],
      CN: [0.27, 0.75, 0.55], 'C=C': [1.00, -0.09, -0.23], CC: [0.47, 0.38, 0.12], N: [0.80, -1.26, -1.21], NCO: [2.08, -0.57, -0.72], NO2: [1.87, 1.32, 0.62], S: [1.11, -0.29, -0.13], 'C=N': [0.9, 0.9, 0.7], other: [0.5, 0, 0] };
    function alkeneH(i) {
      var p = nb(i).filter(function (x) { return x.o === 2 && el(x.to) === 'C'; })[0].to, d = 5.25, why = [];
      nb(i).forEach(function (x) { if (x.to === p) return; var s = sub(i, x.to); d += (PMS[s] || PMS.other)[0]; if (s !== 'alkyl') why.push(WORD[s]); });
      nb(p).forEach(function (x) { if (x.to === i) return; var s = sub(p, x.to), z = PMS[s] || PMS.other; d += (z[1] + z[2]) / 2; if (s !== 'alkyl') why.push(WORD[s]); });
      return [d, 'Alkene C–H: the π electrons’ ring current deshields it (4.5–6.5 ppm)' + (why.length ? ', shifted further by ' + uniq(why).join(' and ') : '') + '.'];
    }
    var ARH = { alkyl: [-0.14, -0.06, -0.17], CH3: [-0.20, -0.12, -0.22], CHO: [0.56, 0.22, 0.29], CO: [0.62, 0.14, 0.21], COOR: [0.71, 0.11, 0.21], CON: [0.61, 0.10, 0.17], COCl: [0.84, 0.22, 0.36],
      OH: [-0.56, -0.12, -0.45], OR: [-0.48, -0.09, -0.44], OAr: [-0.29, -0.05, -0.23], OCOR: [-0.25, 0.03, -0.13], N: [-0.75, -0.25, -0.65], NCO: [0.12, -0.07, -0.28], NO2: [0.95, 0.26, 0.38],
      CN: [0.36, 0.18, 0.28], F: [-0.26, 0, -0.20], Cl: [0.03, -0.02, -0.09], Br: [0.18, -0.08, -0.04], I: [0.39, -0.21, 0.0], Ar: [0.37, 0.20, 0.10], 'C=C': [0.06, -0.03, -0.10], CC: [0.15, -0.02, -0.01], S: [-0.08, -0.10, -0.24], other: [0, 0, 0] };
    var ARC = { alkyl: [15.6, -0.5, 0, -2.6], CH3: [9.3, 0.7, -0.1, -2.9], CHO: [8.2, 1.2, 0.5, 5.8], CO: [9.3, 0.2, 0.2, 4.2], COOR: [2.0, 1.2, -0.1, 4.3], CON: [5.0, -1.2, 0.1, 3.4], COCl: [4.7, 2.7, 0.3, 6.6],
      OH: [26.9, -12.7, 1.4, -7.3], OR: [31.4, -14.4, 1.0, -7.7], OAr: [27.6, -9.6, 1.6, -5.3], OCOR: [22.4, -7.1, 0.4, -3.2], N: [18.2, -13.4, 0.8, -10.0], NCO: [9.7, -8.1, 0.2, -4.4], NO2: [19.9, -4.9, 0.9, 6.1],
      CN: [-16.0, 3.6, 0.6, 4.3], F: [35.1, -14.3, 0.9, -4.5], Cl: [6.2, 0.4, 1.3, -1.9], Br: [-5.5, 3.4, 1.7, -1.6], I: [-34.1, 8.7, 1.6, -1.1], Ar: [13.0, -1.1, 0.5, -1.0], 'C=C': [9.5, -2.0, 0.2, -0.5],
      CC: [-6.1, 3.8, 0.4, -0.2], S: [10.2, -1.8, 0.4, -3.6], other: [0, 0, 0, 0] };
    // ring helpers: the aromatic six-membered ring through atom i, and ring distances
    function ringOf(i) {
      var best = null;
      (function dfs(path) {
        if (best) return; var x = path[path.length - 1];
        if (path.length === 6) { if (nb(x).some(function (e) { return e.to === i; })) best = path.slice(); return; }
        nb(x).forEach(function (e) { if (arom[e.to] && path.indexOf(e.to) < 0) dfs(path.concat(e.to)); });
      })([i]);
      return best;
    }
    function arSub(r, k) { var s = sub(r, k); if (s === 'alkyl') return A[k].h === 3 ? 'CH3' : 'alkyl'; return s; }
    function aroH(i, carbon) {
      var ring = ringOf(i), d = carbon ? 128.5 : 7.26, why = [];
      if (!ring) return [carbon ? 128.5 : 7.26, 'Aromatic C–H.'];
      ring.forEach(function (r, pos) {
        var dist = Math.min(pos, 6 - pos);
        nb(r).forEach(function (e) {
          if (ring.indexOf(e.to) >= 0) return;
          var s = arSub(r, e.to), tab = carbon ? ARC : ARH, v = (tab[s] || tab.other);
          if (carbon) d += v[dist]; else if (dist > 0) d += v[dist - 1];
          if (!carbon && dist > 0 && Math.abs(v[dist - 1]) >= 0.2) why.push((v[dist - 1] > 0 ? 'deshielded' : 'shielded') + ' by ' + (WORD[s] || 'a CH₃').replace('a benzene ring', 'the other ring') + ' ' + ['', 'ortho', 'meta', 'para'][dist] + ' to it');
        });
      });
      return [d, 'Aromatic C–H: the ring current deshields it (6.5–8 ppm)' + (why.length ? ', ' + uniq(why).join(', ') : '') + '.'];
    }
    function exch(i) {
      var e = el(i), k = nb(i)[0] ? nb(i)[0].to : -1;
      if (e === 'O') { if (k >= 0 && isCO(k)) return ['acid', 11.0, 12.2, 'Carboxylic acid O–H: very deshielded and broad (10–13 ppm) because of hydrogen bonding.'];
        if (k >= 0 && arom[k]) return ['phenol', 5.0, 9.3, 'Phenol O–H: broad; its shift depends on concentration and solvent.'];
        return ['alcohol', 2.0, 4.4, 'Alcohol O–H: broad singlet whose position moves with concentration, temperature and solvent. It doesn’t split, because the H exchanges quickly between molecules.']; }
      if (e === 'N') { if (nb(i).some(function (x) { return isCO(x.to); })) return ['amide', 6.0, 7.8, 'Amide N–H: broad, deshielded by the C=O.'];
        if (nb(i).some(function (x) { return arom[x.to]; })) return ['aniline', 3.6, 5.0, 'N–H on a benzene ring (aryl amine): broad.'];
        return ['amine', 1.3, 1.8, 'Amine N–H: broad, and its position varies.']; }
      if (e === 'S') return ['thiol', 1.4, 1.9, 'Thiol S–H.'];
      return ['other', 2, 2, 'Exchangeable H.'];
    }
    function hType(i) {
      var e = el(i);
      if (e !== 'C') return 'X';
      if (arom[i]) return 'ar';
      if (isCO(i)) return 'cho';
      if (trip(i)) return 'yne';
      if (dbl(i, 'C')) return 'ene';
      return 'sp3';
    }
    function hShift(i) {
      var t = hType(i);
      if (t === 'ar') return aroH(i, false);
      if (t === 'cho') return [nb(i).some(function (x) { return arom[x.to] || dbl(x.to, 'C'); }) ? 9.95 : 9.75, 'Aldehyde H: very deshielded by the C=O (9–10 ppm).'];
      if (t === 'yne') return [nb(i).some(function (x) { return x.o === 3 && nb(x.to).some(function (y) { return arom[y.to]; }); }) ? 3.05 : 1.95, 'Alkyne C–H: shielded by the triple bond’s electron cloud, so lower than you might expect (2–3 ppm).'];
      if (t === 'ene') return alkeneH(i);
      return sp3H(i);
    }
    function J(i, j) {
      var a = hType(i), b = hType(j);
      if (a === 'sp3' && b === 'sp3') return 7.0;
      if ((a === 'cho' && b === 'sp3') || (a === 'sp3' && b === 'cho')) return 1.8;
      if (a === 'ene' && b === 'ene') return 13.0;
      if ((a === 'ene' && b === 'sp3') || (a === 'sp3' && b === 'ene')) return 6.5;
      if ((a === 'cho' && b === 'ene') || (a === 'ene' && b === 'cho')) return 7.8;
      if (a === 'ar' && b === 'ar') return 7.9;
      return 0;
    }
    // ---------- ¹³C ----------
    var C13 = { OH: [50, 10, -5], OR: [58, 7, -4], OCOR: [54, 6.5, -5], OAr: [57, 7, -5], F: [68, 9, -4], Cl: [31, 11, -4], Br: [20, 11, -3], I: [-6, 11, -1], NCO: [28, 8, -5], NO2: [63, 4, -5], NC: [28, 6, -5], S: [11, 12, -4],
      CO: [30, 1, -2], CHO: [31, 0, -2], COOR: [20, 3, -2], CON: [22, 3, -2], COCl: [33, 2, -3], CN: [4, 3, -3], Ar: [23, 9, -2], 'C=C': [20, 7, -2], CC: [4.5, 5.5, -3.5], 'C=N': [20, 5, -2], other: [20, 5, -2] };
    var ALK = { alkyl: [10.6, -7.9], Ar: [12.5, -11.0], CHO: [13.1, 12.7], CO: [13.8, 4.7], COOR: [6.3, 7.0], CON: [8.0, 6.0], COCl: [8.1, 14.0], CN: [-15.1, 14.2], OR: [28.8, -39.0], OH: [28.8, -39.0], OAr: [28.8, -39.0],
      OCOR: [18.4, -26.7], Cl: [2.8, -6.1], Br: [-8.6, -0.9], I: [-38.1, 7.0], F: [24.9, -34.3], 'C=C': [13.6, -7.0], CC: [-8.0, 12.0], N: [28.0, -32.0], NCO: [6.5, -29.2], NO2: [22.3, -0.9], S: [9.0, -12.0], other: [0, 0] };
    function cShift(i) {
      if (isCO(i)) {
        var t = coType(i), c = conj(i);
        var v = { ket: c ? 198 : 208, ald: c ? 192 : 201, acid: c ? 172 : 179, ester: c ? 166.5 : 171.5, amide: c ? 168 : 173, acyl: 170, anh: 167 }[t];
        return [v, { ket: 'C=O of a ketone (195–220 ppm).', ald: 'C=O of an aldehyde (190–205 ppm).', acid: 'C=O of a carboxylic acid (170–185 ppm).', ester: 'C=O of an ester (165–175 ppm).', amide: 'C=O of an amide (165–175 ppm).', acyl: 'C=O of an acyl chloride.', anh: 'C=O of an anhydride.' }[t]];
      }
      if (trip(i, 'N')) return [119, 'Nitrile carbon C≡N (115–125 ppm).'];
      if (trip(i)) return [A[i].h ? 68.5 : (nb(i).some(function (x) { return arom[x.to]; }) ? 89 : 83), 'Alkyne carbon (65–90 ppm).'];
      if (arom[i]) { var r = aroH(i, true); return [r[0], 'Aromatic carbon (110–160 ppm)' + (r[0] > 145 ? '; bonded to an electronegative or electron-withdrawing group, so further downfield.' : '.')]; }
      if (dbl(i, 'C')) {
        var p = nb(i).filter(function (x) { return x.o === 2 && el(x.to) === 'C'; })[0].to, d = 123.3;
        nb(i).forEach(function (x) { if (x.to !== p) d += (ALK[sub(i, x.to)] || ALK.other)[0]; });
        nb(p).forEach(function (x) { if (x.to !== i) d += (ALK[sub(p, x.to)] || ALK.other)[1]; });
        return [d, 'Alkene carbon (100–150 ppm).'];
      }
      if (dbl(i, 'N')) return [160, 'C=N carbon.'];
      // sp³: Grant–Paul plus substituent increments
      var d3 = -2.3, why = [];
      nb(i).forEach(function (x) {
        var s = sub(i, x.to);
        if (s === 'alkyl') {
          d3 += 9.1;
          nb(x.to).forEach(function (y) { if (y.to === i) return; var s2 = sub(x.to, y.to); if (s2 === 'alkyl') { d3 += 9.4; nb(y.to).forEach(function (z) { if (z.to !== x.to && sub(y.to, z.to) === 'alkyl') d3 -= 2.5; }); } else d3 += (C13[s2] || C13.other)[1]; });
        } else if (s === 'N') { var hN = A[x.to].h; d3 += hN >= 2 ? 29 : hN === 1 ? 37 : 42; why.push('N'); }
        else { d3 += (C13[s] || C13.other)[0]; why.push(WORD[s] || s); }
      });
      if (A[i].h === 3 && nb(i).length === 1 && /^(CO|CHO|COOR|CON|COCl)$/.test(sub(i, nb(i)[0].to))) d3 += 3;
      var nC = nb(i).filter(function (x) { return el(x.to) === 'C'; }).length;
      if (nC >= 3) d3 -= nC === 4 ? 4 : 2;
      return [Math.max(5, d3), why.length ? 'sp³ carbon bonded to ' + uniq(why).join(' and ') + ', so deshielded.' : 'sp³ (alkyl) carbon (0–50 ppm).'];
    }
    return { hShift: hShift, J: J, cShift: cShift, exch: exch, hType: hType };
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  function predict(g) {
    var A = g.atoms, adj = g.adj, cls = g.cls, p = P(g);
    // ¹H environments, one per symmetry class of H-bearing atoms
    var envs = {}, order = [];
    A.forEach(function (a, i) {
      if (!a.h) return; var k = cls[i];
      if (!envs[k]) { envs[k] = { atoms: [], n: 0, i: i }; order.push(k); }
      envs[k].atoms.push(i); envs[k].n += a.h;
    });
    var env = order.map(function (k) {
      var e = envs[k], i = e.i, a = A[i];
      if (a.el !== 'C') { var x = p.exch(i); return { d: x[1], dmso: x[2], n: e.n, c: [], br: 1, ex: x[0], t: x[3], atoms: e.atoms }; }
      var hs = p.hShift(i), sets = {};
      adj[i].forEach(function (b) {
        var j = b.to; if (A[j].el !== 'C' || !A[j].h || cls[j] === cls[i]) return;
        var Jv = p.J(i, j); if (!Jv) return;
        var key = Jv.toFixed(1); sets[key] = (sets[key] || 0) + A[j].h;
      });
      if (p.hType(i) === 'yne') adj[i].forEach(function (b) { adj[b.to].forEach(function (c) { if (c.to !== i && A[c.to].el === 'C' && A[c.to].h && p.hType(c.to) === 'sp3') sets['2.6'] = (sets['2.6'] || 0) + A[c.to].h; }); });
      if (p.hType(i) === 'sp3') adj[i].forEach(function (b) { if (A[b.to].el === 'C' && p.hType(b.to) !== 'yne' && adj[b.to].some(function (c) { return c.o === 3 && A[c.to].h; })) adj[b.to].forEach(function (c) { if (c.o === 3 && A[c.to].h) sets['2.6'] = (sets['2.6'] || 0) + A[c.to].h; }); });
      var c = Object.keys(sets).map(function (k) { return [sets[k], +k]; }).sort(function (x, y) { return y[1] - x[1]; });
      var nN = c.reduce(function (s, x) { return s + x[0]; }, 0), ar = p.hType(i) === 'ar';
      var split = !c.length ? 'No neighbouring H on the next carbon, so a singlet.' : c.length === 1 ? nN + ' neighbouring H, so ' + nN + ' + 1 = ' + (nN + 1) + ' peaks.' : 'Two different sets of neighbours with different coupling constants, so each peak is split again.';
      return { d: Math.round(hs[0] * 100) / 100, n: e.n, c: c, br: 0, t: hs[1] + ' ' + split + (ar ? ' (Real aromatic signals often overlap into multiplets.)' : ''), atoms: e.atoms };
    });
    env.sort(function (x, y) { return x.d - y.d; });
    env.forEach(function (e, k) { e.col = COLS[k % COLS.length]; e.l = 'abcdefghijklmnop'[k]; });
    // ¹³C
    var cseen = {}, c13 = [];
    A.forEach(function (a, i) { if (a.el !== 'C' || cseen[cls[i]]) return; cseen[cls[i]] = 1; var r = p.cShift(i), n = A.filter(function (b, j) { return cls[j] === cls[i]; }).length; c13.push({ d: Math.round(r[0] * 10) / 10, h: a.h, n: n, t: r[1], col: '#121a24' }); });
    c13.sort(function (x, y) { return x.d - y.d; });
    return { env: env, c13: c13 };
  }

  // structure drawing with coloured environments
  function svg(g, env) {
    var A = g.atoms; if (!A.length) return '';
    var envOf = {}; env.forEach(function (e) { e.atoms.forEach(function (i) { envOf[i] = e; }); });
    var xs = A.map(function (a) { return a.x; }), ys = A.map(function (a) { return a.y; });
    var x0 = Math.min.apply(null, xs) - 26, y0 = Math.min.apply(null, ys) - 26, w = Math.max.apply(null, xs) - x0 + 26, h = Math.max.apply(null, ys) - y0 + 26;
    var out = '<svg viewBox="' + [x0, y0, w, h].map(function (v) { return v.toFixed(1); }).join(' ') + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structure with hydrogen environments coloured" style="max-width:100%;height:auto;max-height:220px">';
    A.forEach(function (a, i) { var e = envOf[i]; if (e) out += '<circle cx="' + a.x + '" cy="' + a.y + '" r="11" fill="' + e.col + '" fill-opacity=".28" stroke="' + e.col + '" stroke-opacity=".5"/>'; });
    var lab = function (a) { return a.el !== 'C' || a.charge; };
    function trim(a, b) { var dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, s = lab(a) ? 8 : 0, t = lab(b) ? 8 : 0; return [a.x + dx / l * s, a.y + dy / l * s, b.x - dx / l * t, b.y - dy / l * t, dx / l, dy / l]; }
    var ringC = {};
    g.bonds.forEach(function (b) {
      var a = A[b.a], c = A[b.b], t = trim(a, c), nx = -t[5], ny = t[4];
      var line = function (o) { out += '<line x1="' + (t[0] + nx * o).toFixed(1) + '" y1="' + (t[1] + ny * o).toFixed(1) + '" x2="' + (t[2] + nx * o).toFixed(1) + '" y2="' + (t[3] + ny * o).toFixed(1) + '" stroke="#121a24" stroke-width="1.6" stroke-linecap="round"/>'; };
      if (b.o === 2) { line(-2.2); line(2.2); } else if (b.o === 3) { line(-3); line(0); line(3); } else line(0);
      if (b.o === 1.5) { ringC[b.a] = 1; ringC[b.b] = 1; }
    });
    // aromatic rings: a circle inside each six-ring of aromatic atoms
    var done = {};
    Object.keys(ringC).forEach(function (s) {
      s = +s; if (done[s]) return;
      var ring = null;
      (function dfs(path) { if (ring) return; var x = path[path.length - 1]; if (path.length === 6) { if (g.adj[x].some(function (e) { return e.to === s && e.o === 1.5; })) ring = path; return; } g.adj[x].forEach(function (e) { if (e.o === 1.5 && path.indexOf(e.to) < 0) dfs(path.concat(e.to)); }); })([s]);
      if (!ring) return; var key = ring.slice().sort().join(','); if (done[key]) return; done[key] = 1;
      var cx = 0, cy = 0; ring.forEach(function (i) { cx += A[i].x; cy += A[i].y; }); cx /= 6; cy /= 6;
      var rr = Math.hypot(A[ring[0]].x - cx, A[ring[0]].y - cy) * 0.62;
      out += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + rr.toFixed(1) + '" fill="none" stroke="#121a24" stroke-width="1.4"/>';
    });
    A.forEach(function (a, i) {
      var e = envOf[i];
      if (lab(a)) {
        var txt = a.el + (a.h ? 'H' + (a.h > 1 ? SUBH[a.h] || a.h : '') : '') + (a.charge ? (a.charge > 0 ? '⁺' : '⁻') : '');
        out += '<text x="' + a.x + '" y="' + (a.y + 5) + '" text-anchor="middle" font-family="Bricolage Grotesque,system-ui,sans-serif" font-weight="700" font-size="14" fill="' + ({ O: '#c62828', N: '#1f5fd1', S: '#a07a00', Cl: '#1f8a5b', F: '#1f8a5b', Br: '#8a3b12', I: '#6a1b9a' }[a.el] || '#121a24') + '" paint-order="stroke" stroke="#fff" stroke-width="4">' + txt + '</text>';
      }
      if (e) {
        var vx = 0, vy = 0; g.adj[i].forEach(function (b) { vx += A[b.to].x - a.x; vy += A[b.to].y - a.y; });
        var l = Math.hypot(vx, vy); if (l < 1e-3) { vx = 0.7; vy = -0.7; l = 1; }
        var lx = a.x - vx / l * (lab(a) ? 17 : 15), ly = a.y - vy / l * (lab(a) ? 15 : 14) + 4;
        out += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-family="Bricolage Grotesque,system-ui,sans-serif" font-weight="800" font-size="11" fill="' + e.col + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + e.l + '</text>';
      }
    });
    return out + '</svg>';
  }
  function sub2(f) { return String(f || '').replace(/(\d+)/g, function (d) { return d.split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }).join(''); }); }
  window.BondlineNMR = {
    predict: predict, svg: svg,
    sample: function (g, name) { var r = predict(g); return { id: 'u-' + g.smiles, name: name || g.common || g.name || g.smiles, f: sub2(g.formula), svg: svg(g, r.env), env: r.env, c13: r.c13, smiles: g.smiles, custom: true }; }
  };
})();
