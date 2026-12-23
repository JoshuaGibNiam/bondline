/* Bondline handwriting reader (v1.52): turns a short handwritten note into text on your own device. A small network
   (inktext.bin, about 330,000 numbers) looks at the ink as a picture and spells out the characters; a list of chemistry
   words then settles the close calls. Trained on open handwriting fonts (SIL Open Font License) and on letters from the
   Omniglot set (Lake, Salakhutdinov and Tenenbaum, 2015; MIT licence, copyright (c) 2015 Brenden Lake). */
(function (root) {
  'use strict';
  var N = null, CH = '', LEX = null, TRIE = null, wait = null, H = 32;
  function parse(buf) { // header JSON, then int8 weights with one scale per output channel
    var dv = new DataView(buf), n = dv.getUint32(0, true), hd = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), at = 4 + n; CH = hd.ch; LEX = {}; TRIE = {}; hd.lex.split(' ').forEach(function (w, i) { LEX[w] = i; });
    Object.keys(LEX).forEach(function (w) { var k = w.length; (TRIE[k] = TRIE[k] || []).push(w); }); (hd.form || '').split(' ').forEach(function (w) { if (w) { LEX[w] = 400; (TRIE[w.length] = TRIE[w.length] || []).push(w); } });
    N = hd.layers.map(function (l) { var c = l.out, m = l.n, sc = new Float32Array(buf.slice(at, at + 4 * c)), bi = new Float32Array(buf.slice(at + 4 * c, at + 8 * c)); at += 8 * c; var q = new Int8Array(buf, at, m), w = new Float32Array(m); at += m; for (var i = 0; i < m; i++) w[i] = q[i] * sc[i % c]; return Object.assign({ w: w, b: bi }, l); });
  }
  function load(base) { if (N) return Promise.resolve(); if (!wait) wait = fetch((base || '/assets/') + 'inktext.bin?v=152').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(parse).catch(function (e) { wait = null; throw e; }); return wait; }

  // ink → a 32-pixel-high strip, pen line about 1.4 pixels wide
  function strip(S) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; S.forEach(function (s) { s.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }); }); var h = Math.max(y1 - y0, (x1 - x0) * .12, 1e-3), k = (H - 6) * .93 / h, W = Math.max(16, Math.ceil((x1 - x0) * k + 8)); if (W > 1400) return null; W += W % 2; var a = new Float32Array(H * W), oy = (H - (y1 - y0) * k) / 2, R = 1.3;
    S.forEach(function (s) { for (var i = 0; i < Math.max(1, s.length - 1); i++) { var p = s[i], q = s[i + 1] || p, ax = (p[0] - x0) * k + 4, ay = (p[1] - y0) * k + oy, bx = (q[0] - x0) * k + 4, by = (q[1] - y0) * k + oy, dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy; for (var y = Math.max(0, Math.floor(Math.min(ay, by) - 2)); y <= Math.min(H - 1, Math.max(ay, by) + 2); y++) for (var x = Math.max(0, Math.floor(Math.min(ax, bx) - 2)); x <= Math.min(W - 1, Math.max(ax, bx) + 2); x++) { var t = l ? Math.max(0, Math.min(1, ((x + .5 - ax) * dx + (y + .5 - ay) * dy) / l)) : 0, d = Math.hypot(x + .5 - ax - t * dx, y + .5 - ay - t * dy), v = Math.max(0, Math.min(1, R - d)); if (v > a[y * W + x]) a[y * W + x] = v; } } });
    return { h: H, w: W, c: 1, a: a };
  }
  function pad(n, k, s) { var o = Math.ceil(n / s), p = Math.max(0, (o - 1) * s + k - n); return [o, p >> 1]; }
  function conv(X, l) {
    var kh = l.k[0], kw = l.k[1], sh = l.s[0], sw = l.s[1], ci = X.c, co = l.out, P = l.p === 'same' ? pad(X.h, kh, sh) : [Math.floor((X.h - kh) / sh) + 1, 0], Q = l.p === 'same' || l.p === 'half' ? pad(X.w, kw, sw) : [Math.floor((X.w - kw) / sw) + 1, 0], oh = P[0], ow = Q[0], o = new Float32Array(oh * ow * co), a = X.a, w = l.w, b = l.b;
    for (var y = 0; y < oh; y++) for (var x = 0; x < ow; x++) { var z = (y * ow + x) * co, j; for (j = 0; j < co; j++) o[z + j] = b[j]; for (var i = 0; i < kh; i++) { var yy = y * sh + i - P[1]; if (yy < 0 || yy >= X.h) continue; for (var m = 0; m < kw; m++) { var xx = x * sw + m - Q[1]; if (xx < 0 || xx >= X.w) continue; var ia = (yy * X.w + xx) * ci, iw = (i * kw + m) * (l.dw ? co : ci * co); if (l.dw) { for (j = 0; j < co; j++) o[z + j] += a[ia + j] * w[iw + j]; } else for (var c = 0; c < ci; c++) { var v = a[ia + c]; if (v === 0) continue; var iv = iw + c * co; for (j = 0; j < co; j++) o[z + j] += v * w[iv + j]; } } } if (l.relu) for (j = 0; j < co; j++) if (o[z + j] < 0) o[z + j] = 0; }
    return { h: oh, w: ow, c: co, a: o };
  }
  function net(X) { var keep = null; N.forEach(function (l) { if (l.res === 1) keep = X; X = conv(X, l); if (l.res === 2) for (var i = 0; i < X.a.length; i++) X.a[i] += keep.a[i]; }); var T = X.w, C = X.c, L = []; for (var t = 0; t < T; t++) { var r = X.a.subarray(t * C, t * C + C), m = -Infinity, s = 0, j; for (j = 0; j < C; j++) m = Math.max(m, r[j]); for (j = 0; j < C; j++) s += Math.exp(r[j] - m); s = m + Math.log(s); var q = new Float32Array(C); for (j = 0; j < C; j++) q[j] = r[j] - s; L.push(q); } return L; }

  // probability that a stretch of the strip spells a given word (all alignments)
  function add(a, b) { if (a === -Infinity) return b; if (b === -Infinity) return a; return a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b)); }
  function score(L, t0, t1, w) { var B = CH.length, y = [B], i; for (i = 0; i < w.length; i++) { var c = CH.indexOf(w[i]); if (c < 0) return -Infinity; y.push(c, B); } var n = y.length, a = new Float64Array(n).fill(-Infinity); a[0] = L[t0][B]; a[1] = L[t0][y[1]]; for (var t = t0 + 1; t < t1; t++) { var b = new Float64Array(n).fill(-Infinity); for (i = 0; i < n; i++) { var v = a[i]; if (i) v = add(v, a[i - 1]); if (i > 1 && y[i] !== B && y[i] !== y[i - 2]) v = add(v, a[i - 2]); b[i] = v + L[t][y[i]]; } a = b; } return add(a[n - 1], a[n - 2]); }
  function dist(a, b, lim) { if (Math.abs(a.length - b.length) > lim) return 9; var d = [], i, j; for (j = 0; j <= b.length; j++) d[j] = j; for (i = 1; i <= a.length; i++) { var p = d[0], m = d[0] = i; for (j = 1; j <= b.length; j++) { var q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; m = Math.min(m, d[j]); } if (m > lim) return 9; } return d[b.length]; }
  var LOOK = { '0': 'o', '1': 'l', '5': 's', '|': 'l', '6': 'b', '9': 'g', '!': 'l', '(': 'c', '°': 'o' };
  function fixWord(L, t0, t1, g) {
    if (!g) return { t: '', c: 0 }; var n = g.length, best = { w: g, s: score(L, t0, t1, g), k: LEX[g] !== undefined || /^[-−]?\d+([.,]\d+)?(%|°C?|°|M|mL|g|h|K|mol|cm3|nm|min|kJ|eq|s|ppm|J|V|\.|\))?$/.test(g) || /^\(?[RSEZ+-]\)?$/.test(g) }, lead = (/^[(]/.exec(g) || [''])[0], tail = (/[),.:?!]+$/.exec(g) || [''])[0], core = g.slice(lead.length, g.length - tail.length), low = core.toLowerCase().replace(/[0-9|!(°]/g, function (c) { return LOOK[c] || c; }), up = core.replace(/[^A-Z]/g, '').length, let1 = core.replace(/[^A-Za-z]/g, '').length, C = [], m = low.length, lim = m < 4 ? 1 : m < 7 ? 2 : 3;
    if (!core) return { t: g, c: Math.exp(best.s / Math.max(2, n)), k: best.k }; for (var k = Math.max(1, m - 2); k <= m + 2; k++) (TRIE[k] || []).forEach(function (w) { var x = w.toLowerCase(), e = Math.min(dist(low, x, lim), dist(core, w, lim)); if (e <= lim) C.push([e, w]); }); C.sort(function (a, b) { return a[0] - b[0] || LEX[a[1]] - LEX[b[1]]; });
    C.slice(0, 60).forEach(function (c) { var w = c[1], F = w !== w.toLowerCase() ? [w] : [w, w[0].toUpperCase() + w.slice(1)]; if (F.length === 2 && up > .6 * let1 && w.length > 2) F.push(w.toUpperCase()); F.forEach(function (v) { var t = lead + v + tail, s = score(L, t0, t1, t) + 2.2 + .35 * v.length - .32 * Math.log(2 + LEX[w]) + .55; if (s > best.s + (best.k ? 1.6 : 0) && (!best.b || s > best.b)) { best = { w: t, s: s - 2.2, b: s, k: true }; } }); });
    var out = best.w; if (/^[a-z]?[A-Z][a-z]+$/.test(out) || out === out.toLowerCase()) {} return { t: out, c: Math.exp(Math.min(0, best.s) / Math.max(2, out.length)), k: !!best.k };
  }
  // the best match from a short list, such as the groups people write at the end of a bond
  function pick(S, list) { if (!N || !S.length) return null; var X = strip(S); if (!X || X.w > 260) return null; var L = net(X), best = null; list.forEach(function (w) { if (w.length * 1.05 > L.length) return; var v = score(L, 0, L.length, w) - .25 * Math.max(0, 3 - w.length) * (w.length < 3 ? 1 : 0); if (!best || v > best.s) best = { t: w, s: v }; }); return best && { t: best.t, c: Math.exp(Math.min(0, best.s) / Math.max(2, best.t.length)), known: true }; }
  function read(S) {
    if (!N) return null; S = S.filter(function (s) { return s && s.length; }); if (!S.length) return null; S = S.map(function (s) { return s; }).slice(0, 90); var X = strip(S); if (!X) return null; var L = net(X), B = CH.length, prev = -1, words = [], cur = '', t0 = 0, sp = 0; for (var t = 0; t < L.length; t++) { var k = 0, m = -Infinity; for (var j = 0; j <= B; j++) if (L[t][j] > m) { m = L[t][j]; k = j; } if (k !== prev && k !== B) { if (CH[k] === ' ') { if (cur) words.push([cur, t0, t]); cur = ''; t0 = t + 1; } else cur += CH[k]; } prev = k; } if (cur) words.push([cur, t0, L.length]);
    if (!words.length) return null; var raw = words.map(function (w) { return w[0]; }).join(' '), R = words.filter(function (w) { return w[2] > w[1]; }).map(function (w) { return fixWord(L, w[1], w[2], w[0]); }), tot = 0, c = 0, kn = true; R.forEach(function (r) { var n = r.t.length; tot += n; c += Math.log(r.c + 1e-9) * n; kn = kn && r.k; });
    return { t: R.map(function (r) { return r.t; }).join(' ').replace(/ ([,.:?!)])/g, '$1'), raw: raw, c: Math.exp(c / Math.max(1, tot)), known: kn };
  }
  root.BLInkText = { load: load, read: read, pick: pick, parse: parse, ready: function () { return !!N; }, strip: strip };
  if (typeof module !== 'undefined') module.exports = root.BLInkText;
})(typeof window !== 'undefined' ? window : globalThis);
